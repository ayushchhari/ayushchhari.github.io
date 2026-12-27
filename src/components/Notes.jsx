import { Byline, Label, Row, Sheet } from './Layout.jsx';

export default function Notes() {
  return (
    <Sheet id="notes" title="Notes" prev={['#trails', 'Treks']} next={['#beyond', 'Field notes']}>
      <Row cols="2.1fr 1fr">
        <article>
          <Label tone="green">Plain-language note 1</Label>
          <h4>How can air make new particles?</h4>
          <p>Some gases in the air can stick together. A few molecules form a tiny cluster. If enough other vapour condenses on it before a bigger particle swallows it, the cluster grows. This is called new particle formation.</p>
          <p>It matters because particles that grow large enough can act as seeds for cloud droplets, and they are part of air quality too.</p>
          <p>The Indo-Gangetic Plain has cities, farms, industry and crop-residue burning in one region. I measure some of the vapours involved there, with a mass spectrometer that weighs molecules one ion at a time.</p>
          <Byline>Ayush Chhari</Byline>
        </article>
        <div>
          <div lang="hi">
            <Label>हिन्दी में</Label>
            <p>मैं वायुमंडलीय वैज्ञानिक हूँ और हेलसिंकी विश्वविद्यालय में डॉक्टरेट शोध कर रहा हूँ। मैं अध्ययन करता हूँ कि सिंधु-गंगा के मैदान की हवा में गैसों से नए सूक्ष्म कण कैसे बनते हैं। ये कण बादलों और वायु गुणवत्ता पर असर डालते हैं।</p>
          </div>
          <div lang="fi">
            <Label tone="green">Suomeksi</Label>
            <p>Olen ilmakehätutkija ja väitöskirjatutkija Helsingin yliopistossa. Tutkin, miten ilmassa syntyy kaasuista uusia pienhiukkasia Indus–Gangesin tasangolla. Hiukkaset vaikuttavat pilviin ja ilmanlaatuun.</p>
          </div>
        </div>
      </Row>
    </Sheet>
  );
}
