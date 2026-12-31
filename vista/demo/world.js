/* The Vista: four living backgrounds, and the ripple that swaps them */
const WORLD = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, el = document.getElementById('world'), root = document.documentElement;
  const VIEWS = { cloud: { n: 'Cloud', c: ['#b7a4e6', '#ffcfae', '#8b7ad0'], bar: '#b9a7e4' }, pool: { n: 'Pool', c: ['#5fc9da', '#0a6a86', '#ff9a86'], bar: '#6fcfe0' }, night: { n: 'Night', c: ['#0d3a42', '#9fd8a0', '#f3e3a4'], bar: '#08262f' }, dune: { n: 'Dune', c: ['#f3a58a', '#b0483f', '#c98ac0'], bar: '#d79ab4' } };
  let name = '', gl = null, raf = 0, last = 0, t0 = performance.now(), still = false;
  const im = (f, s, d = 1, c = '') => `<img src="world/${f}.webp" alt="" class="${c}" style="${s};--d:${d}" draggable="false">`;
  const HTML = {
    cloud: () => `<div class="sky"></div>${[[0, 24, -6, 40, .5, 96, 0], [5, 58, 3, 52, .9, 120, -40], [3, -14, 24, 48, 1.1, 130, -70], [1, 62, 42, 46, 1.4, 104, -20], [4, 30, 46, 26, .7, 88, -55], [2, 8, 66, 34, 1.7, 112, -30], [5, 44, 74, 62, 2.2, 140, -90]].map(([i, x, y, w, d, s, o]) => `<div class="cl" style="left:${x}%;top:${y}%;width:max(${w}vw,${w * 9}px);--d:${d};--s:${s}s;--o:${o}s">${im('cloud' + i, '', d)}</div>`).join('')}`,
    pool: () => `<canvas id="wc"></canvas><div class="fl" style="left:71%;top:60%;--s:19s">${im('ring', '')}</div><div class="fl b" style="left:31%;top:82%;--s:15s">${im('ball', '')}</div>`,
    night: () => `<div class="sky"></div><canvas id="stars"></canvas><i class="moon"></i>${im('night', '', .8, 'land')}${Array.from({ length: 16 }, (_, i) => `<b class="fy" style="left:${(i * 37 + 9) % 97}%;top:${58 + (i * 23) % 38}%;--s:${6 + (i * 5) % 9}s;--o:-${(i * 3) % 11}s"></b>`).join('')}`,
    dune: () => `<div class="sky"></div><i class="sun"></i>${[[1, 4, 4, 34, .4, 130, -20], [4, 62, 12, 24, .6, 110, -60]].map(([i, x, y, w, d, s, o]) => `<div class="cl pk" style="left:${x}%;top:${y}%;width:max(${w}vw,${w * 9}px);--d:${d};--s:${s}s;--o:${o}s">${im('cloud' + i, '', d)}</div>`).join('')}${im('dunes', '', .8, 'land')}`
  };
  function water(cv) {
    try { gl = cv.getContext('webgl', { antialias: false, powerPreference: 'low-power' }); } catch (e) { gl = null; } if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 v;uniform float t,ar;
      vec2 h(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
      float vo(vec2 x,float s){vec2 n=floor(x),f=fract(x);float a=8.,b=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h(n+g);o=.5+.42*sin(s+6.2831*o);vec2 r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
      void main(){vec2 p=vec2(v.x*ar,v.y)*3.9;vec2 w=vec2(sin(p.y*1.7+t*.5)+sin(p.x*1.1-t*.35),cos(p.x*1.5+t*.45)+sin(p.y*1.2+t*.3))*.13;vec2 q=p+w;
      float c1=1.-smoothstep(0.,.16,vo(q*1.15,t*.55)),c2=1.-smoothstep(0.,.22,vo(q*.85+4.,t*.42+2.));float ca=c1*.62+c2*.34+c1*c2*.6;
      vec2 g=abs(fract(q*.82+w*.5)-.5);float ln=smoothstep(.482,.5,max(g.x,g.y));
      vec3 k=mix(vec3(.70,.95,.92),vec3(.30,.73,.84),smoothstep(-.1,1.05,v.y+.12*sin(p.x)));k=mix(k,vec3(.90,1.,.98),ln*.42);k+=vec3(.95,1.,.93)*ca*.25;k-=vec3(.10,.04,.02)*(1.-ca)*.35;gl_FragColor=vec4(k,1.);}`));
    gl.linkProgram(p); gl.useProgram(p); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.ut = gl.getUniformLocation(p, 't'); gl.ur = gl.getUniformLocation(p, 'ar'); gl.cv = cv; fit(); draw(performance.now());
  }
  function fit() { if (gl) { const k = innerWidth > 900 ? .75 : 1; gl.cv.width = innerWidth * k; gl.cv.height = innerHeight * k; gl.viewport(0, 0, gl.cv.width, gl.cv.height); } const s = document.getElementById('stars'); if (s) { const x = s.getContext('2d'); s.width = innerWidth; s.height = innerHeight; let a = 5; const q = () => (a = a * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 150; i++) { x.globalAlpha = .25 + q() * .7; x.fillStyle = '#eafff4'; x.beginPath(); x.arc(q() * s.width, q() * s.height * .62, .5 + q() * 1.1, 0, 7); x.fill(); } } }
  function draw(n) { if (!gl) return; gl.uniform1f(gl.ut, (n - t0) / 1000); gl.uniform1f(gl.ur, innerWidth / innerHeight); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function loop(n) { raf = 0; if (!gl || document.hidden || still) return; if (n - last > 30) { last = n; draw(n); } raf = requestAnimationFrame(loop); }
  function wake() { if (gl && !raf && !calm && !still) raf = requestAnimationFrame(loop); }
  function set(v) { if (!HTML[v]) v = 'cloud'; if (v === name) return; name = v; gl = null; root.dataset.view = v; el.innerHTML = HTML[v](); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = VIEWS[v].bar; if (v === 'pool') water(document.getElementById('wc')); fit(); wake(); }
  /* the new view opens in a growing circle from where you tapped */
  function swap(v, x, y, then) { const f = () => { set(v); then && then(); }; if (calm || !document.startViewTransition) return f(); const T = document.startViewTransition(f), r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); T.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 900, easing: 'cubic-bezier(.6,0,.25,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => { }); return T.finished.catch(() => { }); }
  addEventListener('resize', () => { fit(); draw(performance.now()); }); document.addEventListener('visibilitychange', wake);
  if (matchMedia('(hover:hover)').matches && !calm) addEventListener('pointermove', e => { el.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); el.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });
  return { set, swap, VIEWS, calm, pause(v) { still = v; root.classList.toggle('still', v); wake(); }, get still() { return still; }, get name() { return name; } };
})();
