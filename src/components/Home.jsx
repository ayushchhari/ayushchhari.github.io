import { GLOSSARY, SIGNIFICANCE, SKILLS, TILES } from '../data.jsx';
import { SIGNIFICANCE_ANIMATIONS } from '../canvas/explainers.js';
import { WHY_FIGURES } from '../figures.jsx';
import { Globe, Growth } from './Canvas3D.jsx';
import Explainer from './Explainer.jsx';
import { Box, Byline, Caption, Label, Photo, Row, Sheet } from './Layout.jsx';

const CV = 'assets/cv/Ayush_Chhari_CV.pdf';

export default function Home() {
  return (
    <Sheet id="home" as="h1" title="Ayush Chhari" kicker="Atmospheric science" prev={['#beyond', 'Field notes']} next={['#path', 'Methods']}>
      <Row cols="2.5fr 1fr" id="about">
        <div>
          <Photo src="portrait.webp" alt="Portrait of Ayush Chhari" w={720} h={900} ratio="75 / 64" position="50% 22%" lazy={false} />
          <h3 className="headline">How new particles form in the air, from Delhi to Helsinki</h3>
          <p className="lead">I am an atmospheric scientist. I study how the air makes its own particles.</p>
          <Byline>Ayush Chhari · Doctoral researcher, University of Helsinki</Byline>
          <div className="btns"><a className="btn primary" href="#research">See my research</a><a className="btn" href={CV} download>Download CV (PDF)</a><a className="btn" href="#connect">Connect</a></div>
        </div>
        <aside>
          <Box title="Abstract">
            <p>I am a doctoral researcher at INAR, University of Helsinki, working on new particle formation and secondary aerosol in the Indo-Gangetic Plain.</p>
            <p>At Sonipat, Haryana, I set up and ran a nitrate CI-APi-TOF mass spectrometer for more than six months.</p>
          </Box>
          <Box title="Keywords" tone="blue"><ul className="ruled">{SKILLS.map((s) => <li key={s}>{s}</li>)}</ul></Box>
          <a className="dark" href={CV} download><h4>Curriculum vitae</h4><p>Download the PDF ↓</p></a>
        </aside>
      </Row>

      <Row cols="2.1fr 1fr">
        <div>
          <Globe />
          <Caption n={1}>Places I have worked and hiked.</Caption>
        </div>
        <aside>
          <Box tone="blue"><div className="num">2</div><p className="c">institutions: University of Helsinki and IIT Delhi</p></Box>
          <Box><div className="num">5</div><p className="c">countries visited: India, Finland, Germany, Estonia and Turkey</p></Box>
          <Box tone="blue"><div className="num">6+</div><p className="c">months of CI-APi-TOF operation</p></Box>
          <div className="dark"><h4><i className="live" />Now</h4><p>Doctoral researcher at INAR, University of Helsinki, since September 2026.</p></div>
        </aside>
      </Row>

      <Row cols="1fr 1fr 1fr">
        <div><Label>1. Introduction</Label><h4>Who I am</h4><p>Alongside the mass spectrometer I ran SMPS, NAIS, BAM and OPS instruments, and I am responsible for its calibration, data processing and analysis.</p></div>
        <div><Label>1.1 Training</Label><h4>Learned at ACTRIS, taught at Sonipat</h4><p>I trained on the same instrument at the ACTRIS Laboratory at INAR in 2025, and I teach hands-on instrument tutorials to students and visiting researchers.</p></div>
        <div>
          <Label tone="green">1.2 Glossary</Label>
          {GLOSSARY.map(([term, tip]) => <details key={term} name="glossary"><summary>{term}</summary><p>{tip.slice(tip.indexOf(':') + 2).replace(/^./, (c) => c.toUpperCase())}</p></details>)}
        </div>
      </Row>

      <Row cols="2.1fr 1fr" id="why" className="open">
        <div>
          <Growth />
          <h3 className="headline">Why I chase specks too small to see</h3>
          <p className="lead">Spoiler: no specks, no clouds.</p>
          <Caption n={2}>From vapour to cloud droplet. Schematic, not to scale.</Caption>
        </div>
        <div className="stack">
          <div><Label>2. Significance</Label><h4>Tiny particles run big weather</h4><p>Tap a topic below to watch why.</p></div>
          <div><h4>New particle formation</h4><p>Tiny molecular clusters grow into particles that can seed clouds and affect air quality.</p></div>
          <div><h4>Check the sources</h4><p>The animations are schematic. Values are from the cited literature; please open the sources to check them.</p></div>
        </div>
      </Row>
      <Explainer className="five" items={SIGNIFICANCE} figures={WHY_FIGURES} animations={SIGNIFICANCE_ANIMATIONS} label="Animation explaining why aerosols matter for climate" />

      <Row cols="repeat(4, 1fr)" className="contents">
        {TILES.map((t) => <a key={t.n} href={t.href}><span className="num">{t.n}</span><h4>{t.title}</h4><p>{t.sub}</p></a>)}
      </Row>
    </Sheet>
  );
}
