import Nav from './components/Nav.jsx';
import Home from './components/Home.jsx';
import Methods from './components/Methods.jsx';
import Results from './components/Results.jsx';
import FieldNotes from './components/FieldNotes.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Home />
        <Methods />
        <Results />
        <FieldNotes />
      </main>
    </>
  );
}
