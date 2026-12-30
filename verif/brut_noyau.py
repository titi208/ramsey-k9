"""Controle INDEPENDANT du moteur mkx sur de petits cas : enumeration litterale de tous les T-uplets (sommet 0 fixe par translation)
de la matrice complete, sans algebre lineaire ni symetrie. Compare en fractions exactes a la table entiere de mkx."""
import json, random, subprocess, sys, os
from fractions import Fraction as Fr
def dens_table(j, r):
    s,mh,T=j['s'],j['mh'],j['T']; tot=Fr(0)
    for c,rank,i,k,v in j['tab']: tot+=Fr(v,2**rank)*(1-r)**i*r**k
    return tot/2**(mh*T+s*(T-1))
def brute(s,mh,T,pi,h,D,r):
    m=s+mh; N=1<<m; K=1<<s; q=[]
    for z in range(N):
        P,H=(pi[z],h[z]) if z<K else (z^1,z&1)
        for u in range(N):
            f=(bin(u&P).count('1')+H)&1
            q.append((r if (z<K and z in D) else Fr(1)) if f==0 else Fr(0))
    n=N*N; den=r.denominator; tot=Fr(0)
    for Q in (q,[1-x for x in q]):
        Q=[int(x*den) for x in Q]
        def rec(k,xs,w):          # w[v] = produit des aretes entre v et xs
            if k==T-1: return sum(w)
            t=0
            for v in range(n):
                if w[v]:
                    t+=w[v]*rec(k+1,xs+[v],[a*Q[v^y] if a else 0 for y,a in enumerate(w)])
            return t
        tot+=Fr(rec(1,[0],Q[:]),den**(T*(T-1)//2)*n**(T-1))
    return tot
if __name__=='__main__':
    R=random.Random(5)
    for s,mh,T in [(1,1,4),(1,1,5),(1,1,6),(2,1,4),(1,2,4),(2,1,4)]:
        K=1<<s; pi=list(range(K)); R.shuffle(pi); h=[R.randint(0,1) for _ in range(K)]; D=sorted(R.sample(range(K),R.randint(1,K)))
        f='resultats/_test.json'; c=lambda l:','.join(map(str,l))
        subprocess.run(['dotnet','csharp/mkx.dll',str(s),str(mh),str(T),'4',c(pi),c(h),c(D),f],check=True,capture_output=True)
        j=json.load(open(f)); r=Fr(R.randint(1,6),7); a,b=dens_table(j,r),brute(s,mh,T,pi,h,D,r)
        print((s,mh,T),'pi',pi,'h',h,'D',D,'r',r,'OK' if a==b else ('ECHEC',a,b),float(a),flush=True)
