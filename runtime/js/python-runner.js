window.PythonRunner = (() => {
  const source = document.currentScript.src;
  const scripts = new Map();
  let active;
  function load(src) {
    if (!scripts.has(src)) scripts.set(src, new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=new URL(src,source).href;
      script.onload=resolve;
      script.onerror=()=>{scripts.delete(src);reject(Error('Cannot load '+src+'. Check your local installation.'))};
      document.head.append(script);
    }));
    return scripts.get(src);
  }
  function execute() {
    self.onmessage=async ({data:{code,tests,helpers,sqlite}})=>{
      try {
        const py=await loadPyodide({indexURL:'https://offline.invalid/',stdin:()=>null});
        if(sqlite){
          Object.assign(bundled,sqlite);
          await py.loadPackage("sqlite3");
        }
        py.globals.set('_source',code);
        py.globals.set('_helpers',helpers);
        py.globals.set('_tests',tests);
        const report=await py.runPythonAsync(String.raw`
import contextlib, io, json, traceback, sys, reprlib
from pyodide.code import eval_code_async
class Output(io.StringIO):
    def write(self, text):
        if self.tell()+len(text)>12000:
            raise ValueError("Too much output. Check your loops.")
        return super().write(text)
async def check():
    env={"__name__":"__main__"}
    out=Output()
    results=[]
    steps=[]
    def record(frame, event, arg):
        if frame.f_code.co_filename != "lesson.py" or len(steps) >= 100:
            return None
        if event in ("line","return"):
            values = {name:reprlib.repr(value) for name,value in list(frame.f_locals.items())[:25]
                      if not name.startswith("_") and type(value) in (int,str,bool,float,list,tuple,dict,set,type(None))}
            steps.append([frame.f_lineno,event,values,out.getvalue()[:300]])
        return record
    error=""
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            if not _tests:
                sys.settrace(record)
            try:
                await eval_code_async(_source,globals=env,filename="lesson.py")
            finally:
                sys.settrace(None)
            env["_output"]=out.getvalue()
            exec(_helpers,env)
            for test in _tests.splitlines():
                try:
                    ok=bool(await eval_code_async(test,globals=env))
                    results.append([test,ok,""])
                except Exception as exc:
                    results.append([test,False,f"{type(exc).__name__}: {exc}"])
    except BaseException as exc:
        lines=[f"Line {f.lineno}: {f.name}" for f in traceback.extract_tb(exc.__traceback__) if f.filename=="lesson.py"]
        error="\n".join(lines+traceback.format_exception_only(type(exc),exc))
    return json.dumps(dict(output=out.getvalue(),results=results,error=error,steps=steps))
await check()
`);
        self.postMessage(JSON.parse(report));
      } catch(e){ self.postMessage({error:String(e)}) }
    };
  }
  function stop(){active?.()}
  function run(code,tests='') {
    stop();
    return new Promise((resolve)=>{
      let worker,url;
      const finish=data=>{
        if(active!==cancel)return;
        clearTimeout(timer);
        active=null;
        worker?.terminate();
        if(url)URL.revokeObjectURL(url);
        resolve(data);
      };
      const cancel=()=>finish({error:'Stopped.'});
      active=cancel;
      const timer=setTimeout(()=>finish({error:'Time limit reached. Check for an endless loop.'}),20000);
      const sql=(code+tests).includes('sqlite3');
      Promise.all([load('./python-runtime.js'),sql && load('./sqlite-runtime.js')]).then(()=>{
        if(active!==cancel)return;
        url=URL.createObjectURL(new Blob([window.pythonRuntime,'\n(',execute.toString(),')()'],{type:'text/javascript'}));
        worker=new Worker(url);
        worker.onerror=e=>finish({error:e.message||'Python failed to start.'});
        worker.onmessage=e=>finish(e.data);
        worker.postMessage({code,tests,helpers:window.pythonChecks,sqlite:sql?window.sqliteWheel:null});
      }).catch(e=>finish({error:String(e)}));
    });
  }
  return {run,stop};
})();
