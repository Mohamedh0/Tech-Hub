// SVG diagrams use synthetic arrays so the lessons work offline.
window.VisionDiagrams=(()=>{
  const {seq}=VisualLessons;
  function canvas(desc,content,height=200){
    return `<svg viewBox="0 0 440 ${height}" role="img" aria-label="${TechMD.esc(desc)}" style="max-height:290px">${content}</svg>`;
  }
  const label=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="16" font-weight="600" fill="currentColor">${s}</text>`;
  function tiles(n,x,y,size,color){
    const s=size/n;
    return seq(n,r=>seq(n,c=>`<rect x="${x+c*s}" y="${y+r*s}" width="${s+.05}" height="${s+.05}" fill="${color(r,c)}" stroke="var(--card)" stroke-width=".7"/>`).join('')).join('');
  }
  function pair(left,right,n,a,b,extra=''){
    return canvas(left+' and '+right,tiles(n,18,8,166,a)+tiles(n,256,8,166,b)+label(101,196,left)+label(339,196,right)+label(220,96,'→')+extra,206);
  }
  const gray=x=>'rgb('+[x,x,x].join(',')+')';
  const rgb=(r,g,b)=>canvas('Mixed RGB pixel and its three color channels',
    [[r,0,0],[0,g,0],[0,0,b],[r,g,b]].map((v,i)=>`<rect x="${i*110+6}" y="10" width="98" height="90" rx="10" fill="rgb(${v})" stroke="var(--border-strong)"/>`+label(i*110+55,123,['Red','Green','Blue','Mix'][i])).join(''),136);
  function boxes(dx,dy){
    const x=115+dx*35,y=24+dy*35;
    return canvas('Four by four boxes with offsets '+dx+' and '+dy,
      `<rect x="115" y="24" width="140" height="140" fill="var(--accent)" fill-opacity=".18" stroke="var(--accent)" stroke-width="3"/>
      <rect x="${x}" y="${y}" width="140" height="140" fill="var(--contrast)" fill-opacity=".18" stroke="var(--contrast)" stroke-width="3" stroke-dasharray="8 4"/>
      <rect x="${x}" y="${y}" width="${Math.max(0,255-x)}" height="${Math.max(0,164-y)}" fill="var(--contrast)" fill-opacity=".65"/>`+
      label(98,268,'Solid · truth')+label(320,268,'Dashed · prediction'),280);
  }
  return {pair,gray,rgb,boxes};
})();
