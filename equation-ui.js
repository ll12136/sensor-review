/* Only course content goes through this formatter. User answers stay in form.value. */
const StudyMath = (() => {
  "use strict";
  const html = value => String(value).replace(/[&<>"']/g, c => (
    {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]
  ));
  const cache = new Map();
  function equation(tex, display) {
    const key = (display ? "D:" : "I:") + tex;
    if (!cache.has(key)) {
      const output = katex.renderToString(tex, {
        displayMode:display, output:"htmlAndMathml", throwOnError:true,
        strict:"error", trust:false, maxExpand:1000
      });
      cache.set(key, output);
    }
    return cache.get(key);
  }
  function span(tex, display) {
    return '<span class="eq '+(display ? "calc-line" : "eq-inline")+'">'+equation(tex, display)+'</span>';
  }
  function text(value) {
    const source=String(value);
    if (!source.includes("$")) return html(source);
    let out="", start=0;
    for (const m of source.matchAll(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/g)) {
      out += html(source.slice(start,m.index));
      out += span(m[1] || m[2], m[1]!==undefined);
      start=m.index+m[0].length;
    }
    return out+html(source.slice(start));
  }
  function card([name,expressions,tip]) {
    return '<div class="formula"><span class="name">'+html(name)+'</span>'+
      '<span class="eq calc-line">'+expressions.map(t=>equation(t,true)).join("")+'</span>'+
      '<span class="tip">'+text(tip)+'</span></div>';
  }
  function table(rows,lookup) {
    const label=lookup?'题给分度表节选 · 热电势（mV）':'逐行计算与合计';
    return '<div class="table-scroll" role="region" tabindex="0" aria-label="'+label+'"><table class="raw-data'+(lookup?' lookup':'')+'">'+
      (lookup?'<caption>'+label+'</caption>':'')+
      rows.map((row,i)=>'<tr>'+row.map(v=>i===0?'<th scope="col">'+text(v)+'</th>':'<td>'+text(v)+'</td>').join('')+'</tr>').join('')+
      '</table></div>';
  }
  function question(q) {
    const answers=Array.isArray(q.answer)?q.answer.map(a=>'<span class="result-row">'+text(a)+'</span>').join(""):text(q.answer);
    const figure=q.id===10?'<figure class="circuit"><img class="bridge" src="bridge.svg" width="500" height="265" alt="电源左正右负，A 为上端，B 为下端。左上、右上、左下、右下依次为 R1、R4、R2、R3。"><figcaption>第④问接法：对臂同向变化，相邻臂反向变化。</figcaption></figure>':'';
    return '<article class="card focus-card" id="q-'+q.id+'"><div class="qtype">重点题 · 第 '+q.id+' 题</div>'+
      '<h2>'+text(q.title)+'</h2><p class="focus-question">'+text(q.question)+'</p>'+
      figure+'<div class="focus-answer"><b>答案：</b>'+answers+'</div>'+
      '<h3>为什么</h3><p>'+text(q.explain)+'</p>'+(q.table?table(q.table,q.id===17):'')+
      '<h3>答题步骤</h3><ol>'+q.steps.map(s=>'<li>'+text(s)+'</li>').join('')+'</ol>'+
      '<div class="callout"><b>易错提醒：</b>'+text(q.pitfall)+'</div>'+
      '<a class="focus-top" href="#focus">↑ 返回题号</a></article>';
  }
  function index(items) {
    return '<nav class="focus-index" aria-label="按题号跳转">'+items.map(q=>
      '<a href="#q-'+q.id+'" aria-label="第'+q.id+'题：'+html(q.title)+'">'+q.id+'</a>').join("")+'</nav>';
  }
  return Object.freeze({text,card,question,index});
})();
