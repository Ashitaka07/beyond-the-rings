const tableTennis = (() => {
  const serves = [
    ["short","短下旋","落点近网，限制对手直接起板。"],
    ["side","侧上旋","借侧旋改变回球方向，为第三板创造机会。"],
    ["long","急长上旋","直奔底线抢节奏，也可能被提前上手。"]
  ];
  const returns = [
    ["push","摆短","把短球留在网前，对短下旋更稳。"],
    ["flick","反手拧拉","主动处理台内球，判断错旋转容易失误。"],
    ["drive","正手拉冲","用前冲弧圈处理出台球，短球上手风险高。"],
    ["block","借力快挡","适合接快球，也可能让出主动。"]
  ];
  const matchup = {short:[.16,.06,-.21,-.14],side:[-.04,.16,.045,.02],long:[-.17,-.05,.17,.08]};
  const spinNames = {short:"短下旋，球可能在台内二跳",side:"侧上旋，球路向侧方拐",long:"急长上旋，球直奔底线"};
  const randomSpin = rand => serves[Math.floor(rand()*serves.length)][0];
  const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
  function start(opponent,round,rand=Math.random) {
    return {opponent,round,points:[0,0],games:[0,0],history:[],first:rand()<.5?0:1,spin:randomSpin(rand),last:"",streak:0,log:"",won:null};
  }
  function server(m) {
    const [a,b]=m.points;
    const turn=a>=10&&b>=10?a+b-20:Math.floor((a+b)/2);
    return (m.first+turn)%2;
  }
  function point(m,winner) {
    if(m.won!==null)return;
    m.points[winner]++;
    const [a,b]=m.points;
    if(Math.max(a,b)<11||Math.abs(a-b)<2)return;
    m.history.push(m.points.slice());
    m.games[winner]++;
    if(m.games[winner]===4){m.won=winner===0;return;}
    m.points=[0,0];
    m.first=1-m.first;
  }
  function strike(m,key,skills,energy,strength,rand=Math.random) {
    if(m.won!==null)return;
    const serving=server(m)===0;
    const action=(serving?serves:returns).findIndex(([id])=>id===key);
    if(action<0)return;
    m.streak=m.last===key?m.streak+1:0;
    m.last=key;
    const tactic=serving?[.06,.045,.03][action]:matchup[m.spin][action];
    const skill=skills[serving?"serve":"receive"];
    const fit=(energy-65)*.0019;
    const pressure=(strength-.45)*.15;
    const chance=clamp(.47+tactic+skill*.028+skills.rally*.017+fit-pressure-Math.min(.14,m.streak*.034),.16,.84);
    const fault=serving?.07-skill*.007+(key==="long"?.018:0):.04;
    const roll=rand(), win=roll>=fault&&roll<chance+fault;
    if(roll<fault)m.log=serving?"发球下网，对手得分。":"接发失误，对手得分。";
    else if(win)m.log=tactic>.10?"判断到位，你先上手得分。":serving?"发球后抢到第三板，你得分。":"相持中改变落点，你得分。";
    else m.log=m.streak>=3?"对手读到了重复套路，抢先变线得分。":tactic<-.07?"来球和处理方式不匹配，对手抢攻得分。":"对手在相持中抢到空当，得分。";
    point(m,win?0:1);
    m.spin=randomSpin(rand);
  }
  return {start,server,point,strike,serves,returns,spinNames};
})();

