// Second compteur EXACT, ecrit separement de csharp/mkx.cs (autre langage, autre ordre des sommets, autre elimination).
// Entree : json {s,mh,T,pi,h,D}. Sortie : meme table (couleur, rang, i, j) -> entier BigInt, comparee a celle du json si presente.
// Motif : z dans F2^m, m=s+mh, S={z<2^s}. f(du,dz)=du.pi(dz)+h(dz) ; hors S : pi(z)=z^1, h(z)=bit0(z).
//   rouge = r si f=0 et dz dans D ; 1 si f=0 sinon ; 0 si f=1.
// Reduction utilisee : (zh,zl)->(A zh + a, zl + L zh + b) laisse f invariant a changement de u pres
//   => un sommet de chaque classe d'une base affine des zh occupes est mis a zl=0.
const {Worker,isMainThread,workerData,parentPort}=require('worker_threads');const fs=require('fs');
function plans(s,mh,T){ const C=1<<mh,seen=new Set(),out=[];const lin=[];(function g(i,v){if(i===mh){const im=[];for(let x=0;x<C;x++){let y=0;for(let b=0;b<mh;b++)if(x>>b&1)y^=v[b];im.push(y);}if(new Set(im).size===C)lin.push(im);return;}for(let k=1;k<C;k++)g(i+1,[...v,k]);})(0,[]);
  const fact=n=>n<2?1n:BigInt(n)*fact(n-1);
  (function o(c,left,n){ if(c===C){ if(left)return; if(seen.has(n.join()))return; const orb=new Set(); for(const g of lin)for(let a=0;a<C;a++){const t=Array(C);for(let x=0;x<C;x++)t[g[x]^a]=n[x];orb.add(t.join());} orb.forEach(k=>seen.add(k));
      let w=BigInt(orb.size)*fact(T);for(const v of n)w/=fact(v);
      // ordre different de mkx : grandes classes d'abord
      const cs=[...Array(C).keys()].filter(x=>n[x]).sort((x,y)=>n[y]-n[x]||x-y);const org=cs[0];let span=[0];const base=[org];for(const x of cs)if(!span.includes(x^org)){span=span.concat(span.map(y=>y^x^org));base.push(x);}
      const vs=[];for(const x of cs){ if(base.includes(x))vs.push([x,0,0]);const k=n[x]-(base.includes(x)?1:0);for(let j=1;j<=k;j++)vs.push([x,1,j]); }
      const free=vs.filter(v=>v[1]).length; out.push({vs,w:w*(1n<<BigInt(s*(T-1-free)))}); return; }
    for(let v=0;v<=left;v++)o(c+1,left-v,[...n,v]); })(0,T,[]); return out; }
function run(J,plan,color,first){ const {s,mh,T}=J,m=s+mh,K=1<<s,vs=plan.vs; const P=new Int32Array(1<<m),H=new Int32Array(1<<m),S=new Uint8Array(1<<m); for(let z=0;z<1<<m;z++){P[z]=z<K?J.pi[z]:z^1;H[z]=(z<K?J.h[z]:z&1)^color;} for(const d of J.D)S[d]=1;
  // variables u_k (k>=1), une ligne = tableau de T-1 mots de m bits ; pivot = premier bit non nul en partant de u_1 (ordre inverse de mkx)
  const B=56; const zz=new Int32Array(T),cnt=new Map(); let rank=0,ci=0,cj=0; const fi=vs.findIndex(v=>v[1]);
  const lo=new Int32Array(B),hi=new Int32Array(B),rh=new Uint8Array(B),has=new Uint8Array(B); // deux mots de 28 bits : u_1..u_4 | u_5..u_8 (m<=7)
  function leaf(mu){ const k=((rank*40+ci)*40+cj)*2+color; const c=cnt.get(k); if(c===undefined)cnt.set(k,mu); else cnt.set(k,c+mu); }
  function edges(k,i,mu,run){ let undo=[],i0=ci,j0=cj,ok=true;
    for(;i<k;i++){ const d=zz[k]^zz[i]; if(S[d]){ if(color===1){ci++;edges(k,i+1,mu,run);ci--;} cj++; }
      let a=0,b=0; const p=P[d]; const add=(v)=>{ if(v<=4)a^=p<<(7*(v-1)); else b^=p<<(7*(v-5)); }; add(k); if(i>0)add(i); let q=H[d],ins=false;
      while(a|b){ const t=a?31-Math.clz32(a&-a):28+31-Math.clz32(b&-b); if(!has[t]){has[t]=1;lo[t]=a;hi[t]=b;rh[t]=q;undo.push(t);rank++;ins=true;break;} a^=lo[t];b^=hi[t];q^=rh[t]; }
      if(!ins&&q){ok=false;break;} }
    if(ok){ if(k===T-1)leaf(mu); else vert(k+1,mu,run); }
    for(const t of undo){has[t]=0;rank--;} ci=i0;cj=j0; }
  function vert(k,mu,run){ const [c,free,pos]=vs[k]; if(!free){zz[k]=c<<s;edges(k,0,mu,1);return;} const cont=pos>1; const a=cont?zz[k-1]&(K-1):0; for(let x=a;x<K;x++){ if(k===fi&&x!==first)continue; const r=cont&&x===a?run+1:1; zz[k]=c<<s|x; edges(k,0,mu*pos/r,r); } }
  zz[0]=vs[0][0]<<s; vert(1,1,1); return cnt; }
if(!isMainThread){ const {J}=workerData; const pl=plans(J.s,J.mh,J.T); const tab=new Map(); parentPort.on('message',j=>{ if(j===null){parentPort.postMessage({tab:[...tab]});process.exit;return;} const K=1<<J.s; const c=j%2,q=(j-c)/2,f=q%K,p=pl[(q-f)/K]; const noFree=!p.vs.some(v=>v[1]); if(!(noFree&&f>0)) for(const [k,v] of run(J,p,c,f)){ if(!Number.isSafeInteger(v))throw 'depassement'; tab.set(k,(tab.get(k)||0n)+BigInt(v)*p.w);} parentPort.postMessage({next:1}); }); parentPort.postMessage({next:1}); }
else { const J=JSON.parse(fs.readFileSync(process.argv[2])); if(J.s+J.mh>7)throw 'm<=7'; const NT=+process.argv[3]||14; const pl=plans(J.s,J.mh,J.T); const N=pl.length*(1<<J.s)*2; let nx=N-1,done=0; const tot=new Map(); const t0=Date.now();
  for(let w=0;w<NT;w++){ const W=new Worker(__filename,{workerData:{J:{s:J.s,mh:J.mh,T:J.T,pi:J.pi,h:J.h,D:J.D}}}); W.on('message',x=>{ if(x.next){W.postMessage(nx>=0?nx--:null);return;} for(const [k,v] of x.tab)tot.set(k,(tot.get(k)||0n)+v); W.terminate(); if(++done===NT)fin(); }); }
  function fin(){ // valeur exacte pour r=num/den : somme v 2^-rang (1-r)^i r^j / 2^(mh T + s(T-1)) ; entiers BigInt
    let ok='pas de table a comparer'; if(J.tab){ const B=new Map(); for(const [c,rk,i,j] of J.tab)B.set(((rk*40+i)*40+j)*2+c,0); const txt=fs.readFileSync(process.argv[2],'utf8'); const t=[...txt.slice(txt.indexOf('"tab"')).matchAll(/\[(\d+),(\d+),(\d+),(\d+),(\d+)\]/g)]; ok=t.length===tot.size&&t.every(e=>tot.get(((+e[2]*40+ +e[3])*40+ +e[4])*2+ +e[1])===BigInt(e[5])); }
    console.log('table identique a mkx :',ok,'| lignes',tot.size,'|',(Date.now()-t0)/1e3+'s');
    const [a,b]=(process.argv[4]||'1/1').split('/').map(BigInt); const E=BigInt(J.T*(J.T-1)/2),R=BigInt((J.T-1)*(J.s+J.mh)); let num=0n; for(const [k,v] of tot){ const c=k%2;let q=(k-c)/2;const j=q%40;q=(q-j)/40;const i=q%40;const rk=(q-i)/40; num+=v*(1n<<(R-BigInt(rk)))*(b-a)**BigInt(i)*a**BigInt(j)*b**(E-BigInt(i+j)); }
    let den=b**E*(1n<<(R+BigInt(J.mh*J.T+J.s*(J.T-1)))); num*=1n<<(E-1n); const g=(x,y)=>{while(y){[x,y]=[y,x%y];}return x;}; const d=g(num,den); num/=d;den/=d; const dec=num*10n**30n/den; console.log('valeur x 2^(C(T,2)-1) =',num+'/'+den); console.log(' = 0.'+dec.toString().padStart(30,'0')+' (tronque)'); } }
