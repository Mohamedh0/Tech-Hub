// Each lab defines its own input ranges and a deterministic view of their values.
window.CourseLabs = (() => {
  const fmt=x=>Number(x.toFixed(4));
  const result=(text,picture='')=>picture+'<strong>'+text+'</strong>';
  const tiles=items=>'<div class="lab-tiles">'+items.map(([x,on])=>`<span class="${on?'lit':''}">${x}</span>`).join('')+'</div>';
  const primary='var(--brand)',secondary='var(--ok)';
  const line=(x,y,a,b,color=primary)=>`<line x1="${x}" y1="${-y}" x2="${a}" y2="${-b}" stroke="${color}" stroke-width=".09"/>`;
  const dot=(x,y,c=secondary)=>`<circle cx="${x}" cy="${-y}" r=".17" fill="${c}"/>`;
  function plot(content){
    let grid='';
    for(let i=-5;i<=5;i++){
      const c=i?'var(--border)':'var(--muted)';
      grid+=line(-9,i,9,i,c)+line(i,-5,i,5,c);
    }
    for(let i of [-8,-7,-6,6,7,8])grid+=line(i,-5,i,5,'var(--border)');
    return `<svg viewBox="-9 -5.5 18 11" aria-hidden="true"><g opacity=".55">${grid}</g>
      <g font-size=".57" fill="var(--muted)"><text x="8.4" y=".7">x</text><text x=".3" y="-4.7">y</text><text x=".2" y=".7">0</text><text x="3.8" y=".7">4</text></g>${content}</svg>`;
  }
  const labs={
    limit:['Approach the missing point at x = 2',[['Distance from 2',0.01,1,0.5,0.01]],h=>
      result('From the left: '+fmt(4-h)+' · From the right: '+fmt(4+h)+' · At x = 2 the original quotient is undefined.',
        plot(line(-7,-5,3,5)+'<circle cx="2" cy="-4" r=".15" fill="var(--card)" stroke="var(--brand)" stroke-width=".06"/>'+dot(2-h,4-h)+dot(2+h,4+h)))],
    bayes:['Alerts among 1,000 items',[['Defects per thousand',1,500,10],['Detection rate (%)',10,100,90],['False alert rate (%)',0,50,10]],(n,d,f)=>{
      const tp=n*d/100,fp=(1000-n)*f/100;
      return result('Expected true alerts '+fmt(tp)+' · False alerts '+fmt(fp)+' · Precision '+fmt(100*tp/(tp+fp))+'%');
    }],
    fit:['Fit the line through (−1, −1) and (1, 5)',[['Training steps',0,12,1],['Learning rate',0.05,0.95,0.25,0.05]],(n,rate)=>{
      let w=0,b=0;
      for(let i=0;i<n;i++){
        const left=b-w+1,right=b+w-5;
        w-=rate*(right-left);
        b-=rate*(right+left);
      }
      return result('Weight '+fmt(w)+' · Bias '+fmt(b)+' · Prediction at x = 4: '+fmt(4*w+b),
        plot(line(-9,-9*w+b,9,9*w+b)+dot(-1,-1)+dot(1,5)));
    }],
    bits:['Read an eight-bit register',[['Unsigned byte',0,255,53]],n=>{
      const bits=n.toString(2).padStart(8,'0').split('');
      return result(`Unsigned ${n} · Signed ${n>=128?n-256:n} · Hex ${n.toString(16).toUpperCase().padStart(2,'0')}`,
        tiles(bits.map((v,i)=>[v+'<br><small>'+2**(7-i)+'</small>',v==='1'])));
    }],
    gates:['Compare gate outputs',[['Input A',0,1,1],['Input B',0,1,0]],(a,b)=>
      result('Sum = '+(a+b)+' · Carry = '+(a&b),tiles([['AND',a&b],['OR',a|b],['XOR',a^b],['NOT A',1-a]].map(([k,v])=>[k+' '+v,v])))],
    clock:['CPU time for 12 million instructions',[['Cycles per instruction',1,8,2],['Clock in GHz',1,5,3]],(c,f)=>result(`${12*c} million cycles ÷ ${f} GHz = ${fmt(12*c/f)} ms`)],
    cache:['Replay byte addresses 0, 1, 4, 0, 8, 4, 1',[['Cache slots',1,4,2],['Requests processed',1,7,5]],(n,k)=>{
      const slots=Array(n).fill(null),trace=[];
      for(const a of [0,1,4,0,8,4,1].slice(0,k)){
        const block=Math.floor(a/4), i=block%n;
        trace.push([a+'<br>'+(slots[i]===block?'Hit':'Miss'),slots[i]===block]);
        slots[i]=block;
      }
      return result(`4 bytes per block · Resident blocks by slot [${slots.map(x=>x??'–').join(', ')}] · ${trace.filter(t=>t[1]).length} hits`,tiles(trace));
    }],
    transfer:['Separate waiting from transmission',[['Link speed in Mbps',1,100,10],['Setup in ms',0,100,20]],(rate,wait)=>result(`100 kB · ${wait} ms setup + ${fmt(800/rate)} ms transmission = ${fmt(wait+800/rate)} ms`)],
    speed:['Parallel speedup',[['Serial percent',0,100,20],['Workers',1,32,4]],(s,n)=>result(`${fmt(100/(s+(100-s)/n))}× faster · ${fmt(s+(100-s)/n)}% of original time`)],
    fraction:['Parts of a whole',[['Selected out of 20',0,20,8]],n=>result(`${n}/20 = ${n/20} = ${n*5}%`,tiles(Array.from({length:20},(_,i)=>[i+1,i<n])))],
    line:['Move a line',[['Slope',-3,3,1,0.5],['Intercept',-4,4,1]],(m,b)=>result(`y = ${m}x ${b<0?'−':'+'} ${Math.abs(b)} · At x = 2, y = ${2*m+b}`,plot(line(-9,b-9*m,9,b+9*m)+dot(0,b)+dot(2,2*m+b)))],
    vector:['Compare v with the direction u = (2, 1)',[['Horizontal x',-5,5,3],['Vertical y',-4,4,2]],(x,y)=>{
      const t=(2*x+y)/5;
      return result(`Blue v = (${x}, ${y}) · Length ${fmt(Math.hypot(x,y))} · v · u = ${2*x+y} · Green projection (${fmt(2*t)}, ${fmt(t)})`,plot(line(-9,-4.5,9,4.5,'var(--muted)')+line(0,0,x,y)+dot(x,y,primary)+line(0,0,2*t,t,secondary)+dot(2*t,t)));
    }],
    matrix:['Transform a unit square',[['Horizontal scale a',-3,3,2],['Shear b',-3,3,1],['Vertical scale d',-3,3,2]],(a,b,d)=>result(`Rows (${a}, ${b}) and (0, ${d}) · Determinant ${a*d} · Area ${Math.abs(a*d)}`,plot(`<polygon points="0,0 ${a},0 ${a+b},${-d} ${b},${-d}" stroke="${primary}" fill="${primary}" fill-opacity=".2" stroke-width=".1"/>`+dot(a,0)+dot(b,d)))],
    tangent:['Secant on y = x²',[['Starting x',-2,2,1,0.25],['Step h',0.05,1,0.5,0.05]],(x,h)=>{
      let curve='';
      for(let i=-30;i<30;i++)curve+=line(i/10,i*i/100,(i+1)/10,(i+1)**2/100);
      const m=2*x+h, b=x*x-m*x;
      return result(`Secant slope ${fmt(m)} · Tangent slope ${fmt(2*x)}`,plot(curve+line(-9,b-9*m,9,b+9*m,secondary)+dot(x,x*x)+dot(x+h,(x+h)**2)));
    }],
    descent:['Minimize (w − 3)² from w = 0',[['Learning rate',0,1.1,0.25,0.05],['Steps',1,8,4]],(rate,n)=>{
      let w=0;
      const history=[['0',false]];
      for(let i=0;i<n;i++){
        w-=2*rate*(w-3);
        history.push([fmt(w),Math.abs(w-3)<0.1]);
      }
      return result(`Final weight ${fmt(w)} · Loss ${fmt((w-3)**2)}`,tiles(history));
    }]
  };
  function bind(stage,id){
    const box=stage.querySelector('.course-lab');
    if(!box||!labs[id])return;
    const [title,controls,render]=labs[id];
    box.innerHTML=`<small>INTERACTIVE LAB</small><h3>${title}</h3>${controls.map(([label,min,max,value,step=1])=>`<label>${label} <b></b><input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join('')}<output></output>`;
    const update=()=>{
      const args=Array.from(box.querySelectorAll('input'),input=>{
        input.previousElementSibling.textContent=input.value;
        return input.valueAsNumber;
      });
      box.querySelector('output').innerHTML=render(...args);
    };
    box.oninput=update;
    update();
  }
  return {bind,ids:Object.keys(labs)};
})();
