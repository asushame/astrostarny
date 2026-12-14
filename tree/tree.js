(() => {
  const { gifts, lights } = {"gifts":[["4",53,98,16,[[0,0,0],[52,0.173,1.562],[103,0.728,6.169],[155,1.78,13.773],[206,3.502,24.386],[258,6.099,38.05],[309,9.777,54.803],[361,14.728,74.654],[413,21.102,97.557],[464,28.993,123.395],[516,38.433,151.968],[567,49.381,182.989],[619,61.725,216.084],[670,75.287,250.804],[722,89.828,286.632],[773,105.06,323.007],[825,120.662,359.337],[877,136.298,395.031],[928,151.625,429.514],[980,166.322,462.257],[1031,180.095,492.792],[1083,192.7,520.74],[1134,203.948,545.817],[1186,213.719,567.847],[1237,221.96,586.767],[1289,228.69,602.62],[1341,233.991,615.548],[1392,238,625.772],[1444,240.893,633.568],[1495,242.865,639.235],[1547,244.108,643.059],[1598,244.785,645.27],[1650,245,646]]],["2",318,152,14,[[160,0,0],[212,0.002,1.414],[263,0.009,5.587],[315,0.022,12.473],[366,0.043,22.084],[418,0.075,34.457],[469,0.12,49.628],[521,0.18,67.605],[573,0.258,88.345],[624,0.355,111.744],[676,0.471,137.618],[727,0.605,165.71],[779,0.756,195.68],[830,0.922,227.121],[882,1.1,259.566],[933,1.286,292.506],[985,1.477,325.406],[1037,1.669,357.73],[1088,1.857,388.957],[1140,2.037,418.607],[1191,2.205,446.259],[1243,2.36,471.568],[1294,2.497,494.277],[1346,2.617,514.227],[1398,2.718,531.36],[1449,2.8,545.717],[1501,2.865,557.424],[1552,2.914,566.682],[1604,2.95,573.742],[1655,2.974,578.874],[1707,2.989,582.337],[1758,2.997,584.339],[1810,3,585]]],["5",122,194,16,[[320,0,0],[372,0.134,1.363],[423,0.562,5.386],[475,1.373,12.025],[526,2.702,21.291],[578,4.705,33.22],[629,7.543,47.847],[681,11.362,65.178],[733,16.279,85.174],[784,22.366,107.732],[836,29.648,132.678],[887,38.094,159.761],[939,47.617,188.655],[990,58.079,218.968],[1042,69.296,250.248],[1093,81.046,282.006],[1145,93.082,313.725],[1197,105.144,344.888],[1248,116.968,374.994],[1300,128.305,403.58],[1351,138.93,430.24],[1403,148.654,454.64],[1454,157.332,476.534],[1506,164.869,495.768],[1558,171.226,512.286],[1609,176.418,526.127],[1661,180.508,537.414],[1712,183.6,546.34],[1764,185.832,553.146],[1815,187.353,558.094],[1867,188.312,561.432],[1918,188.834,563.363],[1970,189,564]]],["1",133,244,19,[[480,0,0],[532,0.136,1.221],[583,0.571,4.823],[635,1.395,10.767],[686,2.745,19.064],[738,4.779,29.745],[789,7.662,42.842],[841,11.542,58.36],[893,16.537,76.264],[944,22.721,96.462],[996,30.119,118.799],[1047,38.699,143.048],[1099,48.373,168.92],[1150,59.001,196.062],[1202,70.395,224.07],[1253,82.332,252.505],[1305,94.56,280.906],[1357,106.813,308.809],[1408,118.825,335.766],[1460,130.342,361.362],[1511,141.136,385.232],[1563,151.014,407.08],[1614,159.829,426.684],[1666,167.486,443.906],[1717,173.944,458.696],[1769,179.218,471.089],[1821,183.373,481.195],[1872,186.514,489.187],[1924,188.782,495.281],[1975,190.327,499.712],[2027,191.301,502.701],[2078,191.831,504.429],[2130,192,505]]],["3",30,275,19,[[640,0,0],[692,0.186,1.184],[743,0.782,4.679],[795,1.911,10.447],[846,3.76,18.497],[898,6.547,28.861],[949,10.496,41.569],[1001,15.81,56.626],[1053,22.652,73.999],[1104,31.123,93.597],[1156,41.257,115.27],[1207,53.009,138.8],[1259,66.26,163.903],[1310,80.819,190.238],[1362,96.427,217.414],[1413,112.778,245.005],[1465,129.527,272.563],[1517,146.311,299.637],[1568,162.765,325.793],[1620,178.541,350.628],[1671,193.326,373.79],[1723,206.857,394.989],[1774,218.932,414.01],[1826,229.421,430.72],[1878,238.268,445.071],[1929,245.492,457.096],[1981,251.182,466.902],[2032,255.486,474.657],[2084,258.591,480.57],[2135,260.708,484.869],[2187,262.043,487.769],[2238,262.769,489.446],[2290,263,490]]]],"lights":[[85,97,15,2360,200,0.915],[61,93,15,2445,200,0.777],[71.05,86.53,15,2530,200,0.845],[83,81,15,2615,200,0.863],[45.87,77.12,15,2700,200,0.865],[61.99,70.07,15,2785,200,0.92],[77.09,61.84,15,2870,200,0.75],[49.9,55.97,15,3040,200,0.909],[72,49,15,3295,200,0.816],[54.5,2.98,34,3500,350,0.927],[48.5,58.5,11,2955,200,0.884],[59.5,54.5,11,3125,200,0.767],[78.5,51.5,11,3210,200,0.952]]};
  const base = new URL('assets/', document.currentScript.src || document.baseURI);
  function mount(root, { desktop = false, delay = 2000, assets = base } = {}) {
    const tree = root.querySelector('[data-tree]');
    if (!tree) throw Error('Missing [data-tree]');
    const layer = document.createElement('div');
    layer.className = 'as-flight';
    layer.setAttribute('aria-hidden','true');
    root.append(layer);
    function sprite(parent,name) {
      const img = document.createElement('img');
      img.alt = '';
      img.src = new URL(name+'.png',new URL(assets,document.baseURI)).href;
      parent.append(img);
      return img;
    }
    const balls = gifts.map(([id,x,y,w,keys]) => ({
      img:sprite(layer,'g'+id), anchor:root.querySelector('[data-gift="'+id+'"]'), x,y,w,keys
    }));
    const lamps = lights.map(([x,y,w,start,rise,low],i) => {
      const img = sprite(tree,w===34?'star':w===11?'small':'bulb');
      img.className='as-bulb';
      Object.assign(img.style,{left:x/141*100+'%',top:y/162*100+'%',width:w/141*100+'%'});
      return {img,start,rise,low,i,w};
    });
    let frame, time=desktop?4000:0, generation=0, running=false;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    function layout() {
      const a=layer.getBoundingClientRect(), b=tree.getBoundingClientRect();
      if(!a.width || !b.width) return;
      const scale=a.width/layer.clientWidth;
      const k=b.width/scale/141;
      const starts=balls.map(o=>o.anchor?.getBoundingClientRect());
      balls.forEach(({img,x,y,w,keys},i)=>{
        const from=starts[i], end=keys[keys.length-1];
        const u=Math.min(32,Math.max(0,(time-keys[0][0])*32/1650));
        const j=Math.min(31,Math.floor(u));
        function progress(axis) {
          const v=keys[j][axis], next=keys[j+1][axis];
          return (v+(next-v)*(u-j))/end[axis];
        }
        const size=from?from.width/scale:w;
        const left=from?(from.left-a.left)/scale:x, top=from?(from.top-a.top)/scale:y;
        const destX=(b.left-a.left)/scale+(x+end[1]-249)*k;
        const destY=(b.top-a.top)/scale+(y+end[2]-682)*k;
        img.style.width=size+(w*k-size)*u/32+'px';
        img.style.transform='translate3d('+(left+(destX-left)*progress(1))+'px,'+(top+(destY-top)*progress(2))+'px,0)';
      });
    }
    function stop(){
      generation++; cancelAnimationFrame(frame); running=false;
      for(const {img} of lamps) {img.getAnimations().forEach(a=>a.cancel());img.style.opacity=0}
    }
    function reset(){ stop(); time=desktop?4000:0; layout(); }
    async function play(){
      reset();
      const token=generation;
      await Promise.all([...balls,...lamps].map(o=>o.img.decode().catch(()=>{})));
      if(token!==generation) return;
      if(reduce.matches){
        time=4000;layout();lamps.forEach(l=>l.img.style.opacity=l.low);return;
      }
      if(desktop){
        for(const {img,i,w,low} of lamps){
          const peak=w===34?.82:1;
          img.animate([{opacity:peak},{opacity:low*peak*.85}],{
            duration:960+(i*137)%670,iterations:Infinity,direction:'alternate',easing:'ease-in-out'
          });
        }
        return;
      }
      const origin=performance.now()+delay;
      for(const {img,start,rise,low,i,w} of lamps){
        const peak=w===34?.82:1;
        img.animate([{opacity:0},{opacity:peak}],{delay:delay+start,duration:rise,easing:'ease-out',fill:'both'});
        img.animate([{opacity:peak},{opacity:low*peak*.85}],{
          delay:delay+start+rise,duration:960+(i*137)%670,iterations:Infinity,
          direction:'alternate',easing:'ease-in-out'
        });
      }
      running=true;
      function tick(now){
        time=Math.max(0,now-origin); layout();
        if(time<2290) frame=requestAnimationFrame(tick);
        else running=false;
      }
      frame=requestAnimationFrame(tick);
    }
    const observer=new ResizeObserver(layout);
    observer.observe(root);observer.observe(tree);
    const scroll=()=>{if(!running)layout()};
    window.addEventListener('scroll',scroll,true);
    layout();
    return {play,reset,destroy(){
      stop();observer.disconnect();window.removeEventListener('scroll',scroll,true);
      layer.remove();lamps.forEach(l=>l.img.remove());
    }};
  }
  window.AstroTree={mount};
})();
