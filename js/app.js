// ==========================================================================
//  世界五千年 —— 应用逻辑
//  · 世界总览 renderWorld：各文明横向并置、按大洲分组、共享纵向年代轴
//  · 单一文明 renderHome：该文明的纵向时间轴
//  · 朝代页 renderDynasty / 人物页 renderPerson
//  所有数据取自区域对象（periods/rulers/figures/relations）
// ==========================================================================
const app=document.getElementById('app'), crumb=document.getElementById('crumb');
const fmtYear=y=> y<0?`前${-y}`:`${y}`;
const NOW=new Date().getFullYear();
const short=(s,n)=> s.length>n ? s.slice(0,n-1)+'…' : s;

let CUR=null;
const base=()=>`#/${CUR.id}`;
const dyById=id=>CUR.periods.find(d=>d.id===id);

// 标注 present:true 者延续到今年
REGIONS.forEach(rg=>{
  rg.periods.forEach(p=>{ if(p.present) p.end=Math.max(p.end,NOW); });
  Object.values(rg.rulers).flat().forEach(r=>{ if(r.present) r.end=Math.max(r.end,NOW); });
  Object.values(rg.figures).flat().forEach(f=>{ if(f.present) f.end=Math.max(f.end,NOW); });
});

// 关系配色
function relColor(label){
  if(!label) return "#bbb";
  if(/篡|革命|敌|政敌|论敌/.test(label)) return "#c62828";
  if(/禅让/.test(label)) return "#26a69a";
  if(/母|妃|夫妻|妻|婿/.test(label)) return "#ec6a6a";
  if(/子|孙|后裔|养子|父|祖/.test(label)) return "#8d6e63";
  if(/兄|弟/.test(label)) return "#5c8fd6";
  if(/侄|叔|堂|从|宗室|舅甥/.test(label)) return "#9575cd";
  if(/君臣|辅政|举荐|家臣|家督|主从|主公|摄政|庇护|侍奉|茶头|御用|谋臣|谋士|部将|麾下|将领/.test(label)) return "#4a86c5";
  if(/师|友|挚|同|志|交|知|双璧|高僧|同门/.test(label)) return "#4db6a0";
  return "#9e9e9e";
}
const FIELD_COLORS={文学:"#c1666b",政治:"#4a6fa5",军事:"#a0522d",思想:"#6a4c93",
  科技:"#2a9d8f",艺术:"#e08e45",史学:"#8a8d3b",其他:"#8a8172"};
const fieldColor=f=>FIELD_COLORS[f]||"#8a8172";

function drag(sim){
  return d3.drag()
    .on('start',(e,d)=>{if(!e.active)sim.alphaTarget(.3).restart();d.fx=d.x;d.fy=d.y;})
    .on('drag',(e,d)=>{d.fx=e.x;d.fy=e.y;})
    .on('end',(e,d)=>{if(!e.active)sim.alphaTarget(0);d.fx=null;d.fy=null;});
}
function buildGraph(emps){
  const nodes=emps.map(e=>({...e}));
  const links=[];
  for(let i=1;i<nodes.length;i++) if(nodes[i].rel) links.push({source:nodes[i-1].id,target:nodes[i].id,label:nodes[i].rel});
  return {nodes,links};
}
function findPerson(dynId,id){
  const r=(CUR.rulers[dynId]||[]).find(e=>e.id===id);
  if(r) return {kind:"ruler",disp:r.hao,obj:r};
  const f=(CUR.figures[dynId]||[]).find(e=>e.id===id);
  if(f) return {kind:"figure",disp:f.name,obj:f};
  return null;
}

// ==========================================================
//  导航 / 路由
// ==========================================================
function renderRegionBar(activeId){
  const bar=document.getElementById('region-bar');
  let html=`<div class="rb-top"><span class="region-btn world ${activeId==='world'?'active':''}" onclick="location.hash='#/world'">🌍 世界总览</span></div>`;
  CONTINENTS.forEach(c=>{
    const rs=REGIONS.filter(r=>r.continent===c);
    if(!rs.length) return;
    html+=`<div class="rb-row"><span class="cont-tag">${c}</span><span class="rb-countries">`
      + rs.map(r=>`<span class="region-btn ${activeId===r.id?'active':''}" onclick="location.hash='#/${r.id}'">${r.name}</span>`).join('')
      + `</span></div>`;
  });
  bar.innerHTML=html;
}
function setFoot(txt){ document.getElementById('site-foot').textContent=txt; }

function router(){
  const parts=location.hash.slice(1).split('/').filter(Boolean);
  window.scrollTo(0,0);
  if(!parts.length){ location.hash='/world'; return; }
  if(parts[0]==='world'){
    CUR=null; renderRegionBar('world');
    setFoot(`公元前 3000 — 至今 · ${REGIONS.length} 个文明并置对照`);
    return renderWorld();
  }
  const rg=REGIONS.find(r=>r.id===parts[0]);
  if(!rg){ location.hash='/world'; return; }
  CUR=rg; renderRegionBar(rg.id);
  setFoot(`${rg.title} · ${fmtYear(rg.yearStart)} — ${fmtYear(rg.yearEnd)}`);
  if(parts[1]==='dynasty'&&parts[2]) return renderDynasty(parts[2]);
  if(parts[1]==='person'&&parts[2]&&parts[3]) return renderPerson(parts[2],parts[3]);
  return renderHome();
}
window.addEventListener('hashchange',router);

// ==========================================================
//  世界总览：各文明横向并置
// ==========================================================
function renderWorld(){
  crumb.innerHTML='';
  app.innerHTML=`<div class="tl-hint">▼ 时间自上而下流淌 · 各文明横向并置（按大洲分组）· 左右滑动查看更多 · 点击朝代进入详情</div>
    <div class="world-wrap">
      <div id="tl-axis"></div>
      <div class="world-scroll"><div id="tl-body"></div></div>
    </div>`;
  drawWorld();
}

function drawWorld(){
  const YEAR0=Math.min(...REGIONS.flatMap(r=>r.periods.map(p=>p.start)));
  const YEAR1=Math.max(NOW, ...REGIONS.flatMap(r=>r.periods.map(p=>p.end)));
  const colW=104, colGap=7, regionGap=30, axisW=66, topPad=64, botPad=30;
  const baseSlope=0.34, MIN=26, MAXseg=150;

  const all=REGIONS.flatMap(r=>r.periods);
  const breaks=[...new Set(all.flatMap(p=>[p.start,p.end]).concat([YEAR0,YEAR1]))].sort((a,b)=>a-b);
  const yAt=[topPad];
  for(let i=1;i<breaks.length;i++){
    const a=breaks[i-1],b=breaks[i],len=b-a;
    const cov=all.some(p=>p.start<=a&&p.end>=b);
    let h=baseSlope*len; if(cov)h=Math.min(Math.max(h,MIN),MAXseg); else h=Math.min(h,24);
    yAt.push(yAt[i-1]+h);
  }
  const yPos=year=>{
    if(year<=breaks[0]) return yAt[0];
    for(let i=1;i<breaks.length;i++){ if(year<=breaks[i]){const a=breaks[i-1],b=breaks[i];
      return yAt[i-1]+(year-a)/((b-a)||1)*(yAt[i]-yAt[i-1]);} }
    return yAt[yAt.length-1];
  };
  const H=yAt[yAt.length-1]+botPad;

  // 逐区域布局
  let cursor=0; const layout=[];
  REGIONS.forEach(rg=>{
    const periods=[...rg.periods].sort((a,b)=>a.start-b.start);
    const laneEnd=[];
    periods.forEach(d=>{let pl=false;
      for(let i=0;i<laneEnd.length;i++){ if(d.start>=laneEnd[i]){d._lane=i;laneEnd[i]=d.end;pl=true;break;} }
      if(!pl){d._lane=laneEnd.length;laneEnd.push(d.end);} });
    const nLanes=laneEnd.length, width=nLanes*(colW+colGap);
    layout.push({rg,periods,x:cursor,width,nLanes});
    cursor+=width+regionGap;
  });
  const bodyW=Math.max(cursor,400);

  // 左侧固定年代轴
  const axis=d3.select('#tl-axis').append('svg').attr('width',axisW).attr('height',H);
  const ticks=[]; for(let y=Math.ceil(YEAR0/500)*500;y<=YEAR1;y+=500) ticks.push(y);
  ticks.forEach(t=>axis.append('text').attr('class','era-txt').attr('x',axisW-8).attr('y',yPos(t)+4)
    .attr('text-anchor','end').text(t===0?'公元元年':(t<0?`前${-t}`:t)));
  axis.append('text').attr('x',axisW-8).attr('y',52).attr('text-anchor','end')
    .attr('fill','#8a7a60').attr('font-size',11).attr('font-weight',700).text('年代');

  // 可横向滚动的主体
  const svg=d3.select('#tl-body').append('svg').attr('width',bodyW).attr('height',H);
  ticks.forEach(t=>svg.append('line').attr('class','era-tick').attr('x1',0).attr('x2',bodyW).attr('y1',yPos(t)).attr('y2',yPos(t)));
  svg.append('line').attr('class','axis-mid').attr('x1',0).attr('x2',bodyW).attr('y1',yPos(0)).attr('y2',yPos(0));

  // 大洲表头
  const contMap={};
  layout.forEach(L=>{const c=L.rg.continent;
    if(!contMap[c])contMap[c]={x0:L.x,x1:L.x+L.width};
    else{contMap[c].x0=Math.min(contMap[c].x0,L.x);contMap[c].x1=Math.max(contMap[c].x1,L.x+L.width);}});
  Object.entries(contMap).forEach(([c,ext])=>{
    const cx=(ext.x0+ext.x1-colGap)/2;
    svg.append('line').attr('x1',ext.x0).attr('x2',ext.x1-colGap).attr('y1',30).attr('y2',30)
       .attr('stroke','#b8860b').attr('stroke-width',2);
    svg.append('text').attr('x',cx).attr('y',20).attr('text-anchor','middle')
       .attr('fill','#9c2b2b').attr('font-size',15).attr('font-weight',700).attr('letter-spacing','.25em').text(c);
  });

  // 各国表头 + 朝代竖条
  layout.forEach(L=>{
    const cx=L.x+(L.width-colGap)/2;
    svg.append('text').attr('x',cx).attr('y',50).attr('text-anchor','middle')
       .attr('fill','#4a3a28').attr('font-size',13).attr('font-weight',700).attr('letter-spacing','.12em').text(L.rg.name);
    const laneX=i=>L.x+i*(colW+colGap);
    const g=svg.append('g').selectAll('g').data(L.periods).enter().append('g')
      .attr('class','dyn-band').on('click',(e,d)=>location.hash=`#/${L.rg.id}/dynasty/${d.id}`);
    g.append('rect').attr('x',d=>laneX(d._lane)).attr('y',d=>yPos(d.start)).attr('width',colW)
      .attr('height',d=>Math.max(9,yPos(d.end)-yPos(d.start))).attr('rx',6).attr('fill',d=>d.color).attr('opacity',.92);
    g.append('title').text(d=>`${L.rg.name} · ${d.name}（${fmtYear(d.start)} — ${fmtYear(d.end)}）\n${d.blurb}`);
    g.append('text').attr('class','dyn-label').attr('x',d=>laneX(d._lane)+colW/2)
      .attr('y',d=>yPos(d.start)+((yPos(d.end)-yPos(d.start))>28?16:(yPos(d.end)-yPos(d.start))/2+4))
      .attr('text-anchor','middle').attr('font-size',12).text(d=>short(d.name,7));
  });
}

// ==========================================================
//  单一文明：纵向朝代时间轴
// ==========================================================
function renderHome(){
  crumb.innerHTML=`<a href="#/world">世界总览</a><span class="sep">›</span>${CUR.title}`;
  app.innerHTML=`<div class="tl-hint">▼ ${CUR.title} · 时间自上而下 · 点击任意（小）朝代查看其君主与名人</div>
    <div class="timeline-shell"><div id="tl"></div></div>`;
  drawTimeline();
}

function drawTimeline(){
  const YEAR0=CUR.yearStart, YEAR1=Math.max(CUR.yearEnd,NOW);
  const grpW=34, yearW=60, lanesX=grpW+yearW+8, colW=126, colGap=10;
  const topPad=30, botPad=30, baseSlope=0.42, MIN=32, MAXseg=170;

  const sorted=[...CUR.periods].sort((a,b)=>a.start-b.start);
  const laneEnd=[];
  sorted.forEach(d=>{let p=false;
    for(let i=0;i<laneEnd.length;i++){ if(d.start>=laneEnd[i]){d._lane=i;laneEnd[i]=d.end;p=true;break;} }
    if(!p){d._lane=laneEnd.length;laneEnd.push(d.end);} });
  const nLanes=laneEnd.length;

  const breaks=[...new Set(sorted.flatMap(d=>[d.start,d.end]).concat([YEAR0,YEAR1]))].sort((a,b)=>a-b);
  const yAt=[topPad];
  for(let i=1;i<breaks.length;i++){
    const a=breaks[i-1],b=breaks[i],len=b-a;
    const covered=sorted.some(d=>d.start<=a&&d.end>=b);
    let h=baseSlope*len;
    if(covered) h=Math.min(Math.max(h,MIN),MAXseg); else h=Math.min(h,28);
    yAt.push(yAt[i-1]+h);
  }
  const yPos=year=>{
    if(year<=breaks[0]) return yAt[0];
    for(let i=1;i<breaks.length;i++){ if(year<=breaks[i]){const a=breaks[i-1],b=breaks[i];
      return yAt[i-1]+(year-a)/((b-a)||1)*(yAt[i]-yAt[i-1]);} }
    return yAt[yAt.length-1];
  };
  const H=yAt[yAt.length-1]+botPad, W=lanesX+nLanes*(colW+colGap), laneX=i=>lanesX+i*(colW+colGap);

  const svg=d3.select('#tl').append('svg').attr('width',W).attr('height',H);
  const ticks=[]; for(let y=Math.ceil(YEAR0/500)*500;y<=YEAR1;y+=500) ticks.push(y);
  svg.selectAll('.era-tick').data(ticks).enter().append('line')
     .attr('class','era-tick').attr('x1',grpW+8).attr('x2',W-6).attr('y1',d=>yPos(d)).attr('y2',d=>yPos(d));
  svg.selectAll('.era-txt').data(ticks).enter().append('text')
     .attr('class','era-txt').attr('x',grpW+yearW).attr('y',d=>yPos(d)+4).attr('text-anchor','end')
     .text(d=>d===0?'公元元年':(d<0?`前${-d}`:`${d}`));
  svg.append('line').attr('class','axis-mid').attr('x1',grpW+8).attr('x2',W-6).attr('y1',yPos(0)).attr('y2',yPos(0));

  const gmap={},groups=[];
  CUR.periods.forEach(d=>{ if(!gmap[d.group]){gmap[d.group]={name:d.group,start:d.start,end:d.end,color:d.color};groups.push(gmap[d.group]);}
    else{gmap[d.group].start=Math.min(gmap[d.group].start,d.start);gmap[d.group].end=Math.max(gmap[d.group].end,d.end);} });
  const gg=svg.selectAll('.grp').data(groups).enter().append('g');
  gg.append('rect').attr('x',8).attr('y',d=>yPos(d.start)).attr('width',5)
    .attr('height',d=>Math.max(4,yPos(d.end)-yPos(d.start))).attr('rx',2.5).attr('fill',d=>d.color).attr('opacity',.85);
  gg.append('text').attr('class','grp-txt').attr('fill',d=>d.color)
    .attr('font-size',d=>(yPos(d.end)-yPos(d.start))<70?11:14)
    .attr('transform',d=>`translate(26,${(yPos(d.start)+yPos(d.end))/2}) rotate(-90)`)
    .attr('text-anchor','middle').text(d=>d.name);

  const g=svg.selectAll('.dyn-band').data(sorted).enter().append('g')
    .attr('class','dyn-band').on('click',(e,d)=>location.hash=`${base()}/dynasty/${d.id}`);
  g.append('rect').attr('x',d=>laneX(d._lane)).attr('y',d=>yPos(d.start))
    .attr('width',colW).attr('height',d=>Math.max(10,yPos(d.end)-yPos(d.start)))
    .attr('rx',7).attr('fill',d=>d.color).attr('opacity',.92);
  g.append('title').text(d=>`${d.group} · ${d.name}（${fmtYear(d.start)} — ${fmtYear(d.end)}）\n${d.blurb}`);
  g.append('text').attr('class','dyn-label')
    .attr('x',d=>laneX(d._lane)+colW/2)
    .attr('y',d=>yPos(d.start)+((yPos(d.end)-yPos(d.start))>34?19:(yPos(d.end)-yPos(d.start))/2+5))
    .attr('text-anchor','middle').text(d=>d.name);
  g.append('text').attr('class','dyn-yr')
    .attr('x',d=>laneX(d._lane)+colW/2).attr('y',d=>yPos(d.start)+36).attr('text-anchor','middle')
    .attr('display',d=>(yPos(d.end)-yPos(d.start))>52?null:'none')
    .text(d=>`${fmtYear(d.start)} ~ ${fmtYear(d.end)}`);
}

// ==========================================================
//  朝代页：君主世系（左） + 著名人物（右）
// ==========================================================
function renderDynasty(id){
  const dyn=dyById(id); if(!dyn){location.hash=base();return;}
  crumb.innerHTML=`<a href="#/world">世界</a><span class="sep">›</span>
    <a href="${base()}">${CUR.title}</a><span class="sep">›</span>${dyn.group} · ${dyn.name}`;
  const emps=CUR.rulers[id]||[];
  const hasFam=CUR.figures[id]&&CUR.figures[id].length;
  const hasContent=emps.length||hasFam;
  const legend=[["父子/后裔","#8d6e63"],["兄弟","#5c8fd6"],["君臣","#4a86c5"],["师友","#4db6a0"],["敌对/政敌","#c62828"]]
    .map(([k,c])=>`<span><i class="swatch" style="border-color:${c}"></i>${k}</span>`).join('');
  const dot=c=>`<i class="swatch" style="border:none;width:12px;height:12px;border-radius:50%;background:${c}"></i>`;
  const fieldLegend=Object.entries(FIELD_COLORS).map(([k,c])=>`<span>${dot(c)}${k}</span>`).join('');

  app.innerHTML=`<div class="panel">
    <div class="panel-head">
      <h2>${dyn.name}</h2><span class="grp">${CUR.name} · ${dyn.group}</span>
      <div class="yrs">${fmtYear(dyn.start)} — ${fmtYear(dyn.end)}</div>
      <div class="desc">${dyn.blurb}</div>
    </div>
    ${hasContent?`${emps.length?`<div class="net-legend"><b style="color:#6d5d45">关系</b>${legend}</div>`:''}
      ${hasFam?`<div class="net-legend"><b style="color:#6d5d45">领域</b>${fieldLegend}</div>`:''}
      <div class="node-hint">● 左：君主世系（实线为继位） · 右：各领域名人 · 虚线为人物关系 · 点击查看生平</div>
      <div id="net"></div>`
    :`<div style="padding:50px;text-align:center;color:#8a7a60;line-height:2">
        此时期的君主与名人正在编纂中……</div>`}
  </div>`;
  if(hasContent) drawNetwork(id,emps,dyn);
}

function drawNetwork(dynId,emps,dyn){
  const {nodes,links}=buildGraph(emps);
  const idmap=Object.fromEntries(nodes.map(n=>[n.id,n]));
  links.forEach(l=>{l.source=idmap[l.source];l.target=idmap[l.target];});
  const fam=(CUR.figures[dynId]||[]).map(f=>({...f}));
  const famMap=Object.fromEntries(fam.map(f=>[f.id,f]));

  const W=Math.min(1120, app.querySelector('.panel').clientWidth-2);
  const pad=46;
  const H=Math.max(460, Math.min(1650, Math.max(nodes.length,fam.length)*54+80));
  const axisX=54, leftColW=Math.min(430, Math.max(300, W*0.40));

  const allYrs=nodes.flatMap(n=>[n.start,n.end]).concat(fam.flatMap(f=>[f.start,f.end]));
  const y=d3.scaleLinear().domain([d3.min(allYrs)-3,d3.max(allYrs)+3]).range([pad,H-pad]);
  const mid=n=>(n.start+n.end)/2;
  const anyNode=id=>idmap[id]||famMap[id];

  const svg=d3.select('#net').append('svg').attr('width',W).attr('height',H);
  const span=d3.max(allYrs)-d3.min(allYrs);
  const step=span>1000?200:(span>400?100:(span>120?50:20));
  for(let yr=Math.ceil(d3.min(allYrs)/step)*step;yr<=d3.max(allYrs);yr+=step){
    svg.append('line').attr('class','net-yaxis').attr('x1',axisX).attr('x2',W-14).attr('y1',y(yr)).attr('y2',y(yr));
    svg.append('text').attr('class','net-yaxis-txt').attr('x',axisX-8).attr('y',y(yr)+4).attr('text-anchor','end').text(fmtYear(yr));
  }

  svg.append('line').attr('x1',leftColW).attr('x2',leftColW).attr('y1',18).attr('y2',H-14)
     .attr('stroke','#cdbf9f').attr('stroke-dasharray','4 6').attr('stroke-width',1);
  svg.append('text').attr('x',axisX+8).attr('y',15).attr('fill','#8a7a60').attr('font-size',12).attr('font-weight',700).text('君主世系');
  svg.append('text').attr('x',leftColW+14).attr('y',15).attr('fill','#8a7a60').attr('font-size',12).attr('font-weight',700).text('著名人物');

  const rawRel=(CUR.relations&&CUR.relations[dynId])||[];
  const relLinks=rawRel.map(r=>({a:anyNode(r.a),b:anyNode(r.b),label:r.label})).filter(r=>r.a&&r.b);
  const relSel=svg.append('g').selectAll('line').data(relLinks).enter().append('line')
    .attr('class','rel-link').attr('stroke',d=>relColor(d.label)).attr('stroke-width',1.6);
  const relLbl=svg.append('g').selectAll('text').data(relLinks).enter().append('text')
    .attr('class','rel-link-label').attr('text-anchor','middle').text(d=>d.label);
  const updateRel=()=>{
    relSel.attr('x1',d=>d.a.x).attr('y1',d=>d.a.y).attr('x2',d=>d.b.x).attr('y2',d=>d.b.y);
    relLbl.attr('x',d=>(d.a.x+d.b.x)/2).attr('y',d=>(d.a.y+d.b.y)/2-2);
  };

  const colCenter=(axisX+leftColW)/2;
  const sim=d3.forceSimulation(nodes)
    .force('link',d3.forceLink(links).distance(58).strength(.25))
    .force('charge',d3.forceManyBody().strength(-220))
    .force('y',d3.forceY(d=>y(mid(d))).strength(1))
    .force('x',d3.forceX(colCenter).strength(.35))
    .force('collide',d3.forceCollide(28));

  const link=svg.append('g').selectAll('line').data(links).enter().append('line')
    .attr('class','link').attr('stroke',d=>relColor(d.label)).attr('stroke-width',2.4);
  const llabel=svg.append('g').selectAll('text').data(links).enter().append('text')
    .attr('class','link-label').attr('text-anchor','middle').text(d=>d.label);

  const node=svg.append('g').selectAll('g').data(nodes).enter().append('g')
    .attr('class','node').on('click',(e,d)=>location.hash=`${base()}/person/${dynId}/${d.id}`)
    .call(drag(sim));
  node.append('circle').attr('r',22).attr('fill',dyn.color);
  node.append('text').attr('text-anchor','middle').attr('dy',4)
    .each(function(d){const label=short(d.hao,5);
      d3.select(this).attr('font-size',label.length>=5?9:(label.length>=4?10:(label.length>=3?12:14))).text(label);});
  node.append('title').text(d=>`${d.hao}（${d.name}）${d.era?' · '+d.era:''}\n在位 ${fmtYear(d.start)}—${fmtYear(d.end)}`);

  let fnode;
  if(fam.length){
    const rCenter=(leftColW+W)/2;
    const fsim=d3.forceSimulation(fam)
      .force('y',d3.forceY(d=>y(mid(d))).strength(1))
      .force('x',d3.forceX(rCenter).strength(.12))
      .force('charge',d3.forceManyBody().strength(-150))
      .force('collide',d3.forceCollide(23));
    fnode=svg.append('g').selectAll('g').data(fam).enter().append('g')
      .attr('class','node').on('click',(e,d)=>location.hash=`${base()}/person/${dynId}/${d.id}`)
      .call(drag(fsim));
    fnode.append('circle').attr('r',18).attr('fill',d=>fieldColor(d.field));
    fnode.append('text').attr('text-anchor','middle').attr('dy',4)
      .each(function(d){const label=short(d.name,5);
        d3.select(this).attr('font-size',label.length>=5?8:(label.length>=4?9:(label.length>=3?11:12))).text(label);});
    fnode.append('title').text(d=>`${d.name} · ${d.field}\n${fmtYear(d.start)}—${fmtYear(d.end)}\n${d.bio}`);
    fsim.on('tick',()=>{
      fam.forEach(d=>{d.x=Math.max(leftColW+22,Math.min(W-22,d.x)); d.y=Math.max(pad,Math.min(H-pad,d.y));});
      fnode.attr('transform',d=>`translate(${d.x},${d.y})`);
      updateRel();
    });
  } else {
    svg.append('text').attr('x',(leftColW+W)/2).attr('y',H/2).attr('text-anchor','middle')
       .attr('fill','#c3b393').attr('font-size',14).attr('letter-spacing','.2em').text('著名人物整理中');
  }

  sim.on('tick',()=>{
    nodes.forEach(d=>{d.x=Math.max(axisX+24,Math.min(leftColW-24,d.x)); d.y=Math.max(pad,Math.min(H-pad,d.y));});
    link.attr('x1',d=>d.source.x).attr('y1',d=>d.source.y).attr('x2',d=>d.target.x).attr('y2',d=>d.target.y);
    llabel.attr('x',d=>(d.source.x+d.target.x)/2+8).attr('y',d=>(d.source.y+d.target.y)/2);
    node.attr('transform',d=>`translate(${d.x},${d.y})`);
    updateRel();
  });
}

// ==========================================================
//  人物生平页
// ==========================================================
function renderPerson(dynId,pid){
  const dyn=dyById(dynId), emps=CUR.rulers[dynId]||[], fams=CUR.figures[dynId]||[];
  let p=emps.find(e=>e.id===pid); const isEmp=!!p;
  if(!p) p=fams.find(f=>f.id===pid);
  if(!p){location.hash=`${base()}/dynasty/${dynId}`;return;}

  const heading=isEmp?p.hao:p.name;
  crumb.innerHTML=`<a href="#/world">世界</a><span class="sep">›</span>
    <a href="${base()}">${CUR.title}</a><span class="sep">›</span>
    <a href="${base()}/dynasty/${dynId}">${dyn.name}</a><span class="sep">›</span>${heading}`;

  let succ=[];
  if(isEmp){
    const {links}=buildGraph(emps);
    links.forEach(l=>{
      if(l.source===pid){const o=emps.find(e=>e.id===l.target); if(o)succ.push({id:o.id,disp:o.hao,label:l.label});}
      if(l.target===pid){const o=emps.find(e=>e.id===l.source); if(o)succ.push({id:o.id,disp:o.hao,label:l.label});}
    });
  }
  let rels=[];
  ((CUR.relations&&CUR.relations[dynId])||[]).forEach(r=>{
    let otherId=null;
    if(r.a===pid) otherId=r.b; else if(r.b===pid) otherId=r.a;
    if(otherId){const o=findPerson(dynId,otherId); if(o) rels.push({id:otherId,disp:o.disp,label:r.label});}
  });

  const portColor=isEmp?dyn.color:fieldColor(p.field);
  const meta=isEmp
    ? `<b>在位 / 在世</b> ${fmtYear(p.start)} — ${fmtYear(p.end)}${p.era?`　｜　<b>年号 / 称</b> ${p.era}`:''}
       <br><b>时期</b> ${CUR.name} · ${dyn.name}（${fmtYear(dyn.start)}—${fmtYear(dyn.end)}）`
    : `<b>领域</b> ${p.field}　｜　<b>生卒</b> ${fmtYear(p.start)} — ${fmtYear(p.end)}
       <br><b>时期</b> ${CUR.name} · ${dyn.name}（${fmtYear(dyn.start)}—${fmtYear(dyn.end)}）`;

  const chips=(list)=>`<div class="rel-list">${list.map(r=>
    `<div class="rel-chip" onclick="location.hash='${base()}/person/${dynId}/${r.id}'">${r.disp}<span class="rl">${r.label}</span></div>`).join('')}</div>`;

  app.innerHTML=`
    <div class="backbtn" onclick="location.hash='${base()}/dynasty/${dynId}'">‹ 返回 ${CUR.name} · ${dyn.name}</div>
    <div class="bio-card">
      <div class="bio-portrait" style="background:linear-gradient(160deg,${portColor},${shade(portColor,-28)})">${p.name[0]}</div>
      <div class="bio-main">
        <h2>${heading}</h2>
        <div class="btitle">${CUR.name} · ${dyn.name} · ${isEmp?p.name:p.field}</div>
        <div class="bmeta">${meta}</div>
        <div class="btext">${p.bio}</div>
        ${succ.length?`<div class="rel-title">继位关系</div>${chips(succ)}`:''}
        ${rels.length?`<div class="rel-title">人物关系</div>${chips(rels)}`:''}
      </div>
    </div>`;
}

function shade(hex,pct){
  const n=parseInt(hex.slice(1),16);
  let r=(n>>16)+pct,g=((n>>8)&255)+pct,b=(n&255)+pct;
  r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));
  return `#${((r<<16)|(g<<8)|b).toString(16).padStart(6,'0')}`;
}

router();
