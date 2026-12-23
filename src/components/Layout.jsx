// Building blocks of the paper grid.

// One "page" of the paper: masthead, side tabs to the neighbouring pages, content.
export function Sheet({ id, title, kicker, prev, next, as: Title = 'h2', children }) {
  return (
    <section className="sheet" id={id} aria-label={title}>
      <SideTab side="left" to={prev} />
      <SideTab side="right" to={next} />
      <header className="masthead">
        <div className="mast-line"><span>Draft · private preview</span><b>{kicker}</b><span>Updated 22 December 2026</span></div>
        <Title className="mast-title">{title}</Title>
      </header>
      {children}
    </section>
  );
}

function SideTab({ side, to: [href, label] }) {
  return <div className={`side side-${side}`}><a href={href}>{label}</a></div>;
}

// cols is a CSS grid-template-columns value; it collapses to one column on small screens.
export function Row({ cols, id, children, className = '' }) {
  return <div className={`row ${className}`} id={id} style={{ '--cols': cols }}>{children}</div>;
}

export function Box({ title, tone = 'green', children }) {
  return <div className={`box ${tone}`}>{title && <h4>{title}</h4>}{children}</div>;
}

export const Label = ({ tone = 'blue', children }) => <div className={`label ${tone}`}>{children}</div>;
export const Byline = ({ children }) => <div className="byline">{children}</div>;
export const Caption = ({ n, children }) => <p className="caption"><b>Figure {n}.</b> {children}</p>;
export const SectionTitle = ({ id, children }) => <h3 className="section-title" id={id}>{children}</h3>;

export function Photo({ src, alt, w, h, ratio, position, lazy = true, guarded }) {
  const stop = guarded ? (e) => e.preventDefault() : undefined;
  return (
    <img className="photo" src={`assets/img/${src}`} alt={alt} width={w} height={h} style={{ aspectRatio: ratio, objectPosition: position }}
      loading={lazy ? 'lazy' : 'eager'} decoding="async" draggable={guarded ? false : undefined} onContextMenu={stop} onDragStart={stop} />
  );
}
