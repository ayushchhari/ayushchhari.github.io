import { INSTRUMENTS, OUTREACH, PLACES, TIMELINE } from '../data.jsx';
import { INSTRUMENT_ANIMATIONS } from '../canvas/explainers.js';
import { INSTRUMENT_FIGURES } from '../figures.jsx';
import Explainer from './Explainer.jsx';
import { Box, Byline, Label, Photo, Row, SectionTitle, Sheet } from './Layout.jsx';

function Post({ entry: [when, title, org, text] }) {
  return <article><Label tone="green">{when}</Label><h4>{title}</h4><p>{text}</p><Byline>{org}</Byline></article>;
}

function Campus({ place, ratio, title }) {
  return (
    <figure>
      <Photo src={place.src.split('/').pop()} alt={place.alt} w={place.w} h={place.h} ratio={ratio} />
      <figcaption>
        <h3 className="headline">{title}</h3>
        <p className="lead">{place.title}. {place.where}</p>
        <Byline>{place.credit}</Byline>
      </figcaption>
    </figure>
  );
}

export default function Methods() {
  const [now, ms, voc, course, visit] = TIMELINE;
  const [helsinki, delhi] = PLACES;
  return (
    <Sheet id="methods" title="Methods" kicker="Ayush Chhari" prev={['#home', 'Home']} next={['#research', 'Results']}>
      <Row cols="1.9fr 1fr" id="path">
        <Campus place={helsinki} ratio="68 / 43" title="Where I have worked" />
        <div>
          <Post entry={now} />
          <Box title="Education" tone="blue">
            <p><b>MS (Research), Atmospheric Sciences</b><br />IIT Delhi, 2026<br />CGPA 9.451/10</p>
            <p><b>B.Tech, Civil Engineering</b><br />SGSITS Indore (RGPV), 2023<br />Branch Academic Topper Award</p>
          </Box>
        </div>
      </Row>
      <Row cols="1fr 1.9fr 1fr" className="feature-mid">
        <Post entry={ms} />
        <Campus place={delhi} ratio="16 / 10" title="Where I trained" />
        <Post entry={voc} />
      </Row>
      <Row cols="1fr 1fr"><Post entry={visit} /><Post entry={course} /></Row>

      <SectionTitle id="instruments">3. How I measure</SectionTitle>
      <Explainer className="three" items={INSTRUMENTS} figures={INSTRUMENT_FIGURES} animations={INSTRUMENT_ANIMATIONS} firstFigure={3} label="Animation of how the instrument works" />

      <SectionTitle id="outreach">4. Teaching and outreach</SectionTitle>
      <p className="intro">Aerosol science only helps people if it is understood. This is how I try to share it.</p>
      <Row cols="repeat(3, 1fr)" className="cards">
        {OUTREACH.map(([kind, title, text], i) => <article key={title}><Label tone={i % 2 ? 'green' : 'blue'}>{kind}</Label><h4>{title}</h4><p>{text}</p></article>)}
      </Row>
    </Sheet>
  );
}
