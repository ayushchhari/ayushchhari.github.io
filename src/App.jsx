import Nav from './components/Nav.jsx';
import Home from './components/Home.jsx';
import Methods from './components/Methods.jsx';
import Results from './components/Results.jsx';
import Events from './components/Events.jsx';
import Trails from './components/Trails.jsx';
import Notes from './components/Notes.jsx';
import FieldNotes from './components/FieldNotes.jsx';

// /research/, /events/ and /treks/ show one section each (see scripts/pages.mjs).
const ALONE = { research: Results, events: Events, treks: Trails };

export default function App() {
  const Page = ALONE[location.pathname.match(/\/(research|events|treks)\/(index\.html)?$/)?.[1]];
  return (
    <>
      <a className="skip" href={`${location.pathname}#main`}>Skip to content</a>
      <Nav />
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="hand" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <main id="main">
        {Page ? <Page /> : <><Home /><Methods /><Results /><Events /><Trails /><Notes /><FieldNotes /></>}
      </main>
    </>
  );
}
