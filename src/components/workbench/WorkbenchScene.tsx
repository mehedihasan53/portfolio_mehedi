import { createRoot, extend } from '@react-three/fiber';
import {
  BoxGeometry, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Texture, TextureLoader,
} from 'three';

// A custom Fiber root registers only the primitives used by this desk.
extend({ BoxGeometry, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry });

type XYZ = [number, number, number];

function Block({ size, at, color }: { size: XYZ; at: XYZ; color: string }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.75} />
    </mesh>
  );
}

function Panel({ image, width, height, frame = '#23332e' }: {
  image: Texture; width: number; height: number; frame?: string;
}) {
  return (
    <>
      <Block size={[width + 0.12, height + 0.12, 0.1]} at={[0, 0, 0]} color={frame} />
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={image} toneMapped={false} />
      </mesh>
    </>
  );
}

function Desk({ images, ready }: { images: Texture[]; ready: () => void }) {
  return (
    <>
      <hemisphereLight args={['#fffdf3', '#bfcabd', 1.8]} />
      <directionalLight position={[-3, 6, 4]} intensity={1.65} />
      <mesh position={[0, -1.32, 0]} onAfterRender={ready}>
        <boxGeometry args={[5.6, 0.18, 3]} />
        <meshStandardMaterial color="#cb9b70" />
      </mesh>
      <Block size={[1.3, 0.08, 0.78]} at={[0, -1.19, -0.5]} color="#586b62" />
      <Block size={[0.38, 0.8, 0.18]} at={[0, -0.78, -0.55]} color="#a8b8ac" />
      <group position={[0, 0.55, -0.48]} rotation-x={-0.1}>
        <Panel image={images[0]} width={3.9} height={2.34} />
      </group>
      <group position={[-2, -0.38, 0.73]} rotation={[-0.18, 0.24, 0]}>
        <Panel image={images[1]} width={0.8} height={1.55} />
      </group>
      <group position={[1.92, -0.65, 0.65]} rotation={[-0.22, -0.28, 0]}>
        <Panel image={images[2]} width={1.38} height={1.05} frame="#f5e5c6" />
      </group>
      <Block size={[2.28, 0.09, 0.76]} at={[0, -1.18, 0.8]} color="#23332e" />
      {Array.from({ length: 4 }, (_, i) => (
        <Block key={i} size={[2.1, 0.04, 0.12]} at={[0, -1.12, 0.54 + i * 0.17]} color="#adc2b4" />
      ))}
    </>
  );
}

export async function mountScene(canvas: HTMLCanvasElement, signal: AbortSignal, ready: () => void) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!context) throw new Error('WebGL2 unavailable');

  const root = createRoot(canvas);
  const loader = new TextureLoader();
  const textures: Texture[] = [];
  const camera = new PerspectiveCamera(32, 1.25, 0.1, 40);
  let observer: ResizeObserver | undefined;
  signal.addEventListener('abort', () => {
    observer?.disconnect();
    root.unmount();
    textures.forEach(texture => texture.dispose());
  }, { once: true });

  const images = await Promise.all(['unipilot', 'bloodconnect', 'research'].map(async name => {
    const texture = await loader.loadAsync('/workbench/' + name + '.svg');
    texture.colorSpace = SRGBColorSpace;
    if (signal.aborted) texture.dispose();
    else textures.push(texture);
    return texture;
  }));
  if (signal.aborted) return;

  camera.position.set(0, 2.6, 9);
  camera.lookAt(0, 0, 0);
  await root.configure({
    camera, gl: { context }, frameloop: 'demand',
    dpr: [1, window.innerWidth < 760 ? 1.25 : 1.5],
    size: { width: canvas.clientWidth, height: canvas.clientHeight, left: 0, top: 0 },
  });
  if (signal.aborted) return;

  let presented = false;
  const store = root.render(<Desk images={images} ready={() => {
    if (!presented) {
      presented = true;
      requestAnimationFrame(ready);
    }
  }} />);
  observer = new ResizeObserver(() => {
    if (canvas.clientWidth && canvas.clientHeight) {
      store.getState().setDpr(Math.min(window.devicePixelRatio, window.innerWidth < 760 ? 1.25 : 1.5));
      store.getState().setSize(canvas.clientWidth, canvas.clientHeight);
    }
  });
  observer.observe(canvas.parentElement ?? canvas);

  // Small camera arc on pointer movement only. Leave wheel and touch scrolling native.
  function view(x: number, y: number) {
    camera.position.set(x * 1.6, 2.6 + y * 0.8, 9);
    camera.lookAt(0, 0, 0);
    store.getState().invalidate();
  }
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || !canvas.clientWidth || !canvas.clientHeight) return;
    view(2 * event.offsetX / canvas.clientWidth - 1, 1 - 2 * event.offsetY / canvas.clientHeight);
  }, { signal });
  canvas.addEventListener('pointerleave', () => view(0, 0), { signal });
}
