import { useEffect, useRef } from 'react';
import { Vector3, Euler, Color } from 'three';

// Orthographic, software-drawn loft. A continuous profile links each layer's ribs.
const power = x => Math.sign(x) * Math.sqrt(Math.abs(x));
const profile = Array.from({length: 97}, (_, i) => {
  const t = i * Math.PI / 48;
  return new Vector3(power(Math.cos(t)), 0, power(Math.sin(t)));
});
const view = new Euler(.48, -.58, -.18, 'ZXY');
const silver = new Color('#abc9c4');
const brass = new Color('#f6b05b');

function draw(canvas, phase) {
  const ctx = canvas.getContext('2d');
  const unit = canvas.width / 4.55;
  ctx.setTransform(unit,0,0,unit,canvas.width/2,canvas.height/2);
  ctx.clearRect(-3,-3,6,6);
  const faces = [];
  for(let layer=0; layer<3; layer++){
    const active = Math.max(0,1-Math.abs(phase-layer));
    const offset = Math.max(-1,Math.min(1,layer-phase))*.24;
    for(let rib=0; rib<9; rib++){
      const n = layer*9+rib;
      const y = (n-13)*.087 + offset;
      const angle = n*.049 + phase*.48 + active*.2;
      const radius = .97 + .11*Math.cos(n*.26) + .08*active;
      const point = (v,r,h) => v.clone().multiplyScalar(r)
        .applyAxisAngle(axis,angle).setY(y+h).applyEuler(view);
      const rings = [[radius,.033],[radius,-.031],[radius-.018,-.04],[radius-.36,-.04],[radius-.36,.033]]
        .map(([r,h])=>profile.map(v=>point(v,r,h)));
      for(let side=0;side<4;side++){
        for(let i=0;i<96;i++){
          const a=rings[side][i], b=rings[side][i+1], c=rings[side+1][i+1], d=rings[side+1][i];
          const normal=b.clone().sub(a).cross(d.clone().sub(a)).normalize();
          const glint = Math.pow(Math.abs(normal.dot(light)),24);
          const value = (.075+.45*Math.abs(normal.dot(fill))+glint*1.6)*[1,1.75,.72,.26][side];
          const color = silver.clone().lerp(brass,active).multiplyScalar(value).getStyle();
          faces.push({z:a.z+b.z+c.z+d.z,points:[a,b,c,d],color});
        }
      }
    }
  }
  ctx.lineWidth=.003;
  for(const face of faces.sort((a,b)=>a.z-b.z)){
    ctx.beginPath();
    for(const p of face.points)ctx.lineTo(p.x,p.y);
    ctx.closePath();
    ctx.strokeStyle=ctx.fillStyle=face.color;
    ctx.fill();
    ctx.stroke();
  }
}
const axis=new Vector3(0,1,0);
const light=new Vector3(-.65,-.22,.72).normalize();
const fill=new Vector3(.48,.82,.32).normalize();

export default function Sculpture({index}){
  const ref=useRef(null);
  const phase=useRef(index);
  useEffect(()=>{
    const canvas=ref.current;
    const previous=phase.current;
    const start=performance.now();
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    function render(now){
      const t=motion.matches || previous===index ? 1 : Math.min(1,(now-start)/800);
      phase.current=index+(previous-index)*(1-t)**3;
      draw(canvas,phase.current);
      if(t<1)frame=requestAnimationFrame(render);
    }
    render(start);
    return ()=>cancelAnimationFrame(frame);
  },[index]);
  return <canvas ref={ref} width="1080" height="1080"/>;
}
