import{mkdirSync as K,readdirSync as Y,readFileSync as Q,writeFileSync as Z}from'node:fs'
let e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',S=1,ids=Y(I).sort(),A=Math.abs,
out=(id:string,W:number,H:number,g:any)=>{let s='';for(let y=0;y<H;y++){for(let x=0;x<W;x++)s+=g[y*W+x]==1?'#':'.';s+='\n'}K(O+'/'+id,{recursive:true});Z(O+'/'+id+'/solution.txt',s)},
P=ids.map(id=>{let l=Q(I+'/'+id+'/puzzle.txt','utf8').trim().split('\n'),[W,H]=l[0].split(' ').map(Number);out(id,W,H,[]);return[id,W,H,l.slice(1,1+W+H).map(s=>s.trim()=='0'?[]:s.trim().split(' ').map(Number))]as const})
for(let[id,W,H,C]of P){
let N=W*H,NL=W+H,nodes=0,budget=0,rs=0,
X=C.map((_,L)=>Array.from({length:L<H?W:H},(_,t)=>L<H?L*W+t:t*W+L-H)),
M=[new Float64Array(N).fill(.5),new Float64Array(N).fill(.5)],
line=(g:Int8Array,L:number,msg=0)=>{
let x=X[L],n=x.length,m=n+1,c=C[L],k=c.length,d=+(L>=H),w1=[],w0=[],R=m+99,i,j,t
for(i=0;i<n;i++){let v=g[x[i]],q=M[1-d][x[i]],z=q>.5?q:1-q;w1[i]=v==1?1:v?0:q/z;w0[i]=v==2?1:v?0:(1-q)/z}
w1[n]=0;w0[n]=1
let B=new Float64Array(k*R),F=new Float64Array(k*R+R),G=new Float64Array(k*R+R),P1=new Float64Array(m),P0=new Float64Array(m)
for(j=0;j<k;j++)for(let s=0;s+c[j]<m;s++){let w=w0[s+c[j]];for(t=s;t<s+c[j]&&w;t++)w*=w1[t];B[j*R+s]=w}
F[0]=1
for(i=0;i<m;i++)for(j=0;j<=k;j++){let f=F[j*R+i];if(f){F[j*R+i+1]+=f*w0[i];if(j<k)F[j*R+R+i+c[j]+1]+=f*B[j*R+i]}}
if(!F[k*R+m])return 0
G[k*R+m]=1
for(i=m;i--;)for(j=k+1;j--;)G[j*R+i]=w0[i]*G[j*R+i+1]+(j<k?B[j*R+i]*G[j*R+R+i+c[j]+1]:0)
for(j=0;j<=k;j++)for(i=0;i<n;i++){let f=F[j*R+i];if(f){P0[i]+=f*w0[i]*G[j*R+i+1];if(j<k){let e=i+c[j],w=f*B[j*R+i]*G[j*R+R+e+1];if(w){for(t=i;t<e;t++)P1[t]+=w;P0[e]+=w}}}}
for(i=0;i<n;i++){let p=x[i];if(!g[p])if(!P1[i])g[p]=2;else if(!P0[i])g[p]=1;else if(msg){let a=P1[i]/w1[i],b=P0[i]/w0[i];M[d][p]=Math.min(.9999,Math.max(1e-4,a/(a+b)))}}
return 1},
prop=(g:Int8Array,q:number[],msg=0)=>{q=[...new Set(q)];let u=new Uint8Array(NL);for(let L of q)u[L]=1
while(q.length){let L=q.pop()!,x=X[L],b=x.map(p=>g[p]);u[L]=0;if(!line(g,L,msg))return 0
for(let t=0;t<x.length;t++)if(g[x[t]]!=b[t]){let L2=L<H?H+t:t;if(!u[L2])u[L2]=1,q.push(L2)}}return 1},
two=(p:number)=>[p/W|0,H+p%W],
all=C.map((_,L)=>L),
dfs=(g:Int8Array,q:number[]):any=>{
if(budget<0||nodes>4e3)return
let f=()=>{budget--},h=g.slice(),p,u=0,b=-1,bs=-1,bv=1
if(!prop(g,q,1))return f()
if(!(nodes%6))for(let L=0;L<NL;L++)if(!line(g,L,1))return f()
q=[];for(p=0;p<N;p++)if(g[p]!=h[p])q.push(...two(p))
if(!prop(g,q))return f()
for(p=0;p<N;p++)u+=+!g[p]
if(u<=300)for(p=0;p<N;p++)if(!g[p]){let o=[1,2].map(v=>{let h=g.slice();h[p]=v;return prop(h,two(p))});if(!o[0]&&!o[1])return f();if(!o[0]||!o[1]){g[p]=o[0]?1:2;if(!prop(g,two(p)))return f()}}
for(p=0;p<N;p++)if(!g[p]){let a=M[0][p],c=M[1][p],r=a*c/(a*c+(1-a)*(1-c)),s=A(r-.5)*(rs?1+(S=(S*1103515245+12345)%2147483648)/4294967296:1);if(s>bs)bs=s,b=p,bv=r>.5?1:2}
if(b<0)return prop(g,all)&&g
nodes++
for(let v of[bv,3-bv]){h=g.slice();h[b]=v;let r=dfs(h,two(b));if(r)return r}},
r
for(let l=30;!r&&nodes<=4e3;l*=1.5,rs++)budget=l,r=dfs(new Int8Array(N),all)
if(r)out(id,W,H,r)
if(e.DBG)console.error(id,W,H,'nodes',nodes,'restarts',rs-1)}
