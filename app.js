(() => {
const app=document.getElementById("app"), nav=document.getElementById("chapterNav");
const S={view:"home",chapter:1,tab:"overview",exam:1};
const ls={get(k,d=""){try{return localStorage.getItem("sensorReview."+k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem("sensorReview."+k,v)}catch(e){}}};
const esc=StudyMath.text;
const ch=id=>DATA.chapters.find(x=>x.id===id);

function renderNav(){nav.innerHTML=DATA.chapters.map(c=>"<a class='chapter-link' data-chapter='"+c.id+"' href='#chapter-"+c.id+"'>"+("0"+c.id).slice(-2)+"　"+esc(c.title.replace(/^第[一二三四五六]章 /,""))+"</a>").join("")}
function progress(){let total=0,done=0;DATA.chapters.forEach(c=>{["fill","mc","short","calc"].forEach(k=>c[k].forEach((x,i)=>{total++;if(ls.get("done-"+c.id+"-"+k+"-"+i)==="1")done++}))});return {total:total,done:done,pct:total?Math.round(done/total*100):0}}
function header(title,sub,eyebrow){return "<section class='hero'><div><div class='eyebrow'>"+esc(eyebrow)+"</div><h1>"+esc(title)+"</h1><p>"+esc(sub)+"</p></div></section>"}
function renderHome(){let p=progress();app.innerHTML=header("六章复习，按考点练到会","先看核心卡片，再做填空、选择、简答和计算。作答状态只保存在当前浏览器。","REVIEW HUB · 2026")+"<div class='progress'><span class='small'>总体练习进度</span><br><strong>"+p.pct+"%</strong><div class='bar'><i style='width:"+p.pct+"%'></i></div><span class='small'>"+p.done+"/"+p.total+" 项已标记完成</span></div><div class='callout'><b>推荐顺序：</b>看卡片→口述记忆句→做填空和选择→写简答、计算→做模拟卷。不会的题先写步骤，再展开答案。</div><h2 class='title'>六章入口</h2><div class='grid'>"+DATA.chapters.map(c=>"<article class='card chapter-card' data-open='"+c.id+"'><div class='chapter-no'>CHAPTER "+("0"+c.id).slice(-2)+" · 课件第 "+esc(c.pages)+" 页</div><h3>"+esc(c.title)+"</h3><p>"+esc(c.subtitle)+"</p><div>"+c.tags.map(t=>"<span class='tag'>"+esc(t)+"</span>").join("")+"</div></article>").join("")+"</div><h2 class='title'>做题说明</h2><div class='grid'><div class='card'><h3>填空</h3><p>先口述关键词，再输入答案。</p></div><div class='card'><h3>选择</h3><p>先选择，再点“查看解析”核对答案。</p></div><div class='card'><h3>简答与计算</h3><p>先写自己的步骤，再展开参考答案。</p></div></div>"}
function tabs(items,active,attr){return "<div class='tabs'>"+items.map(x=>"<button class='tab "+(x[0]===active?"active":"")+"' data-"+attr+"='"+x[0]+"'>"+x[1]+"</button>").join("")+"</div>"}
function renderChapter(){let c=ch(S.chapter),body="";if(S.tab==="overview")body=overview(c);if(S.tab==="fill")body=practice(c,"fill","填空训练");if(S.tab==="mc")body=practice(c,"mc","选择训练");if(S.tab==="short")body=practice(c,"short","简答题");if(S.tab==="calc")body=practice(c,"calc","计算题");app.innerHTML="<button class='back' data-view='home'>← 返回总览</button>"+header(c.title,c.subtitle,"CHAPTER "+("0"+c.id).slice(-2)+" · 课件第 "+c.pages+" 页")+tabs([['overview','核心卡片'],['fill','填空'],['mc','选择'],['short','简答'],['calc','计算']],S.tab,'tab')+body}
function overview(c){return "<div class='two'><div><div class='card'><h2>本章一句话</h2><p>"+esc(c.summary)+"</p><a class='note-link' href='notes/"+("0"+c.id).slice(-2)+".html'>逐页讲解（含配图） →</a><a class='note-link jump-math' href='#chapter-"+c.id+"-formulas'>直达必背公式 ↓</a></div><h2 class='title'>核心考点</h2>"+c.points.map(x=>"<div class='card' style='margin:10px 0'><h3>"+esc(x[0])+"</h3><p>"+esc(x[1])+"</p></div>").join("")+"</div><aside><div class='card' id='formula-list'><h3>必背公式</h3>"+c.formulas.map(StudyMath.card).join("")+"</div><div class='card' style='margin-top:15px'><h3>记忆句</h3><div class='callout'>"+esc(c.memory)+"</div></div></aside></div>"}
function qTitle(type,i,q){return "<div class='qtype'>"+esc(type)+" · 第"+(i+1)+"题</div><h4>"+esc(q)+"</h4>"}
function practice(c,type,title){let arr=c[type],html="<div class='card'><h2>"+title+"</h2><p class='small'>先作答，再展开参考答案。答案框会自动保存。</p>";arr.forEach((x,i)=>{if(type==="mc"){html+="<div class='question'>"+qTitle("选择",i,x[0])+"<div>"+x[1].map((o,j)=>"<label class='option'><input type='radio' name='c"+c.id+"-"+type+"-"+i+"' value='"+j+"'>"+String.fromCharCode(65+j)+"．"+esc(o)+"</label>").join("")+"</div><div class='solution'>答案："+String.fromCharCode(65+x[2])+"。"+esc(x[3])+"</div><button class='reveal'>查看解析</button></div>"}else{html+="<div class='question'>"+qTitle(title,i,x[0])+(type==="fill"?"<input class='answer' data-key='c"+c.id+"-"+type+"-"+i+"' placeholder='写出答案'>":"<textarea class='answer' data-key='c"+c.id+"-"+type+"-"+i+"' placeholder='写下你的答案或计算步骤'></textarea>")+"<div class='solution'>参考答案："+esc(x[1])+(x[2]?"<br><span class='quiz-step'>步骤提示："+esc(x[2])+"</span>":"")+"</div><button class='reveal'>查看答案</button></div>"}});html+="<div><button class='check' data-complete='"+type+"' data-total='"+arr.length+"'>我完成了本组</button></div></div>";return html}
function renderFocus(){
  app.innerHTML="<button class='back' data-view='home'>← 返回总览</button>"+
    header("重点题讲解","按题号跳转。第 10 题算电桥，第 15 题换弧度，第 16 题拟合直线，第 17 题查分度表。","FOCUS QUESTIONS · 17")+
    StudyMath.index(FOCUS)+FOCUS.map(StudyMath.question).join("");
}
function renderExam(){let e=DATA.exams.find(x=>x.id===S.exam);app.innerHTML="<button class='back' data-view='home'>← 返回总览</button>"+header(e.title,e.desc+" 客观题可自查，简答和计算展开参考答案。","MOCK EXAM · "+(e.id===1?"A":"B"))+tabs([[1,"模拟卷 A"],[2,"模拟卷 B"]],S.exam,"exam")+"<div class='card'><h2>一、填空题</h2>"+e.fill.map((x,i)=>"<div class='question'>"+qTitle("填空",i,x[0])+"<input class='answer' data-key='e"+e.id+"-f-"+i+"' placeholder='写下答案'><div class='solution'>参考答案："+esc(x[1])+"</div><button class='reveal'>查看答案</button></div>").join("")+"</div><div class='card'><h2>二、选择题</h2>"+e.mc.map((x,i)=>"<div class='question'>"+qTitle("选择",i,x[0])+x[1].map((o,j)=>"<label class='option'><input type='radio' name='e"+e.id+"-m-"+i+"' value='"+j+"'>"+String.fromCharCode(65+j)+"．"+esc(o)+"</label>").join("")+"<div class='solution'>答案："+String.fromCharCode(65+x[2])+"。"+esc(x[3])+"</div><button class='reveal'>查看解析</button></div>").join("")+"</div><div class='card'><h2>三、简答题</h2>"+e.short.map((x,i)=>textCard(x,i,"e"+e.id+"-s-","简答")).join("")+"</div><div class='card'><h2>四、计算题</h2>"+e.calc.map((x,i)=>textCard(x,i,"e"+e.id+"-c-","计算")).join("")+"</div>"}
function textCard(x,i,key,type){return "<div class='question'>"+qTitle(type,i,x[0])+"<textarea class='answer' data-key='"+key+i+"' placeholder='写下步骤'></textarea><div class='solution'>参考答案："+esc(x[1])+(x[2]?"<br><span class='quiz-step'>"+esc(x[2])+"</span>":"")+"</div><button class='reveal'>查看答案</button></div>"}
function loadInputs(){document.querySelectorAll("[data-key]").forEach(x=>{x.value=ls.get(x.dataset.key,"");x.oninput=()=>ls.set(x.dataset.key,x.value)})}
function render(){if(S.view==="home")renderHome();else if(S.view==="focus")renderFocus();else if(S.view==="exam")renderExam();else renderChapter();loadInputs();document.querySelectorAll('.reveal').forEach(btn=>btn.setAttribute('aria-expanded','false'));document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.view===S.view))}
function route(){
  const hash=location.hash.slice(1);
  const chapter=/^chapter-([1-6])(?:-(fill|mc|short|calc|formulas))?$/.exec(hash);
  const formulas=chapter&&chapter[2]==='formulas';
  const target=/^q-([1-9]|1[0-7])$/.exec(hash);
  const exam=/^exam(?:-([12]))?$/.exec(hash);
  if(chapter){
    S.chapter=Number(chapter[1]); S.tab=formulas?'overview':(chapter[2]||'overview'); S.view='chapter';
  }else if(target||hash==='focus'){
    S.view='focus';
  }else if(exam){
    S.view='exam'; S.exam=Number(exam[1]||1);
  }else S.view='home';
  render();
  document.querySelectorAll('[data-chapter]').forEach(link=>{
    if(S.view==='chapter'&&Number(link.dataset.chapter)===S.chapter) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if(target||formulas){
    const el=document.getElementById(formulas?'formula-list':hash);
    el.scrollIntoView({block:'start'});
    document.fonts.ready.then(()=>{if(location.hash==='#'+hash&&el.isConnected)el.scrollIntoView({block:'start'})});
  }else window.scrollTo(0,0);
}
function go(where){
  if(location.hash==='#'+where)route();
  else location.hash=where;
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-view],[data-open],[data-chapter],[data-tab],[data-exam],[data-complete],.reveal');
  if(!t)return;
  if(t.classList.contains('reveal')){
    const s=t.parentElement.querySelector('.solution');
    const open=s.classList.toggle('show');
    t.setAttribute('aria-expanded',String(open));
    t.textContent=open?'收起解析':(t.parentElement.querySelector('input[type=radio]')?'查看解析':'查看答案');
    return;
  }
  if(t.dataset.view){go(t.dataset.view);return}
  if(t.dataset.chapter)return; // use the normal anchor, including open-in-new-tab
  if(t.dataset.open){go('chapter-'+t.dataset.open);return}
  if(t.dataset.tab){go('chapter-'+S.chapter+(t.dataset.tab==='overview'?'':'-'+t.dataset.tab));return}
  if(t.dataset.exam){go('exam-'+t.dataset.exam);return}
  if(t.dataset.complete){
    const total=Number(t.dataset.total||0);
    for(let i=0;i<total;i++)ls.set('done-'+S.chapter+'-'+t.dataset.complete+'-'+i,'1');
    t.textContent='已标记完成 ✓';
  }
});

document.getElementById("resetBtn").onclick=()=>{if(confirm("清空本网站保存在本机的答题和进度？")){Object.keys(localStorage).filter(k=>k.startsWith("sensorReview.")).forEach(k=>localStorage.removeItem(k));location.reload()}};
renderNav();
window.addEventListener('hashchange',route);
route();
})();
