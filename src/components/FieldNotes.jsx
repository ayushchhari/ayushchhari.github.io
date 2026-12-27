import { BEYOND, COLLABORATORS, GALLERY, PRIVACY } from '../data.jsx';
import { Network } from './Canvas3D.jsx';
import { Box, Byline, Caption, Label, Photo, Row, SectionTitle, Sheet } from './Layout.jsx';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const INAR = 'assets/img/logo-inar-university-of-helsinki.jpg';
const CAS = 'assets/img/logo-centre-for-atmospheric-sciences-iit-delh.png';

const LINKS = [
  ['CV (PDF)', 'assets/cv/Ayush_Chhari_CV.pdf', <svg aria-hidden="true" viewBox="0 0 24 24" {...stroke}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>],
  ['Google Scholar', 'https://scholar.google.com/citations?user=Xn34STsAAAAJ&hl=en', <svg aria-hidden="true" viewBox="0 0 24 24" {...stroke}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>],
  ['ORCID', 'https://orcid.org/0009-0002-1243-8061', <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" /><path fill="#fff" d="M8 7.2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zM7.2 10h1.6v6.8H7.2zM10.6 10h2.7c2.4 0 3.6 1.4 3.6 3.4s-1.4 3.4-3.7 3.4h-2.6zm1.6 1.4v4h1c1.3 0 2.1-.8 2.1-2s-.8-2-2.1-2z" /></svg>],
  ['LinkedIn', 'https://www.linkedin.com/in/ayush-kumar-chhari/', <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" /><path fill="#fff" d="M7 10h2.4v7H7zM8.2 6.6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM11 10h2.3v1c.4-.7 1.3-1.2 2.4-1.2 2.3 0 2.8 1.5 2.8 3.5V17h-2.4v-3.2c0-.8 0-1.8-1.1-1.8s-1.3.9-1.3 1.7V17H11z" /></svg>],
  ['GitHub', 'https://github.com/ayushchhari', <svg aria-hidden="true" viewBox="0 0 24 24" {...stroke}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>],
  ['Instagram', 'https://www.instagram.com/ayusync/', <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>],
  ['Helsinki profile', 'https://researchportal.helsinki.fi/en/persons/ayush-chhari/', <img alt="" src={INAR} width="420" height="182" />],
  ['IIT Delhi · CAS', 'https://cas.iitd.ac.in/', <img alt="" src={CAS} width="204" height="205" />],
];

function Shot({ photo: [slug, title, w, h], ratio, position, headline }) {
  return (
    <figure>
      <Photo src={`gallery-${slug}.jpg`} alt={title} w={w} h={h} ratio={ratio} position={position} guarded />
      <figcaption>
        {headline ? <><h3 className="headline">{headline}</h3><p className="lead">{title}</p></> : <h4>{title}</h4>}
        <Byline>© Ayush Chhari</Byline>
      </figcaption>
    </figure>
  );
}

export default function FieldNotes() {
  const [pond, peaks, ridges, succulent, pines] = GALLERY;
  return (
    <Sheet id="field-notes" title="Field notes" kicker="Ayush Chhari" prev={['#notes', 'Notes']} next={['#home', 'Home']}>
      <Row cols="1fr 2.2fr 1fr" id="beyond" className="feature-mid">
        <div>{BEYOND.map((b, i) => <Box key={b.title} title={b.k} tone={i % 2 ? 'blue' : 'green'}><h4 className="plain">{b.title}</h4><p className="c">{b.sub}</p></Box>)}</div>
        <Shot photo={pond} ratio="52 / 50" position="50% 100%" headline="Where I go to think" />
        <div>
          <Shot photo={pines} ratio="24 / 39" position="50% 100%" />
          <a className="dark" href="https://www.instagram.com/ayusync/" target="_blank" rel="noopener"><h4>More photos</h4><p>Photos with other people are private. Message me on Instagram to ask.</p></a>
        </div>
      </Row>
      <Row cols="1fr 1fr 1fr">{[peaks, ridges, succulent].map((p) => <Shot key={p[0]} photo={p} ratio="34 / 22" position="100% 100%" />)}</Row>

      <Row cols="2.1fr 1fr" id="people">
        <div>
          <Network />
          <h3 className="headline">Who I collaborate with</h3>
          <Caption n={17}>Supervisors and collaborators I work with most. Drag to rotate, or tap a name to open their public institutional page.</Caption>
          <ul className="sr">{COLLABORATORS.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div id="connect">
          <Label>6. Contact</Label>
          <h4>Find me elsewhere</h4>
          <p>The best way to reach me is LinkedIn or my University of Helsinki research portal profile.</p>
          <ul className="links">
            {LINKS.map(([name, url, icon]) => (
              <li key={name}><a href={url} {...(url.startsWith('http') ? { target: '_blank', rel: 'noopener' } : { download: true })}><span className="ico">{icon}</span>{name}<span className="arr">{url.startsWith('http') ? '→' : '↓'}</span></a></li>
            ))}
          </ul>
        </div>
      </Row>

      <SectionTitle id="privacy">Ground rules</SectionTitle>
      <Row cols="repeat(5, 1fr)">{PRIVACY.map(([title, text]) => <article key={title}><h4>{title}</h4><p>{text}</p></article>)}</Row>
      <footer>
        <p><b>Affiliations</b><br />© Ayush Chhari · All rights reserved<br />Institutional logos and campus photographs belong to their owners.<br />Direct links: <a className="ext" href="research/">Research</a> · <a className="ext" href="events/">Events</a> · <a className="ext" href="treks/">Treks</a></p>
        <img alt="INAR, University of Helsinki" src={INAR} width="420" height="182" />
        <img alt="Centre for Atmospheric Sciences, IIT Delhi" src={CAS} width="204" height="205" />
      </footer>
    </Sheet>
  );
}
