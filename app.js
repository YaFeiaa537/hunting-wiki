
(function(){
'use strict';

/* ==================== 工具 ==================== */
var $ = function(s,r){ return (r||document).querySelector(s); };
var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function esc(v){
  return String(v==null?'':v).replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function nl2br(s){ return s.replace(/\n/g,'<br>'); }
function alignStyle(obj,key){
  var a=obj?obj[key+'Align']:'';
  return (a==='left'||a==='center'||a==='right'||a==='justify')?' style="text-align:'+a+'"':'';
}
/* 表格单元格对齐：列水平对齐 + 整表垂直对齐 */
var ALIGN_MAP={'左':'left','左对齐':'left','left':'left','中':'center','居中':'center','center':'center','右':'right','右对齐':'right','right':'right','两端':'justify','justify':'justify'};
var ALIGN_CN={left:'左',center:'中',right:'右',justify:'两端'};
var VALIGN_MAP={'':'' ,'上':'top','顶部':'top','top':'top','中':'middle','居中':'middle','middle':'middle','下':'bottom','底部':'bottom','bottom':'bottom'};
function cellStyle(cat,c,row){
  var s=[];
  var al=(row && c && row[c.k+'_align']) || (c&&c.align) || '';
  var va=(row && c && row[c.k+'_valign']) || (cat&&cat.valign) || '';
  var wr=(row && c && row[c.k+'_wrap']) || '';
  if(c&&c.w) s.push('width:'+c.w);
  if(al) s.push('text-align:'+al);
  if(va) s.push('vertical-align:'+va);
  if(wr==='0') s.push('white-space:nowrap');
  return s.length?' style="'+s.join(';')+'"':'';
}
function clone(o){ return JSON.parse(JSON.stringify(o)); }
function uid(p){ return p+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function toast(msg){
  var root=$('#toastRoot');
  var el=document.createElement('div');
  el.className='toast'; el.textContent=msg;
  root.appendChild(el);
  setTimeout(function(){ el.classList.add('out'); setTimeout(function(){ el.remove(); },320); },2800);
}
function download(name,content,type){
  var blob=new Blob([content],{type:type+';charset=utf-8'});
  var a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); },5000);
}
function encPass(s){
  var bytes=new TextEncoder().encode(s), out='';
  for(var i=0;i<bytes.length;i++){ out+=String.fromCharCode(bytes[i]^0x5a); }
  return btoa(out);
}
function hl(text,q){
  var s=esc(text);
  if(!q) return s;
  try{
    var re=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');
    return s.replace(re,'<mark>$1</mark>');
  }catch(e){ return s; }
}

/* ==================== 结构模板 ==================== */
var MAP_CATS=[
  {icon:'猎',name:'狩猎百科',note:'物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围',columns:[
    {k:'sp',label:'物种',type:'text',w:'12%'},
    {k:'ammo',label:'适配子弹',type:'text',w:'9%'},
    {k:'hunt',label:'狩猎时间',type:'text',w:'11%'},
    {k:'fur',label:'稀有毛色',type:'long',rows:9,w:'26%'},
    {k:'grade',label:'出钻等级',type:'long',rows:4,w:'18%'},
    {k:'score',label:'出钻分数',type:'text',w:'11%'},
    {k:'weight',label:'最大体重范围',type:'text',w:'13%'}
  ]},
  {icon:'图',name:'分布图',note:'物资、动物、水源等分布示意图，点缩略图可放大查看',columns:[
    {k:'name',label:'图名',type:'text',w:'18%'},
    {k:'note',label:'说明',type:'long',w:'34%'},
    {k:'img',label:'图片',type:'image',big:true,w:'48%'}
  ]},
  {icon:'械',name:'推荐武器与装备',note:'本图好用的枪械、弹药、瞄具与配件',columns:[
    {k:'name',label:'名称',type:'text'},
    {k:'type',label:'类型',type:'text'},
    {k:'target',label:'适用目标',type:'text'},
    {k:'note',label:'说明',type:'long'},
    {k:'img',label:'图片',type:'image'}
  ]},
  {icon:'位',name:'关键点位',note:'前哨站、观景台、帐篷与动物聚集点',columns:[
    {k:'name',label:'点位名称',type:'text'},
    {k:'pos',label:'坐标',type:'text'},
    {k:'type',label:'类型',type:'text'},
    {k:'note',label:'说明',type:'long'},
    {k:'img',label:'截图',type:'image'}
  ]},
  {icon:'色',name:'稀有毛色图鉴',note:'各稀有毛色的外观对照图（文字名单见「狩猎百科」）',columns:[
    {k:'animal',label:'动物',type:'text'},
    {k:'fur',label:'毛色',type:'text'},
    {k:'rare',label:'稀有度',type:'text'},
    {k:'note',label:'说明',type:'long'},
    {k:'img',label:'图片',type:'image'}
  ]},
  {icon:'务',name:'任务与成就',note:'主线任务、支线与成就的达成条件',columns:[
    {k:'name',label:'任务 / 成就',type:'text'},
    {k:'type',label:'类型',type:'text'},
    {k:'req',label:'要求',type:'text'},
    {k:'reward',label:'奖励',type:'text'},
    {k:'note',label:'提示',type:'long'}
  ]}
];

var GUIDE_CATS=[
  {icon:'通',name:'新手入门',note:'开局该做什么、钱怎么花、先练什么',columns:[
    {k:'stage',label:'阶段',type:'text'},
    {k:'point',label:'要点',type:'text'},
    {k:'note',label:'说明',type:'long'}
  ]},
  {icon:'械',name:'武器与弹药',note:'口径、穿透与适用动物等级',columns:[
    {k:'type',label:'武器类型',type:'text'},
    {k:'lvl',label:'适用动物等级',type:'text'},
    {k:'gun',label:'代表枪械',type:'text'},
    {k:'note',label:'说明',type:'long'}
  ]},
  {icon:'技',name:'技能与天赋',note:'技能树优先级与推荐加点',columns:[
    {k:'tree',label:'技能树',type:'text'},
    {k:'skill',label:'推荐技能',type:'text'},
    {k:'note',label:'作用说明',type:'long'}
  ]},
  {icon:'踪',name:'追踪与呼唤',note:'脚印、叫声、引诱与风向判断',columns:[
    {k:'skill',label:'技巧',type:'text'},
    {k:'how',label:'操作 / 道具',type:'text'},
    {k:'note',label:'说明',type:'long'}
  ]},
  {icon:'兽',name:'动物机制',note:'等级、评分、群体、警觉与稀有度',columns:[
    {k:'rule',label:'机制',type:'text'},
    {k:'note',label:'说明',type:'long'}
  ]},
  {icon:'问',name:'常见问题',note:'新手最常问的一批问题',columns:[
    {k:'q',label:'问题',type:'text'},
    {k:'note',label:'解答',type:'long'}
  ]}
];

function mkCat(t){
  return {id:uid('c'),icon:t.icon,name:t.name,note:t.note,columns:clone(t.columns),rows:[]};
}

/* ==================== 数据 ==================== */
var PUBLIC_MODE=!!window.WIKI_PUBLIC;

/* ==================== 夜间 / 白天 ==================== */
var THEME_KEY='cotw_theme';
function getTheme(){ try{ return localStorage.getItem(THEME_KEY)==='light'?'light':'dark'; }catch(e){ return 'dark'; } }
function applyTheme(t){
  if(t==='light') document.documentElement.setAttribute('data-theme','light');
  else document.documentElement.removeAttribute('data-theme');
  var b=document.getElementById('themeBtn');
  if(b) b.title=(t==='light'?'切换到夜间模式':'切换到白天模式');
}
function toggleTheme(){
  var t=getTheme()==='light'?'dark':'light';
  try{ localStorage.setItem(THEME_KEY,t); }catch(e){}
  applyTheme(t);
  toast(t==='light'?'已切换到白天模式':'已切换到夜间模式');
}
applyTheme(getTheme());

/* ==================== 网站运行时间 ==================== */
var SITE_SINCE=(function(){
  var raw=(window.SITE_DATA && window.SITE_DATA.site && window.SITE_DATA.site.since) || '2026-12-18T12:21:00+08:00';
  var d=new Date(raw);
  if(isNaN(d.getTime())) d=new Date('2026-12-18T12:21:00+08:00');
  return d;
})();
function upParts(){
  var ms=Date.now()-SITE_SINCE.getTime(); if(ms<0) ms=0;
  var s=Math.floor(ms/1000);
  return {d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};
}
function tickUptime(){
  var p=upParts();
  var el=document.getElementById('uptime');
  if(el) el.innerHTML='本站已运行 <b>'+p.d+'</b> 天 <b>'+p.h+'</b> 小时 <b>'+p.m+'</b> 分 <b>'+p.s+'</b> 秒';
  var d=document.getElementById('upDays');
  if(d) d.textContent=p.d;
}
setInterval(tickUptime,1000);

/* ==================== 枫叶飘落 ==================== */
function initLeaves(){
  if(!PUBLIC_MODE) return;
  var reduce=false;
  try{ reduce=!!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){}
  var layer=document.createElement('div');
  layer.className='leaf-layer';
  layer.setAttribute('aria-hidden','true');
  var colors=['#c07a35','#a85a2b','#cfa054','#8f5a2e'];
  var n=reduce?5:(window.innerWidth<640?7:13);
  for(var i=0;i<n;i++){
    var d=document.createElement('div');
    d.className='leaf';
    var size=(reduce?10:12)+Math.random()*(reduce?7:11);
    var dur=(reduce?26:13)+Math.random()*(reduce?14:12);
    d.style.left=(Math.random()*100).toFixed(2)+'%';
    d.style.width=size.toFixed(1)+'px';
    d.style.height=size.toFixed(1)+'px';
    d.style.animationDuration=dur.toFixed(1)+'s';
    d.style.animationDelay=(-Math.random()*dur).toFixed(1)+'s';
    d.style.setProperty('--leaf-o',(0.16+Math.random()*0.2).toFixed(2));
    d.innerHTML='<svg viewBox="0 0 24 24" width="100%" height="100%" fill="'+colors[i%colors.length]+'" aria-hidden="true">'+
      '<path d="M12 2.2 14.1 7.6 18.9 6.1 16.7 10.7 21.6 12.4 16.7 14.1 18.9 18.7 14.1 17.2 12 22.6 9.9 17.2 5.1 18.7 7.3 14.1 2.4 12.4 7.3 10.7 5.1 6.1 9.9 7.6z"/></svg>';
    layer.appendChild(d);
  }
  document.body.appendChild(layer);
}

/* ==================== 入站公告（每次打开都提示） ==================== */
var NOTICE_DEFAULT={
  enabled:true,
  title:'欢迎来到荒野狩猎百科',
  sub:'进站前有 4 件小事，看完就开打',
  items:[
    {k:'速',t:'访问速度看 GitHub 脸色',d:'本站托管在 GitHub Pages（免费图床空间），部分时间段、部分地区可能加载偏慢，甚至暂时打不开。遇到转圈时可以：开启 GitHub 加速工具、换手机流量访问，或过几分钟再刷新。'},
    {k:'更',t:'内容由一个人维护',d:'全部物种表、毛色和点位都是手工整理录入，遇到游戏改版或新地图上线时，内容更新会有延迟，数据请以游戏内实际显示为准。'},
    {k:'亚',t:'作者：亚飞',d:'本站为玩家自建攻略库，与 Avalanche Studios / Expansive Worlds 无任何关联；游戏名称、截图与相关版权归原厂所有。'},
    {k:'绿',t:'禁外挂，不卡 BUG，享受绿色游戏',d:'本站只整理正常玩法：不提供、不讨论外挂、修改器、卡 BUG 与刷档手段。线上联机、公共房间和多人赛事里请勿使用任何作弊方式，靠走位、枪法和耐心进图才叫狩猎。破坏规则影响的是别人的体验，也可能让你自己号被封。'}
  ]
};
function getNotice(){
  var n=(DATA && DATA.site && DATA.site.notice)||null;
  if(!n || typeof n!=='object') return NOTICE_DEFAULT;
  return {
    enabled:n.enabled!==false,
    title:n.title||NOTICE_DEFAULT.title,
    sub:(n.sub==null?NOTICE_DEFAULT.sub:n.sub),
    items:(Array.isArray(n.items)&&n.items.length)?n.items:NOTICE_DEFAULT.items
  };
}
function closeNotice(){
  var n=document.getElementById('notice');
  if(!n) return;
  n.classList.add('off');
  setTimeout(function(){ if(n&&n.parentNode) n.parentNode.removeChild(n); },280);
}
function showNotice(){
  if(document.getElementById('notice')) return;
  var cfg=getNotice();
  if(!cfg.enabled) return;
  var listHtml=cfg.items.map(function(it){
    return '<li><span class="ni">'+esc(String(it.k||'·').slice(0,2))+'</span><div>'+
      '<h4>'+esc(it.t||'')+'</h4>'+
      '<p>'+nl2br(esc(it.d||''))+'</p></div></li>';
  }).join('');
  var seal='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="#d3a95e" stroke-width="1.1" opacity=".6"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#d3a95e" stroke-width=".6" opacity=".35"/><path d="M20 5.5v7M20 27.5v7M5.5 20h7M27.5 20h7" stroke="#d3a95e" stroke-width="1.4" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#d3a95e"/></svg>';
  var wrap=document.createElement('div');
  wrap.id='notice';
  wrap.innerHTML=
    '<div class="notice-veil" data-act="close-notice"></div>'+
    '<div class="notice-card" role="dialog" aria-modal="true" aria-label="入站须知">'+
      '<button class="notice-x" data-act="close-notice" aria-label="关闭公告">✕</button>'+
      '<div class="notice-seal">'+seal+'</div>'+
      '<p class="notice-eye">NOTICE · 入站须知</p>'+
      '<h2>'+esc(cfg.title)+'</h2>'+
      (cfg.sub?'<p class="notice-sub">'+esc(cfg.sub)+'</p>':'')+
      '<ul class="notice-list">'+listHtml+'</ul>'+
      '<div class="notice-foot">'+
        '<span class="notice-tip">小提示：顶栏右上角圆钮可切换白天 / 夜间</span>'+
        '<button class="btn btn-primary" data-act="close-notice">知道了，进站</button>'+
      '</div>'+
    '</div>';
  document.body.appendChild(wrap);
  var btn=wrap.querySelector('.btn-primary');
  if(btn) btn.focus();
  document.addEventListener('keydown',noticeEsc);
}
function noticeEsc(e){
  if(e.key==='Escape' && document.getElementById('notice')){
    closeNotice();
    document.removeEventListener('keydown',noticeEsc);
  }
}
var LS_KEY='cotw_wiki_draft_v3';
var OLD_KEY='cotw_wiki_data_v1';
var SITE_DEFAULT=window.SITE_DATA||null;
if(!SITE_DEFAULT){
  SITE_DEFAULT={version:1,
    site:{title:'荒野狩猎百科',subtitle:'TheHunter · COTW',
      intro:'内容数据 data.js 没有加载成功。请确认 data.js 和本页面放在同一个文件夹里（托管时两个文件都要上传）。',
      footer:''},
    auth:{user:'admin',pass:''},maps:[],guides:[]};
}
var hasDraft=false;
var DATA;

function normalize(d){
  d=d||{};
  if(!d.version) d.version=SITE_DEFAULT.version||1;
  d.site=d.site||{title:'荒野狩猎百科',subtitle:'TheHunter · COTW',intro:'',footer:''};
  d.auth=d.auth||{user:'admin',pass:''};
  d.maps=Array.isArray(d.maps)?d.maps:[];
  d.guides=Array.isArray(d.guides)?d.guides:[];
  d.removedCats=Array.isArray(d.removedCats)?d.removedCats:[];
  d.maps.forEach(function(m){
    if(!m.id) m.id=uid('m');
    if(!Array.isArray(m.categories)||!m.categories.length){
      m.categories=MAP_CATS.map(mkCat);
    }else{
      ensureCats(m,MAP_CATS,d.removedCats);
    }
  });
  d.guides.forEach(function(g){
    if(!g.id) g.id=uid('g');
    if(!Array.isArray(g.categories)||!g.categories.length){
      g.categories=GUIDE_CATS.map(mkCat);
    }else{
      ensureCats(g,GUIDE_CATS,d.removedCats);
    }
  });
  if(!d.guides.length){
    d.guides.push({id:'guides',name:'通用攻略',en:'General Guide',region:'基础',desc:'',tips:'',cover:'',categories:GUIDE_CATS.map(mkCat)});
  }
  return d;
}

/* 补齐模板里新增的分类（用户删掉的按 removedCats 跳过） */
function ensureCats(sec,templates,removed){
  removed=removed||[];
  templates.forEach(function(t){
    if(removed.indexOf(t.name)>=0) return;
    var has=sec.categories.some(function(c){ return c.name===t.name; });
    if(!has) sec.categories.push(mkCat(t));
  });
}

function stripNL(s){ return String(s==null?'':s).replace(/[\r\n]+/g,''); }
/* 旧版条目编辑用单行输入框，会把「白化\n黑化」这类换行压成「白化黑化」。
   这里按线上 data.js 原文逐字段比对：内容相同、只少了换行的，自动补回来。 */
function repairFlattened(draft,base){
  if(!draft||!base) return 0;
  var fixed=0;
  var bSecs=(base.maps||[]).concat(base.guides||[]);
  (draft.maps||[]).concat(draft.guides||[]).forEach(function(sec){
    var b=null;
    for(var i=0;i<bSecs.length;i++){ if(bSecs[i] && bSecs[i].id===sec.id){ b=bSecs[i]; break; } }
    if(!b) return;
    (sec.categories||[]).forEach(function(cat){
      var bcat=null;
      (b.categories||[]).forEach(function(x){ if(x && x.id===cat.id) bcat=x; });
      if(!bcat || !cat.columns || !cat.rows) return;
      var key0=cat.columns[0]?cat.columns[0].k:null;
      if(key0==null) return;
      cat.rows.forEach(function(row){
        if(!row) return;
        var brow=null;
        (bcat.rows||[]).forEach(function(x){
          if(x && brow==null && stripNL(x[key0])===stripNL(row[key0])) brow=x;
        });
        if(!brow) return;
        cat.columns.forEach(function(c){
          if(c.type==='image') return;
          var v=row[c.k], bv=brow[c.k];
          if(typeof v==='string' && typeof bv==='string' &&
             bv.indexOf('\n')>=0 && v.indexOf('\n')<0 && stripNL(bv)===v){
            row[c.k]=bv; fixed++;
          }
        });
      });
    });
  });
  return fixed;
}

function loadData(){
  // 访客页面只认 data.js，保证所有人看到的都是你发布的内容
  if(PUBLIC_MODE) return normalize(clone(SITE_DEFAULT));
  // 后台：先迁移旧版单文件时代的本机草稿
  try{
    if(!localStorage.getItem(LS_KEY) && localStorage.getItem(OLD_KEY)){
      localStorage.setItem(LS_KEY,localStorage.getItem(OLD_KEY));
      localStorage.removeItem(OLD_KEY);
    }
  }catch(e){}
  var raw=null;
  try{ raw=localStorage.getItem(LS_KEY); }catch(e){}
  if(raw){
    try{
      var d=JSON.parse(raw);
      if(d && Array.isArray(d.maps)){
        hasDraft=true;
        var dd=normalize(d);
        try{
          var n=repairFlattened(dd,normalize(clone(SITE_DEFAULT)));
          if(n>0){ DATA=dd; saveLocal(); setTimeout(function(){ toast('已按线上内容补回 '+n+' 处被压平的换行'); },900); }
        }catch(e){}
        return dd;
      }
    }catch(e){}
  }
  return normalize(clone(SITE_DEFAULT));
}
function saveLocal(){
  try{ localStorage.setItem(LS_KEY,JSON.stringify(DATA)); }
  catch(e){ toast('本机保存失败：图片数据可能超出浏览器存储上限，请改用图片链接'); }
}

DATA=loadData();
addSamples(DATA);

/* ---- 判断"本机改了但还没发布"（和 data.js 里的内容逐字段对比，不看 id）---- */
function colKey(c){ return [c.k,c.label,c.type||'',c.w||'',c.big?'1':''].join('~'); }
function secView(s){
  return {
    name:s.name||'',en:s.en||'',region:s.region||'',desc:s.desc||'',tips:s.tips||'',cover:s.cover||'',
    cats:(s.categories||[]).map(function(c){
      return [c.name||'',c.icon||'',c.note||'',
        (c.columns||[]).map(colKey).join('\u0003'),
        (c.rows||[]).map(function(r){ return (c.columns||[]).map(function(x){ var v=r[x.k]; return v==null?'':String(v); }).join('\u0001'); }).join('\u0002')
      ].join('\u0004');
    })
  };
}
function contentSig(d){
  return JSON.stringify({site:d.site||null,maps:(d.maps||[]).map(secView),guides:(d.guides||[]).map(secView)});
}
var PUB_BASE=(function(){
  var b=normalize(clone(SITE_DEFAULT));
  addSamples(b);
  return contentSig(b);
})();
function isDirty(){ return !PUBLIC_MODE && contentSig(DATA)!==PUB_BASE; }


function addSamples(d){
  var m=d.maps.filter(function(x){ return x.id==='teawaroa'; })[0];
  if(!m) return;
  var cat=m.categories[0];
  if(!cat || cat.rows.length) return;
  var rows=[
    ['大平原火鸡','1级弹药','全天','白化\n黑化\n白色亚种','2级 - 小菜一碟\n3级 - 非常简单','4.62','9kg - 11kg'],
    ['欧洲野兔','1级弹药','全天','白化\n黑化\n浅灰色\n白色亚种','2级 - 小菜一碟\n3级 - 非常简单','2.42','2kg - 3kg'],
    ['绿头鸭','1级弹药','全天','黑化\n亚麻色\n白色亚种','2级 - 小菜一碟\n3级 - 非常简单','19.61','1kg - 2.1kg'],
    ['野山羊','3级弹药','15:00 - 18:00','白化\n黑色\n混合色A\n混合色B','4级 - 简单\n5级 - 中等','208.71','43kg - 50kg'],
    ['臆羚（独有）','3级弹药','全天','白化\n黑化\n白色亚种','4级 - 简单\n5级 - 中等','58','57kg - 65kg'],
    ['黄鹿','4级弹药','10:00 - 13:00','白化\n黑化\n红化\n带花斑\n黑足狼\n珍稀异兽 - 珍稀摩卡\n珍稀异兽 - 珍稀花斑\n珍稀异兽 - 珍稀金斑\n珍稀异兽 - 珍稀银斑','4级 - 简单\n5级 - 中等\n10级 - 珍稀','249.99','82kg - 100kg'],
    ['梅花鹿','4级弹药','10:00 - 13:00','白化\n赤色斑点','4级 - 简单\n5级 - 中等','198.74','62kg - 75kg'],
    ['喜马拉雅塔尔羊','4级弹药','全天','白化\n白色\n黑色\n深红\n红色\n深褐色\n珍稀异兽 - 珍稀头骨纹\n珍稀异兽 - 珍稀对半纹\n珍稀异兽 - 珍稀掌铁纹\n珍稀异兽 - 珍稀灰斑\n珍稀异兽 - 珍稀疤纹\n珍稀异兽 - 珍稀金斑\n珍稀异兽 - 珍稀雪纹','4级 - 简单\n5级 - 中等\n10级 - 珍稀','101.87','117kg - 140kg'],
    ['野猪','5级弹药','03:00 - 06:00','粉色\n白化','5级 - 中等','144.25','161kg - 205kg'],
    ['赤鹿','6级弹药','06:00 - 10:00','白化\n黑化\n红化\n带花斑A\n带花斑B\n白色亚种\n珍稀异兽 - 传说中的斑点','9级 - 传奇\n10级 - 珍稀','251.07','210kg - 240kg']
  ];
  rows.forEach(function(a){
    var r={};
    cat.columns.forEach(function(c,i){ r[c.k]=a[i]==null?'':a[i]; });
    cat.rows.push(r);
  });
}

/* ==================== 状态 ==================== */
var ADMIN=false;
var VIEW={type:'home',id:null,q:'',goto:null};
var FORM_SUBMIT=null;

/* ==================== 渲染 ==================== */
function entries(sec){
  return sec.categories.reduce(function(a,c){ return a+(c.rows?c.rows.length:0); },0);
}
function findSec(id){
  var all=DATA.maps.concat(DATA.guides);
  for(var i=0;i<all.length;i++){ if(all[i].id===id) return all[i]; }
  return null;
}

function render(){
  var isAdmin=ADMIN && !PUBLIC_MODE;
  document.body.classList.toggle('admin',isAdmin);
  document.body.classList.toggle('has-fab',VIEW.type==='cat');
  var ab=$('#adminBar');
  if(ab) ab.hidden=!isAdmin;
  var chip=$('#ghChip');
  if(chip && !PUBLIC_MODE){
    if(ghReady()){
      var g=getGh();
      chip.hidden=false; chip.className='gh-chip';
      chip.textContent='图床：'+g.repo+' → '+(g.dir||'assets');
      chip.title='上传的图片会提交到这个仓库的目录';
    }else{
      chip.hidden=false; chip.className='gh-chip off';
      chip.textContent='图床未配置：图片将内嵌';
      chip.title='点「图床设置」填写仓库和令牌，图片就会存到 GitHub';
    }
  }
  var pc=$('#pubChip');
  if(pc && !PUBLIC_MODE){
    var dirty=isDirty();
    pc.hidden=false;
    pc.className='pub-chip'+(dirty?' warn':'');
    pc.textContent=dirty?'● 有未发布的改动':'● 已与线上一致';
    pc.title=dirty?'本机改了内容，点「发布到 GitHub」把 data.js 传上去，网站才会更新':'当前内容和线上 data.js 一致';
  }
  $('#brandTitle').textContent=DATA.site.title||'荒野狩猎百科';
  var ft=$('#footText');
  ft.textContent=(DATA.site.footer||'')+' 本站倡导绿色游戏：拒绝外挂、修改器与卡 BUG，正常玩法进图。';
  ft.style.textAlign=DATA.site.footerAlign||'';
  $$('.hnav').forEach(function(b){
    var t=b.getAttribute('data-nav');
    var vt=VIEW.type;
    b.classList.toggle('active', t===vt || (t==='map' && vt==='map') || (t==='map' && vt==='cat' && !isGuideView()) || (t==='guides' && vt==='cat' && isGuideView()));
  });
  renderSide();
  renderMain();
}

function renderSide(){
  var h='<div class="nav-group-title">导航</div>';
  h+=navBtn('home','首页',null,'');
  h+='<div class="nav-group-title"><span>地图 · '+DATA.maps.length+'</span></div>';
  DATA.maps.forEach(function(m){
    h+=navBtn('map',m.name,m.id,entries(m));
    h+=subNav(m);
  });
  if(ADMIN) h+='<button class="nav-add edit-only" data-act="add-map">＋ 新增地图</button>';
  h+='<div class="nav-group-title"><span>攻略</span></div>';
  DATA.guides.forEach(function(g){
    h+=navBtn('guides',g.name,g.id,entries(g));
    h+=subNav(g);
  });
  $('#sideNav').innerHTML=h;
}
/* 当前打开的地图/攻略，在侧栏展开它的分类子菜单 */
function subNav(sec){
  var open=(VIEW.type==='map'||VIEW.type==='cat') && VIEW.id===sec.id;
  if(!open || !sec.categories || !sec.categories.length) return '';
  var h='<div class="nav-sub">';
  sec.categories.forEach(function(c){
    var on=VIEW.type==='cat' && VIEW.cid===c.id;
    h+='<button class="nav-subitem'+(on?' active':'')+'" data-nav="cat" data-id="'+sec.id+'" data-cat="'+c.id+'">'+
      '<span class="ns-name">'+esc(c.name)+'</span>'+
      '<span class="cnt">'+(c.rows?c.rows.length:0)+'</span>'+
    '</button>';
  });
  h+='</div>';
  return h;
}
function navBtn(type,label,id,cnt){
  var vt=VIEW.type;
  var sameSec=(vt==='cat' && (type==='map'||type==='guides'));
  var active = ((type===vt) || sameSec) && (type==='home' ? vt==='home' : id===VIEW.id);
  return '<button class="nav-item'+(active?' active':'')+'" data-nav="'+type+'"'+(id?' data-id="'+id+'"':'')+'>'+
    '<span class="nav-name">'+esc(label)+'</span>'+
    (cnt!==''&&cnt!==null?'<span class="cnt">'+cnt+'</span>':'')+
  '</button>';
}

function renderMain(){
  var h='';
  if(VIEW.type==='cat'){
    var s2=findSec(VIEW.id);
    var c2=s2?findCat(s2,VIEW.cid):null;
    h = (s2&&c2) ? viewCat(s2,c2) : emptyBig('没有找到这个分类');
  }else if(VIEW.type==='map' || VIEW.type==='guides'){
    var sec=findSec(VIEW.id);
    h = sec ? viewSection(sec) : emptyBig('没有找到这个页面');
  }else if(VIEW.type==='search'){
    h = viewSearch(VIEW.q);
  }else{
    h = viewHome();
  }
  $('#main').innerHTML=h;
  if(VIEW.goto){
    var target=document.getElementById('cat-'+VIEW.goto);
    VIEW.goto=null;
    if(target) setTimeout(function(){ target.scrollIntoView({behavior:'smooth',block:'start'}); },80);
  }
}
function findCat(sec,id){
  if(!sec||!sec.categories) return null;
  for(var i=0;i<sec.categories.length;i++){ if(sec.categories[i].id===id) return sec.categories[i]; }
  return null;
}
function isGuideView(){
  if(VIEW.type!=='cat' && VIEW.type!=='guides') return false;
  var s=findSec(VIEW.id);
  return !!(s && DATA.guides.indexOf(s)>=0);
}

function viewHome(){
  var totalCats=DATA.maps.reduce(function(a,m){ return a+m.categories.length; },0);
  var totalRows=DATA.maps.reduce(function(a,m){ return a+entries(m); },0);
  var h='<section class="hero"><div class="hero-inner">'+
    '<p class="eyebrow">THEHUNTER · CALL OF THE WILD</p>'+
    '<h1>荒野<span class="accent">狩猎百科</span></h1>'+
    '<p class="lead"'+alignStyle(DATA.site,'intro')+'>'+esc(DATA.site.intro||'')+'</p>'+
    '<div class="stats">'+
      '<div class="stat"><b>'+DATA.maps.length+'</b><span>张地图</span></div>'+
      '<div class="stat"><b>'+totalCats+'</b><span>图鉴分类</span></div>'+
      '<div class="stat"><b>'+totalRows+'</b><span>攻略条目</span></div>'+
      '<div class="stat"><b id="upDays">'+upParts().d+'</b><span>已运行天数</span></div>'+
    '</div>'+
    '<div class="hero-actions">'+
      (DATA.maps[0]?'<button class="btn btn-primary" data-nav="map" data-id="'+DATA.maps[0].id+'">进入地图百科</button>':'')+
      '<button class="btn" data-nav="guides">看通用攻略</button>'+
    '</div>'+
  '</div></section>';

  h+='<div class="sec-head"><h2>地图狩猎百科</h2><p>每张地图六大分类：狩猎百科 · 分布图 · 武器 · 点位 · 毛色 · 任务</p></div>';
  h+='<div class="grid">'+DATA.maps.map(cardMap).join('')+'</div>';

  h+='<div class="sec-head" style="margin-top:38px"><h2>通用攻略</h2><p>不看地图也通用的基础知识</p></div>';
  h+='<div class="grid">'+DATA.guides.map(cardGuide).join('')+'</div>';
  return h;
}
function cardMap(m){
  var cover=m.cover?'<img src="'+esc(m.cover)+'" alt="" loading="lazy">':'<span class="initial">'+esc((m.name||'?').slice(0,1))+'</span>';
  return '<article class="mcard" data-nav="map" data-id="'+m.id+'">'+
    '<div class="mcover">'+cover+'<span class="region">'+esc(m.region||'地图')+'</span>'+
      (m.pending?'<span class="mflag">未更新百科</span>':'')+'</div>'+
    '<div class="mbody"><h3>'+esc(m.name)+'</h3><div class="en">'+esc(m.en||'')+'</div>'+
    '<div class="mmeta"><span>'+m.categories.length+' 分类</span><span class="dot"></span><span>'+entries(m)+' 条</span></div></div>'+
  '</article>';
}
function cardGuide(g){
  var icons=g.categories.slice(0,3).map(function(c){ return '<span class="gi">'+esc(c.icon||'◆')+'</span>'; }).join('');
  return '<article class="gcard" data-nav="guides" data-id="'+g.id+'">'+
    '<div style="display:flex;gap:8px;flex:0 0 auto">'+icons+'</div>'+
    '<div><h3>'+esc(g.name)+'</h3><p>'+esc(g.desc||'')+'</p></div>'+
  '</article>';
}

function viewSection(sec){
  var isGuide = DATA.guides.indexOf(sec)>=0;
  var h='<div class="mapview-hero">'+
    (sec.cover?'<img class="cover-bg" src="'+esc(sec.cover)+'" alt="">':'')+
    '<div class="veil"></div>'+
    '<div class="mv-inner">'+
      '<div class="crumbs">'+(isGuide?'通用攻略':'地图百科')+'<span>/</span>'+esc(sec.region||'')+'</div>'+
      '<h1>'+esc(sec.name)+'</h1>'+
      '<div class="en">'+esc(sec.en||'')+'</div>'+
      '<p class="desc"'+alignStyle(sec,'desc')+'>'+esc(sec.desc||'')+'</p>'+
      '<div class="chips">'+
        (sec.pending?'<span class="chip chip-warn">此地图未更新百科</span>':'')+
        '<span class="chip">'+sec.categories.length+' 个分类</span>'+
        '<span class="chip">'+entries(sec)+' 条记录</span>'+
        (ADMIN&&!isGuide?'<button class="btn sm edit-only" data-act="map-status" data-sec="'+sec.id+'">更新状态</button>':'')+
        (ADMIN?'<button class="btn sm edit-only" data-act="edit-sec" data-sec="'+sec.id+'">编辑简介</button>':'')+
        (ADMIN?'<button class="btn sm edit-only" data-act="edit-cover" data-sec="'+sec.id+'">换封面</button>':'')+
        (ADMIN&&!isGuide?'<button class="btn sm btn-danger edit-only" data-act="del-map" data-sec="'+sec.id+'">删除这张地图</button>':'')+
      '</div>'+
    '</div>'+
  '</div>';

  h+='<section class="card tips"><h3>狩猎心得</h3>'+
    (sec.tips?'<div class="tips-body"'+alignStyle(sec,'tips')+'>'+nl2br(esc(sec.tips))+'</div>':'<div class="tips-body empty">还没有记录心得，可将进图路线、蹲点思路、踩坑经验写在这里。</div>')+
    (ADMIN?'<button class="btn sm edit-only" data-act="edit-tips" data-sec="'+sec.id+'">编辑心得</button>':'')+
  '</section>';

  h+='<div class="sec-head" style="margin-top:26px"><h2>'+(isGuide?'攻略分类':'百科分类')+'</h2>'+
    '<p>点开任意分类进入单独页面，一页只看一类，翻起来更清爽</p></div>';
  h+='<div class="cat-grid">'+sec.categories.map(function(c){ return catTile(sec,c); }).join('')+'</div>';
  if(ADMIN) h+='<div class="add-cat edit-only"><button class="btn" data-act="add-cat" data-sec="'+sec.id+'">＋ 新增分类</button></div>';
  return h;
}

/* 分类卡片（地图页里作为入口，点开进入分类单独页面） */
function catTile(sec,cat){
  var n=cat.rows?cat.rows.length:0;
  return '<article class="cat-tile" data-nav="cat" data-id="'+sec.id+'" data-cat="'+cat.id+'">'+
    '<div class="ct-icon">'+esc(cat.icon||'◆')+'</div>'+
    '<div class="ct-body">'+
      '<h3>'+esc(cat.name)+'</h3>'+
      '<p>'+esc(cat.note||'')+'</p>'+
    '</div>'+
    '<span class="ct-cnt">'+n+' 条</span>'+
    '<span class="ct-arrow">›</span>'+
  '</article>';
}

/* 分类单独页面 */
function viewCat(sec,cat){
  var isGuide=DATA.guides.indexOf(sec)>=0;
  var h='<div class="cat-page-head">'+
    '<div class="crumbs">'+
      '<button class="crumb-link" data-nav="'+(isGuide?'guides':'map')+'" data-id="'+sec.id+'">'+(isGuide?'攻略':'地图百科')+'</button>'+
      '<span>/</span>'+
      '<button class="crumb-link" data-nav="'+(isGuide?'guides':'map')+'" data-id="'+sec.id+'">'+esc(sec.name)+'</button>'+
      '<span>/</span><span class="crumb-now">'+esc(cat.name)+'</span>'+
    '</div>'+
    '<div class="cph-title"><span class="cph-icon">'+esc(cat.icon||'◆')+'</span>'+
      '<h1>'+esc(cat.name)+'</h1>'+
      '<span class="badge">'+(cat.rows?cat.rows.length:0)+' 条</span></div>'+
    (cat.note?'<p class="cph-note">'+esc(cat.note)+'</p>':'')+
  '</div>';

  h+=catCard(sec,cat,true);
  h+=pager(sec,cat);
  return h;
}

/* 上一页 / 下一页：按当前分区所有分类的顺序翻 */
function catSeq(sec){
  var pool=DATA.guides.indexOf(sec)>=0?DATA.guides:DATA.maps;
  var out=[];
  pool.forEach(function(s){
    (s.categories||[]).forEach(function(c){ out.push({sec:s,cat:c}); });
  });
  return out;
}
function pager(sec,cat){
  var seq=catSeq(sec), i=-1;
  seq.forEach(function(x,k){ if(x.sec.id===sec.id && x.cat.id===cat.id) i=k; });
  var prev=i>0?seq[i-1]:null;
  var next=(i>=0 && i<seq.length-1)?seq[i+1]:null;

  var prevHtml= prev
    ? '<button class="pf-btn" data-nav="cat" data-id="'+prev.sec.id+'" data-cat="'+prev.cat.id+'">'+
        '<i>上一页</i><b>‹ '+esc(prev.cat.name)+'</b><em>'+esc(prev.sec.name)+'</em></button>'
    : '<span class="pf-btn disabled"><i>上一页</i><b>已经是第一页</b></span>';
  var nextHtml= next
    ? '<button class="pf-btn" data-nav="cat" data-id="'+next.sec.id+'" data-cat="'+next.cat.id+'">'+
        '<i>下一页</i><b>'+esc(next.cat.name)+' ›</b><em>'+esc(next.sec.name)+'</em></button>'
    : '<span class="pf-btn disabled"><i>下一页</i><b>已经是最后一页</b></span>';

  var icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
    '<path d="M6.5 9.6 12 4.2l5.5 5.4"/><path d="M6.5 14.4 12 19.8l5.5-5.4"/></svg>';

  return '<div class="pager-fab" id="pagerFab">'+
    '<div class="pf-panel">'+prevHtml+nextHtml+'</div>'+
    '<button class="pf-toggle" data-act="pager-toggle" aria-label="上一页 / 下一页" title="上一页 / 下一页">'+icon+'</button>'+
  '</div>';
}

function catCard(sec,cat,slim){
  var cols=cat.columns;
  var h='<section class="card" id="cat-'+cat.id+'">';
  if(slim){
    /* 分类单独页面：标题已在页头显示，这里只留管理按钮 */
    if(ADMIN){
      h+='<div class="cat-head slim"><div class="cat-tools">'+
        (ADMIN?'<button class="btn sm edit-only" data-act="edit-cat" data-sec="'+sec.id+'" data-cat="'+cat.id+'">改分类</button>':'')+
        (ADMIN?'<button class="btn sm btn-danger edit-only" data-act="del-cat" data-sec="'+sec.id+'" data-cat="'+cat.id+'">删分类</button>':'')+
      '</div></div>';
    }
  }else{
    h+='<div class="cat-head">'+
      '<div class="cat-icon">'+esc(cat.icon||'◆')+'</div>'+
      '<div class="cat-title"><h2>'+esc(cat.name)+'</h2><p>'+esc(cat.note||'')+'</p></div>'+
      '<div class="cat-tools">'+
        '<span class="badge">'+cat.rows.length+' 条</span>'+
        (ADMIN?'<button class="btn sm edit-only" data-act="edit-cat" data-sec="'+sec.id+'" data-cat="'+cat.id+'">改分类</button>':'')+
        (ADMIN?'<button class="btn sm btn-danger edit-only" data-act="del-cat" data-sec="'+sec.id+'" data-cat="'+cat.id+'">删分类</button>':'')+
      '</div>'+
    '</div>';
  }

  if(!cat.rows.length){
    h+='<div class="empty"><span class="eicon">✦ ✦ ✦</span>暂无条目'+(ADMIN?'，点下面的「添加条目」开始填写':'，内容正在整理中')+'</div>';
  }else{
    h+='<div class="table-wrap"><table style="min-width:'+Math.max(520,cols.length*150)+'px"><thead><tr>';
    var firstRow=cat.rows[0];
    cols.forEach(function(c){
      /* 表头跟着列设定走；该列没设定时，跟随第一行的格子，保证表头与内容对齐 */
      var thAlign=c.align || (firstRow?(firstRow[c.k+'_align']||''):'');
      var parts=[];
      if(c.w) parts.push('width:'+c.w);
      if(thAlign) parts.push('text-align:'+thAlign);
      if(firstRow && firstRow[c.k+'_wrap']==='0') parts.push('white-space:nowrap');
      parts.push('vertical-align:middle');
      h+='<th'+(parts.length?' style="'+parts.join(';')+'"':'')+'>'+esc(c.label)+'</th>';
    });
    if(ADMIN) h+='<th class="col-act">操作</th>';
    h+='</tr></thead><tbody>';
    cat.rows.forEach(function(r,i){
      h+='<tr>';
      cols.forEach(function(c,ci){
        var v=r[c.k]==null?'':r[c.k];
        var ca=cellStyle(cat,c,r);
        var tag=(ci===0 && r.exclusive)?'<span class="excl-tag">'+esc(sec.name)+'地图独有</span>':'';
        if(c.type==='image'){
          h+= v
            ? '<td'+ca+'><img class="thumb'+(c.big?' lg':'')+'" src="'+esc(v)+'" alt="" loading="lazy" data-lightbox="'+esc(v)+'"></td>'
            : '<td'+ca+'><span class="dash">—</span></td>';
        }else{
          var multi=(String(v).indexOf('\n')>=0 || c.type==='long');
          h+= v
            ? '<td'+(multi?' class="multi"':'')+ca+'>'+nl2br(esc(v))+tag+'</td>'
            : '<td'+ca+'><span class="dash">—</span>'+tag+'</td>';
        }
      });
      if(ADMIN){
        h+='<td class="col-act">'+
          '<button class="icon-btn" data-act="edit-row" data-sec="'+sec.id+'" data-cat="'+cat.id+'" data-idx="'+i+'">改</button>'+
          '<button class="icon-btn danger" data-act="del-row" data-sec="'+sec.id+'" data-cat="'+cat.id+'" data-idx="'+i+'">删</button>'+
        '</td>';
      }
      h+='</tr>';
    });
    h+='</tbody></table></div>';
  }

  if(ADMIN){
    h+='<div class="cat-foot edit-only"><button class="btn sm" data-act="add-row" data-sec="'+sec.id+'" data-cat="'+cat.id+'">＋ 添加条目</button></div>';
  }
  return h+'</section>';
}

function viewSearch(q){
  if(!q) return '<div class="empty big">输入关键词开始搜索：动物名、武器口径、点位、毛色都可以</div>';
  var res=[];
  var ql=q.toLowerCase();
  DATA.maps.concat(DATA.guides).forEach(function(sec){
    sec.categories.forEach(function(cat){
      cat.rows.forEach(function(r){
        var pool=[cat.name,cat.note||''];
        cat.columns.forEach(function(c){ pool.push(r[c.k]||''); });
        if(pool.join(' ').toLowerCase().indexOf(ql)>=0){
          res.push({sec:sec,cat:cat,row:r});
        }
      });
    });
  });
  var h='<div class="sec-head"><h2>搜索结果</h2><p>关键词「'+esc(q)+'」，共 '+res.length+' 条</p></div>';
  if(!res.length){
    return h+'<div class="empty big">没有找到匹配内容，换个词试试，例如「野猪」「7mm」「饮水」</div>';
  }
  var groups={},order=[];
  res.slice(0,200).forEach(function(x){
    var key=x.sec.id+'|'+x.cat.id;
    if(!groups[key]){ groups[key]={sec:x.sec,cat:x.cat,rows:[]}; order.push(key); }
    groups[key].rows.push(x.row);
  });
  order.forEach(function(key){
    var g=groups[key];
    h+='<div class="res-group"><div class="res-head"><b>'+esc(g.sec.name)+'</b><span>·</span><span>'+esc(g.cat.name)+'</span><span>·</span><span>'+g.rows.length+' 条</span></div>';
    g.rows.forEach(function(r){
      var kv='';
      g.cat.columns.forEach(function(c){
        var v=r[c.k];
        if(c.type==='image'||!v) return;
        kv+='<span><i>'+esc(c.label)+'</i>'+hl(v,q)+'</span>';
      });
      h+='<div class="res-item" data-nav="cat" data-id="'+g.sec.id+'" data-cat="'+g.cat.id+'"><div class="rk">'+kv+'</div></div>';
    });
    h+='</div>';
  });
  return h;
}
function emptyBig(msg){ return '<div class="empty big">'+esc(msg)+'</div>'; }

/* ==================== 弹窗 ==================== */
function setTextAlign(btn){
  var bar=btn.closest('.align-bar');
  if(!bar) return;
  var field=bar.closest('.field');
  var ta=field?field.querySelector('textarea,input[data-f]'):null;
  if(!ta) return;
  var val=btn.getAttribute('data-align')||'left';
  ta.setAttribute('data-align',val);
  ta.style.textAlign=val;
  $$('.abtn',bar).forEach(function(b){ b.classList.toggle('on', b===btn); });
}

/* 竖向对齐（顶部 / 居中 / 底部），并支持一键横竖居中 */
function setVAlign(btn){
  var field=btn.closest('.field');
  if(!field) return;
  var el=field.querySelector('textarea[data-f],input[data-f]');
  if(!el) return;
  var v=btn.getAttribute('data-valign')||'';
  var h=btn.getAttribute('data-halign')||'';
  if(h){
    el.setAttribute('data-align',h); el.style.textAlign=h;
    el.setAttribute('data-valign','middle'); v='middle';
  }else{
    el.setAttribute('data-valign',v);
  }
  var hbar=field.querySelector('.align-bar[data-h="1"]');
  if(hbar) $$('.abtn',hbar).forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-align')===el.getAttribute('data-align')); });
  var vbar=field.querySelector('.align-bar[data-v="1"]');
  if(vbar) $$('.vbtn',vbar).forEach(function(b){
    if(b.hasAttribute('data-halign')) b.classList.remove('on');
    else b.classList.toggle('on', b.getAttribute('data-valign')===v);
  });
}

/* 是否自动换行（默认换行 / 整行不折断） */
function setWrap(btn){
  var field=btn.closest('.field');
  if(!field) return;
  var el=field.querySelector('textarea[data-f],input[data-f]');
  if(!el) return;
  var w=btn.getAttribute('data-wrap')||'1';
  el.setAttribute('data-wrap', w==='0'?'0':'');
  var bar=field.querySelector('.align-bar[data-w="1"]');
  if(bar) $$('.wbtn',bar).forEach(function(b){ b.classList.toggle('on', b===btn); });
}

function modal(opt){
  var root=$('#modalRoot');
  root.innerHTML='<div class="overlay"><div class="modal'+(opt.wide?' wide':'')+'">'+
    '<header><h3>'+esc(opt.title)+'</h3><button class="x" data-act="close-modal" aria-label="关闭">✕</button></header>'+
    '<div class="modal-body">'+opt.body+'</div>'+
    (opt.footer?'<footer>'+opt.footer+'</footer>':'')+
  '</div></div>';
  root.classList.add('on');
  return root;
}
function closeModal(){
  var root=$('#modalRoot');
  root.classList.remove('on');
  root.innerHTML='';
  FORM_SUBMIT=null;
}

function alignBar(key,cur,curV,wrap){
  if(!key) return '';
  var opts=[['left','左'],['center','中'],['right','右'],['justify','两端']];
  var vopts=[['top','上'],['middle','中'],['bottom','下']];
  var nowrap=(wrap==='0');
  return '<div class="align-bar" data-h="1" data-align-for="'+key+'">'+
    '<span>横向</span>'+
    opts.map(function(o){
      return '<button type="button" class="abtn'+(cur===o[0]?' on':'')+'" data-act="align" data-align="'+o[0]+'" title="'+o[1]+'对齐">'+o[1]+'</button>';
    }).join('')+
  '</div>'+
  '<div class="align-bar" data-v="1">'+
    '<span>竖向</span>'+
    vopts.map(function(o){
      return '<button type="button" class="abtn vbtn'+(curV===o[0]?' on':'')+'" data-act="valign" data-valign="'+o[0]+'" title="文字靠'+o[1]+'">'+o[1]+'</button>';
    }).join('')+
    '<button type="button" class="abtn vbtn both" data-act="valign" data-valign="middle" data-halign="center" title="横向居中 + 竖向居中">横竖居中</button>'+
  '</div>'+
  '<div class="align-bar" data-w="1">'+
    '<span>换行</span>'+
    '<button type="button" class="abtn wbtn'+(!nowrap?' on':'')+'" data-act="wrap" data-wrap="1" title="文字太长时自动折到下一行">自动换行</button>'+
    '<button type="button" class="abtn wbtn'+(nowrap?' on':'')+'" data-act="wrap" data-wrap="0" title="整行不折断，例如 17:00 - 20:00 保持一行">不换行</button>'+
  '</div>';
}
function fieldHtml(f,val,all){
  var v=val==null?'':val;
  all=all||{};
  var lab='<label>'+esc(f.label)+'</label>';
  if(f.type==='check'){
    var on=(v===true || v==='1' || v==='true' || v===1);
    return '<div class="field"><label class="chk"><input type="checkbox" data-f="'+f.key+'"'+(on?' checked':'')+'>'+
      '<span>'+esc(f.label)+'</span></label>'+
      (f.tip?'<div class="tip">'+esc(f.tip)+'</div>':'')+'</div>';
  }
  if(f.type==='image'){
    var useGh=ghReady();
    var tipTxt=useGh
      ? '点「上传图片」会压缩后直接提交到 GitHub 仓库的 '+(getGh().dir||'assets')+' 目录，这里只保存图片链接。'
      : '还没配置图床：上传的图片会压缩后内嵌进网页（文件会变大）。配置「图床设置」后可改为上传到 GitHub 仓库。';
    return '<div class="field"><label>'+esc(f.label)+'</label><div class="imgbox">'+
      '<input data-f="'+f.key+'" type="text" value="'+esc(v)+'" placeholder="图片链接 https://…（也可以点下面上传）">'+
      '<div class="imgrow">'+
        '<button type="button" class="btn sm'+(useGh?' btn-primary':'')+'" data-imgpick="'+f.key+'">'+(useGh?'上传图片到 GitHub':'上传本地图片')+'</button>'+
        '<button type="button" class="btn sm btn-ghost" data-imgclear="'+f.key+'">清除</button>'+
        '<input type="file" accept="image/*" hidden data-imginput="'+f.key+'">'+
      '</div>'+
      '<div class="imgprev" data-imgprev="'+f.key+'">'+(v?'<img src="'+esc(v)+'" alt="">':'')+'</div>'+
      '<div class="tip">'+esc(tipTxt)+'</div>'+
    '</div></div>';
  }
  if(f.type==='long'){
    var cur=all[f.key+'_align']||f.alignDefault||'';
    var curv=all[f.key+'_valign']||'';
    var curw=all[f.key+'_wrap']||'';
    return '<div class="field">'+lab+(f.align?alignBar(f.key,cur,curv,curw):'')+
      '<textarea data-f="'+f.key+'" rows="'+(f.rows||3)+'" data-align="'+esc(cur)+'" data-valign="'+esc(curv)+'" data-wrap="'+esc(curw)+'"'+
      (cur?' style="text-align:'+esc(cur)+'"':'')+' placeholder="'+esc(f.ph||'')+'">'+esc(v)+'</textarea></div>';
  }
  if(f.type==='select'){
    var opts=(f.options||[]).map(function(o){
      return '<option value="'+esc(o.value)+'"'+(o.value===v?' selected':'')+'>'+esc(o.label)+'</option>';
    }).join('');
    return '<div class="field">'+lab+'<select data-f="'+f.key+'">'+opts+'</select></div>';
  }
  if(f.type==='password'){
    return '<div class="field">'+lab+'<input data-f="'+f.key+'" type="password" value="'+esc(v)+'" placeholder="'+esc(f.ph||'')+'"></div>';
  }
  if(f.align){
    var cur2=all[f.key+'_align']||f.alignDefault||'';
    var curv2=all[f.key+'_valign']||f.valignDefault||'';
    var curw2=all[f.key+'_wrap']||'';
    return '<div class="field">'+lab+alignBar(f.key,cur2,curv2,curw2)+
      '<input data-f="'+f.key+'" type="text" value="'+esc(v)+'" data-align="'+esc(cur2)+'" data-valign="'+esc(curv2)+'" data-wrap="'+esc(curw2)+'"'+
      (cur2?' style="text-align:'+esc(cur2)+'"':'')+' placeholder="'+esc(f.ph||'')+'"></div>';
  }
  return '<div class="field">'+lab+'<input data-f="'+f.key+'" type="text" value="'+esc(v)+'" placeholder="'+esc(f.ph||'')+'"></div>';
}

function openForm(opt){
  var fields=opt.fields||[];
  var body='<form class="form" onsubmit="return false">'+
    fields.map(function(f){ return fieldHtml(f,(opt.values||{})[f.key],opt.values||{}); }).join('')+
    (opt.extra||'')+
    '<div class="hint-line" id="formErr"></div>'+
  '</form>';
  modal({title:opt.title,wide:true,body:body,footer:
    '<button class="btn" data-act="close-modal">取消</button>'+
    '<button class="btn btn-primary" data-act="submit-form">'+esc(opt.submitText||'保存')+'</button>'
  });
  FORM_SUBMIT=function(){
    var out={};
    $$('[data-f]',$('#modalRoot')).forEach(function(el){
      out[el.getAttribute('data-f')]= (el.type==='checkbox') ? (el.checked?'1':'0') : el.value.trim();
    });
    $$('#modalRoot [data-f][data-align]',$('#modalRoot')).forEach(function(t){
      out[t.getAttribute('data-f')+'_align']=t.getAttribute('data-align')||'';
    });
    $$('#modalRoot [data-f][data-valign]',$('#modalRoot')).forEach(function(t){
      out[t.getAttribute('data-f')+'_valign']=t.getAttribute('data-valign')||'';
    });
    $$('#modalRoot [data-f][data-wrap]',$('#modalRoot')).forEach(function(t){
      out[t.getAttribute('data-f')+'_wrap']=t.getAttribute('data-wrap')||'';
    });
    // 图片字段保留原值（不做 trim 之外的加工）
    var err=opt.onSubmit(out);
    if(err){ $('#formErr').textContent=err; return false; }
    closeModal();
    return true;
  };
  var first=$('#modalRoot input,#modalRoot textarea');
  if(first) setTimeout(function(){ first.focus(); },60);
}

/* ==================== 图片上传（图床 / 内嵌） ==================== */
var GH_KEY='cotw_wiki_gh';
function getGh(){
  try{
    var raw=localStorage.getItem(GH_KEY);
    if(raw){ var c=JSON.parse(raw); if(c && typeof c==='object') return c; }
  }catch(e){}
  return {repo:'',branch:'main',dir:'assets',token:'',linkMode:'raw'};
}
function saveGh(cfg){ try{ localStorage.setItem(GH_KEY,JSON.stringify(cfg)); }catch(e){} }
function ghReady(){ var c=getGh(); return !!(c.repo && c.token && String(c.repo).indexOf('/')>0); }

function prepareImage(file,maxPx,quality){
  return new Promise(function(resolve,reject){
    var fr=new FileReader();
    fr.onerror=function(){ reject(new Error('读取文件失败')); };
    fr.onload=function(){
      var src=String(fr.result);
      // 小体积 PNG 原样保留，画质最好（分布图这类带文字的更清晰）
      if(file.type==='image/png' && file.size<=1200*1024){
        resolve({dataUrl:src,base64:src.split(',')[1],mime:'image/png'});
        return;
      }
      var img=new Image();
      img.onerror=function(){ reject(new Error('这张图片可能已损坏')); };
      img.onload=function(){
        var w=img.width, h=img.height;
        if(Math.max(w,h)>maxPx){ var r=maxPx/Math.max(w,h); w=Math.round(w*r); h=Math.round(h*r); }
        var cv=document.createElement('canvas');
        cv.width=w; cv.height=h;
        var cx=cv.getContext('2d');
        cx.fillStyle='#fff'; cx.fillRect(0,0,w,h);
        cx.drawImage(img,0,0,w,h);
        var durl=cv.toDataURL('image/jpeg',quality);
        resolve({dataUrl:durl,base64:durl.split(',')[1],mime:'image/jpeg'});
      };
      img.src=src;
    };
    fr.readAsDataURL(file);
  });
}

function ghPutImage(img){
  var cfg=getGh();
  var dir=String(cfg.dir||'assets').replace(/^\/+|\/+$/g,'');
  var d=new Date();
  var p2=function(n){ return String(n).length<2?'0'+n:String(n); };
  var name='img_'+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'_'+p2(d.getHours())+p2(d.getMinutes())+p2(d.getSeconds())+'_'+Math.random().toString(36).slice(2,6)+'.'+(img.mime==='image/png'?'png':'jpg');
  var path=(dir?dir+'/':'')+name;
  var api='https://api.github.com/repos/'+cfg.repo+'/contents/'+encodeURI(path);
  return fetch(api,{
    method:'PUT',
    headers:{
      'Authorization':'Bearer '+cfg.token,
      'Accept':'application/vnd.github+json',
      'Content-Type':'application/json'
    },
    body:JSON.stringify({message:'上传图片：'+name,content:img.base64,branch:cfg.branch||'main'})
  }).then(function(res){
    return res.json().catch(function(){ return {}; }).then(function(j){
      if(!res.ok) throw new Error((j && j.message) || ('HTTP '+res.status));
      var raw=(j.content && j.content.download_url)||'';
      var url=(cfg.linkMode==='rel') ? path : raw;
      if(!url) throw new Error('没有拿到图片地址');
      return {path:path,url:url};
    });
  });
}

function setBusy(btn,on,text){
  if(!btn) return;
  if(on){
    if(!btn.dataset.old) btn.dataset.old=btn.textContent;
    btn.disabled=true; btn.textContent=text||'处理中…'; btn.style.opacity='.65';
  }else{
    btn.disabled=false; btn.textContent=btn.dataset.old||btn.textContent; btn.style.opacity='';
  }
}

function bindImagePickers(){
  $('#modalRoot').addEventListener('click',function(e){
    var pick=e.target.closest('[data-imgpick]');
    if(pick){
      var key=pick.getAttribute('data-imgpick');
      var inp=$('[data-imginput="'+key+'"]',$('#modalRoot'));
      if(inp) inp.click();
      return;
    }
    var clr=e.target.closest('[data-imgclear]');
    if(clr){
      var k2=clr.getAttribute('data-imgclear');
      var url=$('[data-f="'+k2+'"]',$('#modalRoot'));
      if(url) url.value='';
      var prev=$('[data-imgprev="'+k2+'"]',$('#modalRoot'));
      if(prev) prev.innerHTML='';
      return;
    }
  });
  $('#modalRoot').addEventListener('change',function(e){
    var inp=e.target.closest('[data-imginput]');
    if(!inp || !inp.files || !inp.files[0]) return;
    var key=inp.getAttribute('data-imginput');
    var file=inp.files[0];
    var btn=$('[data-imgpick="'+key+'"]',$('#modalRoot'));
    var urlEl=$('[data-f="'+key+'"]',$('#modalRoot'));
    var prev=$('[data-imgprev="'+key+'"]',$('#modalRoot'));
    var useGh=ghReady();
    var done=function(u){
      if(urlEl) urlEl.value=u;
      if(prev) prev.innerHTML='<img src="'+esc(u)+'" alt="">';
    };
    setBusy(btn,true,useGh?'上传中…':'处理中…');
    if(useGh){
      prepareImage(file,2000,0.9)
        .then(ghPutImage)
        .then(function(r){
          done(r.url);
          toast('已传到仓库 '+r.path+'，记得点「发布到 GitHub」让网站显示');
        })
        .catch(function(err){
          toast('上传失败：'+err.message+'（到「图床设置」检查仓库和令牌）');
        })
        .then(function(){ setBusy(btn,false); inp.value=''; });
    }else{
      prepareImage(file,1400,0.82)
        .then(function(img){
          done(img.dataUrl);
          toast('已内嵌图片约 '+Math.round(img.dataUrl.length/1024)+' KB；点「发布到 GitHub」后网站才显示');
        })
        .catch(function(err){ toast('图片处理失败：'+err.message); })
        .then(function(){ setBusy(btn,false); inp.value=''; });
    }
  });
}

/* ==================== 登录 / 管理员 ==================== */
function checkLogin(u,p){
  return String(u||'').trim().toLowerCase()===String(DATA.auth.user||'admin').toLowerCase()
      && encPass(String(p||''))===DATA.auth.pass;
}
function openLogin(){
  if(ADMIN){ return; }
  modal({title:'管理员登录',
    body:'<form class="form" onsubmit="return false">'+
      '<div class="field"><label>账号</label><input id="lgUser" type="text" value="'+esc(DATA.auth.user||'admin')+'" autocomplete="username"></div>'+
      '<div class="field"><label>密码</label><input id="lgPass" type="password" placeholder="请输入管理员密码" autocomplete="current-password"></div>'+
      '<div class="hint-line" id="lgErr"></div>'+
      '<div class="tip" style="font-size:11.5px;color:#6f8279">只有你自己需要登录；访客打开网站看到的是只读页面。</div>'+
    '</form>',
    footer:'<button class="btn" data-act="close-modal">取消</button><button class="btn btn-primary" data-act="do-login">登录</button>'
  });
  setTimeout(function(){ var p=$('#lgPass'); if(p) p.focus(); },80);
  var pass=$('#lgPass');
  if(pass){
    pass.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); doLogin(); } });
  }
}
function doLogin(){
  var u=($('#lgUser')||{}).value||'';
  var p=($('#lgPass')||{}).value||'';
  var err=$('#lgErr');
  if(!checkLogin(u,p)){
    if(err) err.textContent='账号或密码不正确';
    return;
  }
  ADMIN=true;
  closeModal();
  render();
  toast('已进入管理员模式');
}
function logout(){
  ADMIN=false;
  render();
  toast('已退出管理员模式');
  if(!PUBLIC_MODE){ setTimeout(function(){ try{ location.reload(); }catch(e){} },600); }
}

/* ==================== 导出 / 发布 ==================== */
function dataJsText(){
  return '/* 荒野狩猎百科 · 内容数据：后台发布/导出的就是这份文件，替换它即可更新网站 */\n'+
    'window.SITE_DATA = '+JSON.stringify(DATA,null,1).replace(/</g,'\\u003c')+';\n';
}
function exportDataJs(){
  download('data.js',dataJsText(),'application/javascript');
  toast('已导出 data.js，替换网站目录里的同名文件即可');
}
function b64utf8(str){
  var bytes=new TextEncoder().encode(str), s='';
  for(var i=0;i<bytes.length;i++) s+=String.fromCharCode(bytes[i]);
  return btoa(s);
}
function publishData(){
  var cfg=getGh();
  if(!ghReady()){ toast('先到「图床设置」填仓库名和 Token'); return; }
  var branch=cfg.branch||'main';
  var path=String(cfg.dataPath||'data.js').replace(/^\/+/,'');
  var api='https://api.github.com/repos/'+cfg.repo+'/contents/'+encodeURI(path);
  var headers={'Authorization':'Bearer '+cfg.token,'Accept':'application/vnd.github+json','Content-Type':'application/json'};
  toast('正在发布到 GitHub…');
  fetch(api+'?ref='+encodeURIComponent(branch),{headers:headers})
    .then(function(r){
      return r.json().catch(function(){ return null; }).then(function(j){ return {ok:r.ok,json:j}; });
    })
    .then(function(x){
      var sha=(x.ok && x.json && x.json.sha) ? x.json.sha : null;
      var body={message:'更新狩猎百科内容',content:b64utf8(dataJsText()),branch:branch};
      if(sha) body.sha=sha;
      return fetch(api,{method:'PUT',headers:headers,body:JSON.stringify(body)})
        .then(function(r){
          return r.json().catch(function(){ return {}; }).then(function(j){
            if(!r.ok) throw new Error((j && j.message) || ('HTTP '+r.status));
            return j;
          });
        });
    })
    .then(function(){
      PUB_BASE=contentSig(DATA);
      render();
      toast('发布成功！约 1 分钟后网站更新，这里已标记为「已同步」');
    })
    .catch(function(err){
      toast('发布失败：'+err.message+'（确认 Token 有 Contents 读写权限）');
    });
}
function exportBackup(){
  var d=new Date();
  var name='狩猎百科备份-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'.json';
  download(name,JSON.stringify(DATA,null,2),'application/json');
  toast('数据备份已下载');
}

/* ==================== 各编辑动作 ==================== */
function actEditSec(sec){
  var fields=[
    {key:'name',label:'名称',type:'text'},
    {key:'en',label:'英文名',type:'text'},
    {key:'region',label:'地区标签',type:'text',ph:'例如：德国 / 美国 · 阿拉斯加'},
    {key:'desc',label:'简介',type:'long',rows:4,align:true}
  ];
  openForm({title:'编辑「'+sec.name+'」信息',fields:fields,
  values:{name:sec.name,en:sec.en,region:sec.region,desc:sec.desc,desc_align:sec.descAlign},
  onSubmit:function(v){
    if(!v.name) return '名称不能为空';
    sec.name=v.name; sec.en=v.en; sec.region=v.region; sec.desc=v.desc; sec.descAlign=v.desc_align;
    saveLocal(); render(); toast('已保存');
  }});
}
function actEditCover(sec){
  openForm({title:'设置封面图',fields:[{key:'cover',label:'封面图片',type:'image'}],values:sec,onSubmit:function(v){
    sec.cover=v.cover; saveLocal(); render(); toast('已保存');
  }});
}
function actEditTips(sec){
  openForm({title:'编辑狩猎心得',fields:[
    {key:'tips',label:'心得内容（可换行）',type:'long',rows:8,align:true,ph:'例如：进图先补饮水点，12 点后沿河道向北……'}
  ],values:{tips:sec.tips,tips_align:sec.tipsAlign},onSubmit:function(v){
    sec.tips=v.tips; sec.tipsAlign=v.tips_align;
    saveLocal(); render(); toast('已保存');
  }});
}
function actAddMap(){
  openForm({title:'新增地图',fields:[
    {key:'name',label:'中文名',type:'text',ph:'例如：北海道'},
    {key:'en',label:'英文名',type:'text'},
    {key:'region',label:'地区标签',type:'text',ph:'日本'},
    {key:'desc',label:'简介',type:'long',rows:3},
    {key:'pending',type:'check',label:'先建模板，百科还没写（首页这张图会标「未更新百科」）',
      tip:'勾上以后随时可以在图页里点「更新状态」改回来，写完内容取消勾选即可。'}
  ],values:{},onSubmit:function(v){
    if(!v.name) return '中文名不能为空';
    var sec={id:uid('m'),name:v.name,en:v.en,region:v.region,desc:v.desc,tips:'',cover:'',categories:MAP_CATS.map(mkCat)};
    if(v.pending==='1') sec.pending=true;
    DATA.maps.push(sec);
    saveLocal(); render(); toast(v.pending==='1'?'已新增地图（标记为未更新百科）':'已新增地图，已自动建好五大分类');
  }});
}
function actMapStatus(sec){
  openForm({title:'更新状态 · '+sec.name,fields:[
    {key:'pending',type:'check',label:'这张地图的百科还没写（首页会显示「未更新百科」标记）',
      tip:'写完了就取消勾选、保存，标记会消失。改完记得点「发布到 GitHub」才在线上生效。'}
  ],values:{pending:sec.pending?'1':'0'},onSubmit:function(v){
    if(v.pending==='1') sec.pending=true; else delete sec.pending;
    saveLocal(); render(); toast(v.pending==='1'?'已标记为未更新百科':'已标记为百科已更新');
  }});
}
function actDelMap(sec){
  var n=entries(sec);
  if(!confirm('确定删除这张地图「'+sec.name+'」吗？\n它的 '+sec.categories.length+' 个分类、'+n+' 条记录会一起删掉。\n删除只改你本机数据，点「发布到 GitHub」之后线上才会消失，删除前可以先点「备份数据」。')) return;
  DATA.maps=DATA.maps.filter(function(m){ return m.id!==sec.id; });
  saveLocal();
  VIEW={type:'home',id:null,q:'',goto:null};
  render(); toast('已删除「'+sec.name+'」');
}
function actAddCat(sec){
  openForm({title:'新增分类',fields:[
    {key:'name',label:'分类名称',type:'text',ph:'例如：饮水点'},
    {key:'icon',label:'图标（一个字）',type:'text',ph:'兽'},
    {key:'note',label:'副标题说明',type:'text',ph:'这个分类收录什么'},
    {key:'cols',label:'列名（用逗号分隔，最后一列可为图片）',type:'long',rows:2,ph:'名称,坐标,说明'},
    {key:'hasImg',label:'是否包含图片列',type:'select',options:[{value:'0',label:'不包含'},{value:'1',label:'包含（最后一列）'}]},
    {key:'colAlign',label:'每列文字对齐（从左到右，逗号分隔：左/中/右）',type:'text',ph:'例如：左,中,中,左（留空即默认左对齐）'},
    {key:'valign',label:'文字在格子里垂直位置',type:'select',options:[{value:'',label:'默认（靠上）'},{value:'middle',label:'居中（多行更好看）'},{value:'bottom',label:'靠下'}]}
  ],values:{hasImg:'0',valign:''},onSubmit:function(v){
    if(!v.name) return '分类名称不能为空';
    var labels=String(v.cols||'').split(/[,，\n]/).map(function(s){ return s.trim(); }).filter(Boolean);
    if(!labels.length) labels=['名称','说明'];
    var als=String(v.colAlign||'').split(/[,，\n]/).map(function(s){
      s=s.trim(); return ALIGN_MAP[String(s).toLowerCase()]||ALIGN_MAP[s]||'';
    });
    var hasImg=v.hasImg==='1';
    if(hasImg) labels.push('图片');
    var columns=labels.map(function(label,i){
      return {k:'c'+i,label:label,type:(hasImg && i===labels.length-1)?'image':'text',align:als[i]||''};
    });
    sec.categories.push({id:uid('c'),icon:v.icon||'◆',name:v.name,note:v.note,columns:columns,rows:[],
      valign:VALIGN_MAP[String(v.valign||'').toLowerCase()]||VALIGN_MAP[v.valign]||''});
    saveLocal(); render(); toast('已新增分类');
  }});
}
function actEditCat(sec,cat){
  var labels=cat.columns.map(function(c){ return c.label; }).join(',');
  openForm({title:'编辑分类「'+cat.name+'」',fields:[
    {key:'name',label:'分类名称',type:'text'},
    {key:'icon',label:'图标（一个字）',type:'text'},
    {key:'note',label:'副标题说明',type:'text'},
    {key:'cols',label:'列名（逗号分隔，注意：改列会按位置重新对应已有内容）',type:'long',rows:2},
    {key:'hasImg',label:'最后一列是否图片',type:'select',options:[{value:'0',label:'否'},{value:'1',label:'是'}]},
    {key:'colAlign',label:'每列文字对齐（从左到右，逗号分隔：左/中/右）',type:'text',ph:'例如：左,中,中,左（留空或写“左”即默认）'},
    {key:'valign',label:'文字在格子里垂直位置',type:'select',options:[{value:'',label:'默认（靠上）'},{value:'middle',label:'居中（多行更好看）'},{value:'bottom',label:'靠下'}]}
  ],values:{name:cat.name,icon:cat.icon,note:cat.note,cols:labels,hasImg:(cat.columns.some(function(c){return c.type==='image';})?'1':'0'),
    colAlign:cat.columns.map(function(c){ return ALIGN_CN[c.align]||''; }).join(','),valign:cat.valign||''},
  onSubmit:function(v){
    if(!v.name) return '分类名称不能为空';
    var labs=String(v.cols||'').split(/[,，\n]/).map(function(s){ return s.trim(); }).filter(Boolean);
    if(!labs.length) return '至少需要一列';
    var als=String(v.colAlign||'').split(/[,，\n]/).map(function(s){
      s=s.trim(); return ALIGN_MAP[String(s).toLowerCase()]||ALIGN_MAP[s]||'';
    });
    var hasImg=v.hasImg==='1';
    if(hasImg) labs=labs.filter(function(s){ return s!=='图片'; }).concat(['图片']);
    var old=cat.columns;
    var columns=labs.map(function(label,i){
      return {k:'c'+i,label:label,type:(hasImg && i===labs.length-1)?'image':'text',align:als[i]||''};
    });
    cat.rows=cat.rows.map(function(r){
      var row={};
      columns.forEach(function(c,i){
        row[c.k]= (r[c.k]!=null && r[c.k]!=='') ? r[c.k] : (old[i] ? (r[old[i].k]||'') : '');
      });
      return row;
    });
    cat.name=v.name; cat.icon=v.icon||'◆'; cat.note=v.note; cat.columns=columns;
    cat.valign=VALIGN_MAP[String(v.valign||'').toLowerCase()]||VALIGN_MAP[v.valign]||'';
    saveLocal(); render(); toast('分类已更新');
  }});
}
function actDelCat(sec,cat){
  if(!confirm('删除分类「'+cat.name+'」及其 '+cat.rows.length+' 条内容？')) return;
  sec.categories=sec.categories.filter(function(c){ return c.id!==cat.id; });
  var isDefault=MAP_CATS.concat(GUIDE_CATS).some(function(t){ return t.name===cat.name; });
  if(isDefault){
    DATA.removedCats=DATA.removedCats||[];
    if(DATA.removedCats.indexOf(cat.name)<0) DATA.removedCats.push(cat.name);
  }
  saveLocal();
  if(VIEW.type==='cat' && VIEW.cid===cat.id){
    VIEW={type:(DATA.guides.indexOf(sec)>=0?'guides':'map'),id:sec.id,cid:null,q:'',goto:null};
  }
  render(); toast('已删除分类');
}
function rowFields(cat,sec){
  var arr=cat.columns.map(function(c){
    /* 文字列用多行输入框：这样「白化/黑化/白色亚种」这类换行内容不会被压成一行 */
    if(c.type==='image') return {key:c.k,label:c.label,type:'image'};
    return {key:c.k,label:c.label,type:'long',rows:2,align:true,alignDefault:c.align||'',valignDefault:cat.valign||''};
  });
  arr.push({
    key:'excl',type:'check',
    label:'这张地图独有（勾选后图鉴里该物种会显示「'+(sec?sec.name:'这张地图')+'地图独有」标签）',
    tip:'同一物种在多张地图都有时不用勾，只在别的地图见不到的物种才勾。'
  });
  return arr;
}
function actAddRow(sec,cat){
  openForm({title:'添加条目 · '+cat.name,
    fields:rowFields(cat,sec),
    values:{},
    onSubmit:function(v){
      var row={};
      cat.columns.forEach(function(c){
        row[c.k]=v[c.k]||'';
        if(c.type!=='image'){
          var a=v[c.k+'_align']||''; if(a) row[c.k+'_align']=a;
          var vv=v[c.k+'_valign']||''; if(vv) row[c.k+'_valign']=vv;
          if(v[c.k+'_wrap']==='0') row[c.k+'_wrap']='0';
        }
      });
      if(v.excl==='1') row.exclusive=true;
      cat.rows.push(row);
      saveLocal(); render(); toast('已添加');
    }});
}
function actEditRow(sec,cat,idx){
  var row=cat.rows[idx];
  if(!row) return;
  var vals={};
  Object.keys(row).forEach(function(k){ vals[k]=row[k]; });
  vals.excl=row.exclusive?'1':'0';
  openForm({title:'编辑条目 · '+cat.name,
    fields:rowFields(cat,sec),
    values:vals,
    onSubmit:function(v){
      cat.columns.forEach(function(c){
        row[c.k]=v[c.k]||'';
        if(c.type!=='image'){
          var a=v[c.k+'_align']||'';
          if(a) row[c.k+'_align']=a; else delete row[c.k+'_align'];
          var vv=v[c.k+'_valign']||'';
          if(vv) row[c.k+'_valign']=vv; else delete row[c.k+'_valign'];
          if(v[c.k+'_wrap']==='0') row[c.k+'_wrap']='0'; else delete row[c.k+'_wrap'];
        }
      });
      if(v.excl==='1') row.exclusive=true; else delete row.exclusive;
      saveLocal(); render(); toast('已保存');
    }});
}
function actDelRow(sec,cat,idx){
  if(!confirm('删除这一条？')) return;
  cat.rows.splice(idx,1);
  saveLocal(); render(); toast('已删除');
}
function actGhSettings(){
  var cfg=getGh();
  openForm({title:'图床设置（图片上传到 GitHub）',
    fields:[
      {key:'repo',label:'仓库（用户名/仓库名）',type:'text',ph:'例如：yf-hunter/hunter-wiki'},
      {key:'branch',label:'分支',type:'text',ph:'main'},
      {key:'dir',label:'图片存放目录',type:'text',ph:'assets'},
      {key:'dataPath',label:'数据文件路径（发布时提交到这里）',type:'text',ph:'data.js'},
      {key:'linkMode',label:'网页里的图片地址用哪种',type:'select',options:[
        {value:'raw',label:'GitHub 直链（推荐：本机预览、旧地址都能显示）'},
        {value:'rel',label:'相对路径 assets/xx.jpg（更整洁，本机预览需本地也有该目录）'}
      ]},
      {key:'token',label:'访问令牌 Token（只存在本机，不会写进导出的网页）',type:'password',ph:'ghp_… 或 github_pat_…'}
    ],
    values:{repo:cfg.repo||'',branch:cfg.branch||'main',dir:cfg.dir||'assets',dataPath:cfg.dataPath||'data.js',linkMode:cfg.linkMode||'raw',token:cfg.token||''},
    extra:'<div class="tip" style="font-size:12px;color:#8b9c93;line-height:1.75;border-left:2px solid #3a4f42;padding-left:10px">'+
      '怎么弄 Token：GitHub 头像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token；'+
      'Repository access 选你的仓库，Permissions 里把 <b style="color:#d8c69a">Contents</b> 设为 Read and write，生成后复制那串字符贴到上面。'+
      '<br>上传的图片会提交到 仓库 / 分支 / 目录 下，网页里只记录它的地址，导出文件不会被图片撑大。'+
    '</div>',
    submitText:'保存',
    onSubmit:function(v){
      if(v.repo && String(v.repo).indexOf('/')<0) return '仓库要写成 用户名/仓库名';
      var cfg2={
        repo:String(v.repo||'').trim(),
        branch:String(v.branch||'main').trim()||'main',
        dir:String(v.dir||'assets').trim()||'assets',
        dataPath:String(v.dataPath||'data.js').trim()||'data.js',
        token:String(v.token||'').trim(),
        linkMode:v.linkMode||'raw'
      };
      saveGh(cfg2);
      render();
      if(!cfg2.repo || !cfg2.token){ toast('已清空图床配置，图片将内嵌进网页'); return; }
      toast('已保存，正在检查仓库连接…');
      fetch('https://api.github.com/repos/'+cfg2.repo,{headers:{'Authorization':'Bearer '+cfg2.token,'Accept':'application/vnd.github+json'}})
        .then(function(r){ return r.json().then(function(j){ return {ok:r.ok,msg:(j&&j.message)||''}; }); })
        .then(function(x){
          if(x.ok) toast('连接成功：'+cfg2.repo+' 可用');
          else toast('连接失败：'+(x.msg||'请检查仓库名和令牌权限'));
        })
        .catch(function(e){ toast('连接检查失败：'+e.message); });
    }});
}

function actSettings(){
  var s=DATA.site;
  openForm({title:'站点设置',fields:[
    {key:'title',label:'站点标题',type:'text'},
    {key:'subtitle',label:'副标题',type:'text'},
    {key:'intro',label:'首页简介',type:'long',rows:4,align:true},
    {key:'footer',label:'页脚版权 / 声明',type:'long',rows:3,align:true}
  ],values:{title:s.title,subtitle:s.subtitle,intro:s.intro,footer:s.footer,intro_align:s.introAlign,footer_align:s.footerAlign},
  onSubmit:function(v){
    s.title=v.title||'荒野狩猎百科'; s.subtitle=v.subtitle; s.intro=v.intro; s.footer=v.footer;
    s.introAlign=v.intro_align; s.footerAlign=v.footer_align;
    saveLocal(); render(); toast('已保存');
  }});
}
function noticeRowHtml(it){
  it=it||{};
  return '<div class="nrow" data-row>'+
    '<input class="nrow-k" type="text" maxlength="2" value="'+esc(it.k||'')+'" placeholder="字">'+
    '<div class="nrow-main">'+
      '<input class="nrow-t" type="text" value="'+esc(it.t||'')+'" placeholder="小标题，例如：访问速度看 GitHub 脸色">'+
      '<textarea class="nrow-d" rows="2" placeholder="说明文字，按回车可换行">'+esc(it.d||'')+'</textarea>'+
    '</div>'+
    '<button type="button" class="icon-btn danger" data-act="notice-del" title="删除这一条">删</button>'+
  '</div>';
}
function actNotice(useDefault){
  var cfg=useDefault?NOTICE_DEFAULT:getNotice();
  modal({title:'公告设置（进站提示）',wide:true,
    body:'<form class="form" onsubmit="return false">'+
      '<div class="field"><label>开关</label><label class="chk"><input type="checkbox" id="nEnabled"'+(cfg.enabled?' checked':'')+'> 每次打开网站时弹出这条公告</label></div>'+
      '<div class="field"><label>大标题</label><input id="nTitle" type="text" value="'+esc(cfg.title)+'"></div>'+
      '<div class="field"><label>副标题（标题下面那行小字，可以留空）</label><input id="nSub" type="text" value="'+esc(cfg.sub)+'"></div>'+
      '<div class="field"><label>公告条目</label>'+
        '<div class="nlist" id="nList">'+cfg.items.map(noticeRowHtml).join('')+'</div>'+
        '<button type="button" class="btn sm" data-act="notice-add">＋ 添加一条</button>'+
        '<div class="tip">每条 = 一个图标字（最多 2 个字）+ 小标题 + 说明；说明里按回车可以换行。标题留空、只留说明也能保存。</div>'+
      '</div>'+
      '<div class="hint-line" id="formErr"></div>'+
    '</form>',
    footer:'<button class="btn" data-act="notice-reset">恢复默认文字</button>'+
      '<button class="btn" data-act="close-modal">取消</button>'+
      '<button class="btn btn-primary" data-act="notice-save">保存并预览</button>'});
  FORM_SUBMIT=saveNotice;
}
function addNoticeRow(){
  var l=$('#nList');
  if(!l) return;
  l.insertAdjacentHTML('beforeend',noticeRowHtml({}));
  var rows=$$('#nList [data-row]');
  var last=rows[rows.length-1];
  var k=last&&last.querySelector('.nrow-k');
  if(k) k.focus();
}
function saveNotice(){
  var items=$$('#nList [data-row]').map(function(r){
    return {
      k:(r.querySelector('.nrow-k').value||'').trim().slice(0,2),
      t:(r.querySelector('.nrow-t').value||'').trim(),
      d:(r.querySelector('.nrow-d').value||'').trim()
    };
  }).filter(function(it){ return it.t||it.d; });
  if(!items.length){ var fe=$('#formErr'); if(fe) fe.textContent='至少要留一条公告内容'; return false; }
  DATA.site.notice={
    enabled:$('#nEnabled').checked,
    title:($('#nTitle').value||'').trim()||NOTICE_DEFAULT.title,
    sub:($('#nSub').value||'').trim(),
    items:items
  };
  saveLocal();
  closeModal();
  var old=document.getElementById('notice');
  if(old&&old.parentNode) old.parentNode.removeChild(old);
  render();
  toast('公告已保存到本机草稿；点「发布到 GitHub」访客页才会变，下面是预览');
  setTimeout(showNotice,260);
  return true;
}
function actPassword(){
  openForm({title:'修改管理员账号 / 密码',fields:[
    {key:'user',label:'账号',type:'text'},
    {key:'p1',label:'新密码',type:'password',ph:'建议 8 位以上，字母数字混合'},
    {key:'p2',label:'再输一次新密码',type:'password'}
  ],values:{user:DATA.auth.user},submitText:'确认修改',onSubmit:function(v){
    if(!v.user) return '账号不能为空';
    if(v.p1.length<4) return '新密码至少 4 位';
    if(v.p1!==v.p2) return '两次输入的密码不一致';
    DATA.auth.user=v.user; DATA.auth.pass=encPass(v.p1);
    saveLocal();
    toast('已修改，记得点「发布到 GitHub」或导出 data.js 才会生效');
  }});
}
function actHelp(){
  modal({title:'使用说明',wide:true,body:'<div class="help-body">'+
    '<h4>一、两个页面分别是什么</h4>'+
    '<ul>'+
    '<li><code>index.html</code> —— 给所有人看的网站，没有任何后台入口。</li>'+
    '<li><code>admin.html</code> —— 你的后台，需要账号密码；改动只在你电脑上，直到你发布。</li>'+
    '<li><code>data.js</code> —— 全部内容都存在这个文件里，网站和后台共用它。</li>'+
    '<li><code>assets/</code> —— 上传的图片放这里（发布时自动建）。</li>'+
    '</ul>'+
    '<h4>二、改完怎么让网站更新</h4>'+
    '<ol>'+
    '<li>配好「图床设置」后：点顶部「<b>发布到 GitHub</b>」，内容会直接提交到仓库，约 1 分钟后网站自动更新，什么都不用下载。</li>'+
    '<li>没配 Token 时：点「<b>导出 data.js</b>」，把下载的文件替换掉网站目录里的同名文件（或拖到 GitHub 上覆盖）。</li>'+
    '</ol>'+
    '<h4>三、图床设置（上传图片 / 一键发布都要它）</h4>'+
    '<ol>'+
    '<li>仓库填 <code>用户名/仓库名</code>，分支 <code>main</code>，图片目录 <code>assets</code>，数据文件路径 <code>data.js</code>。</li>'+
    '<li>Token：GitHub 头像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens，选好仓库后把 <b>Contents</b> 设为 Read and write。</li>'+
    '<li>配好后，表格图片字段的按钮会变成「上传图片到 GitHub」，图片自动进 <code>assets/</code> 目录。</li>'+
    '<li>每个地图都有「分布图」分类，物资图、动物分布图放这里，点缩略图可放大。</li>'+
    '</ol>'+
    '<div class="warn">Token 只存在这台电脑的浏览器里，不会写进 data.js，也不会出现在网站源码中。换电脑或清缓存后要重新填一次。</div>'+
    '<h4>四、公告（进站提示）怎么改</h4>'+
    '<ul>'+
    '<li>点顶部「<b>公告设置</b>」：大标题、副标题、每条的图标字 / 小标题 / 说明都能改，也能「＋ 添加一条」或删掉某一条。</li>'+
    '<li>说明里按回车可以换行；不想让人看到公告，就取消勾选「每次打开网站时弹出这条公告」再保存。</li>'+
    '<li>保存后会立刻弹一次预览，但它只是本机草稿：点「发布到 GitHub」访客页才会变。</li>'+
    '</ul>'+
    '<h4>五、建议的操作习惯</h4>'+
    '<ul>'+
    '<li>大改之前先点「备份数据」，出问题可以「导入备份」还原。</li>'+
    '<li>图片走图床，data.js 就一直很小，网站加载快。</li>'+
    '<li>上传整个文件夹到 GitHub 时，<code>index.html</code>、<code>admin.html</code>、<code>app.js</code>、<code>style.css</code>、<code>data.js</code> 要在同一层目录。</li>'+
    '</ul>'+
    '<div class="warn">后台密码写在前端代码里，只能挡住随手点的人。但别人就算进了后台，没有你的 Token 也无法改动线上仓库，顶多改到自己浏览器里。</div>'+
  '</div>',footer:'<button class="btn" data-act="close-modal">知道了</button>'});
}
function actReset(){
  if(!confirm('将丢弃本机所有未导出的改动，恢复成文件内置内容，确定吗？')) return;
  try{ localStorage.removeItem(LS_KEY); }catch(e){}
  DATA=normalize(clone(SITE_DEFAULT));
  addSamples(DATA);
  hasDraft=false;
  VIEW={type:'home',id:null,q:'',goto:null};
  render(); toast('已恢复为文件内置内容');
}

/* ==================== 事件 ==================== */
document.addEventListener('click',function(e){
  // 点空白处收起悬浮翻页面板
  if(!e.target.closest('.pager-fab')){
    var fabs=document.querySelectorAll('.pager-fab.open');
    for(var fi=0;fi<fabs.length;fi++) fabs[fi].classList.remove('open');
  }
  // 图片查看
  var lb=e.target.closest('[data-lightbox]');
  if(lb){
    var src=lb.getAttribute('data-lightbox');
    var box=document.createElement('div');
    box.className='lightbox';
    box.innerHTML='<img src="'+esc(src)+'" alt="">';
    box.addEventListener('click',function(){ box.remove(); });
    document.body.appendChild(box);
    return;
  }
  // 导航
  var nav=e.target.closest('[data-nav]');
  if(nav){
    var ntype=nav.getAttribute('data-nav');
    go(ntype,nav.getAttribute('data-id'),nav.getAttribute('data-cat')||nav.getAttribute('data-goto'));
    return;
  }
  // 弹层空白关闭
  if(e.target.classList && e.target.classList.contains('overlay')){ closeModal(); return; }

  var el=e.target.closest('[data-act]');
  if(!el) return;
  var act=el.getAttribute('data-act');
  var sec=el.hasAttribute('data-sec')?findSec(el.getAttribute('data-sec')):null;
  var catId=el.getAttribute('data-cat');
  var cat=null;
  if(sec && catId){
    cat=sec.categories.filter(function(c){ return c.id===catId; })[0];
  }
  var idx=parseInt(el.getAttribute('data-idx'),10);

  switch(act){
    case 'login': if(!PUBLIC_MODE) openLogin(); break;
    case 'do-login': doLogin(); break;
    case 'logout': logout(); break;
    case 'close-modal': closeModal(); break;
    case 'submit-form': if(FORM_SUBMIT) FORM_SUBMIT(); break;
    case 'align': setTextAlign(el); break;
    case 'valign': setVAlign(el); break;
    case 'wrap': setWrap(el); break;
    case 'pager-toggle': var fab=document.getElementById('pagerFab'); if(fab) fab.classList.toggle('open'); break;
    case 'publish': if(!PUBLIC_MODE) publishData(); break;
    case 'theme': toggleTheme(); break;
    case 'close-notice': closeNotice(); document.removeEventListener('keydown',noticeEsc); break;
    case 'exportdata': if(!PUBLIC_MODE) exportDataJs(); break;
    case 'gh': if(!PUBLIC_MODE) actGhSettings(); break;
    case 'backup': exportBackup(); break;
    case 'import': $('#importFile').click(); break;
    case 'help': actHelp(); break;
    case 'settings': actSettings(); break;
    case 'notice': if(!PUBLIC_MODE) actNotice(); break;
    case 'notice-reset': actNotice(true); break;
    case 'notice-add': addNoticeRow(); break;
    case 'notice-del': var nrow=el.closest('[data-row]'); if(nrow&&nrow.parentNode) nrow.parentNode.removeChild(nrow); break;
    case 'notice-save': if(FORM_SUBMIT) FORM_SUBMIT(); break;
    case 'password': actPassword(); break;
    case 'reset': actReset(); break;
    case 'add-map': actAddMap(); break;
    case 'edit-sec': if(sec) actEditSec(sec); break;
    case 'edit-cover': if(sec) actEditCover(sec); break;
    case 'edit-tips': if(sec) actEditTips(sec); break;
    case 'del-map': if(sec) actDelMap(sec); break;
    case 'map-status': if(sec) actMapStatus(sec); break;
    case 'add-cat': if(sec) actAddCat(sec); break;
    case 'edit-cat': if(cat) actEditCat(sec,cat); break;
    case 'del-cat': if(cat) actDelCat(sec,cat); break;
    case 'add-row': if(cat) actAddRow(sec,cat); break;
    case 'edit-row': if(cat) actEditRow(sec,cat,idx); break;
    case 'del-row': if(cat) actDelRow(sec,cat,idx); break;
  }
});

function go(type,id,goto){
  if(type==='cat'){
    var s=findSec(id);
    var c=s?findCat(s,goto):null;
    if(s && c){
      VIEW={type:'cat',id:s.id,cid:c.id,q:'',goto:null};
    }else{
      VIEW={type:'home',id:null,cid:null,q:'',goto:null};
    }
  }else if(type==='map'){
    VIEW={type:'map',id:id||(DATA.maps[0]?DATA.maps[0].id:null),cid:null,q:'',goto:goto||null};
  }else if(type==='guides'){
    VIEW={type:'guides',id:id||(DATA.guides[0]?DATA.guides[0].id:null),cid:null,q:'',goto:goto||null};
  }else{
    VIEW={type:'home',id:null,cid:null,q:'',goto:null};
  }
  closeModal();
  render();
  window.scrollTo({top:0,behavior:'smooth'});
}

/* 搜索 */
var searchTimer=null;
$('#searchInput').addEventListener('input',function(e){
  var q=e.target.value.trim();
  clearTimeout(searchTimer);
  searchTimer=setTimeout(function(){
    if(q){ VIEW={type:'search',id:null,q:q,goto:null}; }
    else { VIEW={type:'home',id:null,q:'',goto:null}; }
    render();
  },200);
});
$('#searchInput').addEventListener('keydown',function(e){
  if(e.key==='Escape'){ e.target.value=''; VIEW={type:'home',id:null,q:'',goto:null}; render(); }
});

/* 导入备份 */
$('#importFile').addEventListener('change',function(e){
  var f=e.target.files&&e.target.files[0];
  if(!f) return;
  var fr=new FileReader();
  fr.onload=function(){
    try{
      var d=JSON.parse(fr.result);
      if(!d || !Array.isArray(d.maps)) throw new Error('文件格式不对');
      if(!confirm('用这个备份覆盖当前全部内容？')) return;
      DATA=normalize(d);
      saveLocal();
      VIEW={type:'home',id:null,q:'',goto:null};
      render();
      toast('备份已导入');
    }catch(err){
      toast('导入失败：'+err.message);
    }
  };
  fr.readAsText(f);
  e.target.value='';
});

bindImagePickers();

/* 启动 */
if(!PUBLIC_MODE && hasDraft){ setTimeout(function(){ toast('已读取本机草稿（发布或导出后才算真正存进网站）'); },700); }
render();
tickUptime();
initLeaves();
if(PUBLIC_MODE) setTimeout(showNotice,620);

/* 对外接口：给 admin.html 的门禁与后台用 */
window.WIKI={
  isPublic:PUBLIC_MODE,
  data:function(){ return DATA; },
  setData:function(d){ DATA=normalize(d); saveLocal(); render(); },
  render:render,
  reload:function(){ closeModal(); render(); },
  go:go,
  checkLogin:checkLogin,
  toAdmin:function(){ ADMIN=true; render(); },
  toGuest:function(){ ADMIN=false; render(); },
  toast:toast,
  save:saveLocal,
  dataText:dataJsText,
  publish:publishData,
  exportData:exportDataJs,
  ready:function(){ return !!window.SITE_DATA; }
};
})();
