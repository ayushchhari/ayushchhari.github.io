import { useEffect, useRef, useState } from 'react';
import { RELATED } from '../photos.js';

const guard = (e) => e.preventDefault();
const thumb = (p) => (p.src.includes('/photos/') ? p.src.replace('.webp', '-t.webp') : p.src);
// Always the photograph's own proportions: width and height only reserve the space.
const picture = (p, src, lazy) => (
  <img src={src} alt={p.title} width={p.w} height={p.h} loading={lazy ? 'lazy' : undefined} decoding="async" draggable={false} onContextMenu={guard} onDragStart={guard} />
);

// A wall of photographs. Clicking one opens a popup with it and the related photos of the same outing.
export default function Gallery({ photos, label, captions = true }) {
  const [view, setView] = useState(null); // { list, at }
  const dialog = useRef(null);
  const isOpen = view !== null;
  useEffect(() => {
    if (isOpen) dialog.current.showModal();
    else dialog.current.close();
  }, [isOpen]);

  const open = (p) => {
    const set = RELATED[p.group] || photos;
    const list = set.some((q) => q.src === p.src) ? set : [p, ...set];
    setView({ list, at: list.findIndex((q) => q.src === p.src) });
  };
  const go = (at) => setView({ ...view, at: (at + view.list.length) % view.list.length });
  const onKey = (e) => { if (e.key === 'ArrowRight') go(view.at + 1); if (e.key === 'ArrowLeft') go(view.at - 1); };
  const now = view && view.list[view.at];

  return (
    <>
      <ul className={photos.length === 1 ? 'wall one' : 'wall'} aria-label={label}>
        {photos.map((p) => (
          <li key={p.src}>
            <button type="button" onClick={() => open(p)} aria-label={`Open: ${p.title}`}>{picture(p, thumb(p), true)}{captions && <span>{p.title}</span>}</button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="lightbox photo-box" aria-label="Photograph and related photographs" onClose={() => setView(null)} onKeyDown={onKey} onClick={(e) => { if (e.target === e.currentTarget) setView(null); }}>
        {now && (
          <div>
            <div className="player-head">
              <h4>{now.title} · {view.at + 1} of {view.list.length}</h4>
              <div>
                {view.list.length > 1 && <><button type="button" className="btn" onClick={() => go(view.at - 1)}>← Previous</button><button type="button" className="btn" onClick={() => go(view.at + 1)}>Next →</button></>}
                <button type="button" className="btn primary" onClick={() => setView(null)}>Close</button>
              </div>
            </div>
            {picture(now, now.src)}
            {view.list.length > 1 && (
              <ul className="strip" aria-label="Related photographs">
                {view.list.map((p, i) => <li key={p.src}><button type="button" aria-current={i === view.at ? 'true' : undefined} aria-label={p.title} onClick={() => go(i)}>{picture(p, thumb(p), true)}</button></li>)}
              </ul>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
