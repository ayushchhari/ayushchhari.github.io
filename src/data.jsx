// Content for the page. Edit text here; the canvas animations live in src/canvas/.

export const NAV = [
  ['about', 'About'], ['why', 'Why'], ['path', 'Path'], ['outreach', 'Outreach'], ['research', 'Research'],
  ['events', 'Events'], ['trails', 'Treks'], ['notes', 'Notes'], ['beyond', 'Beyond'], ['people', 'People'], ['connect', 'Connect'], ['privacy', 'Privacy'],
];

export const TILES = [
  { href: '#research', n: '01', title: 'Research', sub: 'New particle formation' },
  { href: '#beyond', n: '02', title: 'Beyond research', sub: 'Hike · bike · explore' },
  { href: '#outreach', n: '03', title: 'Teaching & outreach', sub: 'Tutorials, schools, students' },
  { href: '#connect', n: '04', title: 'Connect', sub: 'Find me elsewhere' },
];

export const SKILLS = [
  'Aerosol science', 'Atmospheric chemistry', 'CI-APi-TOF mass spectrometry', 'TD-GC-MS', 'VOC characterisation',
  'Instrumentation', 'Python', 'ACTRIS data and infrastructure', 'Science communication',
];

export const GLOSSARY = [
  ['NPF', 'New particle formation: tiny molecular clusters grow into particles that can seed clouds and affect air quality.'],
  ['HOM', 'HOM: highly oxygenated organic molecules, formed when plant and traffic vapours oxidise. Key building blocks for particle growth.'],
  ['CI-APi-TOF', 'CI-APi-TOF: a mass spectrometer that charges vapours chemically at atmospheric pressure and weighs them ion by ion.'],
  ['Condensation sink', 'Condensation sink: how fast existing particles soak up vapours. A high sink suppresses new particle growth.'],
];

export const PLACES = [
  {
    src: 'assets/img/campus-helsinki-kumpula.webp', w: 1400, h: 700,
    alt: 'Aerial view of the Kumpula campus of the University of Helsinki in autumn',
    title: 'University of Helsinki · INAR', where: 'Kumpula campus, Helsinki, Finland',
    credit: 'Photo: University of Helsinki (helsinki.fi)',
  },
  {
    src: 'assets/img/campus-iitd-history.webp', w: 1400, h: 788,
    alt: 'Black-and-white archive photograph of an entrance with flags at IIT Delhi',
    title: 'IIT Delhi · Centre for Atmospheric Sciences', where: 'New Delhi, India (history gallery)',
    credit: 'Photo: © IIT Delhi (home.iitd.ac.in)',
  },
];

export const TIMELINE = [
  ['SEP 2026 – NOW', 'Doctoral researcher', 'INAR, University of Helsinki, Finland',
    'New particle formation and secondary aerosol in the Indo-Gangetic Plain, continuing the COENHANCIN campaign at Sonipat. Supervisor: Dr. Pauli Paasonen.'],
  ['JUL 2024 – JUL 2026', 'MS (Research), Atmospheric Sciences', 'Centre for Atmospheric Sciences, IIT Delhi',
    'Operated the nitrate CI-APi-TOF at Sonipat with SMPS, NAIS, BAM and OPS: calibration, data pipeline and analysis. Thesis: "New Particle Formation Precursors in the Indo-Gangetic Plain".'],
  ['FEB 2025 – JUL 2026', 'VOC sampling and TD-GC-MS', 'With the Finnish Meteorological Institute',
    'Tenax-tube sampling at Sonipat, two weeks of training at FMI, and VOC sampling at the Hyytiälä forest station.'],
  ['19 – 29 NOV 2025', 'CAS–INAR Intensive Course', 'University of Helsinki',
    'Used ACTRIS data to compare long-term air quality trends in Barcelona with an air quality analysis for Paris.'],
  ['SEP – NOV 2025', 'Visiting researcher', 'ACTRIS Laboratory, INAR, University of Helsinki',
    'Two months of CI-APi-TOF training, including sulphuric acid and transmission calibration, ahead of the Sonipat deployment. Set up training for a multi-scheme chemical ionisation inlet (MION-CIMS) at the Hyytiälä SMEAR III station.'],
];

export const OUTREACH = [
  ['Teaching', 'Instrument tutorials at the Sonipat observatory',
    'Hands-on demonstrations for visiting students and researchers from IIT Delhi courses on aerosols, air pollution and air laboratory work: how SMPS, BAM, NAIS, OPS, DustTrak, ACSM and the nitrate CI-APi-TOF work, and how to run and clean them.'],
  ['Schools', 'Children for Change',
    'A hands-on session with school children, part of a science communication course on climate change and air pollution. Featured in the IIT Delhi newsletter.'],
  ['Campus', 'QS Sustainability data inventory',
    "Member of the CAS team that collected data for IIT Delhi's QS Sustainability reporting, visiting laboratories on the Hauz Khas and Sonipat campuses."],
  ['Community', 'CAScade 25 and the Hiking Club',
    "Organised the 2025 welcome programme for incoming PhD and Master's students at CAS. Student President of the IIT Delhi Hiking Club in 2025-26; led the Brahmatal trek in December 2025."],
  ['Leadership', 'NCC Under Officer',
    'NCC cadet from 2019 to 2022 and Under Officer from 2021: trained and led fellow cadets.'],
  ['Service', 'NSS volunteer',
    'Organised blood donation, plantation and cleanliness drives in Indore, 2017 to 2023.'],
];

export const PUBS = [
  ['Poster', 'Precursor vapours of new particle formation in the Indo-Gangetic Plain',
    'ACCC-FASN Science Conference 2026, Tampere University (30 Nov – 2 Dec) · Poster 20'],
  ['Talk', 'Sonipat CI-APi-TOF measurements', 'Seminar, INAR, University of Helsinki · 28 October 2026'],
  ['In prep.', <>Nitrate-CIMS measurements of H<sub>2</sub>SO<sub>4</sub>, HIO<sub>3</sub>, MSA and HOMs in the Indo-Gangetic Plain</>,
    'Journal article, based on the MS(R) thesis · results not yet public'],
  ['Thesis', "Master's thesis, Atmospheric Sciences", 'IIT Delhi, 2026 · link added when public'],
  ['Poster', 'VOC measurements', 'CAS Day 2025, IIT Delhi · February 2025'],
];

export const BEYOND = [
  { k: 'On foot', title: 'Hiking', sub: 'Student President, IIT Delhi Hiking Club (2025-26)' },
  { k: 'On two wheels', title: 'Biking', sub: 'Slow roads' },
  { k: 'On the map', title: 'Exploring', sub: 'India → Finland' },
];

export const GALLERY = [
  ['frozen-pond-at-a-himalayan-campsite', 'Frozen pond at a Himalayan campsite', 1098, 1100],
  ['snow-peaks-above-the-forest', 'Snow peaks above the forest', 1100, 776],
  ['ridges-fading-into-haze', 'Ridges fading into haze', 1100, 373],
  ['alpine-succulent-in-the-sun', 'Alpine succulent in the sun', 1100, 1099],
  ['pines-above-a-himalayan-river-valley', 'Pines above a Himalayan river valley', 851, 1400],
];

export const COLLABORATORS = [
  'Shahzad Gani, IIT Delhi (MS supervisor)',
  'Pauli Paasonen, University of Helsinki (PhD supervisor)',
  'Petri Clusius, University of Helsinki',
  'Nina Sarnela, University of Helsinki',
  'Roseline Thakur, University of Helsinki',
];

export const PRIVACY = [
  ['All rights reserved', 'Images and content here are © Ayush Chhari. No reuse without written permission.'],
  ['Faces and places', 'Photographs show me; my brother appears in the conference set, including its cover photo. Locations are kept general and image metadata is removed.'],
  ['Visits', 'Page visits may be counted with cookie-free analytics. No advertising or tracking cookies.'],
  ['Research', 'Only publicly available results are shown. Nothing unpublished or under review.'],
  ['Images', 'Gallery photographs carry a watermark; right-click and drag are disabled as a courtesy, not a guarantee. Campus photographs and logos belong to the University of Helsinki and IIT Delhi and are shown with credit; I will remove any on request.'],
];

// Instrument explainers. Same order as INSTRUMENT_ANIMATIONS and INSTRUMENT_FIGURES.
export const INSTRUMENTS = [
  ['Nitrate CI-APi-TOF', 'Vapours', 'Charges vapours chemically at atmospheric pressure and weighs them ion by ion.'],
  ['SMPS', 'Particle sizes', 'Sorts charged particles by size, then counts them.'],
  ['NAIS', 'Ions and clusters', 'Measures ions and the smallest neutral particles.'],
  ['DustTrak', 'Particle mass', 'Particles cross a laser. The scattered light gives their mass.'],
  ['Tenax tubes', 'VOC sampling', 'A pump draws air through a tube of porous beads. The VOCs stick.'],
  ['TD-GC-MS', 'VOC analysis', 'Heats the tube, separates the vapours and identifies them.'],
];

// "Why" explainers. Same order as SIGNIFICANCE_ANIMATIONS and WHY_FIGURES.
export const SIGNIFICANCE = [
  ['Aerosols seed clouds', 'No seeds, no cloud'],
  ['Rain or no rain', 'Droplet size'],
  ['Brighter clouds', 'Reflecting sunlight'],
  ['Energy budget', 'Warming vs cooling'],
  ['Where seeds come from', 'New particle formation'],
];

// Poster figures: [file key, short name, title, caption, plain explanation]
export const POSTER = [
  ["site", "Site", "Where the air is sampled", "Indo-Gangetic Plain site and surroundings.", "A measurement site in Delhi-NCR, inside a region where crop-residue burning, cities and industry all meet."],
  ["wind", "Wind", "Where it comes from", "Seasonal wind roses.", "Each petal shows the direction the wind blows from. Winter air mostly arrives from the west."],
  ["acids", "Acids", "The key vapours", "Sulfuric, iodic and methanesulfonic acid by season.", "Sulfuric and iodic acid follow the sun and rise by day. Methanesulfonic acid behaves differently."],
  ["smoke", "Smoke", "Biomass burning", "Nitroaromatics by season.", "Compounds linked to burning. They build up through the evening and night and fade in the afternoon sun."],
  ["organics", "Organics", "Oxidised organics", "HOM monomers by season.", "Large oxidised organic molecules, the building blocks that help new particles grow."],
  ["daynight", "Day/Night", "Sun or dark?", "Which vapours peak by day, which at night.", "Points to the right peak by day, points to the left peak at night."],
  ["compare", "Compare", "Against other sites", "Delhi-NCR next to published studies.", "Daytime values at this site set beside published measurements from places such as Hyytiälä, Beijing and Nanjing."],
  ["overview", "Overview", "Every ion at once", "Mass defect of all detected ions.", "Every dot is a detected molecule. Its size shows how strong the signal was."],
];
