const {JSDOM}=require('jsdom');const fs=require('fs');const crypto=require('crypto');const {IDBFactory}=require('fake-indexeddb');
const APP=require('path').join(__dirname,'..')+'/';
const html=fs.readFileSync(APP+'index.html','utf8').replace(/<script src=[^>]*><\/script>/,'').replace(/<link rel="stylesheet"[^>]*>/,'');
const umd=fs.readFileSync(APP+'vendor/ts-fsrs.umd.js','utf8');
const repo={branches:{main:'S0'},files:{}};let inject=null;const puts=[];
const sha=t=>crypto.createHash('sha1').update(t).digest('hex');
const R=(status,body,text,hd={})=>({status,ok:status>=200&&status<300,headers:{get:k=>hd[k.toLowerCase()]??null},json:async()=>body,text:async()=>text??''});
async function fetchMock(url,o={}){
  if(!/^https:\/\/api\.github\.com/.test(String(url))){const m=String(url).match(/dict\/(.+)\.json$/);const p=m&&APP+'dict/'+m[1]+'.json';return p&&fs.existsSync(p)?{ok:true,status:200,json:async()=>JSON.parse(fs.readFileSync(p,'utf8'))}:{ok:false,status:404,json:async()=>({})}}
  const u=new URL(url),p=u.pathname.replace('/repos/airi-13/MyEnglishRecord',''),m=o.method||'GET',h=o.headers||{};
  if(h.Authorization!=='Bearer TOKEN')return R(401,{});
  if(p===''&&m==='GET')return R(200,{default_branch:'main'});
  let x;if((x=p.match(/^\/branches\/(.+)$/)))return repo.branches[x[1]]?R(200,{}):R(404,{});
  if((x=p.match(/^\/git\/ref\/heads\/(.+)$/)))return R(200,{object:{sha:'S0'}});
  if(p==='/git/refs'&&m==='POST'){repo.branches.data='S0';return R(201,{})}
  if((x=p.match(/^\/contents\/(.+)$/))){const path=x[1];
    if(m==='PUT'){if(inject&&inject.n>0){inject.n--;return R(429,{},'rate limit',{'retry-after':'1'})}
      puts.push(Date.now());const b=JSON.parse(o.body),cur=repo.files[path];if(cur&&b.sha!==cur.sha)return R(409,{});const text=Buffer.from(b.content,'base64').toString('utf8');repo.files[path]={text,sha:sha(text)};return R(200,{content:{sha:repo.files[path].sha}})}
    if(path==='vocab'){const l=Object.entries(repo.files).filter(([k])=>k.startsWith('vocab/')).map(([k,v])=>({name:k.slice(6),path:k,sha:v.sha}));return l.length?R(200,l):R(404,{})}
    const f=repo.files[path];if(!f)return R(404,{});return h.Accept.includes('raw')?R(200,null,f.text):R(200,{sha:f.sha})}
  return R(404,{});
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function device({idb=new IDBFactory(),ls={}}={}){
  const dom=new JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://x.github.io/vt/'});const w=dom.window;w.indexedDB=idb;
  Object.entries(ls).forEach(([k,v])=>w.localStorage.setItem(k,v));
  w.eval(umd);w.fetch=fetchMock;w.addEventListener('error',e=>console.log('  ERR',e.message));
  w.eval(html.match(/<script>([\s\S]*?)<\/script>/)[1]+';window.__t={get cards(){return cards},get queue(){return queue},get dset(){return dset},cfg,build,show,live,sents,pass,IDB,set pace(v){PACE=v},flushCards,cache,reidx,cdirty};');
  await sleep(250);w.__t.cfg.wait=0;w.__t.cfg.ad=false;w.__idb=idb;
  const $=s=>w.document.querySelector(s);return{w,$,$$:s=>[...w.document.querySelectorAll(s)],tab:t=>$('nav button[data-t="'+t+'"]').click(),T:w.__t};
}
const imp=async(d,book,txt,extra={})=>{d.tab('r');d.$('#bn').value=book;d.$('#tg').value=extra.tags||'';d.$('#as').checked=extra.sent!==false;d.$('#csv').value=txt;d.$('#csv').dispatchEvent(new d.w.Event('input'));await sleep(450);d.$('#imp').click()};

module.exports={device,imp,sleep,repo,puts,setInject:v=>{inject=v}};
