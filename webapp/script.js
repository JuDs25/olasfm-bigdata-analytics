const COLORS = { green:'#28a956', greenLight:'#74c98f', black:'#080808', blackLight:'#555555', line:'#e4e4dc', muted:'#696964', ink:'#151515' };
const ICONS={
user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="17" cy="7" r="3"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',money:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',trend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>',award:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15 8.5 18l1-4.5L6 10.5l4.6-.4L12 6l1.4 4.1 4.6.4-3.5 3 1 4.5z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>',cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',message:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg>',alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54z"/></svg>'
};
const DATA={meta:{title:'Dashboard de Recompra & Retenção',subtitle:'Acompanhe os principais indicadores de recompra, retenção e valor do cliente.',lastUpdated:'18/05/2025 08:30'},periods:{},rankings:{},insights:[{icon:'trend',title:'A taxa de recompra aumentou 6,4 pp no período.',subtitle:'Mais clientes realizaram uma segunda compra.'},{icon:'award',title:'Produtos da categoria Cabelo continuam puxando a retenção.',subtitle:'Destaque para Produto X e Produto Y.'},{icon:'bag',title:'WhatsApp segue como o canal mais eficiente.',subtitle:'Canal com melhor desempenho para retenção e recompra.'}],campaigns:{}};
function kpis(vals){return[
{label:'Taxa de Recompra',value:vals[0],trend:'↑ '+vals[1],trendDirection:'up',complement:'vs período anterior',icon:'user',iconClass:'olive'},
{label:'Taxa de Retenção',value:vals[2],trend:'↑ '+vals[3],trendDirection:'up',complement:'vs período anterior',icon:'check',iconClass:'olive'},
{label:'Ticket Médio 1ª Compra',value:vals[4],trend:vals[5].startsWith('-')?'↓ '+vals[5]:'↑ '+vals[5],trendDirection:vals[5].startsWith('-')?'down':'up',complement:'vs período anterior',icon:'bag',iconClass:'dark'},
{label:'Ticket Médio 2ª Compra',value:vals[6],trend:'↑ '+vals[7],trendDirection:'up',complement:'vs período anterior',icon:'bag',iconClass:'dark'},
{label:'Tempo Médio entre Compras',value:vals[8],trend:'↓ '+vals[9],trendDirection:'down',complement:'vs período anterior',icon:'clock',iconClass:'cream'},
{label:'LTV (Clientes Ativos)',value:vals[10],trend:'↑ '+vals[11],trendDirection:'up',complement:'vs período anterior',icon:'money',iconClass:'dark'}]}
function period(cur,comp,vals,labels){return{currentPeriod:cur,comparePeriod:comp,kpis:kpis(vals),charts:{indicators:{labels,yLeftMax:40,yRightMax:4,series:[{name:'Taxa de Recompra (%)',color:COLORS.green,axis:'left',data:[18,21,24,27,31.8].slice(0,labels.length)},{name:'Taxa de Retenção (%)',color:COLORS.greenLight,axis:'left',data:[7,9,11,13.4,17.3].slice(0,labels.length)},{name:'Ticket Médio 1ª Compra (R$)',color:COLORS.black,axis:'right',data:[1.55,1.66,1.77,1.87,1.95].slice(0,labels.length)},{name:'Ticket Médio 2ª Compra (R$)',color:COLORS.blackLight,axis:'right',data:[1.9,2.04,2.18,2.27,2.48].slice(0,labels.length)}]},ltv:{labels:['2021','2022','2023','2024','2025'],max:12,data:[4.8,5.52,6.35,8.29,9.41]}}}}
DATA.periods={day:period('Hoje','Ontem',['29,4%','1,2 pp','16,1%','0,6 pp','1,91','0,03','2,39','0,04','26 dias','-1 dia','8,88','0,18'],['08h','10h','12h','14h','18h']),week:period('Últimos 7 dias','7 dias anteriores',['30,2%','2,4 pp','16,8%','1,1 pp','1,93','0,04','2,42','0,08','26 dias','-2 dias','9,02','0,42'],['Seg','Ter','Qua','Qui','Sex']),month:period('01/04/2025 - 30/04/2025','01/03/2025 - 31/03/2025',['28,6%','5,2 pp','15,4%','3,1 pp','1,89','-0,05','2,34','0,12','27 dias','-3 dias','8,72','0,68'],['Nov/24','Dez/24','Jan/25','Fev/25','Abr/25']),quarter:period('Q2 2025','Q1 2025',['30,7%','4,0 pp','16,9%','2,0 pp','1,92','0,02','2,41','0,11','26 dias','-4 dias','9,14','0,74'],['Q1/24','Q2/24','Q3/24','Q4/24','Q2/25']),year:period('2025','2024',['31,8%','6,4 pp','17,3%','3,9 pp','1,95','0,08','2,48','0,21','25 dias','-5 dias','9,41','1,12'],['2021','2022','2023','2024','2025'])};
DATA.rankings={products:[{title:'Produtos que mais ajudam na Recompra',typeLabel:'Produto',valueLabel:'Taxa de Recompra',colorClass:'',items:[['Produto A','42,1%',90],['Produto B','38,3%',82],['Produto C','32,7%',70],['Produto D','29,8%',64],['Produto E','27,6%',58]]},{title:'Produtos que mais ajudam na Retenção',typeLabel:'Produto',valueLabel:'Taxa de Retenção',colorClass:'',items:[['Produto X','31,4%',88],['Produto Y','28,2%',78],['Produto Z','24,7%',68],['Produto W','22,1%',60],['Produto V','18,9%',52]]}],channels:[{title:'Canais que mais ajudam na Recompra',typeLabel:'Canal',valueLabel:'Taxa de Recompra',colorClass:'',items:[['WhatsApp','45,2%',95],['Instagram','33,1%',74],['Site','28,6%',64],['Influenciadores','24,3%',54],['E-mail / CRM','21,7%',48]]},{title:'Canais que mais ajudam na Retenção',typeLabel:'Canal',valueLabel:'Taxa de Retenção',colorClass:'',items:[['WhatsApp','34,8%',82],['E-mail / CRM','28,9%',70],['Site','27,2%',62],['Instagram','22,3%',54],['Influenciadores','19,6%',48]]}],promotions:[{title:'Promoções que mais ajudam na Recompra',typeLabel:'Promoção',valueLabel:'Taxa de Recompra',colorClass:'',items:[['20% OFF','46,3%',96],['Frete Grátis','33,6%',74],['Compre e Ganhe','29,8%',66],['10% OFF','26,1%',58],['Brinde Especial','22,7%',50]]},{title:'Promoções que mais ajudam na Retenção',typeLabel:'Promoção',valueLabel:'Taxa de Retenção',colorClass:'',items:[['Compre e Ganhe','36,4%',82],['Frete Grátis','31,5%',72],['20% OFF','29,7%',68],['Brinde Especial','24,3%',56],['10% OFF','20,2%',48]]}]};
DATA.campaigns={title:'Simulador de Oferta Inteligente',subtitle:'Preveja o desempenho da sua campanha e descubra os clientes com maior probabilidade de compra.',form:{campaignName:'OLA20 Cabelo',category:'Cabelo',promotionType:'20% OFF',channel:'WhatsApp',minimumProbability:'70%',quantity:'500',campaignStart:'2025-05-20',campaignEnd:'2025-05-23',region:'Sudeste'},summary:[['users','500','Clientes recomendados'],['trend','78%','Probabilidade média de compra'],['money','1.250,00','Faturamento previsto (R$)'],['cart','390','Conversões estimadas'],['message','WhatsApp','Canal mais indicado'],['bag','Cabelo','Categoria com maior força']],result:'Esta campanha tem alta probabilidade de gerar conversões. Recomendamos seguir com o disparo para o público sugerido.',clients:Array.from({length:10},(_,i)=>({rank:i+1,id:`C_${String(i+1).padStart(4,'0')}`,name:`Cliente ${String(i+1).padStart(4,'0')}`,prob:[94,91,88,85,83,81,78,76,75,74][i]+'%',channel:['WhatsApp','WhatsApp','CRM','WhatsApp','Instagram','WhatsApp','CRM','WhatsApp','Instagram','WhatsApp'][i],offer:['20% OFF','Frete Grátis','Compre e Ganhe','20% OFF','20% OFF','Frete Grátis','Compre e Ganhe','20% OFF','Frete Grátis','20% OFF'][i],revenue:['3,20','2,80','2,40','2,70','2,30','2,10','2,00','1,90','1,80','1,70'][i]})),segments:[['users','Alta propensão','Maior chance de compra na campanha.','212 clientes','42%',''],['bag','Sensível a desconto','Costumam comprar mais com cupons.','165 clientes','33%',''],['alert','Risco de churn','Estão há muito tempo sem comprar.','78 clientes','16%','bad'],['refresh','Compra recorrente','Compram com frequência e engajamento alto.','45 clientes','9%','']]};
let state={page:'overview',period:'year',comparisonOpen:true};
const $=id=>document.getElementById(id);function head(title,sub,p=DATA.periods[state.period],actions=true){return`<div class="page-head"><div><h1 class="title">${title}</h1><p class="subtitle">${sub}</p></div>${actions?`<div class="head-actions"><button class="pill">${ICONS.calendar}${p.currentPeriod}</button><button class="pill">Comparar com: ${p.comparePeriod}</button><button class="pill">${ICONS.filter}Filtros</button></div>`:''}</div>`}
function kpiHtml(k, extraClass=''){return`<div class="kpi ${extraClass}"><div class="kpi-icon ${k.iconClass}">${ICONS[k.icon]}</div><div><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div><div class="kpi-trend"><span class="${k.trendDirection}">${k.trend}</span><span class="trend-suffix">${k.complement}</span></div></div></div>`}
function overviewKpiPanel(p){return`<section class="kpi-panel"><div class="kpi-panel-top"><div class="card-title">Principais Indicadores - KPIs Recompra & Retenção</div><button class="filter-toggle" id="comparisonToggle" type="button" aria-expanded="${state.comparisonOpen?'true':'false'}"><span class="filter-toggle-icon">${ICONS.filter}</span><span class="filter-toggle-label">Filtros de comparação</span><span class="filter-toggle-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button></div><div class="analysis-period comparison-filter ${state.comparisonOpen?'':'collapsed'}" id="comparisonFilterPanel"><div class="comparison-filter-content"><div class="analysis-period-title">Período da Análise</div><div class="analysis-period-fields"><label>Início<input id="analysisStart" type="date" value="2025-01-01"></label><label>Término<input id="analysisEnd" type="date" value="2025-12-31"></label></div><div class="comparison-divider"></div><div class="analysis-period-title">Base de comparação</div><div class="comparison-grid"><label class="comparison-mode">Comparar com<select id="comparisonMode"><option value="previous">Período anterior automático</option><option value="day">Outro dia</option><option value="week">Outra semana</option><option value="month">Outro mês</option><option value="year">Outro ano</option><option value="manual">Personalizado</option></select></label><label>Início comparação<input id="comparisonStart" type="date"></label><label>Término comparação<input id="comparisonEnd" type="date"></label></div><div id="comparisonHint" class="comparison-hint"></div></div></div><div class="overview-kpis"><div class="kpi-featured-row">${p.kpis.slice(0,2).map(k=>kpiHtml(k,'kpi-large')).join('')}</div><div class="kpi-small-row">${p.kpis.slice(2).map(k=>kpiHtml(k,'kpi-small')).join('')}</div></div></section>`}
function overview(){const p=DATA.periods[state.period];return head(DATA.meta.title,DATA.meta.subtitle,null,false)+overviewKpiPanel(p)+`<section class="ltv-full"><div class="card"><div class="card-head"><div class="card-title">LTV (Acumulado) - KPI Fidelização</div><select class="ltv-filter"><option>Selecione período</option><option>Trimestral</option><option>Anual</option></select></div><div class="legend" id="chart2Legend"></div><svg class="chart chart-wide" viewBox="0 0 900 260" preserveAspectRatio="none" id="chart2"></svg></div></section>`}
function rankings(type){const titles={products:['Produtos','Acompanhe os produtos com maior impacto em recompra e retenção.'],channels:['Canais','Visualize os canais com maior contribuição para recompra e retenção.'],promotions:['Promoções','Entenda quais promoções impulsionam recompra e retenção.']};return head(titles[type][0],titles[type][1],DATA.periods[state.period])+`<section class="ranking-stack">${DATA.rankings[type].map(c=>`<div class="mini"><h4>${c.title}</h4><div class="mini-row head"><span>${c.typeLabel}</span><span></span><span>${c.valueLabel}</span></div>${c.items.map(it=>`<div class="mini-row"><span class="mini-name">${it[0]}</span><div class="bar ${c.colorClass}"><i style="width:${it[2]}%"></i></div><span class="pct">${it[1]}</span></div>`).join('')}</div>`).join('')}</section>`}
function campaigns(){const c=DATA.campaigns;return head(c.title,c.subtitle,null,false)+`<section class="sim-grid-top campaign-config-grid"><div class="card campaign-form-card"><div class="section-label">1. Defina sua campanha</div><div class="form-grid campaign-form-grid">${[
['Nome da campanha','campaignName','text'],
['Categoria da oferta','category','select'],
['Tipo de promoção','promotionType','select'],
['Canal desejado','channel','select'],
['Probabilidade de compra mínima desejada','minimumProbability','text'],
['Quantidade de clientes','quantity','number'],
['Início da campanha','campaignStart','date'],
['Fim da campanha','campaignEnd','date'],
['Região','region','select']
].map(f=>`<div class="field"><label>${f[0]}</label>${f[2]==='select'?`<select><option>${c.form[f[1]]||''}</option></select>`:`<input type="${f[2]}" value="${c.form[f[1]]||''}">`}</div>`).join('')}</div><button class="submit-btn">Gerar previsão</button></div><div class="card campaign-summary-card"><div class="section-label">2. Resumo da previsão</div><div class="summary-grid summary-column">${[
['users','500','Total de clientes retornados'],
['trend','78%','Probabilidade média de compra'],
['money','1.250,00','Faturamento previsto (R$)']
].map(s=>`<div class="summary-card"><div class="summary-icon">${ICONS[s[0]]}</div><div><div class="summary-value">${s[1]}</div><div class="summary-label">${s[2]}</div></div></div>`).join('')}</div></div></section><section class="clients-section"><div class="card"><div class="clients-head"><div class="section-label">3. Clientes recomendados</div><button class="ghost-btn export-btn">${ICONS.download}Exportar .csv</button></div><div class="table-wrap"><table class="sim-table"><thead><tr><th>Rank</th><th>ID Cliente</th><th>Probabilidade</th><th>Faturamento previsto (R$)</th></tr></thead><tbody>${c.clients.map(r=>`<tr><td>${r.rank}</td><td>${r.id}</td><td><span class="badge">${r.prob}</span></td><td>${r.revenue}</td></tr>`).join('')}</tbody></table></div></div></section>`}
function legend(id,series){$(id).innerHTML=series.map(s=>`<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}
function line(svgId,d){const svg=$(svgId),W=700,H=260,pL=54,pR=58,pT=20,pB=34,step=(W-pL-pR)/(d.labels.length-1);let h='';for(let i=0;i<=5;i++){let y=pT+i*((H-pT-pB)/5),lv=Math.round(d.yLeftMax-i*d.yLeftMax/5),rv=(d.yRightMax-i*d.yRightMax/5).toFixed(1);h+=`<line x1="${pL}" y1="${y}" x2="${W-pR}" y2="${y}" stroke="${COLORS.line}" stroke-dasharray="3 4"/><text x="${pL-10}" y="${y+4}" text-anchor="end" font-size="10" fill="${COLORS.muted}">${lv}%</text><text x="${W-pR+10}" y="${y+4}" font-size="10" fill="${COLORS.muted}">R$ ${rv}</text>`}d.labels.forEach((lb,i)=>h+=`<text x="${pL+i*step}" y="${H-10}" text-anchor="middle" font-size="10" fill="${COLORS.muted}">${lb}</text>`);d.series.forEach(s=>{let pts=s.data.map((v,i)=>[pL+i*step,pT+(1-v/(s.axis==='right'?d.yRightMax:d.yLeftMax))*(H-pT-pB)]);h+=`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linecap="round"/>`;pts.forEach(p=>h+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#fff" stroke="${s.color}" stroke-width="2"/>`)});svg.innerHTML=h}
function area(svgId,d){
const svg=$(svgId),W=900,H=260,pL=58,pR=42,pT=20,pB=36;
const chartInsetL=62, chartInsetR=62;
const axisLabelX=pL-10;
const plotL=pL+chartInsetL;
const plotR=W-pR-chartInsetR;
const plotW=plotR-plotL;
const step=plotW/(d.data.length-1);
let h='';
for(let i=0;i<=4;i++){
  let y=pT+i*((H-pT-pB)/4),v=(d.max-i*d.max/4).toFixed(2);
  h+=`<line x1="${plotL}" y1="${y}" x2="${plotR}" y2="${y}" stroke="${COLORS.line}" stroke-dasharray="3 4"/>`;
  h+=`<text x="${axisLabelX}" y="${y+4}" text-anchor="end" font-size="10" fill="${COLORS.muted}">R$ ${v}</text>`;
}
d.labels.forEach((lb,i)=>h+=`<text x="${plotL+i*step}" y="${H-10}" text-anchor="middle" font-size="10" fill="${COLORS.muted}">${lb}</text>`);
let pts=d.data.map((v,i)=>[plotL+i*step,pT+(1-v/d.max)*(H-pT-pB)]),path=pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
h+=`<path d="${path} L${pts.at(-1)[0]} ${H-pB} L${pts[0][0]} ${H-pB} Z" fill="rgba(40,169,86,.12)"/>`;
h+=`<path d="${path}" fill="none" stroke="${COLORS.green}" stroke-width="2.4"/>`;
pts.forEach((p,i)=>h+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff" stroke="${COLORS.green}" stroke-width="2"/><text x="${p[0]}" y="${p[1]-10}" text-anchor="middle" font-size="10" font-weight="700" fill="${COLORS.ink}">${d.data[i].toFixed(2)}</text>`);
svg.innerHTML=h;
}

function parseLocalDate(value){
  if(!value) return null;
  const [y,m,d]=value.split('-').map(Number);
  return new Date(y,m-1,d);
}
function formatLocalDate(date){
  const y=date.getFullYear();
  const m=String(date.getMonth()+1).padStart(2,'0');
  const d=String(date.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}
function addDays(date,days){
  const next=new Date(date);
  next.setDate(next.getDate()+days);
  return next;
}
function inclusiveDays(start,end){
  if(!start||!end) return 0;
  return Math.round((end-start)/86400000)+1;
}
function isFullMonth(start,end){
  if(!start||!end) return false;
  const last=new Date(start.getFullYear(),start.getMonth()+1,0);
  return start.getDate()===1 && end.getFullYear()===last.getFullYear() && end.getMonth()===last.getMonth() && end.getDate()===last.getDate();
}
function isFullYear(start,end){
  return start&&end&&start.getMonth()===0&&start.getDate()===1&&end.getMonth()===11&&end.getDate()===31&&start.getFullYear()===end.getFullYear();
}
function updateComparisonFilter(){
  const startInput=$('analysisStart'), endInput=$('analysisEnd'), modeInput=$('comparisonMode');
  const compStartInput=$('comparisonStart'), compEndInput=$('comparisonEnd'), hint=$('comparisonHint');
  if(!startInput||!endInput||!modeInput||!compStartInput||!compEndInput||!hint) return;
  const start=parseLocalDate(startInput.value), end=parseLocalDate(endInput.value);
  const days=inclusiveDays(start,end);
  const mode=modeInput.value;
  let compStart=null, compEnd=null;
  let message='A comparação precisa ter a mesma quantidade de dias do período da análise.';
  let status='ok';

  if(start&&end&&days>0){
    if(mode==='month' && isFullMonth(start,end)){
      compStart=new Date(start.getFullYear(),start.getMonth()-1,1);
      compEnd=new Date(start.getFullYear(),start.getMonth(),0);
      message='Comparação automática com o mês anterior, mantendo o mesmo tipo de período fechado.';
    }else if(mode==='year' && isFullYear(start,end)){
      compStart=new Date(start.getFullYear()-1,0,1);
      compEnd=new Date(start.getFullYear()-1,11,31);
      message='Comparação automática com o ano anterior, mantendo o mesmo tipo de período fechado.';
    }else if(mode==='week'){
      compStart=addDays(start,-7);
      compEnd=addDays(end,-7);
      message=days===7?'Comparação automática com a semana anterior.':'Período não tem 7 dias; a comparação foi ajustada com a mesma duração deslocada em 7 dias.';
      status=days===7?'ok':'warn';
    }else if(mode==='day'){
      compStart=addDays(start,-1);
      compEnd=addDays(end,-1);
      message=days===1?'Comparação automática com o dia anterior.':'Período não tem 1 dia; use Personalizado ou ajuste o período para comparar por dia.';
      status=days===1?'ok':'warn';
    }else if(mode==='previous' || mode!=='manual'){
      compStart=addDays(start,-days);
      compEnd=addDays(end,-days);
      message='Comparação automática com o período imediatamente anterior, usando a mesma quantidade de dias.';
    }
  }

  if(mode!=='manual'){
    compStartInput.value=compStart?formatLocalDate(compStart):'';
    compEndInput.value=compEnd?formatLocalDate(compEnd):'';
    compStartInput.readOnly=true;
    compEndInput.readOnly=true;
  }else{
    compStartInput.readOnly=false;
    compEndInput.readOnly=false;
    message='Modo personalizado: escolha livremente o período comparativo, mas ele deve ter a mesma quantidade de dias da análise.';
  }

  const cStart=parseLocalDate(compStartInput.value), cEnd=parseLocalDate(compEndInput.value);
  const compDays=inclusiveDays(cStart,cEnd);
  const invalid=!!(days&&compDays&&days!==compDays);
  if(invalid){
    status='error';
    message=`Comparação inconsistente: análise tem ${days} dia(s) e comparação tem ${compDays} dia(s). Ajuste para manter a mesma duração.`;
  }
  hint.textContent=message;
  hint.dataset.status=status;
  compStartInput.classList.toggle('invalid',invalid);
  compEndInput.classList.toggle('invalid',invalid);
}
function bindComparisonFilter(){
  const toggle=$('comparisonToggle');
  if(toggle){
    toggle.addEventListener('click',()=>{
      state.comparisonOpen=!state.comparisonOpen;
      render();
    });
  }
  ['analysisStart','analysisEnd','comparisonMode','comparisonStart','comparisonEnd'].forEach(id=>{
    const el=$(id);
    if(el) el.addEventListener('change',updateComparisonFilter);
  });
  updateComparisonFilter();
}
function render(){let pc=$('pageContainer');$('lastUpdated').textContent=DATA.meta.lastUpdated;if(state.page==='overview'){pc.innerHTML=overview();let p=DATA.periods[state.period];legend('chart2Legend',[{name:'LTV acumulado',color:COLORS.green}]);area('chart2',p.charts.ltv);bindComparisonFilter()}else if(['products','channels','promotions'].includes(state.page)){pc.innerHTML=rankings(state.page)}else pc.innerHTML=campaigns();document.querySelectorAll('.nav a[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===state.page))}
document.querySelectorAll('.nav a[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();state.page=a.dataset.page;render()}));render();
