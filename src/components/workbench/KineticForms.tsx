import {
  BoxGeometry, Color, DirectionalLight, HemisphereLight, InstancedMesh, MeshStandardMaterial,
  Object3D, OrthographicCamera, Scene, WebGLRenderer,
} from 'three';

// Each sculpture is one draw of a set of thin, individually oriented metal fins.
export function mount(canvas: HTMLCanvasElement, section: HTMLElement, cover: boolean) {
  const context = canvas.getContext('webgl2', { alpha:true, antialias:true, powerPreference:'low-power' });
  if (!context) throw Error('Static artwork');
  const renderer = new WebGLRenderer({ canvas, context, alpha:true, antialias:true });
  const camera = new OrthographicCamera(-2, 2, 2, -2, .1, 40);
  camera.position.z = 9;
  const scene = new Scene();
  const count = cover ? 108 : 72;
  const geometry = new BoxGeometry(1,1,1);
  const material = new MeshStandardMaterial({ metalness:.28, roughness:.31 });
  const mesh = new InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;
  const key = new DirectionalLight(0xfff4dc, 3.1);
  key.position.set(-3,5,4);
  const rim = new DirectionalLight(0xffc7a8, 2);
  rim.position.set(4,-1,-2);
  scene.add(mesh, key, rim, new HemisphereLight(0xfffaf4,0x8b6d68,1.7));
  const fin = new Object3D();
  const colors = ['#cc382d','#cb742e','#248a79','#417fa9','#7864aa','#d6551a'].map(x=>new Color(x));
  const tint = new Color();
  const tau = Math.PI*2;
  let frame = 0, playing = true, last = 0, start = 0;
  let phase = Number(canvas.dataset.index), scroll = 0, aimX = 0, aimY = 0, x = 0, y = 0;
  function schedule() {
    if (!frame && playing) frame = requestAnimationFrame(render);
  }
  function render(now: number) {
    frame = 0;
    if (!start) start = now;
    const ease = 1-Math.exp(-Math.min(now-last,60)/135);
    last = now;
    const entrance = 1-Math.pow(1-Math.min(1,(now-start)/1450),4);
    const target = Number(canvas.dataset.index);
    const rect = section.getBoundingClientRect();
    const progress = -rect.top / Math.max(1,rect.height);
    scroll += (progress-scroll)*ease;
    phase += (target-phase)*ease;
    x += (aimX-x)*ease;
    y += (aimY-y)*ease;
    const rotation = scroll*(cover ? 2.9 : 5) + (1-entrance)*1.4;
    const low = Math.floor(phase);
    const shape = (n:number) => Math.max(0,1-Math.abs(phase-n));
    if (cover) tint.set('#ea6226');
    else tint.copy(colors[low % colors.length]).lerp(colors[(low+1)%colors.length],phase-low);
    for (let i=0; i<count; i++) {
      const t = i/count*tau;
      const angle = t + rotation;
      const wave = Math.sin(t*3+phase*1.4);
      let radius = 1.32 + .22*Math.cos(2*t+.9) + .09*wave;
      let depth = .32*Math.cos(2*t);
      let length = .45+.2*Math.sin(t*2+.5);
      if (!cover) {
        radius = 1.04 + shape(0)*(.16*Math.cos(t*2)-.14*Math.sin(t))
          + shape(1)*.26*Math.cos(4*t) + shape(2)*.17*Math.cos(8*t)
          + shape(3)*.32*Math.cos(2*t) + shape(4)*.23*Math.sin(5*t)
          + shape(5)*.1*Math.cos(12*t);
        length = .6 + .18*wave + .23*shape(3);
        depth = .43*Math.sin(t*(low%2+2))*(1-Math.abs(phase-low))
          + .43*Math.sin(t*((low+1)%2+2))*(phase-low);
      }
      fin.position.set(radius*Math.cos(angle),radius*Math.sin(angle),depth);
      fin.rotation.set(.45*Math.sin(2*t+phase), .56*Math.cos(3*t+phase),angle,'ZXY');
      fin.scale.set(length*(.35+.65*entrance), cover ? .05 : .066, .39+.14*wave);
      fin.updateMatrix();
      mesh.setMatrixAt(i,fin.matrix);
      mesh.setColorAt(i,tint);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.rotation.set(.26+y, x-.22, -.22);
    renderer.render(scene,camera);
    if (entrance < 1 || Math.abs(phase-target)+Math.abs(progress-scroll)+Math.abs(aimX-x)+Math.abs(aimY-y)>.001) schedule();
  }
  function resize() {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w<460?1.4:1.75));
    renderer.setSize(w,h,false);
    schedule();
  }
  const events = new AbortController();
  const {signal} = events;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const attributes = new MutationObserver(schedule);
  attributes.observe(canvas,{attributes:true,attributeFilter:['data-index']});
  window.addEventListener('scroll', schedule, { passive:true, signal });
  section.addEventListener('pointermove', e=>{
    if (!playing || e.pointerType==='touch') return;
    aimX = (e.clientX/innerWidth-.5)*.56;
    aimY = (e.clientY/innerHeight-.5)*.46;
    schedule();
  }, {signal});
  section.addEventListener('pointerleave', ()=>{aimX=aimY=0;schedule();},{signal});
  resize();
  return {
    visible(value:boolean) {
      playing = value;
      if (playing) schedule();
      else { cancelAnimationFrame(frame);frame=0; }
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      attributes.disconnect();
      events.abort();
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    }
  };
}
