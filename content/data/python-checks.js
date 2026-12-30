window.pythonChecks = String.raw`
import asyncio
def _rejects(verify, fn):
    try:
        verify(fn)
    except AssertionError:
        return True
    return False

def _scope(temporary, config, fail):
    before = config.copy()
    try:
        with temporary(config, "x", 42) as inside:
            if inside is not config or config.get("x") != 42:
                return False
            if fail:
                raise ArithmeticError
    except ArithmeticError:
        return fail and config == before
    return not fail and config == before

async def _double(n):
    await asyncio.sleep(0)
    return n * 2

async def _peak(fn, size):
    active = peak = 0
    async def fetch(key):
        nonlocal active, peak
        active += 1
        peak = max(active, peak)
        await asyncio.sleep(0)
        active -= 1
        return key
    keys = list(map(str,range(size)))
    result = await fn(keys, fetch)
    return peak if result == keys else -1

async def _invalid(fn):
    try:
        await fn(["x"], _double, 0)
    except ValueError:
        return True
    return False

async def _attempts(fn, failures, kind, budget=3):
    count = 0
    async def fetch():
        nonlocal count
        count += 1
        if count <= failures:
            raise kind
        return "ok"
    try:
        return await fn(fetch, budget), count
    except Exception as e:
        return type(e).__name__, count

async def _batch_case(fn):
    calls = {}
    async def fetch(key):
        calls[key] = calls.get(key, 0) + 1
        if key == "b" or (key == "a" and calls[key] == 1):
            raise TimeoutError
        return key.upper()
    result = await fn(["a","b","c","a"], fetch)
    return result == ["A",None,"C","A"] and calls == {"a":2,"b":2,"c":1}

async def _propagates(fn):
    async def fetch(key):
        raise TypeError
    try:
        await fn(["x"], fetch)
    except TypeError:
        return True
    return False
`;
