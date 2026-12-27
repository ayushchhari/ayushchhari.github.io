import { ACCC_POSTER, EVENTS } from '../photos.js';
import Gallery from './Gallery.jsx';
import { Box, Byline, Label, Row, SectionTitle, Sheet } from './Layout.jsx';

export default function Events() {
  return (
    <Sheet id="events" title="Events" prev={['#research', 'Results']} next={['#trails', 'Treks']}>
      <SectionTitle id="posters">Posters</SectionTitle>
      <Row cols="1.3fr 1fr">
        <div><Gallery photos={[ACCC_POSTER]} label="Conference poster" /></div>
        <div>
          <Label tone="green">{ACCC_POSTER.when}</Label>
          <h4>{ACCC_POSTER.title}</h4>
          <p>Presented at {ACCC_POSTER.where}. Tap the poster to read it.</p>
          <Box title="Also presented" tone="blue"><p><b>VOC measurements</b><br />CAS Day 2025, IIT Delhi · February 2025</p></Box>
          <Box title="Talk"><p><b>Sonipat CI-APi-TOF measurements</b><br />Seminar, INAR, University of Helsinki · 28 October 2026</p></Box>
          <Box title="Conference" tone="blue"><p><b>ACCC–FASN 2025</b><br />Helsinki · 10 – 12 November 2025</p></Box>
        </div>
      </Row>

      <SectionTitle id="moments">Events and milestones</SectionTitle>
      <Row cols="repeat(3, 1fr)" className="cards">
        {EVENTS.map((e) => (
          <article key={e.src}>
            <Gallery photos={[e]} label={e.title} captions={false} />
            <Label tone="green">{e.when}</Label>
            <h4>{e.title}</h4>
            <Byline>{e.where}</Byline>
            {e.link && <p>{e.note} <a className="ext" href={e.link} target="_blank" rel="noopener">{e.linkText} →</a></p>}
          </article>
        ))}
      </Row>
    </Sheet>
  );
}
