/* Caino page engine · fixed zone · do not edit */
(function(){
var S=window.CAINO||{};
var css=[
":root{--bg:#F7F1EF;--tx:#2A1A1D;--sb:#9A8587;--ln:rgba(42,26,29,.11);--ac:#8E2F45;--as:rgba(142,47,69,.09);--on:#FFF7F5;--ot:#EDE2DF}",
"@media (prefers-color-scheme:dark){:root{--bg:#120B0D;--tx:#F1E4E2;--sb:#9C8588;--ln:rgba(241,228,226,.10);--ac:#D4788A;--as:rgba(212,120,138,.13);--on:#1A0D10;--ot:#201518}}",
"*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}",
"html,body{height:100%}",
"body{background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;display:flex;flex-direction:column;overflow:hidden}",
".sf{font-family:'Noto Serif SC','Songti SC','STSong','Source Han Serif SC','SimSun',serif}",
"button,input,textarea{font:inherit;color:inherit;border:0;background:none;outline:none}",
".top{flex:none;display:flex;align-items:baseline;justify-content:space-between;padding:18px 22px 12px}",
".logo{font-size:21px;font-weight:700;letter-spacing:.16em}",
".up{font-size:11px;color:var(--sb);margin-left:10px;font-weight:400;letter-spacing:.04em}",
".act{display:flex;gap:18px;font-size:13px}",
".act span{color:var(--ac);cursor:pointer;letter-spacing:.08em}",
".cp{display:none}.cp.on{display:inline}",
".sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}",
".pad{padding-bottom:26px}",
".post{padding:20px 22px 16px;border-top:.5px solid var(--ln);animation:up .3s ease both}",
".ph{display:flex;align-items:center;gap:11px}",
".av{flex:none;width:34px;height:34px;border-radius:50%;border:.5px solid var(--ac);background:var(--as);color:var(--ac);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:600}",
".nm{font-size:14.5px;font-weight:600;display:flex;align-items:center;gap:6px}",
".vt{font-size:9.5px;line-height:1;padding:2px 3px;border:.5px solid var(--ac);color:var(--ac);border-radius:3px}",
".vt.g{background:var(--ac);color:var(--on)}",
".hs{font-size:11.5px;color:var(--sb);margin-top:2px;letter-spacing:.02em}",
".tx{margin-top:13px;font-size:15px;line-height:1.85;white-space:pre-wrap;word-break:break-word}",
".lg{margin-top:9px;font-size:11px;color:var(--sb)}",
".md{margin-top:13px;padding-left:12px;border-left:1.5px solid var(--ac)}",
".md .mh{display:flex;justify-content:space-between;font-size:12.5px;cursor:pointer;color:var(--sb)}",
".md .mh span:last-child{color:var(--ac)}",
".md .mt{display:none;margin-top:7px;font-size:12.5px;line-height:1.85;color:var(--sb)}",
".md.on .mt{display:block}",
".st{margin-top:15px;display:flex;gap:20px;font-size:12px;color:var(--sb);letter-spacing:.04em;font-variant-numeric:tabular-nums}",
".st span{cursor:pointer}",
".st .vw{margin-left:auto;cursor:default}",
".st .lk.on,.st .cm.on{color:var(--ac);font-weight:700}",
".cs{display:none;margin-top:12px}",
".cs.on{display:block}",
".c{padding:10px 0 2px}",
".c .cn{font-size:13px;font-weight:600}",
".c .ct{margin-top:3px;font-size:14px;line-height:1.7;word-break:break-word}",
".c .cf{margin-top:4px;font-size:11.5px;color:var(--sb);display:flex;gap:16px}",
".c .cf em{font-style:normal;cursor:pointer;color:var(--ac)}",
".rp{margin:7px 0 0 2px;padding-left:12px;border-left:.5px solid var(--ln)}",
".rp .c{padding:6px 0 1px}.rp .cn{font-size:12.5px}.rp .ct{font-size:13.5px}",
".to{color:var(--sb);font-weight:400}",
".ci{display:flex;gap:10px;margin-top:12px;align-items:center;border-top:.5px solid var(--ln);padding-top:11px}",
".ci .tg{display:none;font-size:11.5px;color:var(--ac);white-space:nowrap;max-width:44%;overflow:hidden;text-overflow:ellipsis;cursor:pointer}",
".ci .tg.on{display:block}",
".ci input{flex:1;min-width:0;font-size:13.5px;padding:5px 0}",
".ci input::placeholder,textarea::placeholder{color:var(--sb)}",
".go{flex:none;font-size:13px;color:var(--ac);font-weight:700;cursor:pointer;letter-spacing:.1em;padding:4px 2px}",
".hh{padding:6px 22px 14px}",
".hh b{font-size:22px;font-weight:700;letter-spacing:.14em}.hh span{font-size:11px;color:var(--sb);margin-left:10px}",
".hr{border-top:.5px solid var(--ln);animation:up .3s ease both}",
".hw{display:flex;align-items:baseline;gap:14px;padding:18px 22px;cursor:pointer}",
".rk{flex:none;width:26px;font-size:17px;font-style:italic;color:var(--sb)}",
".r1 .rk,.r2 .rk,.r3 .rk{color:var(--ac)}",
".hb{flex:1;min-width:0}",
".ht{font-size:16px;font-weight:600;line-height:1.5}",
".hm{margin-top:4px;font-size:11.5px;color:var(--sb);letter-spacing:.04em}",
".tg2{flex:none;font-size:11px;color:var(--ac);border:.5px solid var(--ac);border-radius:4px;padding:1px 6px}",
".hd{display:none;background:var(--as)}",
".hr.on .hd{display:block}",
".hi{padding:2px 22px 14px 62px;font-size:13px;line-height:1.8;color:var(--sb)}",
".hd .post{border-top:.5px solid var(--ln)}",
".dr{display:flex;align-items:center;gap:14px;padding:17px 22px;border-top:.5px solid var(--ln);cursor:pointer;animation:up .3s ease both}",
".dr .av{width:42px;height:42px;font-size:16px}",
".db{flex:1;min-width:0}",
".dn{font-size:15px;font-weight:600;display:flex;justify-content:space-between;gap:8px}",
".dn span{font-size:11px;color:var(--sb);font-weight:400;flex:none}",
".dp{margin-top:4px;font-size:13px;color:var(--sb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".ud{flex:none;width:7px;height:7px;border-radius:50%;background:var(--ac)}",
".chat{display:none;flex:1;flex-direction:column;min-height:0}",
".chat.on{display:flex}",
".ch{flex:none;display:flex;align-items:center;gap:10px;padding:16px 18px 12px;border-bottom:.5px solid var(--ln)}",
".bk{font-size:24px;line-height:1;color:var(--ac);cursor:pointer;padding:0 8px 3px 0}",
".ch .t{font-size:15px;font-weight:600}.ch .s{font-size:11px;color:var(--sb)}",
".cl{flex:1;overflow-y:auto;padding:8px 18px 6px}",
".sp{text-align:center;font-size:11px;color:var(--sb);margin:16px 0 8px;letter-spacing:.06em}",
".bw{display:flex;margin:6px 0}",
".bw.me{justify-content:flex-end}",
".bb{max-width:78%;padding:10px 14px;border-radius:14px;font-size:14.5px;line-height:1.65;word-break:break-word;white-space:pre-wrap;background:var(--ot)}",
".bw.me .bb{background:var(--ac);color:var(--on)}",
".bb .k{display:block;font-size:11.5px;font-weight:600;opacity:.75;margin-bottom:3px;cursor:pointer}",
".bb .d{display:none;margin-top:6px;font-size:12.5px;line-height:1.75;opacity:.88}",
".bb.on .d{display:block}",
".bb.vc .k{margin:0}",
".cb{flex:none;border-top:.5px solid var(--ln);padding:9px 16px 12px}",
".md2{display:flex;gap:16px;margin-bottom:6px;font-size:12px;color:var(--sb)}",
".md2 span{cursor:pointer}.md2 span.on{color:var(--ac);font-weight:700}",
".cb .rw{display:flex;gap:10px;align-items:flex-end}",
".cb textarea{flex:1;min-width:0;font-size:14px;line-height:1.5;resize:none;max-height:90px;padding:6px 0}",
".nav{flex:none;display:flex;border-top:.5px solid var(--ln);padding:0 10px 4px;background:var(--bg)}",
".nv{flex:1;text-align:center;padding:14px 0 13px;font-size:13.5px;letter-spacing:.2em;color:var(--sb);position:relative;cursor:pointer}",
".nv.on{color:var(--ac);font-weight:700}",
".nv.on:before{content:'';position:absolute;top:-.5px;left:50%;width:18px;margin-left:-9px;height:1.5px;background:var(--ac)}",
".nv i{font-style:normal;font-size:10.5px;margin-left:4px;letter-spacing:0;vertical-align:2px}",
".nt{padding:70px 0;text-align:center;font-size:13px;color:var(--sb)}",
".ts{white-space:nowrap;position:fixed;left:50%;bottom:80px;transform:translateX(-50%);background:var(--tx);color:var(--bg);font-size:12.5px;padding:8px 18px;border-radius:99px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:9}",
".ts.on{opacity:1}",
".sh{position:fixed;inset:0;background:rgba(0,0,0,.5);display:none;align-items:flex-end;z-index:8}",
".sh.on{display:flex}",
".sh>div{width:100%;background:var(--bg);border-top:.5px solid var(--ac);padding:18px 22px 22px}",
".sh p{font-size:12px;color:var(--sb);margin-bottom:10px;letter-spacing:.06em}",
".sh textarea{width:100%;height:120px;border-bottom:.5px solid var(--ln);font-size:15px;line-height:1.7;resize:none}",
".sh input{width:100%;border-bottom:.5px solid var(--ln);font-size:13.5px;padding:9px 0;margin-top:6px}",
".sh .bt{display:flex;justify-content:space-between;margin-top:14px;font-size:13.5px;letter-spacing:.1em}",
".sh .bt span{cursor:pointer;color:var(--sb)}.sh .bt span:last-child{color:var(--ac);font-weight:700}",
".sh .md2{margin-bottom:8px}",
"@keyframes up{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"
].join("\n");
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
if(S.accent&&/^#[0-9A-Fa-f]{6}$/.test(S.accent)){document.documentElement.style.setProperty("--ac",S.accent)}

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function avatar(n){return el("div","av",(n||"?").replace(/^@/,"").charAt(0).toUpperCase())}
function num(s){s=String(s==null?"0":s).replace(/,/g,"");var m=s.match(/^([\d.]+)万$/);return m?Math.round(parseFloat(m[1])*10000):(parseInt(s,10)||0)}
function fmt(n){return n.toLocaleString("en-US")}
var log=[],cpBtn,toast,sheet,sheetTa,pubSheet;
function addLog(s){log.push(s);cpBtn.classList.add("on")}
function say(t){toast.textContent=t;toast.classList.add("on");setTimeout(function(){toast.classList.remove("on")},1800)}
function summary(){return "【Caino 操作小结】\n"+log.map(function(x,i){return (i+1)+". "+x}).join("\n")}
function copy(){
  var t=summary();
  function fb(){sheetTa.value=t;sheet.classList.add("on");sheetTa.focus();sheetTa.select()}
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){say("已复制，粘贴回对话即可")},fb);return}}catch(e){}
  fb();
}
function mins(t){var m=String(t||"").match(/(\d+):(\d+)/);return m?(+m[1])*60+(+m[2]):0}

function postNode(p){
  var box=el("div","post");
  var ph=el("div","ph");ph.appendChild(avatar(p.name));
  var w=el("div");var nm=el("div","nm");nm.appendChild(el("span",null,p.name));
  if(p.v){nm.appendChild(el("span","vt"+(p.v==="gold"?" g":""),"V"))}
  w.appendChild(nm);w.appendChild(el("div","hs","@"+(p.handle||"")+"　"+(p.time||"")));
  ph.appendChild(w);box.appendChild(ph);
  if(p.lang)box.appendChild(el("div","lg","翻译自 "+p.lang));
  box.appendChild(el("div","tx",p.text||""));
  if(p.media){
    var m=el("div","md"),h=el("div","mh");
    h.appendChild(el("span",null,(p.media.type==="视频"?"视频":"图片")+" · "+(p.media.info||"")));
    var tg=el("span",null,"看画面");h.appendChild(tg);m.appendChild(h);
    m.appendChild(el("div","mt",p.media.desc||""));
    h.onclick=function(){m.classList.toggle("on");tg.textContent=m.classList.contains("on")?"收起":"看画面"};
    box.appendChild(m);
  }
  var s=p.stats||{},stb=el("div","st");
  var lk=el("span","lk","喜欢 "+(s.l||"0")),cm=el("span","cm","回应 "+(s.c||"0")),rt=el("span",null,"转发 "+(s.r||"0")),vw=el("span","vw","浏览 "+(s.v||"0"));
  [lk,cm,rt,vw].forEach(function(x){stb.appendChild(x)});box.appendChild(stb);
  var liked=false,base=num(s.l);
  lk.onclick=function(){liked=!liked;lk.classList.toggle("on",liked);lk.textContent="喜欢 "+(liked?fmt(base+1):(s.l||"0"));addLog((liked?"点赞了 @":"取消点赞 @")+p.handle+" 的帖子")};
  var cs=el("div","cs"),list=el("div");cs.appendChild(list);
  var target=null;
  function cNode(c,isReply){
    var d=el("div","c"),n=el("div","cn");n.appendChild(el("span",null,c.name));
    if(c.to){n.appendChild(el("span","to"," 回复 "+c.to))}
    d.appendChild(n);d.appendChild(el("div","ct",c.text||""));
    var f=el("div","cf");f.appendChild(el("span",null,"♥ "+(c.like!=null?c.like:0)));
    var rp=el("em",null,"回复");rp.onclick=function(){target=c.name;tag.textContent="回复 "+c.name+" ✕";tag.classList.add("on");inp.focus()};
    f.appendChild(rp);d.appendChild(f);
    if(!isReply&&c.replies&&c.replies.length){var r=el("div","rp");c.replies.forEach(function(x){r.appendChild(cNode(x,true))});d.appendChild(r)}
    return d;
  }
  (p.comments||[]).forEach(function(c){list.appendChild(cNode(c,false))});
  var ci=el("div","ci"),tag=el("span","tg"),inp=el("input"),sd=el("span","go","发送");
  inp.placeholder="写下你的回应…";inp.setAttribute("enterkeyhint","send");
  tag.onclick=function(){target=null;tag.classList.remove("on")};
  sd.onclick=function(){
    var v=inp.value.trim();if(!v)return;
    var d=el("div","c"),n=el("div","cn");n.appendChild(el("span",null,"你"));
    if(target)n.appendChild(el("span","to"," 回复 "+target));
    d.appendChild(n);d.appendChild(el("div","ct",v));list.insertBefore(d,list.firstChild);
    addLog((target?"在 @"+p.handle+" 的帖子下回复 "+target+"：":"评论了 @"+p.handle+" 的帖子：")+v);
    inp.value="";target=null;tag.classList.remove("on");
  };
  ci.appendChild(tag);ci.appendChild(inp);ci.appendChild(sd);cs.appendChild(ci);box.appendChild(cs);
  cm.onclick=function(){cs.classList.toggle("on");cm.classList.toggle("on")};
  return box;
}

var root=document.getElementById("root");
var top=el("div","top"),logo=el("div","logo sf");
logo.appendChild(document.createTextNode("CAINO"));logo.appendChild(el("span","up",S.updated||"刚刚刷新"));
var act=el("div","act"),pubBtn=el("span",null,"发帖");cpBtn=el("span","cp","复制小结");cpBtn.onclick=copy;
act.appendChild(pubBtn);act.appendChild(cpBtn);top.appendChild(logo);top.appendChild(act);root.appendChild(top);

var feed=S.feed||[],hot=S.hot||[],dm=S.dm||[];
var wrap=el("div");wrap.style.cssText="flex:1;display:flex;flex-direction:column;min-height:0";root.appendChild(wrap);
var nav=el("div","nav"),navEls={},panes={};
[["feed","帖子"],["hot","热榜"],["dm","私信"]].forEach(function(n){var t=el("div","nv",n[1]);t.onclick=function(){go(n[0])};nav.appendChild(t);navEls[n[0]]=t});

var pf=el("div","sc"),pfi=el("div","pad");feed.forEach(function(p){pfi.appendChild(postNode(p))});
if(!feed.length)pfi.appendChild(el("div","nt","暂时没有新帖子"));pf.appendChild(pfi);

var ph=el("div","sc"),phi=el("div","pad");
var hh=el("div","hh");hh.appendChild(el("b","sf","热榜"));hh.appendChild(el("span",null,"按热度排序"));phi.appendChild(hh);
hot.forEach(function(h,i){
  var r=el("div","hr r"+(i+1)),w=el("div","hw");
  w.appendChild(el("div","rk sf",(i<9?"0":"")+(i+1)));
  var b=el("div","hb");b.appendChild(el("div","ht sf",h.title||""));b.appendChild(el("div","hm",(h.cat||"")+"　热度 "+(h.heat||"")));
  w.appendChild(b);if(h.tag)w.appendChild(el("span","tg2",h.tag));
  var d=el("div","hd");d.appendChild(el("div","hi",h.intro||""));(h.posts||[]).forEach(function(p){d.appendChild(postNode(p))});
  w.onclick=function(){r.classList.toggle("on")};
  r.appendChild(w);r.appendChild(d);phi.appendChild(r);
});
ph.appendChild(phi);

var pd=el("div");pd.style.cssText="flex:1;display:none;flex-direction:column;min-height:0";
var dl=el("div","sc"),dli=el("div","pad");
var chat=el("div","chat"),chTitle=el("div","t"),chSub=el("div","s"),cl=el("div","cl");
var mode="text",cur=null,unread=dm.length;
var dmBadge=el("i",null,"");
function updBadge(){navEls.dm.textContent="私信";if(unread>0){dmBadge.textContent=String(unread);navEls.dm.appendChild(dmBadge)}}
function lastOf(c){var m=c.msgs[c.msgs.length-1]||{};return m.text&&!m.voice?m.text:(m.img?"[图片]":(m.voice?"[语音] "+(m.text||""):(m.video?"[视频]":"")))}
function addBubble(m,me){
  var w=el("div","bw"+(me?" me":"")),b=el("div","bb");
  if(m.img||m.video){
    var k=el("span","k",(m.img?"图片":"视频"+(m.video?" · "+m.video:""))+"　点开看画面");
    b.appendChild(k);b.appendChild(el("div","d",m.img||m.desc||""));k.onclick=function(){b.classList.toggle("on")};
  }else if(m.voice){
    b.className+=" vc";var k2=el("span","k","语音 · "+m.voice+"　点开看文字");
    b.appendChild(k2);b.appendChild(el("div","d",m.text||""));k2.onclick=function(){b.classList.toggle("on")};
  }else b.textContent=m.text||"";
  w.appendChild(b);cl.appendChild(w);
}
function openChat(c,dot){
  cur=c;
  if(dot&&dot.parentNode){dot.parentNode.removeChild(dot);unread--;updBadge()}
  chTitle.textContent=c.name;chSub.textContent="@"+(c.handle||"");
  cl.textContent="";var pd0=null,pm=-1;
  c.msgs.forEach(function(m){
    var mn=mins(m.time),nd=m.day!==pd0||mn-pm>=10;
    if(nd)cl.appendChild(el("div","sp",(m.day||"今日")+" "+(m.time||"")));
    pd0=m.day;pm=mn;addBubble(m,false);
  });
  dl.style.display="none";chat.classList.add("on");nav.style.display="none";top.style.display="none";
  cl.scrollTop=cl.scrollHeight;
}
function closeChat(){chat.classList.remove("on");dl.style.display="";nav.style.display="";top.style.display="";cur=null}
dm.forEach(function(c){
  var row=el("div","dr");row.appendChild(avatar(c.name));
  var b=el("div","db"),n=el("div","dn");n.appendChild(el("span",null,c.name));
  var last=c.msgs[c.msgs.length-1]||{};n.appendChild(el("span",null,(last.day||"")+" "+(last.time||"")));
  b.appendChild(n);b.appendChild(el("div","dp",lastOf(c)));row.appendChild(b);
  var dot=el("div","ud");row.appendChild(dot);
  row.onclick=function(){openChat(c,dot)};dli.appendChild(row);
});
if(!dm.length)dli.appendChild(el("div","nt","没有新私信"));
dl.appendChild(dli);pd.appendChild(dl);

var ch=el("div","ch"),bk=el("div","bk","‹");bk.onclick=closeChat;
var chb=el("div");chb.appendChild(chTitle);chb.appendChild(chSub);ch.appendChild(bk);ch.appendChild(chb);
chat.appendChild(ch);chat.appendChild(cl);
var cb=el("div","cb"),md2=el("div","md2"),ph2={text:"回复…",img:"描述你发送的图片画面…",voice:"语音说的话…",video:"描述你发送的视频画面…"},modeEls={};
[["text","文字"],["img","图片"],["voice","语音"],["video","视频"]].forEach(function(m){var s=el("span",m[0]==="text"?"on":"",m[1]);s.onclick=function(){mode=m[0];for(var k in modeEls)modeEls[k].classList.toggle("on",k===mode);ta.placeholder=ph2[mode]};md2.appendChild(s);modeEls[m[0]]=s});
var rw=el("div","rw"),ta=el("textarea"),sd=el("span","go","发送");ta.rows=1;ta.placeholder="回复…";
ta.oninput=function(){ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight,90)+"px"};
sd.onclick=function(){
  var v=ta.value.trim();if(!v||!cur)return;
  var m,tag;
  if(mode==="img"){m={img:v};tag="〔图片：";}
  else if(mode==="video"){m={video:"0:"+(10+v.length%40),desc:v};tag="〔视频：";}
  else if(mode==="voice"){var sec=Math.max(2,Math.ceil(v.length/4));m={voice:"0:"+(sec<10?"0":"")+sec,text:v};tag="〔语音：";}
  else{m={text:v};tag="";}
  addBubble(m,true);cl.scrollTop=cl.scrollHeight;
  addLog("回复了 "+cur.name+"（@"+cur.handle+"）的私信："+(tag?tag+v+"〕":v));
  ta.value="";ta.style.height="auto";
};
rw.appendChild(ta);rw.appendChild(sd);cb.appendChild(md2);cb.appendChild(rw);chat.appendChild(cb);
pd.appendChild(chat);

wrap.appendChild(pf);wrap.appendChild(ph);wrap.appendChild(pd);root.appendChild(nav);
panes={feed:pf,hot:ph,dm:pd};
function go(k){for(var x in panes){panes[x].style.display=(x===k)?(x==="dm"?"flex":""):"none";navEls[x].classList.toggle("on",x===k)}pubBtn.style.visibility=(k==="feed")?"visible":"hidden"}
updBadge();

/* publish sheet */
var pm="text";
pubSheet=el("div","sh");var pb=el("div");
pb.appendChild(el("p",null,"发布新帖"));
var pta=el("textarea");pta.placeholder="此刻想说什么…";
var pmd=el("div","md2"),pmEls={},pdesc=el("input");pdesc.placeholder="描述画面（图片、视频必填）";pdesc.style.display="none";
var pinfo=el("input");pinfo.placeholder="数量或时长，如 2张 或 0:38";pinfo.style.display="none";
[["text","文字"],["图片","图片"],["视频","视频"]].forEach(function(m){var s=el("span",m[0]==="text"?"on":"",m[1]);s.onclick=function(){pm=m[0];for(var k in pmEls)pmEls[k].classList.toggle("on",k===pm);var x=pm!=="text";pdesc.style.display=x?"block":"none";pinfo.style.display=x?"block":"none"};pmd.appendChild(s);pmEls[m[0]]=s});
var pbt=el("div","bt"),pc=el("span",null,"取消"),pp=el("span",null,"发布");
pc.onclick=function(){pubSheet.classList.remove("on")};
pp.onclick=function(){
  var v=pta.value.trim();if(!v)return;
  var me=S.me||{},p={name:me.name||"我",handle:me.handle||"me",time:"刚刚",text:v,stats:{c:"0",r:"0",l:"0",v:"0"},comments:[]};
  var tail="";
  if(pm!=="text"){var d=pdesc.value.trim(),inf=pinfo.value.trim();p.media={type:pm,info:inf||"1",desc:d};tail="（附"+pm+"："+(inf||"1")+"，画面："+d+"）"}
  var n=postNode(p);var first=pfi.firstChild;
  if(first&&first.className==="nt")pfi.removeChild(first);
  pfi.insertBefore(n,pfi.firstChild);pf.scrollTop=0;
  addLog("发布了一条帖子："+v+tail);
  pta.value="";pdesc.value="";pinfo.value="";pubSheet.classList.remove("on");say("已发布，复制小结后粘回对话");
};
pbt.appendChild(pc);pbt.appendChild(pp);
pb.appendChild(pta);pb.appendChild(pmd);pb.appendChild(pinfo);pb.appendChild(pdesc);pb.appendChild(pbt);pubSheet.appendChild(pb);
pubSheet.onclick=function(e){if(e.target===pubSheet)pubSheet.classList.remove("on")};
pubBtn.onclick=function(){pubSheet.classList.add("on");pta.focus()};

toast=el("div","ts");sheet=el("div","sh");var sb=el("div");sb.appendChild(el("p",null,"长按全选复制，粘贴回对话"));sheetTa=el("textarea");sb.appendChild(sheetTa);sheet.appendChild(sb);
sheet.onclick=function(e){if(e.target===sheet)sheet.classList.remove("on")};
document.body.appendChild(toast);document.body.appendChild(sheet);document.body.appendChild(pubSheet);
go(S.start==="hot"?"hot":(S.start==="dm"?"dm":"feed"));
})();
