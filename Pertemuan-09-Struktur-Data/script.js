// Interactive Data Structures Lab — improved simulations
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const topics = {
 array:{title:'Array',kind:'LINEAR DATA STRUCTURE',definition:'Array menyimpan elemen dalam urutan indeks. Akses berbasis indeks cepat, tetapi penyisipan atau penghapusan di tengah memerlukan pergeseran elemen.',characteristics:['Indeks dimulai dari 0.','Akses berdasarkan indeks O(1).','Search tanpa data terurut O(n).','Insert/delete di tengah O(n) karena pergeseran.'],operations:'Access O(1) · Search O(n) · Append amortized O(1) · Insert/Delete di tengah O(n)',uses:'Daftar nilai ujian, piksel gambar, tabel, dan buffer.',initial:['12','24','36','48']},
 linked:{title:'Linked List',kind:'LINEAR DATA STRUCTURE',definition:'Linked List terdiri dari node berisi nilai dan referensi ke node berikutnya. Node tidak harus bersebelahan di memori.',characteristics:['Akses dilakukan berurutan dari head.','Tidak membutuhkan blok memori kontigu.','Insert/delete O(1) jika node/posisi pendahulu sudah diketahui.','Mencari posisi node tetap O(n).'],operations:'Access/Search O(n) · Insert/Delete setelah node diketahui O(1) · Tambah di tail O(1) pada demo ini',uses:'Playlist, daftar dinamis, dan struktur data berbasis node.',initial:['A','B','C']},
 stack:{title:'Stack',kind:'LINEAR DATA STRUCTURE',definition:'Stack menerapkan LIFO (Last In, First Out): elemen terakhir masuk menjadi elemen pertama keluar.',characteristics:['Push dan pop terjadi di bagian top.','Peek membaca top tanpa menghapus.','Operasi dasar konstan pada implementasi array dinamis.','Pencarian nilai memerlukan pemindaian.'],operations:'Push amortized O(1) · Pop O(1) · Peek O(1) · Search O(n)',uses:'Undo/redo, call stack, riwayat navigasi, dan evaluasi ekspresi.',initial:['HTML','CSS','JS']},
 queue:{title:'Queue',kind:'LINEAR DATA STRUCTURE',definition:'Queue menerapkan FIFO (First In, First Out): elemen pertama masuk menjadi elemen pertama keluar.',characteristics:['Enqueue menambahkan elemen di rear.','Dequeue menghapus elemen di front.','Implementasi circular buffer menjaga operasi ujung tetap efisien.','Pencarian nilai tetap O(n).'],operations:'Enqueue O(1) · Dequeue O(n) pada demo Array.shift() · Search O(n)',uses:'Antrean printer, layanan, penjadwalan proses, dan BFS.',initial:['Anisa','Budi','Citra']},
 tree:{title:'Binary Search Tree',kind:'NON-LINEAR DATA STRUCTURE',definition:'Binary Search Tree (BST) menyimpan nilai sehingga nilai lebih kecil berada di subtree kiri dan nilai lebih besar di subtree kanan.',characteristics:['Setiap node memiliki paling banyak dua anak.','Pencarian membandingkan nilai dari root ke bawah.','In-order traversal menghasilkan urutan terurut.','Kinerja tergantung tinggi pohon: seimbang O(log n), miring O(n).'],operations:'Search/Insert/Delete O(log n) rata-rata pada tree seimbang · Terburuk O(n)',uses:'Indeks terurut, pencarian, dan representasi hierarki terurut.',initial:[50,30,70,20,40,60,80]},
 graph:{title:'Graph',kind:'NON-LINEAR DATA STRUCTURE',definition:'Graph terdiri dari vertex (simpul) dan edge (sisi) yang menghubungkan pasangan vertex. Demo menggunakan graph tidak berarah.',characteristics:['Dapat berarah/tidak berarah dan berbobot/tidak berbobot.','Tidak memiliki root wajib.','BFS/DFS mengunjungi vertex dan edge.','Kompleksitas traversal dengan adjacency list O(V + E).'],operations:'BFS/DFS O(V + E) dengan adjacency list · Tambah vertex O(1)',uses:'Peta/rute, jejaring sosial, jaringan komputer, dan rekomendasi.',initial:['A','B','C','D','E']}
};
let page='overview', data=[], log='Pilih operasi untuk melihat perubahan struktur data.', quizIndex=0, score=0, answered=false;
let treeRoot=null, graphEdges=[];
const MAX_ITEMS=12;
const quiz=[
 {q:'Struktur data yang menerapkan prinsip Last In, First Out (LIFO) adalah …',a:['Queue','Stack','Array','Graph'],correct:1,why:'Stack mengeluarkan elemen terakhir yang dimasukkan melalui operasi pop.'},
 {q:'Pada array, indeks elemen pertama umumnya dimulai dari …',a:['-1','1','0','Tidak memiliki indeks'],correct:2,why:'Banyak bahasa pemrograman, termasuk JavaScript, menggunakan indeks mulai dari 0.'},
 {q:'Node pada singly linked list menyimpan …',a:['Nilai dan pointer ke node berikutnya','Hanya indeks','Dua parent','Bobot semua edge'],correct:0,why:'Setiap node menyimpan nilai dan referensi next ke node berikutnya.'},
 {q:'Prinsip FIFO diterapkan oleh …',a:['Tree','Stack','Graph','Queue'],correct:3,why:'Queue melayani elemen berdasarkan urutan kedatangan.'},
 {q:'Struktur yang tepat untuk merepresentasikan relasi pertemanan adalah …',a:['Array saja','Graph','Stack','Queue'],correct:1,why:'Graph merepresentasikan entitas sebagai vertex dan hubungan sebagai edge.'}
];
function go(next){page=next;$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));render();}
function render(){
 const root=$('#content');
 if(page==='overview'){location.reload();return;}
 if(page==='compare'){root.innerHTML=comparePage();return;}
 if(page==='quiz'){root.innerHTML=quizPage();quizEvents();return;}
 const t=topics[page];if(!t)return;
 resetState(false);root.innerHTML=topicPage(t);draw();
 $('#add-btn').onclick=addValue;$('#remove-btn').onclick=removeValue;$('#search-btn').onclick=searchValue;
 $('#reset-btn').onclick=()=>resetState(true);
 const traversal=$('#traverse-btn');if(traversal)traversal.onclick=traverse;
}
function topicPage(t){
 const addLabel=page==='stack'?'Push':page==='queue'?'Enqueue':page==='tree'?'Insert node':page==='graph'?'Tambah vertex':'Tambah';
 const removeLabel=page==='stack'?'Pop':page==='queue'?'Dequeue':page==='tree'?'Hapus nilai':page==='graph'?'Hapus vertex':'Hapus';
 return `<div class="page-intro"><div class="eyebrow"><span></span> ${t.kind} · PERTEMUAN 09</div><h1>${t.title}<span class="accent">.</span></h1><p>${t.definition}</p></div>
 <div class="layout-two"><div><section class="panel"><div class="panel-head"><h3>Visualisasi interaktif</h3><span class="pill">LIVE SIMULATION</span></div><div class="visual-stage" id="visual"></div>
 <div class="control-row"><input class="field" id="value-input" placeholder="Masukkan nilai…" maxlength="12" aria-label="Nilai data"><button class="action-btn" id="add-btn">${addLabel} +</button><button class="action-btn danger" id="remove-btn">${removeLabel} −</button></div>
 <div class="control-row"><input class="field" id="search-input" placeholder="Cari nilai…" aria-label="Cari nilai"><button class="action-btn secondary" id="search-btn">⌕ Cari</button><button class="action-btn secondary" id="reset-btn">Reset</button>${['tree','graph'].includes(page)?'<button class="action-btn secondary" id="traverse-btn">▶ Telusuri</button>':''}</div>
 <div class="operation-log" id="log" aria-live="polite">${log}</div></section>
 <section class="panel"><div class="panel-head"><h3>Operasi & kompleksitas</h3><span class="tiny-label">BIG O NOTATION</span></div><p class="operation-log">${t.operations}</p><div class="panel-head" style="margin:17px 0 8px"><h3>Contoh penerapan</h3></div><p class="operation-log">${t.uses}</p></section></div>
 <aside><section class="panel"><div class="panel-head"><h3>Karakteristik</h3><span class="tiny-label">KEY POINTS</span></div><div class="info-list">${t.characteristics.map((x,i)=>`<div class="info-item"><b>0${i+1} /</b><p>${x}</p></div>`).join('')}</div></section>
 <section class="panel"><div class="panel-head"><h3>Konsep penting</h3></div><div class="info-item"><b>Ingat konsepnya</b><p>${page==='stack'?'LIFO — Last In, First Out':page==='queue'?'FIFO — First In, First Out':page==='array'?'Index-based access':page==='linked'?'Node + Pointer':page==='tree'?'BST · Left < Node < Right':'Vertex · Edge · Adjacency'}</p></div></section></aside></div>
 <footer>TOPICS IN PROGRAMMING <span>·</span> DATA STRUCTURES <span class="footer-right">PERTEMUAN 09</span></footer>`;
}
function resetState(announce=true){
 data=[...topics[page].initial];treeRoot=null;graphEdges=[];
 if(page==='tree')topics.tree.initial.forEach(v=>treeInsert(v));
 if(page==='graph')graphEdges=[[0,1],[0,2],[1,3],[1,4],[2,4]];
 log=announce?'Simulasi dikembalikan ke kondisi awal.':'Simulasi siap. Coba operasi di bawah ini.';
 draw();say(log);
}
function node(v,i,label=''){return `<div class="node" data-value="${esc(v)}">${esc(v)}${label?`<small>${label}</small>`:''}${page==='array'?'<span class="array-index">['+i+']</span>':''}</div>`;}
function draw(){
 const el=$('#visual');if(!el)return;
 if(page==='tree'){el.innerHTML=treeSVG();return;}
 if(page==='graph'){el.innerHTML=graphSVG();return;}
 if(!data.length){el.innerHTML='<span class="empty-note">Struktur kosong — tambahkan data untuk memulai.</span>';return;}
 if(page==='stack'){el.innerHTML=`<div class="stack-wrap"><span class="stack-top">↑ TOP</span><div class="stack-view">${data.map((v,i)=>node(v,i,i===data.length-1?'TOP':'')).join('')}</div><div class="stack-base"></div><span class="tiny-label">STACK MEMORY</span></div>`;return;}
 if(page==='queue'){el.innerHTML=`<div><div class="queue-view">${data.map((v,i)=>node(v,i,i===0?'FRONT':i===data.length-1?'REAR':'')).join('<span class="arrow">→</span>')}</div><div class="traversal">FRONT — FIFO — REAR</div></div>`;return;}
 el.innerHTML=`<div class="visual-items">${data.map((v,i)=>node(v,i)).join(page==='linked'?'<span class="arrow">→</span>':'')}</div>`;
}
function addValue(){
 const input=$('#value-input'),v=input.value.trim();
 if(!v){say('Masukkan nilai terlebih dahulu.');return;}
 if(data.length>=MAX_ITEMS){say('Batas simulasi adalah '+MAX_ITEMS+' elemen.');return;}
 if(page==='tree'){
  const n=Number(v);if(!Number.isFinite(n)){say('BST demo menggunakan angka yang valid.');return;}
  if(!treeInsert(n)){say('Nilai duplikat tidak ditambahkan pada BST demo.');return;}
  data.push(n);say('Node '+n+' berhasil dimasukkan sesuai aturan Binary Search Tree.');input.value='';draw();return;
 }
 if(page==='graph'){
  if(data.includes(v)){say('Vertex sudah ada.');return;}
  data.push(v);say('Vertex '+v+' ditambahkan sebagai simpul baru yang belum memiliki edge.');input.value='';draw();return;
 }
 data.push(v);say((page==='stack'?'Push':page==='queue'?'Enqueue':'Tambah')+' <strong>'+esc(v)+'</strong> berhasil. Ukuran sekarang: '+data.length+'.');input.value='';draw();
}
function removeValue(){
 if(!data.length){say('Tidak ada elemen untuk dihapus.');return;}
 if(page==='tree'){
  const raw=$('#value-input').value.trim(),n=Number(raw);
  if(!raw||!Number.isFinite(n)){say('Masukkan angka pada kolom nilai untuk menghapus node BST.');return;}
  if(!treeDelete(n)){say('Node '+n+' tidak ditemukan pada BST.');return;}
  data=data.filter(v=>v!==n);say('Node '+n+' dihapus dari BST.');draw();return;
 }
 if(page==='graph'){
  const raw=$('#value-input').value.trim();if(!raw){say('Masukkan label vertex yang ingin dihapus.');return;}
  const index=data.indexOf(raw);if(index<0){say('Vertex '+esc(raw)+' tidak ditemukan.');return;}
  data.splice(index,1);
  graphEdges=graphEdges.filter(([a,b])=>a!==index&&b!==index).map(([a,b])=>[a>index?a-1:a,b>index?b-1:b]);
  say('Vertex '+esc(raw)+' dan seluruh edge insidennya dihapus.');draw();return;
 }
 const v=page==='stack'?data.pop():page==='queue'?data.shift():data.pop();
 say((page==='stack'?'Pop':page==='queue'?'Dequeue':'Hapus elemen terakhir')+' <strong>'+esc(v)+'</strong>. Sisa elemen: '+data.length+'.');draw();
}
function searchValue(){
 const v=$('#search-input').value.trim();if(!v){say('Masukkan nilai yang ingin dicari.');return;}
 const found=page==='tree'?treeSearch(Number(v)):data.includes(v);
 say(found?'Data <strong>'+esc(v)+'</strong> ditemukan.':'Data <strong>'+esc(v)+'</strong> tidak ditemukan.');
 highlight(v);
}
function highlight(v){$$('.node').forEach(n=>n.classList.toggle('highlight',n.dataset.value===String(v)));}
function say(s){log=s;const el=$('#log');if(el)el.innerHTML=s;}
function treeInsert(value){
 if(!treeRoot){treeRoot={value,left:null,right:null};return true;}
 let current=treeRoot;
 while(true){if(value===current.value)return false;const side=value<current.value?'left':'right';if(!current[side]){current[side]={value,left:null,right:null};return true;}current=current[side];}
}
function treeSearch(value){let current=treeRoot;while(current){if(value===current.value)return true;current=value<current.value?current.left:current.right;}return false;}
function treeDelete(value){
 let removed=false;
 function remove(node,value){
  if(!node)return null;
  if(value<node.value)node.left=remove(node.left,value);
  else if(value>node.value)node.right=remove(node.right,value);
  else{removed=true;if(!node.left)return node.right;if(!node.right)return node.left;let successor=node.right;while(successor.left)successor=successor.left;node.value=successor.value;node.right=removeSuccessor(node.right);}
  return node;
 }
 function removeSuccessor(node){if(!node.left)return node.right;node.left=removeSuccessor(node.left);return node;}
 treeRoot=remove(treeRoot,value);return removed;
}
function traverse(){
 if(page==='tree'){const order=[];(function inorder(n){if(!n)return;inorder(n.left);order.push(n.value);inorder(n.right);})(treeRoot);say('In-order traversal (kiri → root → kanan): <strong>'+order.join(' → ')+'</strong>');return;}
 if(page==='graph'){
  const seen=new Set(),order=[];
  if(data.length){const queue=[0];let head=0;seen.add(0);while(head<queue.length){const current=queue[head++];order.push(data[current]);for(const [a,b] of graphEdges){const next=a===current?b:b===current?a:-1;if(next>=0&&!seen.has(next)){seen.add(next);queue.push(next);}}}}
  say('BFS dari vertex pertama: <strong>'+order.join(' → ')+'</strong>'+(order.length<data.length?' · Ada vertex yang tidak terjangkau dari titik awal.':''));return;
 }
}
function treeSVG(){
 const nodes=[],edges=[];
 function walk(n,x,y,dx){if(!n)return;nodes.push({v:n.value,x,y});if(n.left){edges.push({x1:x,y1:y,x2:x-dx,y2:y+58});walk(n.left,x-dx,y+58,dx/2);}if(n.right){edges.push({x1:x,y1:y,x2:x+dx,y2:y+58});walk(n.right,x+dx,y+58,dx/2);}}
 walk(treeRoot,300,25,125);
 return `<svg class="tree-svg" viewBox="0 0 600 330" role="img" aria-label="Visualisasi Binary Search Tree">${edges.map(e=>`<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}"/>`).join('')}${nodes.map(n=>`<circle cx="${n.x}" cy="${n.y}" r="19"/><text x="${n.x}" y="${n.y}">${n.v}</text>`).join('')}</svg>`;
}
function graphSVG(){
 const pos=[[300,35],[145,115],[455,115],[80,205],[230,205],[370,205],[520,205],[300,260]],count=Math.min(data.length,pos.length);
 return `<svg class="graph-svg" viewBox="0 0 600 300" role="img" aria-label="Visualisasi graph">${graphEdges.filter(([a,b])=>a<count&&b<count).map(([a,b])=>`<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}"/>`).join('')}${data.slice(0,count).map((v,i)=>`<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="21"/><text x="${pos[i][0]}" y="${pos[i][1]}">${esc(v)}</text>`).join('')}</svg>`;
}
function comparePage(){
 return `<div class="page-intro"><div class="eyebrow"><span></span> PERFORMANCE REVIEW · PERTEMUAN 09</div><h1>Evaluasi metode<span class="accent">.</span></h1><p>Kompleksitas Big-O menjelaskan pertumbuhan biaya operasi saat jumlah data bertambah. Hasil nyata dipengaruhi implementasi, ukuran input, dan bentuk data.</p></div>
 <section class="panel"><div class="panel-head"><h3>Kompleksitas operasi</h3><span class="pill">BIG-O CHEAT SHEET</span></div><div style="overflow-x:auto"><table class="compare-table"><thead><tr><th>STRUKTUR</th><th>AKSES</th><th>PENCARIAN</th><th>TAMBAH</th><th>HAPUS</th><th>CATATAN</th></tr></thead><tbody>
 <tr><td>Array</td><td>O(1)</td><td>O(n)</td><td>Append amortized O(1)</td><td>Ujung O(1) / Tengah O(n)</td><td>Index cepat; pergeseran mahal.</td></tr>
 <tr><td>Linked List</td><td>O(n)</td><td>O(n)</td><td>Tail O(1) pada demo / posisi diketahui O(1)</td><td>Posisi diketahui O(1)</td><td>Traversal pointer berurutan.</td></tr>
 <tr><td>Stack</td><td>Top O(1)</td><td>O(n)</td><td>Push amortized O(1)</td><td>Pop O(1)</td><td>LIFO; array dinamis.</td></tr>
 <tr><td>Queue</td><td>Front O(1)</td><td>O(n)</td><td>Enqueue O(1)</td><td>Dequeue O(n) pada Array.shift demo</td><td>Gunakan circular buffer/head index untuk O(1).</td></tr>
 <tr><td>BST</td><td>O(log n) rata-rata</td><td>O(log n) rata-rata</td><td>O(log n) rata-rata</td><td>O(log n) rata-rata</td><td>Terburuk O(n) jika miring; tidak self-balancing.</td></tr>
 <tr><td>Graph</td><td>Adjacency O(degree)</td><td>O(V+E) traversal</td><td>Vertex O(1)</td><td>Vertex O(V+E)</td><td>BFS/DFS O(V+E) dengan adjacency list.</td></tr>
 </tbody></table></div><p class="operation-log">n = jumlah elemen, V = jumlah vertex, E = jumlah edge. Append array O(1) secara amortized. BST seimbang rata-rata O(log n), terburuk O(n).</p></section>
 <div class="layout-two"><section class="panel"><h3>Evaluasi performa tiap struktur</h3><div class="info-list" style="margin-top:16px">
 <div class="info-item"><b>Array — terbaik untuk akses indeks</b><p>Akses O(1) dan locality memori baik. Insert/delete di tengah O(n) karena elemen harus digeser.</p></div>
 <div class="info-item"><b>Linked List — fleksibel untuk perubahan node</b><p>Insert/delete O(1) setelah node ditemukan, tetapi menemukan posisi dan akses indeks O(n). Tiap node menambah overhead referensi dan alokasi memori.</p></div>
 <div class="info-item"><b>Stack — operasi ujung sederhana</b><p>Push amortized O(1), pop O(1), cocok untuk LIFO. Pencarian bukan kekuatan utamanya (O(n)).</p></div>
 <div class="info-item"><b>Queue — cocok untuk antrean</b><p>Enqueue O(1); demo dequeue memakai Array.shift() sehingga O(n). Circular buffer atau indeks head dapat membuat dequeue O(1).</p></div>
 <div class="info-item"><b>BST — pencarian mengikuti tinggi pohon</b><p>Rata-rata O(log n) pada bentuk seimbang, tetapi data terurut dapat membuat pohon miring dan operasi menjadi O(n). AVL/Red-Black Tree menjaga keseimbangan.</p></div>
 <div class="info-item"><b>Graph — traversal bergantung koneksi</b><p>Adjacency list hemat untuk graph sparse. BFS/DFS O(V+E); adjacency matrix memakai ruang O(V²) dan pengecekan edge O(1).</p></div>
 </div></section>
 <section class="panel"><h3>Rekomendasi pemilihan</h3><div class="info-list" style="margin-top:16px"><div class="info-item"><b>Akses indeks sering?</b><p>Pilih Array.</p></div><div class="info-item"><b>Insert/delete node yang sudah ditemukan?</b><p>Pilih Linked List.</p></div><div class="info-item"><b>Undo atau pemrosesan LIFO?</b><p>Pilih Stack.</p></div><div class="info-item"><b>Urutan layanan FIFO?</b><p>Pilih Queue.</p></div><div class="info-item"><b>Pencarian terurut?</b><p>Pilih BST seimbang.</p></div><div class="info-item"><b>Relasi antarentitas?</b><p>Pilih Graph.</p></div></div></section></div>
 <section class="panel"><h3>Catatan pengukuran</h3><p class="operation-log">Angka di atas adalah analisis asimtotik, bukan benchmark waktu (ms). Untuk perbandingan runtime yang adil, gunakan ukuran input yang sama, lakukan warm-up dan beberapa pengulangan, lalu laporkan median beserta browser/perangkat yang digunakan.</p></section><footer>TOPICS IN PROGRAMMING <span>·</span> DATA STRUCTURES</footer>`;
}
function quizPage(){
 const q=quiz[quizIndex];
 return `<div class="page-intro"><div class="eyebrow"><span></span> KNOWLEDGE CHECK · PERTEMUAN 09</div><h1>Uji pemahaman<span class="accent">.</span></h1><p>Jawab lima pertanyaan singkat untuk menguji pemahamanmu tentang struktur data.</p></div><section class="panel" style="max-width:760px"><div class="panel-head"><span class="pill">PERTANYAAN ${quizIndex+1} / ${quiz.length}</span><span class="tiny-label">SKOR: ${score}</span></div><div class="progress"><span style="width:${(quizIndex/quiz.length)*100}%"></span></div><h3 style="font-size:18px;line-height:1.5;margin:22px 0">${q.q}</h3><div id="options">${q.a.map((a,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. &nbsp; ${a}</button>`).join('')}</div><div id="feedback" class="feedback" aria-live="polite"></div><div class="control-row"><button class="primary-btn" id="next-question" disabled>${quizIndex===quiz.length-1?'Lihat hasil':'Pertanyaan berikutnya'} →</button><button class="action-btn secondary" id="restart-quiz">Ulangi kuis</button></div></section><footer>TOPICS IN PROGRAMMING <span>·</span> DATA STRUCTURES</footer>`;
}
function answer(i){
 if(answered)return;answered=true;const q=quiz[quizIndex],ok=i===q.correct;if(ok)score++;
 $$('.quiz-option').forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add('correct');else if(j===i)b.classList.add('wrong');});
 $('#feedback').innerHTML=(ok?'<strong style="color:#8be0b2">✓ Tepat!</strong> ':'<strong style="color:#ff9eaa">✕ Belum tepat.</strong> ')+q.why;
 $('#next-question').disabled=false;
}
function quizEvents(){
 $$('#options .quiz-option').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));
 $('#next-question').onclick=()=>{
  if(quizIndex===quiz.length-1){$('#content').innerHTML=`<section class="panel" style="max-width:650px;margin:70px auto;text-align:center;padding:45px"><div class="eyebrow" style="justify-content:center">QUIZ COMPLETED</div><h1 style="font-size:48px;margin:20px 0">${score}/${quiz.length}</h1><h2>${score>=4?'Luar biasa!':'Tetap semangat belajar!'}</h2><p class="operation-log">Kamu menjawab ${score} dari ${quiz.length} pertanyaan dengan benar.</p><button class="primary-btn" id="again">Coba lagi ↻</button></section>`; $('#again').onclick=restartQuiz;return;}
  quizIndex++;answered=false;render();
 };
 $('#restart-quiz').onclick=restartQuiz;
}
function restartQuiz(){quizIndex=0;score=0;answered=false;render();}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('#main-nav').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)go(b.dataset.page);});
$('#content').addEventListener('click',e=>{const b=e.target.closest('[data-goto]');if(b)go(b.dataset.goto);});
$('#reset-all').onclick=()=>{if(page==='quiz')restartQuiz();else if(page==='compare')go('overview');else if(page==='overview')location.reload();else resetState(true);};
