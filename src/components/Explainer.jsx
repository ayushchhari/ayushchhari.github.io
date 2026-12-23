import { useEffect, useRef, useState } from 'react';
import { H, RF as SOURCES, W, setContext } from '../canvas/explainers.js';

// A row of figures. Clicking one opens its animation underneath.
export default function Explainer({ items, figures, animations, label, className, firstFigure }) {
  const [open, setOpen] = useState(null);
  const buttons = useRef([]);
  const close = () => { buttons.current[open]?.focus(); setOpen(null); };

  return (
    <div className={`explainer ${className}`}>
      <div className="explainer-grid">
        {items.map(([title, sub, text], i) => (
          <button key={title} type="button" ref={(el) => { buttons.current[i] = el; }} aria-expanded={open === i} onClick={() => (open === i ? setOpen(null) : setOpen(i))}>
            {figures[i]}
            {firstFigure && <span className="caption"><b>Figure {firstFigure + i}.</b> {sub}</span>}
            <span className="h">{title}</span>
            <span className="t">{firstFigure ? text : sub}</span>
            <span className="more">{open === i ? 'Close' : 'Watch how'}</span>
          </button>
        ))}
      </div>
      {open !== null && <Player key={open} animation={animations[open]} label={label} onClose={close} />}
    </div>
  );
}

function Player({ animation, label, onClose }) {
  const canvas = useRef(null), panel = useRef(null), time = useRef(0), pausedRef = useRef(false);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  pausedRef.current = paused;

  useEffect(() => {
    const cv = canvas.current, ctx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    let raf = 0, last = performance.now();
    const fit = () => {
      const w = cv.clientWidth;
      cv.width = w * dpr;
      cv.height = (w * dpr * H) / W;
      ctx.setTransform((dpr * w) / W, 0, 0, (dpr * w) / W, 0, 0);
    };
    const frame = (now) => {
      if (!pausedRef.current) time.current += Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      setContext(ctx);
      ctx.clearRect(0, 0, W, H);
      setStep(animation.draw(time.current % animation.L));
      raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    fit();
    raf = requestAnimationFrame(frame);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    panel.current.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [animation]);

  const goTo = (i) => { time.current = i * animation.seg + 0.01; setPaused(false); };
  const sources = (animation.cit?.[step] || []).map((key) => SOURCES[key]);

  return (
    <div className="player" ref={panel}>
      <div className="player-head">
        <h4>{animation.name}</h4>
        <div><button type="button" className="btn" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button><button type="button" className="btn" onClick={onClose}>Close</button></div>
      </div>
      <div className="player-stage"><canvas ref={canvas} role="img" aria-label={label} /></div>
      <div className="player-foot">
        <div className="steps">{animation.caps.map((_, i) => <button type="button" key={i} aria-label={`Step ${i + 1}`} aria-current={i === step ? 'step' : undefined} onClick={() => goTo(i)}>{i + 1}</button>)}</div>
        <p aria-live="polite">{animation.caps[step]}</p>
        <ol className="sources">{sources.map(([name, url]) => <li key={name}>{url ? <a href={url} target="_blank" rel="noopener">{name}</a> : name}</li>)}</ol>
      </div>
    </div>
  );
}
