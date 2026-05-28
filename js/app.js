(function(){
  var current='home', aMethod='wealth', bMethod='equal', cMethod='equal';
  var PFK2Y={"1":{"0":[356,11575.68],"1":[370,11573.03],"2":[384,11571.18],"3":[398,11570.15],"4":[413,11570.05],"5":[429,11571.6],"6":[445,11572.38],"7":[461,11573.94],"8":[479,11577.26],"9":[497,11581.24],"10":[515,11585.49],"11":[534,11591.24],"12":[554,11598.12],"13":[574,11603.28],"14":[595,11607.65],"15":[617,11610.42],"16":[640,11613.34],"17":[664,11615.08],"18":[688,11614.92],"19":[714,11616.06],"20":[740,11615.96],"21":[768,11617.28],"22":[796,11616.92],"23":[826,11618.11],"24":[856,11617.88],"25":[888,11619.25],"26":[921,11620.96],"27":[955,11622.7],"28":[990,11624.57],"29":[1027,11626.96],"30":[1064,11627.7],"31":[1103,11628.88],"32":[1142,11629.17],"33":[1183,11630.05],"34":[1226,11631.49],"35":[1270,11632.42],"36":[1316,11634.47],"37":[1363,11635.41],"38":[1412,11636.75],"39":[1463,11638.39],"40":[1516,11641.19],"41":[1573,11646.4],"42":[1632,11651.74],"43":[1693,11657.43],"44":[1757,11663.1],"45":[1823,11669.2],"46":[1891,11674.29],"47":[1962,11680.06],"48":[2035,11684.82],"49":[2111,11690.31],"50":[2190,11697.46],"51":[2269,11701.27],"52":[2352,11705.94],"53":[2437,11710.1],"54":[2526,11715.74],"55":[2617,11719.65],"56":[2712,11725.51],"57":[2811,11731.6],"58":[2913,11736.41],"59":[3018,11741.39],"60":[3128,11748.21],"61":[3254,11764.33],"62":[3386,11780.69],"63":[3523,11796.44],"64":[3665,11811.04],"65":[3814,11825.57],"66":[3968,11832.48],"67":[4129,11836.33],"68":[4296,11831.36],"69":[4470,11819.2],"70":[4650,11793.58],"71":[4764,11746.31],"72":[4881,11692.41],"73":[5000,11629.94],"74":[5000,11433.16],"75":[5000,11367.01],"76":[5000,11300.24],"77":[5000,11258.7],"78":[5000,11261.78]},"2":{"0":[270,11561.79],"1":[280,11558.05],"2":[291,11555.9],"3":[302,11555.19],"4":[313,11552.67],"5":[325,11552.99],"6":[338,11554.09],"7":[350,11553.57],"8":[363,11554.11],"9":[377,11556.36],"10":[391,11558.97],"11":[406,11561.82],"12":[422,11566.55],"13":[438,11570.08],"14":[454,11572.48],"15":[471,11574.3],"16":[489,11576.02],"17":[508,11578.15],"18":[527,11579.65],"19":[547,11580.07],"20":[567,11581.26],"21":[588,11582.19],"22":[610,11583.51],"23":[633,11584.83],"24":[657,11586.96],"25":[682,11588.6],"26":[708,11591.04],"27":[734,11591.37],"28":[762,11592.8],"29":[790,11593.97],"30":[821,11597.11],"31":[852,11598.56],"32":[884,11599.82],"33":[917,11600.96],"34":[951,11601.77],"35":[987,11603.34],"36":[1024,11604.47],"37":[1062,11605.3],"38":[1102,11606.88],"39":[1144,11608.62],"40":[1186,11609.33],"41":[1234,11615.66],"42":[1283,11620.11],"43":[1334,11625.87],"44":[1387,11631.01],"45":[1442,11634.95],"46":[1499,11639.55],"47":[1559,11644.4],"48":[1621,11649.36],"49":[1685,11652.99],"50":[1753,11659.57],"51":[1825,11667.63],"52":[1899,11674.24],"53":[1977,11682.61],"54":[2057,11688.89],"55":[2141,11696.76],"56":[2228,11703.21],"57":[2319,11711.03],"58":[2413,11717.59],"59":[2512,11725.5],"60":[2613,11732.14],"61":[2723,11744.22],"62":[2838,11755.49],"63":[2957,11766.76],"64":[3082,11777.68],"65":[3212,11789.41],"66":[3347,11800.17],"67":[3488,11811.69],"68":[3635,11821.6],"69":[3788,11829.05],"70":[3948,11828.76],"71":[4199,11855.16],"72":[4466,11863.12],"73":[4750,11846.4],"74":[4800,11636.6],"75":[4850,11572.38],"76":[4900,11506.16],"77":[4950,11437.74],"78":[5000,11368.5]}};
  var MARKET_CSV_URL='https://docs.google.com/spreadsheets/d/e/2PACX-1vTlWEVTc0tmVbJfFWoKfOIIjmFDeiBKCqQGtgflSfV280ul1EjXP-1UexQORI1dUt0cZsIQnKoQmJgp/pub?gid=971675466&single=true&output=csv';
  var market={fxRate:31.423,fxDate:'2026-04-25',audRate:22.4251,audDate:'2026-05-27',funds:[
    {name:'DSP5（安聯收益成長 AM 美元）',rate:0.055,nav:8.5978,navDate:'2026-04-23',currency:'USD'},
    {name:'NGB1（高盛環球高收益 X 美元）',rate:0.51,nav:39.65,navDate:'2026-04-23',currency:'USD'},
    {name:'ACE17（聯博 美國成長 AP 美元）',rate:0.8322,nav:74.48,navDate:'2026-05-27',currency:'USD'}
  ]};
  function $(id){return document.getElementById(id)}
  function num(id){var el=$(id); return el? Number(el.value||0):0}
  function setText(id,v){
    var el=$(id); if(!el) return;
    var text=String(v), numeric=text.replace(/[$,月萬%]/g,'');
    var isMoney=/^-?\$[\d,]+$/.test(text), isPct=/^-?\d+%$/.test(text);
    var target=parseFloat(numeric);
    var shouldAnimate=(isMoney||isPct) && isFinite(target) && (el.tagName==='B'||el.tagName==='STRONG');
    if(!shouldAnimate){el.textContent=text; return;}
    var prev=parseFloat(el.dataset.raw || '0');
    if(Math.abs(prev-target)<1){el.textContent=text; el.dataset.raw=String(target); return;}
    var start=performance.now(), dur=400;
    var from=prev, to=target;
    el.dataset.raw=String(target);
    function step(t){
      var p=Math.min((t-start)/dur,1); p=1-Math.pow(1-p,3);
      var val=from+(to-from)*p;
      var out=Math.round(Math.abs(val)).toLocaleString('en-US');
      el.textContent=(isMoney?(val<0?'-$':'$'):'')+out+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent=text;
    }
    var suffix=isPct?'%':'';
    requestAnimationFrame(step);
  }
  function money(n){var s=n<0?'-':''; n=Math.abs(Math.round(n)); return s+'$'+n.toLocaleString('en-US')}
  function wan(n){return Math.round(n).toLocaleString('en-US')+'萬'}
  function wan1(n){return (Math.round(n*10)/10).toLocaleString('en-US')+'萬'}
  function pct(n){if(!isFinite(n)) return '—'; return Math.round(n)+'%'}
  function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
  function pay(amtWan,ratePct,years){var P=amtWan*10000,r=ratePct/100/12,m=years*12;if(P<=0||m<=0)return 0;if(r===0)return P/m;return P*r*Math.pow(1+r,m)/(Math.pow(1+r,m)-1)}
  function interestOnly(amtWan,ratePct){return amtWan*10000*(ratePct/100)/12}
  function parseLoose(s){var n=parseFloat(String(s==null?'':s).replace(/,/g,'').replace(/[^0-9.\-]/g,''));return isFinite(n)?n:NaN}
  function fundCode(name){var m=String(name||'').match(/^([^（\s]+)/);return m?m[1]:String(name||'')}
  function getFund(id){var sel=$(id), name=sel&&sel.value;return market.funds.find(function(f){return f.name===name})||market.funds[0]}
  function investFeeRate(twd){if(twd<2000000)return .05;if(twd<5000000)return .04;if(twd<10000000)return .03;return .02}
  function fundFx(fund,fxId){if(!fund||fund.currency==='TWD')return 1;if(fund.currency==='AUD')return market.audRate;return Math.max(num(fxId)||market.fxRate,1)}
  function estimateDividend(amountWan,fundId,fxId){
    var amount=amountWan*10000, fund=getFund(fundId), fx=fundFx(fund,fxId), fee=amount*investFeeRate(amount), net=amount-fee;
    if(!fund||amount<=0||!isFinite(fund.nav)||fund.nav<=0)return {monthly:0,annualYield:0,fund:null,fee:fee,net:net};
    var monthly=fund.currency==='TWD'?(net/fund.nav)*fund.rate:((net/fx)/fund.nav)*fund.rate*fx;
    return {monthly:monthly,annualYield:amount>0?monthly*12/amount*100:0,fund:fund,fee:fee,net:net};
  }
  function populateFundSelects(){
    ['a-fund','b-fund'].forEach(function(id){
      var sel=$(id); if(!sel) return;
      var old=sel.value; sel.innerHTML='';
      market.funds.forEach(function(f){var o=document.createElement('option');o.value=f.name;o.textContent=fundCode(f.name)+'｜'+f.currency+'｜淨值 '+Number(f.nav).toFixed(4).replace(/\.?0+$/,'');sel.appendChild(o)});
      sel.value=old&&market.funds.some(function(f){return f.name===old})?old:market.funds[0].name;
    });
  }
  function setMarketStatus(text){['a-market-status','b-market-status'].forEach(function(id){var el=$(id); if(el) el.textContent=text});}
  function syncFxFields(){
    ['a-fx','b-fx'].forEach(function(id){var el=$(id); if(el&&!el.dataset.touched) el.value=Number(market.fxRate).toFixed(3)});
    ['a-fx-date','b-fx-date'].forEach(function(id){var el=$(id); if(el) el.textContent='USD/TWD '+Number(market.fxRate).toFixed(3)+(market.fxDate?'｜'+market.fxDate:'')+'｜AUD/TWD '+Number(market.audRate).toFixed(3)});
  }
  function updateDividendNotes(){
    [['a','a-fund','a-fx'],['b','b-fund','b-fx']].forEach(function(x){
      var div=estimateDividend(100,x[1],x[2]), f=div.fund, el=$(x[0]+'-market-status');
      if(el&&f)el.textContent=fundCode(f.name)+' 年化約 '+div.annualYield.toFixed(2)+'%';
    });
  }
  function parseCsvLine(line){var out=[],cur='',q=false;for(var i=0;i<String(line).length;i++){var c=line[i],n=line[i+1];if(c==='"'&&q&&n==='"'){cur+='"';i++;continue}if(c==='"'){q=!q;continue}if(c===','&&!q){out.push(cur);cur='';continue}cur+=c}out.push(cur);return out}
  function parseCsv(text){var lines=String(text||'').split(/\r?\n/).filter(function(l){return l.trim()});if(!lines.length)return[];var hi=0,score=-1,keys=['code','nav','rate','基金','代碼','淨值','日期','幣別'];lines.slice(0,8).forEach(function(l,i){var s=parseCsvLine(l).length;keys.forEach(function(k){if(l.toLowerCase().indexOf(k.toLowerCase())>=0)s+=2});if(s>score){score=s;hi=i}});var h=parseCsvLine(lines[hi]).map(function(x){return x.trim()});return lines.slice(hi+1).map(function(l){var c=parseCsvLine(l),r={};h.forEach(function(k,i){r[k]=c[i]||''});return r})}
  function readField(row,keys){for(var i=0;i<keys.length;i++){if(row[keys[i]]!=null&&String(row[keys[i]]).trim()!=='')return row[keys[i]]}return''}
  function normalizeDate(s){var m=String(s||'').match(/(\d{4})[\/\-年\.](\d{1,2})[\/\-月\.](\d{1,2})/);return m?m[1]+'-'+String(parseInt(m[2],10)).padStart(2,'0')+'-'+String(parseInt(m[3],10)).padStart(2,'0'):''}
  function findMarketRow(rows,fund){var code=fundCode(fund.name).toUpperCase();return rows.find(function(r){return ['code','基金','基金代碼','基金/保單代碼','保單代碼','代碼'].some(function(k){return String(r[k]||'').trim().toUpperCase()===code})||['name','基金名稱','標的名稱'].some(function(k){return String(r[k]||'').trim()===fund.name})})}
  function refreshMarket(){
    setMarketStatus('更新中...');
    return fetch(MARKET_CSV_URL+'&cacheBust='+Date.now(),{cache:'no-store'}).then(function(res){if(!res.ok)throw new Error('HTTP '+res.status);return res.text()}).then(function(csv){
      var rows=parseCsv(csv), updated=0, fxUpdated=false;
      market.funds.forEach(function(f){var r=findMarketRow(rows,f); if(!r)return; var nav=parseLoose(readField(r,['nav','淨值','最新淨值','即時淨值'])); if(!isFinite(nav)){['即時淨值/宣告利率','淨值/利率','淨值/宣告利率'].some(function(k){var raw=String(r[k]||''); if(raw.indexOf('%')>=0||raw.indexOf('％')>=0||raw.indexOf('利率')>=0)return false; nav=parseLoose(raw); return isFinite(nav)})} if(isFinite(nav)&&nav>0){f.nav=nav;f.navDate=normalizeDate(readField(r,['date','日期','navDate','更新日期']))||new Date().toISOString().slice(0,10);updated++} var cur=readField(r,['currency','幣別']); if(cur)f.currency=cur;});
      var fxRow=rows.find(function(r){return ['code','基金','基金代碼','基金/保單代碼','保單代碼','代碼'].some(function(k){var v=String(r[k]||'').trim().toUpperCase();return v==='FX'||v==='USD/TWD'||v==='USDTWD'})});
      if(fxRow){var fx=parseLoose(readField(fxRow,['nav','rate','匯率','fxRate','即時淨值','即時淨值/宣告利率']));if(isFinite(fx)&&fx>0&&fx<100){market.fxRate=fx;market.fxDate=normalizeDate(readField(fxRow,['date','日期','更新日期']))||new Date().toISOString().slice(0,10);fxUpdated=true}}
      var audRow=rows.find(function(r){return ['code','基金','基金代碼','基金/保單代碼','保單代碼','代碼'].some(function(k){var v=String(r[k]||'').trim().toUpperCase();return v==='AUD/TWD'||v==='AUDTWD'})});
      if(audRow){var aud=parseLoose(readField(audRow,['nav','rate','匯率','fxRate','即時淨值','即時淨值/宣告利率']));if(isFinite(aud)&&aud>0&&aud<100){market.audRate=aud;market.audDate=normalizeDate(readField(audRow,['date','日期','更新日期']))||new Date().toISOString().slice(0,10);fxUpdated=true}}
      populateFundSelects(); syncFxFields(); updateDividendNotes(); calcAll(); setMarketStatus((updated||fxUpdated)?'已更新 '+(updated?'淨值'+updated+'檔 ':'')+(fxUpdated?'匯率':''):'已讀取但未對應');
    }).catch(function(){setMarketStatus('更新失敗，使用內建資料'); updateDividendNotes();});
  }
  function estimateInsurance(coverWan,ageId,sexId,fxId){
    var age=clamp(Math.round(num(ageId)),0,78), sex=($(sexId)&&$(sexId).value)||'1', fx=Math.max(num(fxId)||32,1);
    var row=PFK2Y[sex]&&PFK2Y[sex][String(age)];
    if(!row||coverWan<=0)return {premiumWan:0,matchedDeathWan:0,sumW:0,totalUsd:0,annualUsd:0,age:age,sex:sex,fx:fx,limited:false};
    var gp=row[0], deathPerWan=row[1], targetUsd=coverWan*10000/fx;
    var maxSum=age<=15?30:200, minSum=2;
    var sumW=clamp(Math.round(targetUsd/deathPerWan*10)/10,minSum,maxSum);
    var candidates=[sumW-0.1,sumW,sumW+0.1].map(function(v){return clamp(Math.round(v*10)/10,minSum,maxSum)});
    sumW=candidates.reduce(function(best,v){return Math.abs(v*deathPerWan-targetUsd)<Math.abs(best*deathPerWan-targetUsd)?v:best},sumW);
    var rawAnnual=Math.round(gp*sumW), annualUsd=Math.round(rawAnnual*0.98), totalUsd=annualUsd*2;
    return {premiumWan:totalUsd*fx/10000,matchedDeathWan:sumW*deathPerWan*fx/10000,sumW:sumW,totalUsd:totalUsd,annualUsd:annualUsd,age:age,sex:sex,fx:fx,limited:targetUsd>maxSum*deathPerWan};
  }
  
  function go(id){
    document.querySelectorAll('.slide').forEach(s=>s.classList.toggle('active',s.id===id));
    document.querySelectorAll('.rail-item').forEach(b=>b.classList.toggle('active',b.dataset.go===id));
    current=id; 
    if(id==='toolA') setToolAStep('mortgage', false);
    if(id==='toolB') setToolBStep('property', false);
    calcAll();
  }

  function setToolAStep(step, shouldScroll){
    var section=$('toolA'); if(!section) return;
    var showResult=step==='result';
    var showSafety=step==='safety';
    section.classList.toggle('show-safety', showSafety);
    section.classList.toggle('show-result', showResult);
    calcA();
    if(shouldScroll!==false) section.scrollIntoView({behavior:'smooth', block:'start'});
  }

  function setToolBStep(step, shouldScroll){
    var section=$('toolB'); if(!section) return;
    var showResult=step==='result';
    var showSafety=step==='safety';
    section.classList.toggle('show-safety', showSafety);
    section.classList.toggle('show-result', showResult);
    calcB();
    if(shouldScroll!==false) section.scrollIntoView({behavior:'smooth', block:'start'});
  }
  
  document.addEventListener('click',function(e){
    var g=e.target.closest('[data-go]'); if(g){go(g.dataset.go)} 
    var chip=e.target.closest('[data-set]'); 
    if(chip){
      var target=$(chip.dataset.set); 
      if(target){
        target.value=chip.dataset.val; 
        if(chip.dataset.set==='b-active-pct'){
          $('b-active-amount').value=Math.round(num('b-home-value')*num('b-active-pct')/100);
          $('b-drawn').value=$('b-active-amount').value;
        }
        if(chip.dataset.set==='b-active-amount'&&$('b-drawn')){
          $('b-drawn').value=$('b-active-amount').value;
        }
        calcAll();
      }
    }
  });

  document.querySelectorAll('input').forEach(i=>i.addEventListener('input',function(){
    if(i.id==='a-fx'||i.id==='b-fx') i.dataset.touched='1';
    if(i.id==='b-active-pct'){
      $('b-active-amount').value=Math.round(num('b-home-value')*num('b-active-pct')/100);
      $('b-drawn').value=$('b-active-amount').value;
    }
    if(i.id==='b-active-amount'&&$('b-drawn')) $('b-drawn').value=i.value;
    calcAll();
  }));
  document.querySelectorAll('select').forEach(s=>s.addEventListener('change',function(){updateDividendNotes();calcAll()}));

  $('a-method-equal').onclick=function(){aMethod='equal';toggleMethods();calcA()};
  $('a-method-wealth').onclick=function(){aMethod='wealth';toggleMethods();calcA()};
  $('b-method-equal').onclick=function(){bMethod='equal';toggleMethods();calcB()};
  $('b-method-wealth').onclick=function(){bMethod='wealth';toggleMethods();calcB()};
  $('c-method-equal').onclick=function(){cMethod='equal';toggleMethods();calcC()};
  $('c-method-wealth').onclick=function(){cMethod='wealth';toggleMethods();calcC()};
  
  if($('b-use-required')) $('b-use-required').onclick=function(){
    $('b-active-amount').value=Math.round(num('b-home-value')*num('b-active-pct')/100); 
    $('b-drawn').value=$('b-active-amount').value; 
    calcB();
  }
  var mra=$('market-refresh-a'), mrb=$('market-refresh-b'); if(mra)mra.onclick=refreshMarket; if(mrb)mrb.onclick=refreshMarket;
  var showA=$('a-show-result'), backA=$('a-back-input'), nextSafety=$('a-next-safety'), backMortgage=$('a-back-mortgage'), stepMortgage=$('a-step-mortgage'), stepSafety=$('a-step-safety'), stepResult=$('a-step-result');
  if(showA)showA.onclick=function(){setToolAStep('result')};
  if(backA)backA.onclick=function(){setToolAStep('safety')};
  if(nextSafety)nextSafety.onclick=function(){setToolAStep('safety')};
  if(backMortgage)backMortgage.onclick=function(){setToolAStep('mortgage')};
  if(stepMortgage)stepMortgage.onclick=function(){setToolAStep('mortgage')};
  if(stepSafety)stepSafety.onclick=function(){setToolAStep('safety')};
  if(stepResult)stepResult.onclick=function(){setToolAStep('result')};
  var bNextSafety=$('b-next-safety'), bBackProperty=$('b-back-property'), bShowResult=$('b-show-result'), bBackInput=$('b-back-input'), bStepProperty=$('b-step-property'), bStepSafety=$('b-step-safety'), bStepResult=$('b-step-result');
  if(bNextSafety)bNextSafety.onclick=function(){setToolBStep('safety')};
  if(bBackProperty)bBackProperty.onclick=function(){setToolBStep('property')};
  if(bShowResult)bShowResult.onclick=function(){setToolBStep('result')};
  if(bBackInput)bBackInput.onclick=function(){setToolBStep('safety')};
  if(bStepProperty)bStepProperty.onclick=function(){setToolBStep('property')};
  if(bStepSafety)bStepSafety.onclick=function(){setToolBStep('safety')};
  if(bStepResult)bStepResult.onclick=function(){setToolBStep('result')};

  function toggleMethods(){
    $('a-method-equal').classList.toggle('active',aMethod==='equal'); $('a-method-wealth').classList.toggle('active',aMethod==='wealth'); document.querySelectorAll('.a-equal-only').forEach(x=>x.classList.toggle('hidden',aMethod!=='equal')); document.querySelectorAll('.a-wealth-only').forEach(x=>x.classList.toggle('hidden',aMethod!=='wealth'));
    $('b-method-equal').classList.toggle('active',bMethod==='equal'); $('b-method-wealth').classList.toggle('active',bMethod==='wealth'); document.querySelectorAll('.b-equal-only').forEach(x=>x.classList.toggle('hidden',bMethod!=='equal')); document.querySelectorAll('.b-wealth-only').forEach(x=>x.classList.toggle('hidden',bMethod!=='wealth'));
    $('c-method-equal').classList.toggle('active',cMethod==='equal'); $('c-method-wealth').classList.toggle('active',cMethod==='wealth'); document.querySelectorAll('.c-equal-only').forEach(x=>x.classList.toggle('hidden',cMethod!=='equal')); document.querySelectorAll('.c-wealth-only').forEach(x=>x.classList.toggle('hidden',cMethod!=='wealth'));
  }
  
  function setBar(id,val){var el=$(id); if(el) el.style.width=clamp(val,0,100)+'%'}

  function calcA(){
    var cur=num('a-current-loan'), curPay=pay(cur,num('a-current-rate'),num('a-current-years'));
    var extra=num('a-extra'), rate=num('a-extra-rate');
    var baseCost=aMethod==='equal'?pay(extra,rate,num('a-extra-years')):interestOnly(extra,rate);
    var cover=num('a-cover');
    var ins=estimateInsurance(cover,'a-ins-age','a-ins-sex','a-fx');
    var lifeTotal=ins.premiumWan; // PFK 兩年期：以第六年身故金最接近目標保額回推兩年保費
    var policyRate=4; // 系統隱藏參數：保單增貸利率固定 4%
    if($('a-premium')) $('a-premium').value=lifeTotal;
    if($('a-policy-rate')) $('a-policy-rate').value=policyRate;
    var totalLoan=cur+extra, reserveWan=num('a-reserve'), reserve=reserveWan*10000;

    // 保留現金：從增貸資金中先留在身邊，不參與配息、不支付壽險
    // 方案A：增貸金額先扣除壽險成本與保留現金，剩餘才投入配息
    var investP1=Math.max(extra-lifeTotal-reserveWan,0);
    var divP1=estimateDividend(investP1,'a-fund','a-fx'), incomeP1=divP1.monthly;
    var d1=curPay+baseCost-incomeP1;
    var relief1=curPay-d1;

    // 方案B：增貸金額先扣除保留現金後投入配息，壽險成本用保單增貸規劃，加入 E 月息
    var investP2=Math.max(extra-reserveWan,0);
    var divP2=estimateDividend(investP2,'a-fund','a-fx'), incomeP2=divP2.monthly;
    var policyCost=lifeTotal*10000*policyRate/100/12;
    var d2=curPay+baseCost+policyCost-incomeP2;
    var relief2=curPay-d2;

    var useP2=relief2>=relief1, bestD=useP2?d2:d1, bestRelief=useP2?relief2:relief1, bestIncome=useP2?incomeP2:incomeP1;
    var coverRate=totalLoan>0?cover/totalLoan*100:0, reserveMonths=baseCost>0?reserve/baseCost:0;
    var stressYieldPressure=useP2?curPay+baseCost+policyCost-incomeP2*.8:curPay+baseCost-incomeP1*.8;
    var stressCost=aMethod==='equal'?pay(extra,rate+1,num('a-extra-years')):interestOnly(extra,rate+1);
    var stressRatePressure=useP2?curPay+stressCost+policyCost-incomeP2:curPay+stressCost-incomeP1;
    var extraValue=relief2-relief1;

    setText('a-current-pay',money(curPay)); setText('a-extra-pay',money(baseCost)); setText('a-income-p1',money(incomeP1)); setText('a-income-p2',money(incomeP2)); setText('a-after-pressure',money(bestD)); setText('a-relief',money(bestRelief)); setText('a-total-month-pay',money(curPay+baseCost));
    setText('a-mortgage-current',money(curPay)); setText('a-mortgage-extra',money(baseCost)); setText('a-mortgage-total',money(curPay+baseCost)); setText('a-mortgage-note',aMethod==='wealth'?'目前採理財型循環息估算新增資金成本。':'目前採一般本息平均估算新增資金成本。');
    setText('a-safety-invest',wan(investP2)); setText('a-safety-income',money(incomeP2)); setText('a-safety-premium',wan1(lifeTotal)); setText('a-safety-policy',money(policyCost));
    setText('a-cover-show',wan(cover)); setText('a-premium-show',wan1(lifeTotal)); setText('a-reserve-show',wan(reserveWan));
    setText('a-baseline-current',money(curPay)); setText('a-baseline-total',money(curPay+baseCost)); setText('a-baseline-best',money(bestD));
    setText('a-p1-d',money(d1)); setText('a-p1-relief',money(relief1)); setText('a-p1-invest',wan(investP1)); setText('a-p1-life-cost',wan1(lifeTotal)); setText('a-p2-invest',wan(investP2)); setText('a-p2-life-cost',wan1(lifeTotal)); setText('a-p2-d',money(d2)); setText('a-p2-relief',money(relief2)); setText('a-policy-cost',money(policyCost));
    setText('a-cover-rate',pct(coverRate)); setText('a-reserve-months',reserveMonths.toFixed(1)+'月'); setText('a-stress-yield',money(stressYieldPressure)); setText('a-stress-rate',money(stressRatePressure)); setText('a-total-loan',wan(totalLoan)); setText('a-best-plan',useP2?'方案B':'方案A'); setText('a-ins-match',wan1(ins.matchedDeathWan));
    setText('home-relief',money(bestRelief)); setText('a-lens-now',money(curPay)); setText('a-lens-after',money(bestD)); setText('a-lens-save',money(bestRelief));
    
    var maxFlow=Math.max(curPay+baseCost+policyCost,incomeP2,incomeP1,1);
    setBar('a-bar-a',curPay/maxFlow*100); setBar('a-bar-b',baseCost/maxFlow*100); setBar('a-bar-c1',incomeP1/maxFlow*100); setBar('a-bar-c2',incomeP2/maxFlow*100);
    setText('a-bar-a-val',money(curPay)); setText('a-bar-b-val',money(baseCost)); setText('a-bar-c1-val',money(incomeP1)); setText('a-bar-c2-val',money(incomeP2));
    
    var title=bestRelief>0?'最佳方案：'+(useP2?'方案B 全額投入':'方案A 扣壽險後投入'):'系統提示：尚未形成月減壓';
    var fundText=divP2.fund?fundCode(divP2.fund.name)+' 依投入額估算年化約 '+divP2.annualYield.toFixed(2)+'%。':'月配息標的未設定。';
    var insText='PFK兩年期以 '+(ins.sex==='1'?'男性':'女性')+' '+ins.age+' 歲、匯率 '+ins.fx+' 估算，匹配保額 '+ins.sumW+' 萬美元，第六年身故金約 '+wan1(ins.matchedDeathWan)+'，兩年保費約 '+wan1(lifeTotal)+'。月配息採 '+fundText;
    var planCopy='方案A：先保留現金 '+wan(reserveWan)+'，再扣壽險成本 '+wan1(lifeTotal)+'，剩下 '+wan(investP1)+' 投入配息，活化後月付 '+money(d1)+'，每月減壓 '+money(relief1)+'。\n方案B：先保留現金 '+wan(reserveWan)+'，剩餘 '+wan(investP2)+' 投入配息；壽險成本用保單增貸月息，每月多 '+money(policyCost)+'，活化後月付 '+money(d2)+'，每月減壓 '+money(relief2)+'。\n'+insText;
    var copy;
    if(bestRelief>0){
      copy='現在月付約 '+money(curPay)+'。採用 '+(useP2?'方案B':'方案A')+' 後，每月實際壓力約 '+money(bestD)+'，每月可減壓 '+money(bestRelief)+'。壽險成本已依 '+insText+(useP2 && extraValue>0?'方案B 比方案A 每月再多省約 '+money(extraValue)+'，原因是方案B保留現金後，仍能投入較多配息本金，且多出的配息收入大於保單增貸月息。':'');
    }else{
      copy='目前配息收入還不足以抵掉新增月成本，月壓力不會變輕。建議降低活化金額、改用理財型計息，或重新檢視配息工具條件。';
    }
    setText('a-plan-copy',planCopy); setText('a-decision',title); setText('a-decision-copy',copy);
    setText('a-client-headline',bestRelief>0?'活化後月付約 '+money(bestD)+'。':'目前未形成減壓，請調整金額或標的。');
    setText('a-client-sub',bestRelief>0?'現在月付約 '+money(curPay)+'，每月約可減少 '+money(bestRelief)+'。':'先降低新增成本，或換成更適合的月配息標的，再讓結果轉正。');
    setText('a-judge',useP2?'建議看方案B：先保留現金，剩餘資金投入配息，再用保單增貸規劃壽險。':'建議看方案A：先保留現金並扣除壽險成本，剩餘資金再投入配息。');
    
    var maxV=Math.max(curPay,baseCost+(useP2?policyCost:0),bestIncome,1);
    setBar('a-viz-a',curPay/maxV*100); setBar('a-viz-b',(baseCost+(useP2?policyCost:0))/maxV*100); setBar('a-viz-c',bestIncome/maxV*100);
    setText('a-viz-a-val',money(curPay)); setText('a-viz-b-val',money(baseCost+(useP2?policyCost:0))); setText('a-viz-c-val',money(bestIncome));
    setText('a-viz-copy','先看現在月付，再看活化後實際月壓力，最後看每月減壓金額。壽險保障金額由你輸入；系統用 PFK 兩年期第六年身故金回推最接近方案，保單增貸利率固定 4%；保留現金會先從投入配息金額中扣除，留在身邊當安全墊。');
  }

  function calcB(){
    var home=num('b-home-value'), currentLoan=num('b-current-loan'), available=home*num('b-ltv')/100-currentLoan;
    var active=num('b-active-amount'), rate=num('b-rate');
    if($('b-drawn')) $('b-drawn').value=active;
    var suggested=active;
    var cost=bMethod==='equal'?pay(active,rate,num('b-years')):interestOnly(active,rate);
    var reserveWan=num('b-reserve');
    var investAmount=Math.max(active-reserveWan,0); // 保留現金不參與月配息配置
    var ins=estimateInsurance(num('b-cover'),'b-ins-age','b-ins-sex','b-fx');
    var div=estimateDividend(investAmount,'b-fund','b-fx');
    var policyRate=4;
    var income=div.monthly, lifeCost=ins.premiumWan*10000*policyRate/100/12, net=income-cost-lifeCost;
    var investP1=Math.max(active-reserveWan-ins.premiumWan,0);
    var divP1=estimateDividend(investP1,'b-fund','b-fx');
    var incomeP1=divP1.monthly, netP1=incomeP1-cost;
    var netDelta=net-netP1;
    var coverRate=active>0?num('b-cover')/active*100:0, activePct=home>0?active/home*100:0, spacePct=available>0?active/available*100:0;
    var activeCost=cost+lifeCost, reserveMonths=activeCost>0?reserveWan*10000/activeCost:0;
    var stressCost=bMethod==='equal'?pay(active,rate+1,num('b-years')):interestOnly(num('b-drawn')||active,rate+1);
    
    setText('b-required',wan(suggested)); setText('b-available',wan(Math.max(available,0))); setText('b-income',money(income)); setText('b-loan-pay',money(cost)); setText('b-life-cost',money(lifeCost)); setText('b-net',money(net)); setText('b-cover-rate',pct(coverRate)); setText('b-cover-cashflow',money(income)); setText('b-cash-pct',pct(activePct)); setText('b-space-pct',pct(spacePct)); setText('b-reserve-months',reserveMonths.toFixed(1)+'月'); setText('b-stress-rate',money(income-stressCost-lifeCost));
    setText('b-live-home',wan(home)); setText('b-live-active',wan(active)); setText('b-live-cost',money(cost)); setText('b-live-invest',wan(investAmount)); setText('b-live-income',money(income)); setText('b-live-life',money(lifeCost)); setText('b-live-premium',wan1(ins.premiumWan));
    setText('b-p1-net',money(netP1)); setText('b-p1-loan-amount',wan(active)); setText('b-p1-cover',wan(num('b-cover'))); setText('b-p1-premium',wan1(ins.premiumWan)); setText('b-p1-income',money(incomeP1)); setText('b-p1-loan',money(cost));
    setText('b-planned-net',money(net)); setText('b-planned-loan-amount',wan(active)); setText('b-planned-cover',wan(num('b-cover'))); setText('b-planned-premium',wan1(ins.premiumWan)); setText('b-planned-income',money(income)); setText('b-planned-loan',money(cost)); setText('b-planned-life',money(lifeCost));
    setText('b-baseline-p1',money(netP1)); setText('b-baseline-p2',money(net)); setText('b-baseline-delta',money(netDelta));
    ['b-p1-net','b-planned-net','b-baseline-p1','b-baseline-p2','b-baseline-delta'].forEach(function(id){var val=id.indexOf('p1')>-1?netP1:(id.indexOf('delta')>-1?netDelta:net); var el=$(id); if(el){el.classList.toggle('is-positive',val>0); el.classList.toggle('is-negative',val<0);}});
    setText('home-retire-flow',money(income)); setText('b-lens-income',money(income)); setText('b-lens-cost',money(cost+lifeCost)); setText('b-lens-net',money(net));
    setBar('b-cash-bar',activePct); setBar('b-space-bar',spacePct); setBar('b-reserve-bar',reserveMonths/12*100);
    
    var title=net>0?'方案二：每月可轉出退休現金流':'方案二：目前尚未形成正現金流';
    var fundText=div.fund?fundCode(div.fund.name)+' 依投入額估算年化約 '+div.annualYield.toFixed(2)+'%。':'月配息標的未設定。';
    var insText='PFK兩年期以 '+(ins.sex==='1'?'男性':'女性')+' '+ins.age+' 歲、匯率 '+ins.fx+' 估算，匹配保額 '+ins.sumW+' 萬美元，第六年身故金約 '+wan1(ins.matchedDeathWan)+'，兩年保費約 '+wan1(ins.premiumWan)+'。月配息採 '+fundText;
    var copy=net>0?'資產總值 '+wan(home)+'，安全活化 '+wan(active)+'，其中保留現金 '+wan(reserveWan)+' 留在身邊，實際投入配息 '+wan(investAmount)+'，預估月配毛流入 '+money(income)+'；扣除融資成本與保單增貸月息後，每月可安穩淨領 '+money(net)+'。'+insText:'目前架構扣除融資成本與保單增貸月息後淨值為 '+money(net)+'。建議調降活化融資總量、優化還款結構或改以理財型息進行靈活比對。'+insText;
    if(active>available && available>0){title='警示：活化總量逾越安全邊際'; copy='融資總額已超過安全成數底線。請務必下修活化比例，確保整體不動產資產的防禦力。'}
    setText('b-decision',title); setText('b-decision-copy',copy); setText('b-judge',bMethod==='wealth'?'理財型循環息機制僅對實質動用計息，極度適合高資產客群進行彈性敏感度對沖。':'本息平均攤還提供高度確定性，適合追求剛性、長期、不變動財務體系之保守規劃。');
    setText('b-client-headline',net>0?'這棟房子每月可轉出 '+money(net)+' 的淨現金流。':'目前每月仍是負現金流，先把成本壓下來。');
    setText('b-client-sub',net>0?'在保留現金與壽險防護後，月配息仍能覆蓋成本並留下餘裕。':'可先降低活化比例、改用理財型計息，或調整月配息標的再比較。');
    
    var maxV=Math.max(income,cost,lifeCost,1);
    setBar('b-viz-income',income/maxV*100); setBar('b-viz-cost',cost/maxV*100); setBar('b-viz-life',lifeCost/maxV*100);
    setText('b-viz-income-val',money(income)); setText('b-viz-cost-val',money(cost)); setText('b-viz-life-val',money(lifeCost));
    setText('b-viz-copy',net>0?'月配息扣除融資成本與保單增貸月息後仍有剩餘。':'目前現金流不足，建議下修活化金額或調整標的。');
  }

  function calcC(){
    var amount=num('c-amount'), rate=num('c-rate'), years=num('c-years'), grace=num('c-grace'), drawn=num('c-drawn')||amount;
    grace=clamp(grace,0,Math.max(years-1,0));
    var primary, interest,total,firstPrincipal,gracePay=interestOnly(amount,rate);
    if(cMethod==='wealth'){
      primary=interestOnly(drawn,rate); interest=primary*12; total=drawn*10000; firstPrincipal=0; setText('c-primary-label','實質動用月利息支出'); setText('c-caption','理財型循環機制：在核定總額度內隨借隨還，僅針對每日實質動用餘額計息，本金到期整體清償。');
    }else{
      var amortYears=Math.max(years-grace,1); primary=pay(amount,rate,amortYears); if(grace>0){interest=gracePay*grace*12+(primary*amortYears*12-amount*10000)}else{interest=primary*years*12-amount*10000} total=amount*10000+interest; firstPrincipal=grace>0?0:Math.max(primary-interestOnly(amount,rate),0); setText('c-primary-label','每月固定攤還本息和'); setText('c-caption',grace>0?'本息平均攤還含寬限期：寬限期內每月僅付利息、不還本金；期滿後才進入固定本息攤還。':'本息平均攤還：每月支付固定金額。前期因本金基數大，名目利息佔比相對較高，後續逐月遞減。');
    }
    setText('c-primary',money(primary)); setText('c-interest',money(interest)); setText('c-total',money(total)); setText('c-first-principal',money(firstPrincipal)); setText('c-grace-pay',money(gracePay)); renderSchedule(amount,rate,years,grace,cMethod);
    
  }

  function renderSchedule(amount,rate,years,grace,method){
    var body=$('c-schedule'); body.innerHTML=''; 
    grace=clamp(grace,0,Math.max(years-1,0));
    if(method==='wealth'){
      body.innerHTML='<tr><td>每年度平均</td><td>$0</td><td>'+money(interestOnly(num('c-drawn')||amount,rate)*12)+'</td><td>'+money(interestOnly(num('c-drawn')||amount,rate)*12)+'</td><td>'+money((num('c-drawn')||amount)*10000)+'</td></tr>'; 
      return;
    }
    var balance=amount*10000, r=rate/100/12, amortYears=Math.max(years-grace,1), monthly=pay(amount,rate,amortYears); 
    for(var y=1;y<=years;y++){
      var yp=0,yi=0,ypay=0; 
      for(var m=1;m<=12;m++){
        if(y<=grace){var int=balance*r; yi+=int; ypay+=int;}
        else{var int2=balance*r; var prin=Math.min(monthly-int2,balance); yi+=int2; yp+=prin; ypay+=monthly; balance-=prin; if(balance<1) balance=0;}
      }
      var tr=document.createElement('tr'); 
      tr.innerHTML='<td>第 '+y+' 年度</td><td>'+money(yp)+'</td><td>'+money(yi)+'</td><td>'+money(ypay)+'</td><td>'+money(balance)+'</td>'; 
      body.appendChild(tr); 
      if(balance<=0) break;
    }
  }

  function copyToClipboard(text){
    if(navigator.clipboard && navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(showToast).catch(function(){fallbackCopy(text)});}else fallbackCopy(text);
  }
  function fallbackCopy(text){var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();showToast();}
  function showToast(){var toast=$('copyToast'); if(!toast) return; toast.classList.add('show'); setTimeout(function(){toast.classList.remove('show')},1600);}
  function calcAll(){if(current==='toolA'||current==='home'||current==='conceptA')calcA(); if(current==='toolB'||current==='home'||current==='conceptB')calcB(); if(current==='calculator'||current==='home')calcC();}

  var ph=$('portraitHint'), pc=$('portraitClose'); if(pc){pc.onclick=function(){ph&&ph.classList.add('dismissed')}};
  var toast=document.createElement('div'); toast.id='copyToast'; toast.className='copy-toast'; toast.textContent='已成功複製規劃結論至剪貼簿'; document.body.appendChild(toast);
  var ac=$('a-copy-summary'); if(ac){ac.onclick=function(){copyToClipboard('房產現金流OS【房貸減壓方案】\n方案一：活化後月付 '+($('a-p1-d')?$('a-p1-d').textContent:'')+'，每月減壓 '+($('a-p1-relief')?$('a-p1-relief').textContent:'')+'。\n方案二：活化後月付 '+($('a-p2-d')?$('a-p2-d').textContent:'')+'，每月減壓 '+($('a-p2-relief')?$('a-p2-relief').textContent:'')+'。\n結構：'+($('a-judge')?$('a-judge').textContent:''))}}
  var bc=$('b-copy-summary'); if(bc){bc.onclick=function(){copyToClipboard('房產現金流OS【ROUTE B 面談結論】\n判讀：'+$('b-decision').textContent+'\n結論：'+$('b-decision-copy').textContent+'\n規劃：'+$('b-judge').textContent)}}

  populateFundSelects(); syncFxFields(); updateDividendNotes();
  toggleMethods(); calcAll(); refreshMarket();
})();
