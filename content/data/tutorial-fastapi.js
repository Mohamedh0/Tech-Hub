window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "fastapi-01-foundations-routing-pydantic",
    "title": "FastAPI & Pydantic v2",
    "goal": "Validate an incoming JSON payload and project only safe public response fields.",
    "refs": [
      69,
      70,
      36
    ],
    "intro": "A FastAPI endpoint separates two contracts: what the client is allowed to send (input validation) and what the server is allowed to return (response filtering). Returning a raw internal database dictionary risks leaking secrets like password hashes.",
    "mechanism": "Validate required fields, types, and bounds before touching storage. If any check fails, return a structured 422 error list rather than crashing halfway through. On success, build the response strictly from an allowlist of public keys.",
    "example": "def serialize_user(record, allow=('id', 'email', 'full_name')):\n    return {k: record[k] for k in allow if k in record}\n\ndb_row = {'id': 1, 'email': 'ada@ex.com', 'full_name': 'Ada', 'password_hash': 'secret!'}\nprint(serialize_user(db_row))",
    "trace": "Only the three allowlisted public keys survive into the output dictionary; password_hash is stripped automatically just like FastAPI response_model.",
    "advanced": "In Pydantic v2, strict=True limits type coercion. Separately, extra='forbid' rejects unknown fields. Register /users/me before a matching /users/{user_id} route because routing checks definitions in order.",
    "task": "Write validate_user(payload) returning (201, public_dict) if email contains '@' and age is an int between 13 and 130 inclusive; otherwise return (422, errors_list) with 'email' and/or 'age' in errors_list. Strip any extra keys like password_hash from public_dict.",
    "starter": "def validate_user(payload):\n    pass",
    "hint": "Check isinstance(age, int) and not isinstance(age, bool), collect failing field names, and return only {'email', 'age'} on success.",
    "answer": "def validate_user(payload):\n    errors = []\n    email = payload.get('email', '')\n    age = payload.get('age')\n    if not isinstance(email, str) or '@' not in email:\n        errors.append('email')\n    if isinstance(age, bool) or not isinstance(age, int) or not (13 <= age <= 130):\n        errors.append('age')\n    if errors:\n        return (422, errors)\n    return (201, {'email': email, 'age': age})",
    "tests": "validate_user({'email': 'a@b.com', 'age': 25, 'password_hash': 'x'}) == (201, {'email': 'a@b.com', 'age': 25})\nvalidate_user({'email': 'bad', 'age': 10}) == (422, ['email', 'age'])\nvalidate_user({'email': 'a@b.com', 'age': True}) == (422, ['age'])",
    "question": "What happens in FastAPI if @app.get('/users/{user_id}') is declared above @app.get('/users/me')?",
    "options": [
      "Requests to /users/me match {user_id} first and try to parse 'me' as a user_id",
      "FastAPI automatically sorts static routes ahead of dynamic ones",
      "Both handlers run in parallel"
    ],
    "why": "Starlette/FastAPI evaluates routes in registration order, so static paths must be registered before dynamic path parameters.",
    "stretch": "Add a route matcher that resolves static paths before {param} segments and returns 404 when no route matches."
  },
  {
    "id": "fastapi-02-dependency-injection-architecture",
    "title": "DI & Clean Architecture",
    "goal": "Model per-request dependency caching and yield-based resource cleanup.",
    "refs": [
      71,
      70
    ],
    "intro": "In FastAPI, multiple sub-dependencies in the same request often need the same database session or current user. Re-opening a second DB connection inside one request wastes pool slots and splits transactions.",
    "mechanism": "FastAPI caches each dependency's return value inside a request-scoped dictionary (use_cache=True by default). When the handler finishes—even if it raises an exception—FastAPI resumes each yield dependency to run rollback and close.",
    "example": "calls = 0\ndef make_session():\n    global calls\n    calls += 1\n    return f'session-{calls}'\n\ncache = {}\ndef resolve(fn, use_cache=True):\n    if use_cache and fn in cache:\n        return cache[fn]\n    val = fn()\n    if use_cache:\n        cache[fn] = val\n    return val\n\nprint(resolve(make_session), resolve(make_session), calls)",
    "trace": "Both resolve calls return 'session-1' and calls stays 1, mirroring FastAPI's per-request dependency cache.",
    "advanced": "Always allocate connection pools and httpx.AsyncClient once inside FastAPI's lifespan context manager rather than per request. Validate all environment variables at startup using pydantic-settings so misconfigurations fail immediately at boot.",
    "task": "Write run_with_session(handler) that simulates a yield DB dependency: create a dict {'committed': False, 'rolled_back': False, 'closed': False}, pass it to handler(session), set committed=True if handler succeeds, rolled_back=True if handler raises ValueError (and suppress ValueError), and ALWAYS set closed=True. Return the session dict.",
    "starter": "def run_with_session(handler):\n    pass",
    "hint": "Use try / except ValueError / else / finally so closed=True always runs.",
    "answer": "def run_with_session(handler):\n    session = {'committed': False, 'rolled_back': False, 'closed': False}\n    try:\n        handler(session)\n    except ValueError:\n        session['rolled_back'] = True\n    else:\n        session['committed'] = True\n    finally:\n        session['closed'] = True\n    return session",
    "tests": "run_with_session(lambda s: None) == {'committed': True, 'rolled_back': False, 'closed': True}\nrun_with_session(lambda s: (_ for _ in ()).throw(ValueError('bad'))) == {'committed': False, 'rolled_back': True, 'closed': True}\nrun_with_session(lambda s: s.update(ok=1))['closed'] == True",
    "question": "Why should shared connection pools be created in FastAPI's lifespan context manager?",
    "options": [
      "So pools are initialized once per worker and closed cleanly on shutdown",
      "Because Depends cannot return database sessions",
      "Because Python forbids creating objects inside route handlers"
    ],
    "why": "Lifespan runs once at worker startup and once at graceful shutdown, avoiding per-request connection setup and socket leaks.",
    "stretch": "Extend resolve() to support dependency_overrides like FastAPI's app.dependency_overrides in tests."
  },
  {
    "id": "fastapi-03-async-sqlalchemy-alembic",
    "title": "Async, SQLAlchemy & Alembic",
    "goal": "Size database connection pools across workers and eliminate N+1 queries.",
    "refs": [
      72,
      73,
      74
    ],
    "intro": "Two backend bottlenecks silently take down FastAPI services under load: blocking the asyncio event loop inside async def, and exhausting PostgreSQL's max_connections when horizontal replicas multiply your SQLAlchemy pool size.",
    "mechanism": "Each worker process maintains its own engine pool (pool_size + max_overflow). Total peak connections equal replicas * workers_per_replica * (pool_size + max_overflow). Meanwhile, eager loading (selectinload) turns 1 + N per-parent queries into 2 queries total.",
    "example": "def peak_connections(replicas, workers, pool_size, max_overflow):\n    return replicas * workers * (pool_size + max_overflow)\n\nprint(peak_connections(3, 4, 10, 5))",
    "trace": "3 replicas times 4 workers times 15 max connections per worker equals 180 peak DB connections—leaving only 20 spare on a 200-connection Postgres server.",
    "advanced": "In async SQLAlchemy, expire_on_commit=False keeps already loaded attributes available after commit. Refresh explicitly when you need new database values. Use compatible expand-and-contract migrations. PostgreSQL CREATE INDEX CONCURRENTLY requires execution outside a transaction block.",
    "task": "Write safe_pool_size(max_db_conns, reserve, total_workers, max_overflow) returning the largest integer pool_size >= 1 such that total_workers * (pool_size + max_overflow) <= max_db_conns - reserve, or 0 if even pool_size=1 does not fit.",
    "starter": "def safe_pool_size(max_db_conns, reserve, total_workers, max_overflow):\n    pass",
    "hint": "Compute available = max_db_conns - reserve, divide by total_workers using //, subtract max_overflow, and clamp below 1 to 0.",
    "answer": "def safe_pool_size(max_db_conns, reserve, total_workers, max_overflow):\n    if total_workers <= 0:\n        return 0\n    per_worker = (max_db_conns - reserve) // total_workers\n    pool_size = per_worker - max_overflow\n    return pool_size if pool_size >= 1 else 0",
    "tests": "safe_pool_size(200, 20, 12, 5) == 10\nsafe_pool_size(100, 20, 10, 8) == 0\nsafe_pool_size(100, 10, 6, 5) == 10",
    "question": "What happens if you call a blocking requests.get() inside an async def FastAPI endpoint?",
    "options": [
      "It blocks that event loop and delays other tasks that need it",
      "FastAPI automatically moves it to a background thread",
      "Python's GIL converts it into an async coroutine"
    ],
    "why": "A synchronous HTTP call holds the event loop thread while it waits. Other tasks on that loop must wait too. Use an asynchronous client or offload blocking work to a thread. Other worker processes can still run.",
    "stretch": "Write a SQLite demo comparing an N+1 loop of SELECT queries against a single WHERE user_id IN (...) selectinload query."
  },
  {
    "id": "fastapi-04-auth-security-middleware",
    "title": "Auth, JWT, RBAC & Security",
    "goal": "Verify signed tokens, enforce expiration, and check role-based access control.",
    "refs": [
      75,
      35
    ],
    "intro": "Authentication checks who the caller is (401 on failure); authorization checks what that caller is allowed to do (403 on failure). JWTs let APIs verify identity statelessly, but only if signatures, algorithms, and expiration timestamps are strictly checked.",
    "mechanism": "An HMAC-SHA256 signature binds the header and payload to a server secret using constant-time comparison (hmac.compare_digest) to prevent timing attacks. After verifying the signature and exp > now, an RBAC guard checks whether the user's roles intersect the endpoint's required roles.",
    "example": "import hmac, hashlib\ndef sign(msg, secret):\n    return hmac.new(secret.encode(), msg.encode(), hashlib.sha256).hexdigest()\n\nsig = sign('sub=42;exp=999', 'topsecret')\nprint(hmac.compare_digest(sig, sign('sub=42;exp=999', 'topsecret')))\nprint(hmac.compare_digest(sig, sign('sub=99;exp=999', 'topsecret')))",
    "trace": "Tampering with sub=42 to sub=99 completely changes the HMAC digest, so compare_digest returns False.",
    "advanced": "Configure allowed JWT algorithms for the trusted issuer and key type. This example uses HS256. Verify required claims and enforce authorization for each object. If cookies carry refresh tokens, plan rotation, replay detection and CSRF protection.",
    "task": "Write authorize(token_valid, exp, now, user_roles, required_roles) returning HTTP status code: 401 if not token_valid or exp <= now; 403 if none of user_roles is in required_roles; otherwise 200.",
    "starter": "def authorize(token_valid, exp, now, user_roles, required_roles):\n    pass",
    "hint": "Check authentication (token_valid and exp > now) first for 401, then check set(user_roles) & set(required_roles) for 403 vs 200.",
    "answer": "def authorize(token_valid, exp, now, user_roles, required_roles):\n    if not token_valid or exp <= now:\n        return 401\n    if not (set(user_roles) & set(required_roles)):\n        return 403\n    return 200",
    "tests": "authorize(False, 500, 100, ['admin'], ['admin']) == 401\nauthorize(True, 100, 100, ['admin'], ['admin']) == 401\nauthorize(True, 500, 100, ['viewer'], ['admin', 'editor']) == 403\nauthorize(True, 500, 100, ['editor'], ['admin', 'editor']) == 200",
    "question": "Which HTTP status code should an API return when a logged-in 'viewer' tries to call an 'admin'-only endpoint?",
    "options": [
      "403 Forbidden",
      "401 Unauthorized",
      "422 Unprocessable Entity"
    ],
    "why": "The user's identity is valid (authenticated), but their role lacks permission for the action, which is 403 Forbidden.",
    "stretch": "Add refresh-token reuse detection: if a previously consumed token ID is presented again, revoke all tokens in that family."
  },
  {
    "id": "fastapi-05-background-queues-websockets-caching",
    "title": "Queues, SSE, WS & Caching",
    "goal": "Implement idempotency keys so retried POST requests never double-charge.",
    "refs": [
      76,
      77,
      36
    ],
    "intro": "When a mobile client loses Wi-Fi right after clicking Pay, it safely retries the POST request. Without an idempotency key, your FastAPI backend processes the payment twice.",
    "mechanism": "The client sends a unique Idempotency-Key header. The server stores (key -> payload_hash, response). If the same key arrives with the same payload hash, return the stored response immediately without re-running side effects. If the same key arrives with a different payload hash, reject with 409 Conflict.",
    "example": "store = {}\ndef charge(key, amount):\n    if key in store:\n        prev_amt, resp = store[key]\n        return (409, 'conflict') if prev_amt != amount else (200, resp)\n    resp = f'charged-{amount}'\n    store[key] = (amount, resp)\n    return (201, resp)\n\nprint(charge('k1', 50))\nprint(charge('k1', 50))\nprint(charge('k1', 99))",
    "trace": "The first call creates the charge (201), the identical retry replays the cached result (200), and reusing the key for a different amount returns 409 Conflict.",
    "advanced": "Use FastAPI BackgroundTasks only for non-critical, fast work; use durable queues (Celery/ARQ) for billing, emails, and heavy pipelines. For multi-worker WebSockets, fan out messages over Redis Pub/Sub, and disable proxy buffering (X-Accel-Buffering: no) for SSE streams.",
    "task": "Write handle_idempotent(store, key, payload_hash, compute_fn) where store is a dict. If key is unseen, call result = compute_fn(), save (payload_hash, result) in store[key], and return (201, result). If key exists with the same payload_hash, return (200, saved_result) without calling compute_fn. If payload_hash differs, return (409, None).",
    "starter": "def handle_idempotent(store, key, payload_hash, compute_fn):\n    pass",
    "hint": "Check if key in store before calling compute_fn().",
    "answer": "def handle_idempotent(store, key, payload_hash, compute_fn):\n    if key in store:\n        saved_hash, saved_res = store[key]\n        if saved_hash != payload_hash:\n            return (409, None)\n        return (200, saved_res)\n    result = compute_fn()\n    store[key] = (payload_hash, result)\n    return (201, result)",
    "tests": "s={}; c=[0]; f=lambda: (c.__setitem__(0,c[0]+1) or 'ok'); handle_idempotent(s,'k1','h1',f)==(201,'ok') and handle_idempotent(s,'k1','h1',f)==(200,'ok') and c[0]==1\ns={'k1':('h1','ok')}; handle_idempotent(s,'k1','h2',lambda:'new')==(409,None)\ns={}; handle_idempotent(s,'k2','h9',lambda:42)==(201,42)",
    "question": "Why add a small random offset to the lifetimes of many cache keys populated together?",
    "options": [
      "To reduce the chance of many simultaneous misses overwhelming the database",
      "Because Redis rejects integer TTL values",
      "To encrypt cached JSON values"
    ],
    "why": "Spreading expiration times reduces synchronized misses across keys. It does little for many readers waiting on the same expired key. For that case, coordinate one refresh per key.",
    "stretch": "Implement a token-bucket rate limiter that allows bursts up to capacity and refills at a steady rate per second."
  },
  {
    "id": "fastapi-06-testing-observability-production",
    "title": "Testing, OTel & Production",
    "goal": "Separate liveness from readiness probes and avoid high-cardinality metric labels.",
    "refs": [
      78,
      79,
      66
    ],
    "intro": "In production Kubernetes clusters, health checks decide whether a pod receives traffic or gets killed and restarted. Mixing up liveness and readiness checks can turn a brief database blip into a full outage.",
    "mechanism": "Liveness asks whether restarting this container would help. Readiness asks whether the pod can serve its intended traffic. For an API that needs PostgreSQL but can bypass Redis, losing Redis alone need not make the pod unready.",
    "example": "def readiness(db_ok, redis_ok):\n    ok = db_ok and redis_ok\n    return (200 if ok else 503, {'db': db_ok, 'redis': redis_ok})\n\nprint(readiness(True, True))\nprint(readiness(False, True))",
    "trace": "When the database is unreachable, readiness returns 503 Service Unavailable so the load balancer drains traffic while liveness stays 200.",
    "advanced": "Always record Prometheus latency histograms using FastAPI's route template (/v1/users/{user_id}) instead of raw URL paths to prevent cardinality explosion. Use multi-stage non-root Dockerfiles and graceful shutdown timeouts for zero-downtime rolling deploys.",
    "task": "Write normalize_metric_path(path) that replaces numeric path segments (all digits) and UUID-like segments (36 chars with 4 hyphens) with '{id}' so Prometheus metric cardinality stays bounded.",
    "starter": "def normalize_metric_path(path):\n    pass",
    "hint": "Split path by '/', replace segments where seg.isdigit() or (len(seg)==36 and seg.count('-')==4) with '{id}', then join with '/'.",
    "answer": "def normalize_metric_path(path):\n    parts = []\n    for seg in path.split('/'):\n        if seg.isdigit() or (len(seg) == 36 and seg.count('-') == 4):\n            parts.append('{id}')\n        else:\n            parts.append(seg)\n    return '/'.join(parts)",
    "tests": "normalize_metric_path('/v1/users/42/orders/99') == '/v1/users/{id}/orders/{id}'\nnormalize_metric_path('/v1/items/550e8400-e29b-41d4-a716-446655440000') == '/v1/items/{id}'\nnormalize_metric_path('/health/ready') == '/health/ready'",
    "question": "Why avoid tying API liveness to a shared database when restarting the API cannot repair a database outage?",
    "options": [
      "Repeated failed probes could trigger unnecessary container restarts",
      "PostgreSQL does not support SELECT 1 queries",
      "FastAPI cannot run async queries on GET endpoints"
    ],
    "why": "Once consecutive failures reach the configured threshold, a failed liveness check can trigger a restart. Use readiness for dependencies required to serve traffic. If a cache is optional, a fallback may let the pod keep serving.",
    "stretch": "Compute p50 and p95 latency from a list of request durations in milliseconds and flag an SLO breach if p95 > 250 ms."
  }
]);
