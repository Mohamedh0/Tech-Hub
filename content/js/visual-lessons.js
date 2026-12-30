window.VisualLessons=(()=>{
  const items=new Map(), {esc}=TechMD;
  const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
  const sum=a=>a.reduce((s,v)=>s+v,0), avg=a=>sum(a)/a.length;
  const fmt=x=>typeof x==='number'?String(+x.toFixed(3)):esc(String(x));
  function table(headers,rows,focus=-1){
    const cells=(row,tag)=>row.map(x=>`<${tag}>${fmt(x)}</${tag}>`).join('');
    return `<div class="vl-table"><table><thead><tr>${cells(headers,'th')}</tr></thead><tbody>${rows.map((row,i)=>`<tr class="${i===focus?'selected':''}">${cells(row,'td')}</tr>`).join('')}</tbody></table></div>`;
  }
  function bars(names,values,limit=Math.max(...values.map(Math.abs),1),signed=false){
    const zero=(signed||values.some(x=>x<0))?50:0;
    return `<div class="vl-bars">${values.map((x,i)=>{
      const w=Math.abs(x)/limit*(100-zero);
      return `<div><span>${esc(names[i])}</span><div><i style="left:${zero}%"></i><b style="left:${zero-(x<0?w:0)}%;width:${w}%" class="${x<0?'negative':''}"></b></div><strong>${fmt(x)}</strong></div>`
    }).join('')}</div>`;
  }
  function plot(labels,series,selected=-1){
    const all=series.flatMap(s=>s[1]).filter(Number.isFinite);
    const min=Math.min(0,...all),max=Math.max(min+.001,...all);
    const x=i=>62+410*i/Math.max(1,labels.length-1),y=v=>164-139*(v-min)/(max-min);
    const grid=seq(5,i=>min+(max-min)*i/4).map(v=>`<path d="M62 ${y(v)}H472"/><text x="53" y="${y(v)+5}" text-anchor="end">${+v.toPrecision(3)}</text>`).join('');
    const axis=labels.map((v,i)=>`<text x="${x(i)}" y="189" text-anchor="middle">${fmt(v)}</text>`).join('');
    const lines=series.map(([label,values],j)=>{
      const points=values.map((v,i)=>[v,i]).filter(([v])=>Number.isFinite(v));
      return `<g class="curve c${j}"><polyline points="${points.map(([v,i])=>x(i)+','+y(v)).join(' ')}"/>${points.map(([v,i])=>`<circle cx="${x(i)}" cy="${y(v)}" r="${i===selected?6:3.6}"><title>${esc(label)} · ${fmt(labels[i])} → ${fmt(v)}</title></circle>`).join('')}</g>`;
    }).join('');
    const desc=series.map(([label,vs])=>label+' '+vs.map(v=>v==null?'missing':fmt(v)).join(', ')).join('. ');
    return `<div class="vl-legend">${series.map(([s],i)=>`<span class="c${i}">${esc(s)}</span>`).join('')}</div><svg viewBox="0 0 510 200" role="img" aria-label="${esc(desc)}"><g class="vl-axis">${grid}${axis}</g>${selected>=0?`<path d="M${x(selected)} 16V165" stroke="currentColor" stroke-dasharray="4 5"/>`:''}${lines}</svg>`;
  }
  function grid(rows,cols,active=()=>false,value=(r,c)=>r*cols+c+1){
    return `<div class="vl-matrix" style="--cols:${cols}">${seq(rows,r=>seq(cols,c=>`<b class="${active(r,c)?'selected':''}">${fmt(value(r,c))}</b>`).join('')).join('')}</div>`;
  }
  function flow(...nodes){
    return `<div class="vl-flow">${nodes.map(([name,value])=>`<div><span>${esc(name)}</span><b>${fmt(value)}</b></div>`).join('<i>→</i>')}</div>`;
  }
  function network(width){
    const points=seq(width,i=>[245,120+(i-(width-1)/2)*29]);
    const input=[[76,88],[76,152]], output=[414,120];
    const edge=([x,y],[a,b],color)=>`<path d="M${x} ${y}L${a} ${b}" stroke="var(--${color})" stroke-width="1.8" opacity=".6"/>`;
    const node=([x,y],color)=>`<circle cx="${x}" cy="${y}" r="10" fill="var(--card)" stroke="var(--${color})" stroke-width="3"/>`;
    return `<svg viewBox="0 0 490 260" role="img" aria-label="Two inputs connected to ${width} hidden neurons and one output">
    ${points.map(p=>input.map(q=>edge(q,p,'accent')).join('')+edge(p,output,'contrast')).join('')}
    ${input.map(p=>node(p,'accent')).join('')}${points.map(p=>node(p,'accent')).join('')}${node(output,'contrast')}
    <g text-anchor="middle" font-size="17" fill="var(--ink-2)"><text x="76" y="248">2 inputs</text><text x="245" y="248">${width} hidden</text><text x="414" y="248">1 logit</text></g></svg>`;
  }
  function register(id,title,caseStudy,pitfall,controls,goal,compute){
    if(items.has(id))throw Error(id);
    items.set(id,{title,caseStudy,pitfall,controls,goal,compute});
  }
  function panel(l){
    const d=items.get(l.id);
    return `<div class="vl" id="experiment">
      <div class="vl-head"><div><small>INTERACTIVE LAB</small><h3>${esc(d.title)}</h3></div><button class="btn sm" type="button" data-reset-lab>Reset</button></div>
      <div class="vl-visual"></div>
      <div class="vl-controls">${d.controls.map(([label,min,max,value,step=1])=>`<label>${esc(label)}<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${esc(label)}"></label>`).join('')}</div>
      <div class="vl-read" aria-live="polite"><div class="vl-stats"></div><p></p></div>
      <div class="vl-target" role="status"><strong>Try it</strong> ${esc(d.goal)}</div></div>
      <div class="vl-depth"><h3>Worked case</h3><p>${esc(d.caseStudy)}</p><p><strong>Watch for this</strong> · ${esc(d.pitfall)}</p></div>`;
  }
  function bind(stage,l,record){
    const box=stage.querySelector('.vl'), d=items.get(l.id);
    const inputs=[...box.querySelectorAll('input')];
    inputs.forEach((el,i)=>{
      const saved=record.labValues?.[i];
      if(Number.isFinite(saved))el.value=saved;
    });
    const update=(persist=false)=>{
      const values=inputs.map(input=>{input.previousElementSibling.textContent=input.value;return input.valueAsNumber});
      if(persist){
        record.labValues=values;
        LMS.saveDebounced();
      }
      const [graphic,stats,explanation,success]=d.compute(...values);
      box.querySelector('.vl-visual').innerHTML=graphic;
      box.querySelector('.vl-stats').innerHTML=Object.entries(stats).map(([k,v])=>`<div><span>${esc(k)}</span><b>${fmt(v)}</b></div>`).join('');
      box.querySelector('.vl-read p').textContent=explanation;
      const target=box.querySelector('.vl-target');
      target.classList.toggle('met',!!success);
      target.querySelector('strong').textContent=success?'✓ Target reached':'Try it';
    };
    box.oninput=()=>update(true);
    box.querySelector('[data-reset-lab]').onclick=()=>{inputs.forEach(el=>el.value=el.defaultValue);update(true)};
    update();
  }
  return {network,items,register,panel,bind,seq,sum,avg,fmt,plot,grid,table,bars,flow};
})();
