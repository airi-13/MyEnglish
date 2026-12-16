const {device,imp,sleep}=require('./h.js');
(async()=>{
 const A=await device();A.T.pace=0;
 console.log('=== 1. 評価の履歴と、実際の保持率');
 await imp(A,'DB',Array.from({length:40},(_,i)=>`${i+1}\tword${i}x\t名\t意味${i}`).join('\n'),{sent:false});
 A.T.cards.forEach(c=>{c.state=2;c.due=new Date(Date.now()-1000).toISOString();c.scheduled_days=10;c.stability=10;c.difficulty=5;c.reps=3});
 A.tab('s');A.T.cfg.np=0;A.T.build();A.T.show();
 const plan=[...Array(33).fill(3),...Array(7).fill(1)];
 for(let i=0;i<40&&A.T.queue.length;i++){const c=A.T.queue[0];A.$('#show').click();A.$('#rb'+plan[i]).click()}
 const c0=A.T.cards[0];console.log('1枚の履歴:',JSON.stringify((c0.rl||[]).map(x=>[x[1],x[2]])),'| 件数',A.T.cards.reduce((a,c)=>a+(c.rl||[]).length,0));
 A.tab('p');console.log('復習の記録:',[...A.$$('#rvs div')].map(d=>d.textContent).join(' | '));console.log('助言:',A.$('#rva').textContent);
 // 壊れた記録のカードがあっても止まらないか
 const bad=A.T.cards[5];bad.difficulty=0;bad.state=2;
 console.log('=== 2. 取り消しで、履歴も戻る');
 const before=A.T.cards.reduce((a,c)=>a+(c.rl||[]).length,0);A.tab('s');A.T.cards.forEach(c=>{c.due=new Date(Date.now()-1000).toISOString()});A.T.build();A.T.show();
 if(A.T.queue.length){A.$('#show').click();A.$('#rb3').click();const mid=A.T.cards.reduce((a,c)=>a+(c.rl||[]).length,0);A.$('#un').click();const after=A.T.cards.reduce((a,c)=>a+(c.rl||[]).length,0);console.log('履歴の件数:',before,'→(評価)',mid,'→(取り消し)',after)}else console.log('キューが空(上限で出題なし)');
 console.log('=== 3. 履歴が少ないときの表示');
 const B=await device();B.tab('p');console.log(B.$('#rva').textContent.slice(0,60));
 console.log('=== 4. 略語(全部大文字)は別の語');
 const C=await device();C.T.pace=0;
 await imp(C,'DB','1\tUS\t名\t米国\n2\tus\t代\t私たちを\n3\tAbandon\t動\t捨てる\n4\tabandon\t動\t見捨てる\n5\tWHO\t名\t世界保健機関\n6\twho\t代\t誰が',{sent:false});
 console.log('語の数:',C.T.live().length,'| キー:',C.T.live().map(c=>c.k).join(','));
 console.log('(Abandon と abandon は1語にまとまる) abandon の語義:',C.T.cards.find(c=>c.k==='abandon').s.map(s=>s.m).join('/'));
 C.tab('v');C.$('#pn').click();C.$('#ptx').value='The US and us. Who knows? WHO says so.';C.$('#psv').click();
 console.log('長文の下線(登録済み):',C.$$('#ptx2 .pw[data-s]').map(x=>x.textContent).join(','));
 C.$$('#ptx2 .pw').find(x=>x.textContent==='US').click();await sleep(300);console.log('USの表示:',C.$('#pwm').textContent.slice(0,30));
 process.exit(0);
})();
