const h=require('./h.js');const {device,imp,sleep,repo,puts}=h;
(async()=>{
 console.log('=== 1. 起動と、端末内の保存(IndexedDB)');
 let A=await device();A.T.pace=0;
 console.log('IndexedDBが使えるか:',A.T.IDB.ok);
 await imp(A,'DB','1\tabandon\t動\t捨てる\tHe abandoned his plan.\t彼は計画を捨てた\n2\tability\t名\t能力\tHe has the ability to learn.\t彼には学ぶ能力がある',{tags:'基礎'});
 await A.T.flushCards();console.log('語',A.T.live().length,'例文',A.T.sents().length,'| localStorageの vt.cards:',A.w.localStorage.getItem('vt.cards'));
 A.T.cache();await sleep(100);
 const B0=await device({idb:A.w.__idb,ls:{'vt.cfg':A.w.localStorage.getItem('vt.cfg')||'{}'}});
 console.log('再読み込み後: 語',B0.T.live().length,'例文',B0.T.sents().length,'| タグ',JSON.stringify(B0.T.cards.find(c=>c.k==='abandon').g));
 console.log('=== 2. 大量のデータ(語3600+例文約10,800)の保存と再読み込み');
 const D=await device();D.T.pace=0;
 const fs0={due:'2026-12-10T12:00:00.000Z',stability:6.2,difficulty:4.8,elapsed_days:3,scheduled_days:7,reps:3,lapses:0,learning_steps:0,state:2,last_review:'2026-12-03T12:00:00.000Z',u:1};
 for(let i=0;i<3600;i++){D.T.cards.push(Object.assign({k:'word'+i,h:'word'+i,s:[{p:'動',m:'意味'+i,x:[{e:'Example sentence for word'+i+' is long enough.',j:'例文'+i}]}],t:'',r:[{b:'DB',n:i+1}],g:[],o:i},fs0));for(let j=0;j<3;j++)D.T.cards.push(Object.assign({k:'s:ex'+i+'-'+j,q:1,e:'Example sentence '+i+'-'+j,j:'訳',t:'',bs:['DB'],g:[],w:[],o:i},fs0))}
 D.T.cards.forEach(c=>D.T.dset.add(c.k)); D.T.reidx();D.T.cards.forEach(c=>D.T.cdirty.add(c.k));
 let t0=Date.now();await D.T.flushCards();console.log('保存にかかった時間:',Date.now()-t0,'ms | 総カード',D.T.cards.length,'| localStorageの vt.cards:',D.w.localStorage.getItem('vt.cards'));
 const D2=await device({idb:D.w.__idb});console.log('再読み込み後のカード数:',D2.T.cards.length);
 console.log('=== 3. 旧形式(localStorage)からの移行');
 const old=[{k:'legacy',h:'Legacy',s:[{p:'',m:'旧',x:[]}],t:'',r:[{b:'旧データ',n:7}],o:7,due:new Date().toISOString(),stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:0,last_review:null}];
 const M=await device({ls:{'vt.cards':JSON.stringify(old)}});await sleep(100);
 const M2=await device({idb:M.w.__idb});console.log('移行後: 語',M.T.live().length,'| localStorageの vt.cards(消えているはず):',M.w.localStorage.getItem('vt.cards'),'| 別の端末として再読み込み:',M2.T.live().length);
 console.log('=== 4. 同期の間隔・制限(429)への対応');
 const S=await device();S.T.pace=300;
 await imp(S,'DB',Array.from({length:12},(_,i)=>`${i+1}\tw${i}${'abcdefghijkl'[i]}\t名\t意味\tSample ${i}.\t訳`).join('\n'));
 S.tab('i');S.$('#cr').value='airi-13/MyEnglishRecord';S.$('#ck').value='TOKEN';h.setInject({n:1});puts.length=0;S.$('#cs').click();
 await sleep(500);console.log('制限(429)の直後の表示:',S.$('#sst').textContent);
 await sleep(2600);console.log('再試行のあと:',S.$('#sst').textContent,'| 保存できたファイル数',Object.keys(repo.files).filter(k=>k.startsWith('vocab/w')).length,'| 送信の間隔(ms):',puts.slice(1).map((t,i)=>t-puts[i]).join(','));
 console.log('=== 5. 学習が終わったあとの「さらに追加」');
 const E=await device();E.T.pace=0;await imp(E,'DB','1\tabandon\t動\t捨てる\n2\tability\t名\t能力\n3\table\t形\tできる\n4\tabsorb\t動\t吸収する');
 E.T.cfg.np=2;E.T.build();E.T.show();let n=E.T.queue.length;
 for(let i=0;i<n+3&&E.T.queue.length;i++){E.$('#show').click();E.$('#rb4').click()}
 E.T.show();console.log('終了表示:',E.$('#hw').textContent,'| 追加ボタン:',!E.$('#more2').classList.contains('hide'));
 E.$('#more2').click();console.log('追加後のキュー:',E.T.queue.length,'(語を最大10)');
 process.exit(0);
})();
