// Build downloads directly from the same examples displayed in the lesson.
window.CourseNotebook = (() => {
  function build(course) {
    const md=source=>({cell_type:'markdown',metadata:{},source});
    const code=source=>({cell_type:'code',metadata:{},execution_count:null,outputs:[],source});
    const cells=[md(`# ${course.name}\n\n${course.summary}\n\nUse a Python 3 kernel with ${course.packages} installed. Each example can run independently. Try the question below each cell, then return to Tech Hub for graded practice.\n\n[Official documentation](${course.docs})`)];
    for(const [i,l] of course.lessons.entries()){
      cells.push(md(`## ${l.level} · ${i+1}. ${l.title}\n\n${l.goal}\n\n${l.intro}\n\n${l.depth.terms.map(([term,meaning])=>"**"+term+"** · "+meaning).join("\n\n")}\n\n**Step by step** · ${l.depth.guide}\n\n${l.mechanism}\n\n**Worked case** · ${VisualLessons.items.get(l.id).caseStudy}\n\n**Watch for this** · ${VisualLessons.items.get(l.id).pitfall}`),
        ...(l.lineNotes?[md('### Python walkthrough\n\n'+l.example.split('\n').map((line,i)=>'`'+line+'` — '+l.lineNotes[i]).join('\n\n')+'\n\n'+l.trace)]:[]),
        ...(window.LessonArticles?.[l.id]?[md(window.LessonArticles[l.id])]:[]),
        code(l.native),md('**Try it** · '+l.stretch),
        md(`### Challenge · ${l.depth.title}\n\n${l.depth.theory}\n\n**Check your reasoning** · ${l.depth.question}`),
        code(l.depth.program),
        md(`**Worked solution** · ${l.depth.reason}\n\n[Further reading](${l.depth.ref||course.docs})`));
    }
    const study=CourseCases[course.key];
    cells.push(md('## Applied walkthrough · '+study.title+'\n\n'+study.intro+'\n\n'+study.steps),
      code(study.code),md('**Interpretation** · '+study.result+'\n\n**Try it** · '+study.stretch));
    return {cells,metadata:{kernelspec:{name:'python3',display_name:'Python 3',language:'python'}},nbformat:4,nbformat_minor:4};
  }
  function walkthrough(course){
    const study=CourseCases[course.key], {esc}=TechMD;
    return `<section class="card vl-case"><small>APPLIED WALKTHROUGH · ${esc(course.library)}</small>
      <h2>${esc(study.title)}</h2><p>${esc(study.intro)}</p>
      <details><summary>Follow the calculation</summary><p>${esc(study.steps)}</p>
      <pre><code>${esc(study.code)}</code></pre>
      <h3>Interpret the result</h3><p>${esc(study.result)}</p>
      <p><b>Try it</b> · ${esc(study.stretch)}</p></details>
      <p>Run this example in the last section of the course notebook.</p>${controls(course)}</section>`;
  }
  function controls(course,l){
    const esc=TechMD.esc;
    return `<div class="py-actions">
      ${l?'<button class="btn sm" data-file="py">Download example .py</button>':''}
      <button class="btn sm" data-file="ipynb">Download course notebook</button>
      <a class="source-pill" href="${esc(course.docs)}" target="_blank" rel="noopener noreferrer">${esc(course.library)} docs ↗</a></div>`;
  }
  function panel(course,l){
    const esc=TechMD.esc;
    return `<section class="card" id="library-code"><small>${esc(course.library)} · LOCAL PYTHON</small>
      <p>Run ${l?'this example in Python or ':''}the notebook in Jupyter with ${esc(course.packages)} installed. The browser exercises use standard Python and run offline.</p>
      ${l?`<pre><code>${esc(l.native)}</code></pre>`:''}
      ${controls(course,l)}</section>`;
  }
  function bind(stage,course,l){
    for(const button of stage.querySelectorAll('[data-file]')){
      button.onclick=()=>{
        const script=button.dataset.file==='py';
        const content=script?l.native+'\n':JSON.stringify(build(course),null,2);
        const a=document.createElement('a');
        a.download=script?l.id+'.py':course.key+'.ipynb';
        a.href=URL.createObjectURL(new Blob([content],{type:script?'text/plain':'application/x-ipynb+json'}));
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
    }
  }
  return {build,panel,bind,walkthrough};
})();
