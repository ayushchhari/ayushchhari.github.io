import { useEffect, useRef, useState } from 'react';
import { NAV } from '../data.jsx';

export default function Nav() {
  const [active, setActive] = useState('about');
  const bar = useRef(null), list = useRef(null);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage blocked */ }
  }, [dark]);

  // Reading progress, and the section whose top last passed the upper third of the window.
  useEffect(() => {
    const update = () => {
      const d = document.documentElement, max = d.scrollHeight - d.clientHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? d.scrollTop / max : 0})`;
      let current = NAV[0][0];
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight / 3) current = id;
      }
      setActive(max > 0 && d.scrollTop >= max - 2 ? NAV[NAV.length - 1][0] : current);
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);

  // On narrow screens, keep the current link in view inside the scrolling bar.
  useEffect(() => {
    const link = list.current.querySelector('[aria-current]');
    if (link) list.current.scrollTo({ left: link.offsetLeft - list.current.clientWidth / 2 });
  }, [active]);

  return (
    <nav aria-label="Sections">
      <div className="nav-in" ref={list}>
        <a className="mark" href="#home">Ayush Chhari</a>
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>)}
        <button type="button" className="theme" aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? 'Light mode' : 'Dark mode'}</button>
      </div>
      <div className="progress" ref={bar} />
    </nav>
  );
}
