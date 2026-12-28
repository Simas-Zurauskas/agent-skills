#!/usr/bin/env python3
"""Paired A/B verdict from a CSV with columns case,arm,passed (one row per run; arm is A or B; passed is 0/1 or a 0..1 score).
Standard library only. Usage: python3 paired_compare.py runs.csv [margin=0.10]
For the two-look rule in references/evals.md, compare the printed p_better with 0.01 (first look) or 0.045 (second); the verdict line uses 0.05.
p: exact one-sided sign-flip test on case differences. Interval: the wider of Student t on case differences and the same data plus one win and one loss (cases are the unit, never runs)."""
import csv, sys
from collections import defaultdict
from fractions import Fraction
from math import sqrt
T={1:12.706,2:4.303,3:3.182,4:2.776,5:2.571,6:2.447,7:2.365,8:2.306,9:2.262,10:2.228,12:2.179,14:2.145,16:2.120,19:2.093,24:2.064,29:2.045,39:2.023,59:2.001,99:1.984}
def tcrit(df): return T[max((k for k in T if k<=df),default=1)]
def signflip(d):                       # exact: distribution of the sum when each case's sign is a coin flip
    dist={Fraction(0):Fraction(1)}
    for x in d:
        if x==0: continue
        nd=defaultdict(Fraction)
        for s,p in dist.items(): nd[s+x]+=p/2; nd[s-x]+=p/2
        dist=nd
    t=sum(d); return float(sum(p for s,p in dist.items() if s>=t))
def compare(rows):
    r=defaultdict(lambda:{'A':[],'B':[]})
    for c,a,v in rows: r[c][a].append(Fraction(str(v)))
    bad=[c for c,x in r.items() if not x['A'] or not x['B']]
    if bad: raise SystemExit(f"cases missing an arm: {bad}")
    if len(r)<2: raise SystemExit("needs at least two cases")
    m=lambda x: sum(x)/len(x)
    d={c:m(x['B'])-m(x['A']) for c,x in r.items()}; n=len(d); v=[float(x) for x in d.values()]
    mean=sum(v)/n; sd=sqrt(sum((x-mean)**2 for x in v)/(n-1)); h=tcrit(n-1)*sd/sqrt(n)
    g=v+[1.0,-1.0]; gm=sum(g)/len(g); gh=1.96*sqrt(sum((x-gm)**2 for x in g))/len(g)  # one invented win and loss, so an all-tied suite does not get a zero-width interval
    return dict(cases=n,A=float(sum(m(x['A']) for x in r.values())/n),B=float(sum(m(x['B']) for x in r.values())/n),
        better=[c for c in d if d[c]>0],worse=[c for c in d if d[c]<0],diff=mean,low=min(mean-h,gm-gh),high=max(mean+h,gm+gh),
        p_better=signflip(list(d.values())),p_worse=signflip([-x for x in d.values()]))
def verdict(o,margin):
    if o['p_better']<=.05: return "B better"
    if o['p_worse']<=.05: return "B worse"
    if o['low']>-margin and o['high']<margin: return f"no difference larger than {margin:.0%}"
    return "cannot tell"
if __name__=="__main__":
    o=compare([(x['case'],x['arm'],x['passed']) for x in csv.DictReader(open(sys.argv[1]))])
    for k,v in o.items(): print(k,round(v,3) if isinstance(v,float) else v)
    print("verdict:",verdict(o,float(sys.argv[2]) if len(sys.argv)>2 else .10))
