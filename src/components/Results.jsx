import { useEffect, useRef, useState } from 'react';
import { POSTER, PUBS } from '../data.jsx';
import { Box, Caption, Label, Row, SectionTitle, Sheet } from './Layout.jsx';

const FIRST = 9; // number of the first poster figure
const src = (key) => `assets/img/poster-${key}.webp`;

export default function Results() {
  const [open, setOpen] = useState(null);

  const image = (i) => (
    <button type="button" className="plate" onClick={() => setOpen(i)} aria-label={`Enlarge figure ${FIRST + i}: ${POSTER[i][2]}`}>
      <img src={src(POSTER[i][0])} alt={POSTER[i][3]} width="1500" height="773" loading="lazy" decoding="async" />
    </button>
  );
  const figure = (i) => (
    <article key={i}>{image(i)}<Caption n={FIRST + i}>{POSTER[i][3]}</Caption><h4>{POSTER[i][2]}</h4><p>{POSTER[i][4]}</p></article>
  );
  const pending = PUBS.find(([kind]) => kind === 'In prep.');

  return (
    <Sheet id="results" title="Results" kicker="Ayush Chhari" prev={['#path', 'Methods']} next={['#beyond', 'Field notes']}>
      <Row cols="2.4fr 1fr" id="research">
        <div>
          {image(0)}
          <h3 className="headline">{POSTER[0][2]}</h3>
          <p className="lead">{POSTER[0][4]}</p>
          <Caption n={FIRST}>{POSTER[0][3]}</Caption>
        </div>
        <aside>
          <Box title="From the poster"><p>New particle formation in the Indo-Gangetic Plain, measured with nitrate CI-APi-TOF.</p><p>Tap any figure to enlarge it.</p></Box>
          <Box title="Figures" tone="blue"><ul className="ruled">{POSTER.map(([key, name], i) => <li key={key}><button type="button" className="linkish" onClick={() => setOpen(i)}><span>{name}</span><span>{FIRST + i}</span></button></li>)}</ul></Box>
        </aside>
      </Row>
      <Row cols="1fr 1fr">{[1, 2].map(figure)}</Row>
      <Row cols="1fr 1fr">{[3, 4].map(figure)}</Row>
      <Row cols="1fr 2.4fr">
        <div><Label>5. Discussion</Label><h4>{POSTER[5][2]}</h4><p>{POSTER[5][4]}</p></div>
        <div>{image(5)}<Caption n={FIRST + 5}>{POSTER[5][3]}</Caption></div>
      </Row>
      <Row cols="1fr 1fr">{[6, 7].map(figure)}</Row>

      <SectionTitle id="pubs">References: posters, talks and thesis</SectionTitle>
      <Row cols="2.5fr 1fr">
        <ol className="refs">
          {PUBS.filter((p) => p !== pending).map(([kind, title, meta], i) => (
            <li key={title}><b className="ref-n">[{i + 1}]</b><b className="ref-k">{kind}</b><div><b>{title}</b><p>{meta}</p></div></li>
          ))}
        </ol>
        <div className="dark"><h4>In preparation</h4><p>{pending[1]}</p><p>{pending[2]}</p></div>
      </Row>
      <Lightbox index={open} onChange={setOpen} />
    </Sheet>
  );
}

function Lightbox({ index, onChange }) {
  const dialog = useRef(null);
  const isOpen = index !== null;
  useEffect(() => {
    if (isOpen) dialog.current.showModal();
    else dialog.current.close();
  }, [isOpen]);

  const move = (d) => onChange((index + d + POSTER.length) % POSTER.length);
  const onKey = (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };

  return (
    <dialog ref={dialog} className="lightbox" aria-label="Enlarged figure" onClose={() => onChange(null)} onKeyDown={onKey} onClick={(e) => { if (e.target === e.currentTarget) onChange(null); }}>
      {isOpen && (
        <div>
          <div className="player-head">
            <h4>Figure {FIRST + index}. {POSTER[index][2]}</h4>
            <div><button type="button" className="btn" onClick={() => move(-1)}>← Previous</button><button type="button" className="btn" onClick={() => move(1)}>Next →</button><button type="button" className="btn primary" onClick={() => onChange(null)}>Close</button></div>
          </div>
          <img src={src(POSTER[index][0])} alt={POSTER[index][3]} width="1500" height="773" />
          <p>{POSTER[index][4]}</p>
        </div>
      )}
    </dialog>
  );
}
