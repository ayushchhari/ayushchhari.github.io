import { PLACES_SEEN, TREKS } from '../photos.js';
import Gallery from './Gallery.jsx';
import { Byline, SectionTitle, Sheet } from './Layout.jsx';

export default function Trails() {
  return (
    <Sheet id="trails" title="Treks" prev={['#events', 'Events']} next={['#notes', 'Notes']}>
      <p className="intro">Student President of the IIT Delhi Hiking Club in 2025-26. These are some of the walks, from the Himalaya to Finland.</p>
      <div className="btns">
        {TREKS.map((t) => <a key={t.id} className="btn" href={`${location.pathname}#${t.id}`}>{t.name}</a>)}
        <a className="btn" href={`${location.pathname}#places`}>Other places</a>
      </div>
      {TREKS.map((t) => (
        <section key={t.id} className="trip">
          <SectionTitle id={t.id}>{t.name}</SectionTitle>
          <Byline>{t.when}</Byline>
          <p>{t.note}</p>
          <Gallery photos={t.photos} label={t.name} />
        </section>
      ))}
      <section className="trip">
        <SectionTitle id="places">Other places</SectionTitle>
        <Byline>India · Finland · Germany</Byline>
        <Gallery photos={PLACES_SEEN} label="Other places" />
      </section>
    </Sheet>
  );
}
