import subprocess,random
R=random.Random(9)
for s,mh,T in [(2,1,4),(1,2,5),(2,2,5),(3,2,5),(3,2,6),(3,1,7),(4,2,6)]:
    K=1<<s;pi=list(range(K));R.shuffle(pi);h=[R.randint(0,1) for _ in pi];D=sorted(R.sample(range(K),max(1,K//4)));c=lambda l:','.join(map(str,l))
    subprocess.run(['dotnet','csharp/mkx.dll',str(s),str(mh),str(T),'3',c(pi),c(h),c(D),'resultats/_t.json'],check=True,capture_output=True)
    print((s,mh,T),subprocess.run(['node','verif/recompte.js','resultats/_t.json','3','5/7'],capture_output=True,text=True).stdout.split('\n')[0],flush=True)
