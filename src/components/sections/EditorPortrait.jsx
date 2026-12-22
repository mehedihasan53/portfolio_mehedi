import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import avatar from '../../assets/images/avatar.jpg';
import { heroContent } from '../../data/siteContent.js';
import '../../styles/editor-portrait.css';

const lines = [
  ['const ', 'profile', ' = {'],
  ['  name: ', "'Mehedi Hasan Emon',"],
  ['  role: ', "'Software Engineer',"],
  ['  stack: ', "['React', 'Node.js'],"],
  ['  focus: ', "'Deep learning'"],
  ['};'],
  ['app.get(', "'/me', ", '(_, res) => {'],
  ['  res.json(', 'profile', ');'],
  ['});'],
  ['const ', 'Bio', ' = () => <p>{profile.role}</p>;'],
];

function EditorCode() {
  return (
    <code className="editor-code" aria-hidden="true">
      {lines.map((parts, row) => (
        <span key={row} style={{ '--row': row }}>
          {parts.map((part, index) => <span key={index} style={{ '--token': index }}>{part}</span>)}
        </span>
      ))}
    </code>
  );
}

function Tile({ section, label, preview, children }) {
  return (
    <a href={`#${section}`} className={`editor-tile tile-${section}`} aria-label={label}>
      <span className="tile-cap" aria-hidden="true">
        <span className="tile-face">{children}</span>
      </span>
      <span className="tile-preview"><strong>{label}</strong>{preview}</span>
    </a>
  );
}

const spring = { stiffness: 125, damping: 23 };

export default function EditorPortrait() {
  const stage = useRef(null);
  const visible = useInView(stage);
  const reduced = useReducedMotion();
  const pitch = useSpring(0, spring);
  const yaw = useSpring(0, spring);
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] });
  const flatten = useTransform(scrollYProgress, [0, 1], [0, -9]);
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-3%']);

  function tilt(event) {
    if (reduced || event.pointerType !== 'mouse' || window.innerWidth <= 760) return;
    const rect = stage.current.getBoundingClientRect();
    const angle = ratio => Math.max(-6, Math.min(6, (ratio - 0.5) * 12));
    pitch.set(-angle((event.clientY - rect.top) / rect.height));
    yaw.set(angle((event.clientX - rect.left) / rect.width));
  }

  function reset() {
    pitch.set(0);
    yaw.set(0);
  }

  return (
    <div ref={stage} className="editor-stage" data-visible={visible}
      onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      {/* Trim the pale background inside the soft mask, in the original 800 × 1000 coordinates. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="editor-portrait-edge" clipPathUnits="objectBoundingBox">
            <path transform="scale(.00125 .001)" d="
              M0 730 L251 730 Q283 708 303 678 Q309 670 309 650
              Q291 615 287 576 Q271 574 269 557 L262 503
              Q258 463 278 476 Q253 422 254 395 Q254 370 289 360
              Q279 347 290 328 Q286 284 318 276
              Q337 258 364 262 Q380 257 411 263 Q444 254 455 274
              Q492 263 514 288 Q551 284 556 311 Q560 326 551 334
              Q588 353 578 405 Q577 420 563 432 Q549 446 543 480
              Q559 470 549 518 L540 559 Q539 576 526 575
              Q520 630 497 664 Q495 678 510 694 L530 720 H800 V1000 H0 Z" />
          </clipPath>
        </defs>
      </svg>
      <motion.div className="editor-scene" style={reduced ? {} : { rotateX: pitch, rotateY: yaw }}>
        <div className="editor-shadow" />
        <motion.div className="editor-scroll" style={reduced ? {} : { rotateY: flatten }}>
          <div className="editor-window">
            <div className="editor-panel" aria-hidden="true">
              <div className="editor-bar"><i /><i /><i /></div>
            </div>
            <EditorCode />
            <div className="editor-crop">
              <motion.div className="editor-lift" style={reduced ? {} : { y: lift }}>
                <img src={avatar} width="800" height="1000" fetchPriority="high" alt={heroContent.portraitAlt} />
              </motion.div>
            </div>
            <div className="editor-lip" />
          </div>
        </motion.div>
        <Tile section="projects" label="Projects" preview="Blood Donation Platform · PawMart">&lt;/&gt;</Tile>
        <Tile section="research" label="Research" preview="Ultrasound image super-resolution">AI</Tile>
      </motion.div>
    </div>
  );
}
