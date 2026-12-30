window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "fastapi",
  order: 19,
  name: "FastAPI Backend Engineering",
  icon: "⚡",
  category: "Backend",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "FastAPI Docs + Pydantic v2 + SQLAlchemy 2.0",
  sourceUrl: "https://fastapi.tiangolo.com/tutorial/",
  description: "From zero FastAPI to senior backend production mastery: ASGI/Starlette, Pydantic v2, Dependency Injection, Async SQLAlchemy 2.0 & Alembic, OAuth2/JWT/RBAC, Queues/WebSockets/Redis, Testing, OpenTelemetry & Docker Deployment.",
  articles: [
    {
      id: "fastapi-01-foundations-routing-pydantic",
      order: 1,
      short: "FastAPI & Pydantic v2",
      title: "FastAPI Foundations: ASGI, Routing, Pydantic v2 Validation & OpenAPI",
      level: "Foundation",
      readMin: 18,
      sources: [
        { label: "FastAPI Tutorial", url: "https://fastapi.tiangolo.com/tutorial/" },
        { label: "Pydantic v2 Docs", url: "https://docs.pydantic.dev/latest/" }
      ],
      summary: "Master how FastAPI works under the hood (ASGI, Uvicorn, Starlette, Pydantic v2 Rust core), path/query/body parameters, response models, status codes, custom error handlers, and automatic OpenAPI docs.",
      markdown: `# FastAPI Foundations: ASGI, Routing, Pydantic v2 & OpenAPI

> [!NOTE]
> **Follow the request.** Uvicorn handles HTTP and passes ASGI events to the application. Starlette handles routing. FastAPI uses Pydantic to validate declared inputs and normally returns 422 for request validation errors. Pydantic can coerce compatible values by default. Choose [strict mode](https://docs.pydantic.dev/latest/concepts/strict_mode/) when those conversions are unwelcome.

---

## 1. The FastAPI Stack: WSGI vs. ASGI

WSGI defines a synchronous interface between the server and application. A blocking call occupies the executing thread until it returns. The server chooses how many processes or threads to run.

ASGI lets applications exchange events asynchronously. While one request awaits network I/O, the loop can serve others. HTTP versions and WebSocket support depend on the server and proxy. SSE is a streamed HTTP response.

\`\`\`mermaid
flowchart LR
    C["Client (Browser / Mobile / SDK)"] -->|HTTP / WS| U["Uvicorn / Hypercorn (ASGI Server)"]
    U --> S["Starlette (Routing, Middleware, WebSockets)"]
    S --> F["FastAPI (DI, OpenAPI Schema)"]
    F --> P["Pydantic v2 (Rust Validation & Serialization)"]
    P --> H["Your Endpoint Handler"]
\`\`\`

| Layer | Responsibility | Key Library |
| --- | --- | --- |
| **ASGI server** | Connections, HTTP parsing and event loop integration | Uvicorn or Hypercorn, with a supported event loop |
| **Web Toolkit** | URL routing, middleware, \`Request\`/\`Response\`, WebSockets | \`starlette\` |
| **API Framework** | Type-driven parameter extraction, Dependency Injection, OpenAPI 3.1 | \`fastapi\` |
| **Data Validation** | Schema validation, type coercion, fast JSON serialization | \`pydantic\` v2 (\`pydantic-core\` in Rust) |

---

## 2. Routing, Parameters & Status Codes

For ordinary route parameters without explicit source markers, use these defaults. You can declare sources explicitly with \`Body\`, \`Query\`, \`Header\` or other markers.
1. If the name appears in the path string (\`/items/{item_id}\`), it is a **Path Parameter**.
2. If the parameter is a singular scalar type (\`int\`, \`str\`, \`bool\`, \`float\`), it is a **Query Parameter** (\`?limit=20&offset=0\`).
3. If the parameter is a Pydantic \`BaseModel\`, it is parsed from the **JSON Request Body**.

### Create and fetch a profile with Pydantic v2

Install \`fastapi\`, \`uvicorn\` and \`email-validator\`. Use synthetic data only. This example stores profiles in one process and discards the password field after validation. It does not create login credentials. For real signup, see the authentication lesson and protect validation errors from disclosing input.

\`\`\`python
from datetime import datetime, timezone
from typing import Annotated
from uuid import UUID, uuid4
from fastapi import FastAPI, HTTPException, Path, status
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

app = FastAPI(title="Profiles API", version="1.0.0")
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

@app.exception_handler(RequestValidationError)
async def invalid_request(request, exc):
    # Keep the usual detail list without echoing submitted values or validator context.
    errors = [{"loc": e["loc"], "type": e["type"], "msg": "Invalid input"}
              for e in exc.errors()]
    return JSONResponse(status_code=422, content={"detail": errors})

# 1. Request Schema (Input Contract)
class UserCreate(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=100)
    age: int = Field(ge=13, le=130)
    password: str = Field(min_length=12)

    @field_validator("full_name", mode="before")
    @classmethod
    def strip_name(cls, v: object) -> str:
        if not isinstance(v, str):
            raise ValueError("Expected a name")
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("full_name cannot be blank")
        return cleaned

# 2. Response Schema (Output Contract — NEVER expose password_hash!)
class UserPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)  # replaces Pydantic v1 orm_mode=True
    id: UUID
    email: EmailStr
    full_name: str
    created_at: datetime

FAKE_DB: dict[UUID, dict] = {}

@app.post("/v1/users", response_model=UserPublic, status_code=status.HTTP_201_CREATED)
async def create_user(payload: UserCreate) -> UserPublic:
    user_id = uuid4()
    record = {
        "id": user_id,
        "email": payload.email,
        "full_name": payload.full_name,
        # Never persist the submitted password in this demo.
        "created_at": datetime.now(timezone.utc),
    }
    FAKE_DB[user_id] = record
    return UserPublic.model_validate(record)

@app.get("/v1/users/{user_id}", response_model=UserPublic)
async def get_user(
    user_id: Annotated[UUID, Path(description="User UUID")],

) -> UserPublic:
    record = FAKE_DB.get(user_id)
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "USER_NOT_FOUND", "user_id": str(user_id)},
        )
    return UserPublic.model_validate(record)
\`\`\`

> [!IMPORTANT]
> \`UserPublic.model_validate\` constructs the public profile before returning it. The route also declares its response contract. Neither protects logs, validation error details or a manually constructed Response. Keep secrets out of each separately.

---

## 3. Pydantic v2 Essentials Every Backend Engineer Must Know

| Pydantic v1 (Legacy) | Pydantic v2 (Modern) | Why It Matters |
| --- | --- | --- |
| \`class Config: orm_mode = True\` | \`model_config = ConfigDict(from_attributes=True)\` | Reads SQLAlchemy ORM attributes directly |
| \`obj.dict()\` / \`obj.json()\` | \`obj.model_dump()\` / \`obj.model_dump_json()\` | Preferred v2 serialization methods |
| \`Model.parse_obj(data)\` | \`Model.model_validate(data)\` | Unified validation entrypoint |
| \`@validator("x")\` | \`@field_validator("x")\` / \`@model_validator(mode="after")\` | Explicit before/after validation hooks |
| \`extra = "ignore"\` | \`ConfigDict(extra="ignore")\` | Unknown fields are ignored by default. Choose \`extra="forbid"\` to reject them. Strict type checking is a separate setting. |

### Route Ordering & Custom Exception Handlers

**Wrong vs. Right (Route Shadowing):**
- **Wrong:** Defining \`@app.get("/users/{user_id}")\` *before* \`@app.get("/users/me")\`. FastAPI matches routes top-to-bottom, so \`"me"\` gets passed as \`user_id\` and fails UUID validation with \`422\`!
- **Right:** Always declare static paths (\`/users/me\`) **above** parameterized paths (\`/users/{user_id}\`).

**Centralized Domain Exception Handler:**
\`\`\`python
from fastapi import Request
from fastapi.responses import JSONResponse

class DomainError(Exception):
    def __init__(self, code: str, message: str, status_code: int = 400):
        self.code = code
        self.message = message
        self.status_code = status_code

@app.exception_handler(DomainError)
async def domain_error_handler(request: Request, exc: DomainError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": {"code": exc.code, "message": exc.message, "path": str(request.url.path)}},
    )
\`\`\`

---

## 4. Interview & Revision Q&As

:::qa
**Q: Why does FastAPI return 422 instead of 400 when Pydantic validation fails?**
HTTP 422 describes syntactically valid content whose instructions cannot be processed. FastAPI also uses 422 by default for request validation failures such as an invalid path UUID and some JSON decoding errors. Test your handler with both malformed JSON and a valid object containing invalid fields. Avoid echoing confidential inputs.
:::

:::qa
**Q: Should you expose \`/docs\` (Swagger UI) and \`/openapi.json\` in production?**
Publish documentation appropriate to your audience. You can limit access at the gateway or disable built-in documentation with \`FastAPI(openapi_url=None)\`. Continue enforcing authentication and authorization on the endpoints themselves.
:::
`
    },
    {
      id: "fastapi-02-dependency-injection-architecture",
      order: 2,
      short: "DI & Clean Architecture",
      title: "Dependency Injection (Depends), Lifespan Events & Production Project Structure",
      level: "Intermediate",
      readMin: 20,
      sources: [
        { label: "FastAPI Dependencies", url: "https://fastapi.tiangolo.com/tutorial/dependencies/" },
        { label: "Pydantic v2 Docs", url: "https://docs.pydantic.dev/latest/" }
      ],
      summary: "Design maintainable FastAPI services using Depends, yield teardown dependencies, dependency caching, lifespan startup/shutdown hooks, pydantic-settings, and layered Router → Service → Repository architecture.",
      markdown: `# Dependency Injection, Lifespan Events & Clean Backend Architecture

> [!NOTE]
> A dependency is a callable that provides a value or performs a check. Declare it with \`Depends\`. FastAPI calls it when needed. Use a context manager around \`yield\` to release resources explicitly.

---

## 1. How FastAPI's Dependency Injection Works

FastAPI analyzes dependency declarations when registering routes. For each request it resolves the resulting graph:
1. FastAPI resolves leaf dependencies first (e.g., \`get_settings\`, \`get_db\`, \`extract_bearer_token\`).
2. Within a **single request**, FastAPI **caches** the return value of each dependency by default (\`use_cache=True\`). If two sub-dependencies both ask for \`get_db\`, they share the exact same database session!
3. With a yield dependency, setup precedes the handler. By default in current FastAPI, cleanup runs after the response is sent. On versions supporting \`scope="function"\`, that option runs cleanup before sending. Commit writes before returning success so failures can affect the response.

### Yield dependency and typed alias

Combine these snippets in one module. Set \`DATABASE_URL\` to an async PostgreSQL URL and provide \`JWT_SECRET\` in the environment. The lifespan function creates a session factory once per worker. The dependency opens a separate session per request.

\`\`\`python
from collections.abc import AsyncIterator
from typing import Annotated
from fastapi import Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

async def get_db(request: Request) -> AsyncIterator[AsyncSession]:
    async with request.app.state.sessions() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise



# Reusable type alias keeps route signatures clean
DBSession = Annotated[AsyncSession, Depends(get_db)]

class Pagination:
    def __init__(self, limit: int = 20, offset: int = 0):
        self.limit = min(max(limit, 1), 100)
        self.offset = max(offset, 0)

PageParams = Annotated[Pagination, Depends()]
\`\`\`

---

## 2. Lifespan Events (Replacing Deprecated \`@app.on_event\`)

Reuse expensive resources when their libraries support sharing. FastAPI recommends a lifespan context manager for paired startup and shutdown work. Each process has its own pool. Install \`httpx\`, \`sqlalchemy[asyncio]\`, \`asyncpg\` and \`pydantic-settings\` for these examples.

\`\`\`python
from contextlib import asynccontextmanager
import httpx
from fastapi import FastAPI, Request
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: allocate shared pools once per worker process
    settings = get_settings()
    engine = create_async_engine(settings.database_url, pool_size=10, max_overflow=5)
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            app.state.http_client = client
            app.state.sessions = async_sessionmaker(engine, expire_on_commit=False)
            yield
    finally:
        await engine.dispose()


app = FastAPI(lifespan=lifespan)

def get_http_client(request: Request) -> httpx.AsyncClient:
    return request.app.state.http_client
\`\`\`

---

## 3. Typed Configuration with \`pydantic-settings\`

Call \`get_settings()\` at startup to validate declared fields. A cached settings object is reused within that process. Missing required values cause a validation error.

\`\`\`python
from functools import lru_cache
from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = "development"
    database_url: str = Field(repr=False, min_length=1)
    redis_url: str = "redis://localhost:6379/0"
    jwt_secret: SecretStr = Field(min_length=32)
    access_token_minutes: int = 15

@lru_cache
def get_settings() -> Settings:
    return Settings()
\`\`\`

\`SecretStr\` masks ordinary string representations. Raw values, validation input and connection URLs can still appear in logs. Redact sensitive data and use a securely generated key. A length check alone cannot establish randomness.

---

## 4. Production Layered Architecture (Domain-Driven Structure)

Avoid dumping all routes, SQL queries, and schemas into a single \`main.py\`. Organize large FastAPI backends by **domain feature** with strict layer boundaries:

\`\`\`text
app/
├── main.py                  # FastAPI() factory, lifespan, middleware, exception handlers
├── core/
│   ├── config.py            # pydantic-settings
│   ├── security.py          # JWT, Argon2 hashing, RBAC dependencies
│   └── logging.py           # structlog / JSON logging + request_id context
├── db/
│   ├── session.py           # AsyncEngine, async_sessionmaker, get_db
│   └── base.py              # SQLAlchemy DeclarativeBase
├── modules/
│   ├── users/
│   │   ├── router.py        # HTTP layer only (status codes, parsing, Depends)
│   │   ├── schemas.py       # Pydantic request/response DTOs
│   │   ├── service.py       # Business rules & transaction boundaries
│   │   ├── repository.py    # Pure SQLAlchemy queries
│   │   └── models.py        # ORM table definitions
│   └── orders/
│       └── ...
└── tests/
\`\`\`

| Layer | Allowed To Know | Forbidden |
| --- | --- | --- |
| **Router** | HTTP, FastAPI \`Depends\`, Pydantic schemas, Service | Raw SQL, ORM internals |
| **Service** | Domain rules, Repository interfaces, Transactions | \`fastapi.Request\`, HTTP status codes |
| **Repository** | SQLAlchemy / SQL queries, ORM models | HTTP concepts, password hashing |

**Why this separation pays off:** You can unit-test business rules in \`service.py\` without spinning up HTTP, swap repositories in tests via \`app.dependency_overrides\`, and reuse the exact same service from a Celery/ARQ background worker or CLI!

---

## 5. Interview & Revision Q&As

:::qa
**Q: What happens if a route handler raises an HTTPException inside a yield dependency?**
The exception is raised at the suspended yield. The example rolls back, re-raises and lets the session context manager close the session. Avoid sharing one AsyncSession between concurrent tasks.
:::

:::qa
**Q: When would you set \`Depends(fn, use_cache=False)\`?**
Use this when a particular injection should call the dependency again, for example to sample a new timestamp. Nested dependencies can still be cached. A separate transaction needs a separate transaction boundary and an appropriate session.
:::
`
    },
    {
      id: "fastapi-03-async-sqlalchemy-alembic",
      order: 3,
      short: "Async, SQLAlchemy & Alembic",
      title: "Async Concurrency Internals, SQLAlchemy 2.0 Async, Connection Pooling & Alembic",
      level: "Intermediate",
      readMin: 22,
      sources: [
        { label: "FastAPI Async", url: "https://fastapi.tiangolo.com/async/" },
        { label: "SQLAlchemy 2.0 AsyncIO", url: "https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html" },
        { label: "Alembic Migrations", url: "https://alembic.sqlalchemy.org/en/latest/" }
      ],
      summary: "Master FastAPI's event loop vs threadpool (async def vs def), preventing event-loop starvation, SQLAlchemy 2.0 AsyncSession, N+1 query elimination, connection pool sizing, and zero-downtime Alembic migrations.",
      markdown: `# Async Concurrency, SQLAlchemy 2.0 Async & Alembic Migrations

> [!NOTE]
> **Beginner Mental Model:** An \`asyncio\` event loop is a single master chess player playing 500 games simultaneously. Whenever a game waits for the opponent (a network or DB query), the player instantly steps to the next board (\`await\`). If one game forces the player to sit and stare at a wall for 3 seconds (a blocking sync call inside \`async def\`), **all 499 other games freeze!**

---

## 1. \`async def\` vs. \`def\` in FastAPI (The #1 Production Footgun)

FastAPI handles route functions in two completely different ways:

| Route Signature | Where FastAPI Runs It | When to Use |
| --- | --- | --- |
| \`async def route():\` | Directly on the main **asyncio event loop** | Pure non-blocking I/O (\`asyncpg\`, \`httpx.AsyncClient\`, \`redis.asyncio\`) |
| \`def route()\` | AnyIO worker thread | Blocking I/O. The default shared limiter has 40 tokens. Calls beyond the limit may wait. |

### Wrong vs. Right: Blocking the Event Loop

\`\`\`python
# Assume app, httpx, Depends and get_http_client from the preceding lesson.
# This blocking call stalls other tasks on the same event loop.
@app.get("/bad")
async def bad_endpoint():
    import requests
    return requests.get("https://api.example.com/slow", timeout=5).json()  # Still blocking

# RIGHT Option A: Use truly async libraries with await
@app.get("/good-async")
async def good_async(client: httpx.AsyncClient = Depends(get_http_client)):
    resp = await client.get("https://api.example.com/slow")
    resp.raise_for_status()
    return resp.json()

# RIGHT Option B: If library is sync-only, use regular def (runs in threadpool)
@app.get("/good-sync")
def good_sync():
    import requests
    return requests.get("https://api.example.com/slow", timeout=5).json()
\`\`\`

> [!WARNING]
> On a GIL-enabled CPython build, pure Python CPU work typically benefits from processes for parallelism. Native libraries may release the GIL. Measure the workload and bound concurrency to protect the event loop and memory.

---

## 2. SQLAlchemy 2.0 Async Setup & Connection Pooling

This standalone setup uses PostgreSQL and \`asyncpg\`. Supply a \`postgresql+asyncpg://\` URL in the environment. If you use the previous lifespan example, reuse its engine and session factory. Dispose standalone engines when finished.

\`\`\`python
import os
from sqlalchemy import ForeignKey, String, select
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, selectinload

engine = create_async_engine(
    os.environ["DATABASE_URL"],
    pool_size=10,          # Retained connections are opened on demand
    max_overflow=5,        # Burst connections above pool_size
    pool_timeout=30,       # fail fast if pool exhausted for 30s
    pool_pre_ping=True,    # validate stale connections before checkout
    pool_recycle=1800,     # Replace over-age connections on checkout
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,  # Retain already loaded attributes on commit.
)

class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    orders: Mapped[list["Order"]] = relationship(back_populates="user")

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    total_cents: Mapped[int]
    user: Mapped["User"] = relationship(back_populates="orders")
\`\`\`

### Connection Pool Math (Senior Engineering Rule)
If PostgreSQL has \`max_connections = 200\`, and you run **4 Gunicorn/Uvicorn workers** across **3 container replicas** (12 workers total):
- \`12 × (10 + 5) = 180\` simultaneous checkouts at the configured ceiling. Of 200 slots, 20 remain before reserved slots and other users. Include additional workers during rolling updates.
- At 20 replicas with four workers each, the same ceiling becomes 1,200. Recalculate pool sizes, bound concurrency and assess whether transaction pooling supports your session features.

---

## 3. Killing the N+1 Query Problem in Async SQLAlchemy

Accessing an unloaded relationship can trigger unexpected I/O and raise MissingGreenlet. Request the needed relationship up front. This excerpt takes an AsyncSession and the mapped User class with an orders relationship. Call it from an async endpoint.

\`\`\`python
from sqlalchemy import select
from sqlalchemy.orm import selectinload

async def users_with_orders(session, User):
    stmt = select(User).options(selectinload(User.orders)).order_by(User.id).limit(50)
    result = await session.execute(stmt)
    return result.scalars().all()
\`\`\`

- Use \`selectinload()\` for **one-to-many** collections (avoids giant Cartesian product rows).
- Use \`joinedload()\` for **many-to-one** / **one-to-one** relations (single SQL \`LEFT OUTER JOIN\`).

---

## 4. Planning low-disruption Alembic migrations

\`create_all()\` can create missing tables. For changes to an existing schema, prepare and review a versioned migration.

1. Generate migration: \`alembic revision --autogenerate -m "add_orders_status"\`
2. Review generated operations. Renames may look like a drop and an addition. Check constraints and indexes against your dialect and write data backfills explicitly.
3. Add a nullable column, update writers, backfill in measured batches and retire old writers. For PostgreSQL, add \`CHECK (status IS NOT NULL) NOT VALID\`, validate the named constraint, then \`ALTER COLUMN status SET NOT NULL\`. Remove obsolete columns only after old readers are gone. Rehearse lock waits and rollback.
4. For a busy PostgreSQL table consider \`CREATE INDEX CONCURRENTLY\` outside a transaction block. Alembic’s \`autocommit_block()\` commits preceding work. Isolate this step and check for an invalid index after failure.

---

## 5. Interview & Revision Q&As

:::qa
**Q. Why is expire_on_commit=False common in async sessions?**
By default a commit expires persistent state. Reading an expired attribute can trigger implicit I/O and raise MissingGreenlet outside an appropriate async context. Disabling expiration keeps loaded values available, but they can become stale. Use await session.refresh(user) for a fresh read and plan relationship loading separately.
:::

:::qa
**Q: When does \`asyncpg\` outperform \`psycopg2\`—and when does it not?**
An async driver allows other tasks to run during database waits. It cannot fix slow query plans or exhausted connections. Compare throughput, tail latency and CPU with the same queries, pool limits, data and concurrency.
:::
`
    },
    {
      id: "fastapi-04-auth-security-middleware",
      order: 4,
      short: "Auth, JWT, RBAC & Security",
      title: "Authentication, JWT, Refresh Tokens, RBAC, Middleware & Production API Security",
      level: "Advanced",
      readMin: 22,
      sources: [
        { label: "FastAPI Security", url: "https://fastapi.tiangolo.com/tutorial/security/" },
        { label: "OWASP Authorization", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" }
      ],
      summary: "Implement battle-tested FastAPI security: Argon2 password hashing, short-lived JWT access tokens + rotating refresh tokens, RBAC/scope dependencies, pure ASGI middleware, CORS, rate limiting, and OWASP API defenses.",
      markdown: `# Authentication, JWT, RBAC, Middleware & Production API Security

> [!NOTE]
> **Beginner Mental Model:** **Authentication (AuthN)** is the airport passport check proving *who you are* (\`401 Unauthorized\`). **Authorization (AuthZ)** is the boarding pass proving *which gate and seat you may enter* (\`403 Forbidden\`). Never confuse the two—and never trust a client-supplied \`user_id\` in the request body!

---

## 1. Password Hashing: Argon2id Over Legacy Schemes

Use a password hashing library with a memory-hard scheme such as Argon2id. Install \`pwdlib[argon2]\`. Store the encoded result and use the library to verify it. Never log the submitted password.

\`\`\`python
from pwdlib import PasswordHash

password_hasher = PasswordHash.recommended()  # Argon2id with safe defaults

def hash_password(plain: str) -> str:
    return password_hasher.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:
    return password_hasher.verify(plain, hashed)
\`\`\`

> [!TIP]
> Measure CPU, memory and latency on the deployment hardware. Use a bounded worker pool for verification, rate-limit attempts and keep blocking work off the event loop.

---

## 2. Stateless JWT Access Tokens + Stateful Refresh Token Rotation

A purely stateless verifier can continue accepting a signed token until expiry after a user signs out. Plan how to revoke access, handle role changes and expire sessions.

**One example policy.** The durations below are illustrative. The code covers access tokens only. Browser cookie flows also need CSRF defenses and careful cookie scoping.
- **Access Token (JWT):** Short-lived (**5–15 minutes**), signed with \`HS256\` (single service) or \`RS256\`/\`EdDSA\` (microservices verifying with public key). Verified statelessly on every API call.
- **Refresh Token (Opaque random 256-bit string):** Long-lived (**7–30 days**), stored **hashed** (SHA-256) in PostgreSQL/Redis, delivered in an \`HttpOnly; Secure; SameSite=Lax\` cookie.
- **Rotation & Reuse Detection:** Every time a refresh token is used, mark it consumed and issue a new pair. If an already-used refresh token appears again, **revoke the entire token family** and investigate possible replay or concurrent client retries.

Use \`Settings\` and \`get_settings\` from the preceding configuration lesson, install \`PyJWT\` and import your FastAPI \`app\`. This example reads an existing bearer token for one issuer and service. Use a dedicated random signing key of at least 32 bytes for HS256. Pin expected issuer and audience when integrating with identity providers. Signing protects integrity. Claims remain readable.
\`\`\`python
from datetime import datetime, timedelta, timezone
from typing import Annotated
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

bearer = HTTPBearer(auto_error=False)

def create_access_token(user_id: str, roles: list[str], secret: str, minutes: int = 15) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": user_id,
        "roles": roles,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(minutes=minutes)).timestamp()),
        "type": "access",
    }
    return jwt.encode(payload, secret, algorithm="HS256")

async def get_current_user(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
                           settings: Annotated[Settings, Depends(get_settings)]) -> dict:
    try:
        if credentials is None:
            raise ValueError("Bearer token required")
        token = credentials.credentials
        claims = jwt.decode(
            token, settings.jwt_secret.get_secret_value(), algorithms=["HS256"],
            options={"require": ["sub", "exp", "iat", "type", "roles"]},
        )
        if not isinstance(claims["sub"], str) or not claims["sub"].strip():
            raise ValueError("Missing subject")
        if type(claims["exp"]) is not int or type(claims["iat"]) is not int:
            raise ValueError("Expected integer timestamps")
        if claims["exp"] <= claims["iat"]:
            raise ValueError("Invalid lifetime")
        if not isinstance(claims["roles"], list) or not all(isinstance(r, str) for r in claims["roles"]):
            raise ValueError("Invalid roles")
        if claims.get("type") != "access":
            raise ValueError("Invalid token type")
        return {"user_id": claims["sub"], "roles": claims.get("roles", [])}
    except (jwt.PyJWTError, ValueError, TypeError, KeyError, OverflowError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
\`\`\`

---

## 3. Composable RBAC & Object-Level Authorization (Preventing BOLA/IDOR)

Use a dependency factory for **Role-Based Access Control (RBAC)**:

\`\`\`python
def require_roles(*allowed: str):
    async def checker(user: Annotated[dict, Depends(get_current_user)]) -> dict:
        if not set(allowed).intersection(user["roles"]):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Insufficient permissions")
        return user
    return checker

@app.delete("/v1/admin/users/{target_id}")
async def delete_user(target_id: str, admin: Annotated[dict, Depends(require_roles("admin"))]):
    # Only the role guard is demonstrated. No deletion is implemented.
    raise HTTPException(status_code=501, detail="Demo only")
\`\`\`

For each order lookup, check the caller’s permission for that order and tenant. An owner-only query can constrain both order ID and owner ID. Any admin exception needs explicit authorization and scope. [OWASP object-level authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)

---

## 4. Middleware: Pure ASGI vs. \`BaseHTTPMiddleware\`

| Style | Pros | Caveats |
| --- | --- | --- |
| \`@app.middleware("http")\` | Simple HTTP hooks | BaseHTTPMiddleware limits upward propagation of context variables. Reading an entire body can introduce buffering. |
| Pure ASGI middleware | Can handle HTTP and WebSocket events | Explicitly forward unhandled scopes. Buffering and cost depend on implementation. |

### Security Checklist for Production FastAPI
1. **CORS.** Configure explicit allowed origins, methods and headers for credentialed browser requests. Enforce access control server-side for every client.
2. **Rate Limiting:** Protect \`/login\`, \`/reset-password\`, and expensive AI endpoints using Redis sliding-window or token-bucket limiters (e.g., \`slowapi\` or custom Redis Lua script returning \`429 Too Many Requests\` + \`Retry-After\`).
3. **Security Headers:** Add \`X-Content-Type-Options: nosniff\`, \`X-Frame-Options: DENY\`, and \`Strict-Transport-Security\` (HSTS) at your reverse proxy or ASGI middleware.
4. **Trusted Hosts & Proxy Headers:** Behind Nginx/ALB/Cloudflare, run Uvicorn with \`--proxy-headers --forwarded-allow-ips\` scoped to your load balancer CIDR—never trust spoofable \`X-Forwarded-For\` headers from the public internet.

---

## 5. Interview & Revision Q&As

:::qa
**Q: Why must you pass an explicit \`algorithms=["HS256"]\` list to \`jwt.decode()\`?**
Set the allowed algorithms in trusted server configuration, consistent with the key type and issuer. PyJWT normally requires an explicit allowed list for verification with a raw key. Never derive that policy from an unverified token header. See [PyJWT decoding](https://pyjwt.readthedocs.io/en/stable/api.html).
:::

:::qa
**Q: What is the difference between HTTP 401 and 403?**
401 indicates missing or invalid authentication credentials and requires a suitable \`WWW-Authenticate\` challenge. 403 means the server understood and refuses the request. An authenticated caller lacking a required role is one example.
:::
`
    },
    {
      id: "fastapi-05-background-queues-websockets-caching",
      order: 5,
      short: "Queues, SSE, WS & Caching",
      title: "Background Tasks vs. Task Queues, Streaming/SSE, WebSockets, Redis Caching & Idempotency",
      level: "Advanced",
      readMin: 20,
      sources: [
        { label: "FastAPI Background Tasks", url: "https://fastapi.tiangolo.com/tutorial/background-tasks/" },
        { label: "FastAPI WebSockets", url: "https://fastapi.tiangolo.com/advanced/websockets/" },
        { label: "HTTP Semantics", url: "https://www.rfc-editor.org/rfc/rfc9110.html" }
      ],
      summary: "Know when to use FastAPI BackgroundTasks vs durable Celery/ARQ workers, stream LLM tokens with StreamingResponse/SSE, scale WebSockets across workers with Redis Pub/Sub, and implement cache-aside + idempotency keys.",
      markdown: `# Background Tasks, Task Queues, Streaming/SSE, WebSockets & Redis Caching

> [!NOTE]
> A background task runs in the API process after an HTTP response. For recoverable work, use a worker system such as Celery with a broker such as RabbitMQ. Reliability depends on persistence, acknowledgements, retries and how duplicates are handled.

---

## 1. \`BackgroundTasks\` vs. Durable Task Queues (Celery / ARQ)

| Feature | FastAPI \`BackgroundTasks\` | Durable Queue (Celery / ARQ / Dramatiq) |
| --- | --- | --- |
| **Runs in** | Same API worker process | Separate worker processes/containers |
| **Survives crash or deploy?** | Pending work may be lost | Depends on broker persistence, acknowledgement timing and worker recovery |
| **Retries and dead letters** | Implement explicitly | Configure retry policies and dead-letter handling for the selected worker and broker |
| **Best for** | Short, noncritical follow-up work | Recoverable, idempotent tasks such as email delivery and document processing |

\`\`\`python
from fastapi import BackgroundTasks, FastAPI

app = FastAPI()

def record_demo_event(action: str) -> None:
    print(action)  # Noncritical demo telemetry only

@app.post("/v1/demo", status_code=202)
async def demo(bg: BackgroundTasks):
    # Fast, non-critical work after response is sent
    bg.add_task(record_demo_event, "demo_requested")
    return {"status": "accepted"}
\`\`\`

---

## 2. Streaming Responses & Server-Sent Events (SSE)

For **LLM token streaming**, large CSV exports, or live progress feeds, buffering the entire payload in RAM spikes memory and ruins Time-to-First-Token (TTFT). Use \`StreamingResponse\` with an async generator:

\`\`\`python
import asyncio, json
from collections.abc import AsyncIterator
from fastapi.responses import StreamingResponse

async def token_stream() -> AsyncIterator[str]:
    for idx, word in enumerate(["FastAPI", "streams", "tokens", "live!"]):
        await asyncio.sleep(0.05)  # simulated LLM token yield
        yield f"id: {idx}\\ndata: {json.dumps({'token': word})}\\n\\n"
    yield "event: done\\ndata: {}\\n\\n"

@app.get("/v1/chat/stream")
async def stream_chat():
    return StreamingResponse(
        token_stream(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
\`\`\`

> [!TIP]
> Test streaming through your proxy. Nginx can honor \`X-Accel-Buffering: no\` unless configured to ignore it. Close the browser EventSource on the custom \`done\` event to avoid reconnecting after the stream ends.

---

## 3. WebSockets & Multi-Worker Scaling

A WebSocket can carry messages in both directions. Each worker knows its own connections. To reach a user connected elsewhere, send the message through a shared broker and let the receiving worker deliver it.

\`\`\`mermaid
flowchart LR
    A["Client A"] <-->|WS| W1["FastAPI Pod 1"]
    B["Client B"] <-->|WS| W2["FastAPI Pod 2"]
    W1 <-->|PUBLISH / SUBSCRIBE| R["Redis Pub/Sub (Backplane)"]
    W2 <-->|PUBLISH / SUBSCRIBE| R
\`\`\`

Always:
1. For private connections authenticate during the handshake, validate browser origins, authorize each subscription and avoid exposing credentials in URLs.
2. Handle \`WebSocketDisconnect\` in \`try / except / finally\` to remove stale connections and avoid memory leaks.
3. Redis Pub/Sub delivers at most once. Disconnected subscribers miss events. If clients need replay, use durable storage with message IDs and a resume protocol.

---

## 4. Redis Cache-Aside & Idempotency Keys

### Cache-Aside Pattern with TTL + Stampede Protection
1. Authorize the request, then look up a tenant- and user-scoped cache key. Measure latency including the network.
2. On miss, query PostgreSQL, store JSON in Redis with a **TTL + random jitter** (e.g., \`300 + random.randint(0, 60)\`) to reduce simultaneous expirations across many keys (**cache stampede**).
3. Invalidate after a committed change. Jitter spreads expiration across keys. To reduce simultaneous reloads of one hot key, coalesce concurrent requests for that key.

### Idempotency Keys for Safe Retries (Payments & Orders)
Networks fail after the server commits a payment but before the client receives \`200 OK\`. If the client retries \`POST /v1/charges\`, you must **not** charge the card twice!
- Require header \`Idempotency-Key: <uuid>\` on non-idempotent \`POST\` mutations.
- Reserve a unique \`(caller, operation, key)\` and bind it to a request fingerprint. Commit the business change and saved outcome atomically for local writes. A Redis lock alone cannot make a separate payment atomic.
- Replay completed matching requests, reject changed payloads and define a retry policy for in-flight requests. For an external charge, reuse a stable provider idempotency key and reconcile ambiguous outcomes.

---

## 5. Interview & Revision Q&As

:::qa
**Q: Why can you not use FastAPI's \`BackgroundTasks\` with WebSockets?**
\`BackgroundTasks\` normally runs when an HTTP response completes. A WebSocket handler lacks that trigger. Manage connection tasks explicitly, cancel and await them on disconnect, and send durable work to a queue.
:::

:::qa
**Q: When should you choose SSE over WebSockets?**
SSE is useful for server-to-browser events over HTTP/1.1 or HTTP/2. Native EventSource reconnects automatically and supports a credentials option but lacks arbitrary header configuration. Use a compatible authentication method or a streaming fetch client. WebSockets support two-way messaging.
:::
`
    },
    {
      id: "fastapi-06-testing-observability-production",
      order: 6,
      short: "Testing, OTel & Production",
      title: "Testing FastAPI (Pytest + HTTPX), Structured Logging, OpenTelemetry & Production Deployment",
      level: "Production",
      readMin: 22,
      sources: [
        { label: "FastAPI Testing", url: "https://fastapi.tiangolo.com/tutorial/testing/" },
        { label: "FastAPI Deployment", url: "https://fastapi.tiangolo.com/deployment/" },
        { label: "OpenTelemetry Signals", url: "https://opentelemetry.io/docs/concepts/signals/" }
      ],
      summary: "Ship reliable FastAPI services to production: async integration tests with pytest + httpx.AsyncClient + dependency_overrides, transactional DB rollback fixtures, JSON logging, OpenTelemetry traces/metrics, Gunicorn/Uvicorn worker tuning, and multi-stage Dockerfiles.",
      markdown: `# Testing, Observability & Production Deployment for FastAPI

> [!NOTE]
> Tests check expected behavior, telemetry helps diagnose failures, and deployment controls limit disruption. Practice all three by introducing a slow dependency in a test environment and observing requests during a restart.

---

## 1. Fast, Isolated Testing with \`pytest\`, \`httpx\` & \`dependency_overrides\`

FastAPI's Dependency Injection shines in testing: you can replace \`get_db\` or \`get_current_user\` cleanly without monkey-patching globals.

### Async integration test with an isolated database fixture

This excerpt assumes a database-backed app whose routes depend on \`get_db\`. The first lesson’s dictionary bypasses this override. Supply a \`db_session\` fixture bound to an external transaction on a dedicated test database. Use \`join_transaction_mode="create_savepoint"\` with reliable savepoint support and roll back the outer transaction in fixture teardown. Configure lifespan resources for testing too. Install \`asgi-lifespan\` because HTTPX transport alone skips startup and shutdown.

\`\`\`python
import pytest
from asgi_lifespan import LifespanManager
from httpx import ASGITransport, AsyncClient
from app.main import app
from app.db.session import get_db

@pytest.fixture
def anyio_backend():
    return "asyncio"

@pytest.fixture
async def client(db_session):
    # Override DB dependency to use an isolated test transaction that rolls back after each test
    async def override_get_db():
        yield db_session

    previous = app.dependency_overrides.copy()
    app.dependency_overrides[get_db] = override_get_db
    try:
        async with LifespanManager(app) as manager:
            transport = ASGITransport(app=manager.app)
            async with AsyncClient(transport=transport, base_url="http://test") as ac:
                yield ac
    finally:
        app.dependency_overrides.clear()
        app.dependency_overrides.update(previous)

@pytest.mark.anyio
async def test_create_and_fetch_user(client: AsyncClient):
    res = await client.post("/v1/users", json={
        "email": "ada@example.com", "full_name": "Ada Lovelace", "age": 28, "password": "strong-password-123"
    })
    assert res.status_code == 201
    body = res.json()
    assert "password" not in body and "password_hash" not in body

    fetched = await client.get(f"/v1/users/{body['id']}")
    assert fetched.status_code == 200
    assert fetched.json()["email"] == "ada@example.com"
\`\`\`

**Testing Pyramid for FastAPI:**
1. **Unit tests (fast, ms):** Pure domain logic in \`service.py\`, Pydantic validators, token helpers.
2. **Integration tests (real Postgres via Docker/Testcontainers):** Full router → service → SQLAlchemy query → constraint checks, rolled back per test.
3. **Contract / Smoke tests:** Validate generated \`/openapi.json\` has no breaking schema changes.

---

## 2. Observability: The 3 Pillars (Logs, Metrics, Traces)

1. **Structured logs.** Attach a request ID, reset context on exit and redact secrets. Propagate correlation identifiers explicitly across queues and service boundaries.
2. **Metrics.** Track request rate, errors and duration by bounded route template. Record duration histograms and estimate p50, p95 and p99 from them. Avoid user IDs as labels.
3. **Tracing.** Instrument FastAPI for HTTP spans. Configure separate instrumentation for HTTPX, SQLAlchemy and Redis as needed. Trace context links operations. Add custom spans for business logic, and check sampling before interpreting missing data.

---

## 3. Health Checks: Liveness vs. Readiness

| Endpoint | What It Checks | Failure Action (Kubernetes / LB) |
| --- | --- | --- |
| \`GET /health/live\` | Process responds without consulting shared services | Restart the container after the configured failure threshold |
| \`GET /health/ready\` | Check dependencies essential to serving requests | A pod marked unready normally stops receiving new Service traffic. Readiness alone does not cause a restart. |

> [!WARNING]
> A shared database outage can cause many unnecessary restarts if liveness depends on it. Probe thresholds govern when restarts happen. Test readiness behavior under partial outages as well.

---

## 4. Process Model, Worker Tuning & Production Dockerfile

One Uvicorn worker typically runs one event loop. On GIL-enabled CPython only one thread per interpreter normally executes Python bytecode at a time. Native libraries may use additional cores. Budget memory and database connections per worker.
- **In Kubernetes / Containers (1 container = 1 process):** Run \`uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1\` (or \`fastapi run\`) and scale horizontally with container replicas, OR run \`--workers 2..4\` matching container CPU limits.
- **On a multi-core host** try \`uvicorn app.main:app --workers 4\` and tune the count against memory and load. For Gunicorn, install uvicorn-worker and use \`gunicorn app.main:app -k uvicorn_worker.UvicornWorker -w 4\`. The older uvicorn.workers module is deprecated. See [Uvicorn deployment](https://uvicorn.dev/deployment/).

### Multi-stage Dockerfile

Assume an importable \`app/\` directory, Python 3.12, a matching uv lockfile and Uvicorn in runtime dependencies. Keep the virtual environment at \`/app/.venv\` in both stages because console scripts can embed absolute interpreter paths. Pin tool and image versions for reproducible releases.

\`\`\`dockerfile
FROM python:3.12-slim AS builder
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN pip install --no-cache-dir uv && uv sync --frozen --no-dev --no-install-project

FROM python:3.12-slim AS runtime
WORKDIR /app
RUN useradd --create-home --uid 10001 appuser
COPY --from=builder /app/.venv /app/.venv
COPY app/ ./app/
ENV PATH="/app/.venv/bin:$PATH" PYTHONUNBUFFERED=1
USER appuser
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--proxy-headers"]
\`\`\`

---

## 5. Interview & Revision Q&As

:::qa
**Q: Why should Prometheus metrics label routes by template (\`/users/{id}\`) instead of raw \`request.url.path\`?**
Distinct IDs can create a separate series per user. After routing, read \`getattr(request.scope.get("route"), "path", "unmatched")\` and keep the fallback bounded. Group unmatched requests together.
:::

:::qa
**Q. How can you reduce disruption during a rolling update?**
Keep spare ready capacity, wait for replacements to become ready and allow time for routing changes to propagate. Drain in-flight requests within the termination grace period. Keep schema changes compatible with both versions and test under load. Probes alone cannot guarantee uninterrupted service.
:::
`
    }
  ]
});
