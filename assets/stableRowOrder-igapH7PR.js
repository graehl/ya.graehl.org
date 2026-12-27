function p(o,e,n){const c=new Map(o.map(t=>[n(t),t])),r=[];for(const t of e){const s=c.get(t);s&&r.push(s)}const a=new Set(e);return[...r,...o.filter(t=>!a.has(n(t)))]}export{p as w};
//# sourceMappingURL=stableRowOrder-igapH7PR.js.map
