/* Oak Street Auctions: bidder profiles. Code that runs inside each site (golf, March Madness, NFL) and returns
   every auction (E) and every purchase (R) in one shape. Used for the live read and for rebuilding profiles.js.
   E: [id, sport, year, name, month, pot]   R: [id, owner, lot, detail, paid, won, champion 0/1]
   detail: golf [[golfer, finish],...]  mm [region, seed, wins]  nfl [conf, seed, wins, shared 0/1] */
window.OSAX={
golf:`(()=>{computeAll();const E=[],R=[];
 for(const x of ALL.events){const id=x.e.id,nm=x.e.name;
  const mo=/masters/i.test(nm)?4:/pga/i.test(nm)?5:/u\\.s\\. open/i.test(nm)?6:/open/i.test(nm)?7:8;
  E.push([id,"golf",+x.yr,nm,mo,Math.round(x.pot)]);
  for(const l of (x.lots||[])){const P=(l.players||[]).map(n=>{const p=(x.d&&x.d.P||[]).find(q=>q.name===n);return[n,p?String(p.pos||""):""]});
   R.push([id,l.owner,l.lot,P,+l.price||0,Math.round((+l.won||0)*1e4)/1e4,(x.champ&&(l.players||[]).includes(x.champ.name)&&l.owner===x.champOwner)?1:0])}}
 return{E,R}})()`,
mm:`(()=>{const D=statsData(),E=[],R=[],CH={};
 for(const y of D.yrs){CH[y.y]=[y.champ,y.champOwn];E.push(["mm"+y.y,"mm",+y.y,y.y+" NCAA Tournament",3,Math.round(y.tot)])}
 for(const l of D.lots)R.push(["mm"+l.y,l.own,l.team,[l.reg,String(l.seed),+l.wins||0],+l.bid||0,Math.round((+l.won||0)*1e4)/1e4,(l.champ||(CH[l.y]&&CH[l.y][0]===l.team&&CH[l.y][1]===l.own))?1:0]);
 return{E,R}})()`,
nfl:`(()=>{const A=allData(),E=[],R=[];
 for(const S of A.ys)E.push(["nfl"+S.y,"nfl",+S.y,S.y+" NFL Playoffs",1,Math.round(S.pot)]);
 for(const l of A.lots)R.push(["nfl"+l.y,l.own,l.team,[l.conf,+l.s||0,+l.w||0,l.shared?1:0],+l.bid||0,Math.round((+l.won||0)*1e4)/1e4,l.champ?1:0]);
 return{E,R}})()`
};
