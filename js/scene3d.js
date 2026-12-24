/* 3D hero scene: wireframe globe, orbit rings, particle field — mouse reactive.
   Pauses when off-screen or tab hidden; lighter on phones; static for reduced motion. */
(() => {
  const host = document.getElementById("scene3d");
  if (!host || !window.THREE) return;
  const T = window.THREE;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = innerWidth < 860;

  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); }
  catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  host.appendChild(renderer.domElement);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const root = new T.Group(); scene.add(root);

  // colours follow the theme
  const pal = () => document.documentElement.dataset.theme === "dark"
    ? { a: 0x34d399, b: 0x6ee7b7, c: 0xfde68a, op: .55 }
    : { a: 0x059669, b: 0x10b981, c: 0xb45309, op: .38 };
  let P = pal();

  // wireframe globe
  const globeGeo = new T.IcosahedronGeometry(2.6, 2);
  const globeMat = new T.MeshBasicMaterial({ color: P.a, wireframe: true, transparent: true, opacity: P.op * .55 });
  const globe = new T.Mesh(globeGeo, globeMat); root.add(globe);

  // glowing vertices on the globe
  const vPos = globeGeo.attributes.position;
  const nodeGeo = new T.BufferGeometry().setAttribute("position", vPos.clone());
  const nodeMat = new T.PointsMaterial({ color: P.b, size: small ? .08 : .07, transparent: true, opacity: .9 });
  const nodes = new T.Points(nodeGeo, nodeMat); root.add(nodes);

  // orbit rings with a travelling "packet"
  const rings = [];
  [[3.4, .35, .1], [3.9, -.5, .7], [4.4, 1.1, -.3]].forEach(([r, rx, rz], i) => {
    const g = new T.Group(); g.rotation.set(rx + Math.PI / 2, 0, rz);
    const ring = new T.Mesh(new T.TorusGeometry(r, .008, 6, 160), new T.MeshBasicMaterial({ color: i === 1 ? P.c : P.b, transparent: true, opacity: .45 }));
    const pkt = new T.Mesh(new T.SphereGeometry(.07, 12, 12), new T.MeshBasicMaterial({ color: i === 1 ? P.c : P.b }));
    g.add(ring, pkt); g.userData = { r, pkt, speed: .35 + i * .12, off: i * 2 }; root.add(g); rings.push(g);
  });

  // particle field
  const N = small ? 260 : 700, pts = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 4.5 + Math.random() * 5, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pts[i * 3] = r * Math.sin(ph) * Math.cos(th); pts[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * .7; pts[i * 3 + 2] = r * Math.cos(ph) - 3;
  }
  const field = new T.Points(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(pts, 3)),
    new T.PointsMaterial({ color: P.b, size: .035, transparent: true, opacity: .5 }));
  scene.add(field);

  const recolor = () => {
    P = pal();
    globeMat.color.setHex(P.a); globeMat.opacity = P.op * .55; nodeMat.color.setHex(P.b); field.material.color.setHex(P.b);
    rings.forEach((g, i) => { const c = i === 1 ? P.c : P.b; g.children.forEach(m => m.material.color.setHex(c)); });
    if (!running) renderer.render(scene, camera);
  };
  new MutationObserver(recolor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const size = () => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    root.position.x = small ? 0 : 1.1; root.scale.setScalar(small ? .82 : 1);
  };
  size(); addEventListener("resize", size);

  // pointer + scroll
  let mx = 0, my = 0, tx = 0, ty = 0, sc = 0;
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  addEventListener("scroll", () => { sc = Math.min(scrollY / innerHeight, 1.2); }, { passive: true });

  const clock = new T.Clock();
  let running = false, visible = true, raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const t = clock.getElapsedTime();
    mx += (tx - mx) * .05; my += (ty - my) * .05;
    globe.rotation.y = nodes.rotation.y = t * .12 + mx * .5;
    globe.rotation.x = nodes.rotation.x = .25 + my * .3;
    rings.forEach(g => { const u = g.userData, a = t * u.speed + u.off; u.pkt.position.set(Math.cos(a) * u.r, Math.sin(a) * u.r, 0); g.rotation.z += .0015; });
    field.rotation.y = t * .02 - mx * .15; field.rotation.x = my * .08;
    camera.position.x = mx * .6; camera.position.y = -my * .4 - sc * 1.2; camera.lookAt(0, -sc * .6, 0);
    root.rotation.z = sc * .25;
    renderer.render(scene, camera);
  };
  const start = () => { if (running || reduce) return; running = true; clock.start(); frame(); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(host);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : visible && start());

  renderer.render(scene, camera);
  if (!reduce) start();
  host.classList.add("ready");
})();
