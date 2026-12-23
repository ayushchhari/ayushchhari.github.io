"""Generates the Figma-importable UI design (one SVG frame per component + a full-page frame + tokens).

Run:  python design/build_figma_svgs.py
Import in Figma: drag the .svg files from design/figma onto a Figma page (each becomes an editable frame:
groups keep their names, text stays live text, colours are plain fills).
Palette is strictly royal blue, emerald green and white (tints/alpha of those three only).
"""
import json
import pathlib
import random
import textwrap
import xml.sax.saxutils as sx

HERE = pathlib.Path(__file__).parent
OUT = HERE / 'figma'
OUT.mkdir(exist_ok=True)

W = 1440
C = dict(
    r900='#081A5C', r800='#0C2480', r700='#1032A8', r600='#1E40D8', r400='#5B7CF0',
    e600='#059669', e500='#10B981', e400='#34D399', white='#FFFFFF',
)
FONT = "Space Grotesk, Inter, Arial, sans-serif"


def esc(s):
    return sx.escape(s)


def t(x, y, s, size=16, w=400, fill=C['white'], anchor='start', op=1, ls=0):
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{w}" fill="{fill}" '
            f'text-anchor="{anchor}" opacity="{op}" letter-spacing="{ls}">{esc(s)}</text>')


def para(x, y, s, chars, size=16, lh=1.55, **k):
    lines = textwrap.wrap(s, chars)
    return ''.join(t(x, y + i * size * lh, ln, size, **k) for i, ln in enumerate(lines)), len(lines) * size * lh


def rect(x, y, w, h, rx=0, fill='none', stroke=None, sw=1, op=1, sop=1, dash=None):
    st = f' stroke="{stroke}" stroke-width="{sw}" stroke-opacity="{sop}"' if stroke else ''
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" fill-opacity="{op}"{st}{d}/>'


def g(name, body, tx=0, ty=0):
    tr = f' transform="translate({tx} {ty})"' if tx or ty else ''
    return f'<g id="{sx.escape(name, {chr(34): "&quot;"})}"{tr}>{body}</g>'


def eyebrow(x, y, s):
    return t(x, y, s.upper(), 13, 600, C['e400'], ls=2.4)


def button(x, y, w, label, kind='primary', h=48):
    if kind == 'primary':
        return g(f'Button / {label}', rect(x, y, w, h, h / 2, C['e500']) + t(x + w / 2, y + h / 2 + 6, label, 16, 600, C['r900'], 'middle'))
    if kind == 'secondary':
        return g(f'Button / {label}', rect(x, y, w, h, h / 2, 'none', C['white'], 1.5, sop=.7) + t(x + w / 2, y + h / 2 + 6, label, 16, 600, C['white'], 'middle'))
    return g(f'Button / {label}', rect(x, y, w, h, h / 2, C['white'], op=.1) + t(x + w / 2, y + h / 2 + 6, label, 16, 500, C['white'], 'middle'))


def chip(x, y, s, style='solid'):
    w = 28 + len(s) * 8.2
    if style == 'solid':
        body = rect(x, y, w, 36, 18, C['white'], op=.1, stroke=C['white'], sop=.18) + t(x + 14, y + 23, s, 14, 500)
    else:
        body = rect(x, y, w, 36, 18, 'none', C['e400'], 1.2) + t(x + 14, y + 23, s, 14, 500, C['e400'])
    return g(f'Chip / {s}', body), w


def flow(x, y, maxx, items, style='solid'):
    out, cx, cy = '', x, y
    for s in items:
        w = 28 + len(s) * 8.2
        if cx + w > maxx:
            cx, cy = x, cy + 46
        c, w = chip(cx, cy, s, style)
        out += c
        cx += w + 10
    return out, cy + 36


def card(x, y, w, h, body='', outline=True):
    return rect(x, y, w, h, 20, C['white'], op=.06, stroke=C['e400'] if outline else C['white'], sw=1, sop=.55 if outline else .2) + body


ICONS = {
    'ion': '<circle cx="12" cy="24" r="5"/><circle cx="26" cy="13" r="4"/><circle cx="26" cy="35" r="4"/><path d="M16 22l7-7M16 26l7 7M34 10v28M34 24h10"/>',
    'smps': '<rect x="6" y="8" width="30" height="32" rx="6"/><path d="M6 24h24M36 24h8"/><circle cx="14" cy="16" r="2"/><circle cx="24" cy="32" r="3"/>',
    'nais': '<path d="M6 12h36M6 36h36"/><path d="M14 18l6 6-6 6M28 18l6 6-6 6"/><path d="M10 6v4M8 8h4"/>',
    'dust': '<path d="M24 4v40"/><circle cx="12" cy="16" r="2.5"/><circle cx="34" cy="30" r="3.5"/><circle cx="14" cy="36" r="2"/><path d="M24 24l16 10"/>',
    'tenax': '<rect x="3" y="15" width="42" height="18" rx="9"/><circle cx="15" cy="24" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="33" cy="24" r="3"/>',
    'gcms': '<path d="M4 38c5-22 9-22 11 0s6 22 11 0 8-22 10-8"/><path d="M4 42h40"/>',
}


def icon(x, y, key, color=C['white'], s=.8):
    return (f'<g transform="translate({x} {y}) scale({s})" fill="none" stroke="{color}" stroke-width="2.4" '
            f'stroke-linecap="round" stroke-linejoin="round">{ICONS[key]}</g>')


def stars(h, seed, n):
    rnd = random.Random(seed)
    out = ''
    for _ in range(n):
        x, y, r = rnd.uniform(0, W), rnd.uniform(0, h), rnd.choice([.6, .8, 1, 1.3, 1.7])
        col = rnd.choice([C['white']] * 6 + [C['e400'], C['r400']])
        out += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{col}" fill-opacity="{rnd.uniform(.25, .9):.2f}"/>'
    return g('Stars', out)


DEFS = f'''<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['r900']}"/><stop offset="1" stop-color="{C['r800']}"/></linearGradient>
<radialGradient id="ocean" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="{C['r400']}"/><stop offset=".45" stop-color="{C['r600']}"/><stop offset="1" stop-color="{C['r800']}"/></radialGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="{C['e500']}" stop-opacity=".28"/><stop offset="1" stop-color="{C['e500']}" stop-opacity="0"/></radialGradient>
<linearGradient id="land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['e400']}"/><stop offset="1" stop-color="{C['e600']}"/></linearGradient>
<radialGradient id="shade" cx=".25" cy=".25" r="1"><stop offset=".45" stop-color="{C['r900']}" stop-opacity="0"/><stop offset="1" stop-color="{C['r900']}" stop-opacity=".7"/></radialGradient>
<linearGradient id="wave1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['e400']}"/><stop offset="1" stop-color="{C['e600']}"/></linearGradient>
<linearGradient id="wave2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['r600']}"/><stop offset="1" stop-color="{C['r900']}"/></linearGradient>
<linearGradient id="portrait" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['r600']}"/><stop offset="1" stop-color="{C['r800']}"/></linearGradient>
</defs>'''


def frame_svg(name, h, body, seed=1, bg=True):
    inner = ''
    if bg:
        inner = rect(0, 0, W, h, 0, 'url(#bg)') + stars(h, seed, int(h / 6))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" viewBox="0 0 {W} {h}">'
            f'<title>{esc(name)}</title>{DEFS}<g id="{esc(name)}">{inner}{body}</g></svg>')


# ---------------------------------------------------------------- components (each returns (height, body))

def c_nav():
    links = ['About', 'Why', 'Path', 'Outreach', 'Research', 'Beyond', 'People', 'Connect', 'Privacy']
    x, out = 380, ''
    for i, l in enumerate(links):
        out += t(x, 54, l, 15, 500 if i else 600, C['white'], op=1 if i == 0 else .75)
        x += len(l) * 8.6 + 28
    body = (t(120, 56, 'AC', 30, 700) + f'<circle cx="172" cy="46" r="5" fill="{C["e500"]}"/>' + out
            + button(1140, 32, 180, 'Download CV', 'primary', 44)
            + rect(0, 87, W, 1, 0, C['white'], op=.12))
    return 88, g('Nav', body)


def earth(cx, cy, r, uid):
    s = r / 330
    land = ('<path d="M40,-200 C110,-210 190,-150 215,-70 C235,0 200,70 160,120 C130,160 90,150 70,100 C50,40 10,10 0,-60 C-5,-120 0,-190 40,-200Z"/>'
            '<path d="M-90,40 C-40,20 30,40 60,90 C90,150 50,230 0,270 C-40,250 -60,190 -80,140 C-100,100 -120,60 -90,40Z"/>'
            '<path d="M-260,-120 C-200,-210 -100,-230 -40,-200 C-60,-150 -110,-120 -120,-60 C-170,-40 -230,-40 -260,-120Z"/>'
            '<path d="M150,-250 C240,-210 300,-120 320,-30 C260,-60 200,-110 150,-250Z"/>')
    clouds = ''.join(f'<ellipse cx="{a}" cy="{b}" rx="{c}" ry="{d}" fill="{C["white"]}" fill-opacity=".35"/>'
                     for a, b, c, d in [(-30, -90, 70, 12), (120, 40, 80, 11), (-110, 160, 60, 10), (180, -170, 50, 9), (20, 230, 70, 10)])
    body = (f'<circle cx="{cx}" cy="{cy}" r="{r * 1.28:.0f}" fill="url(#glow)"/>'
            f'<clipPath id="{uid}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#ocean)"/>'
            f'<g clip-path="url(#{uid})"><g transform="translate({cx} {cy}) scale({s:.4f})"><g fill="url(#land)">{land}</g>{clouds}</g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#shade)"/></g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{C["white"]}" stroke-opacity=".55" stroke-width="3"/>')
    return g('Earth illustration', body)


def c_hero():
    h = 820
    rows = [('Research', 'New particle formation'), ('Beyond research', 'Hike · bike · explore'),
            ('Teaching & outreach', 'Tutorials, schools, students'), ('Connect', 'Find me elsewhere')]
    card_body = t(980, 520, 'Start exploring', 24, 700, anchor='middle')
    for i, (a, b) in enumerate(rows):
        y = 552 + i * 56
        card_body += g(f'Field / {a}', rect(760, y, 440, 44, 10, C['white']) + t(778, y + 28, a, 15, 600, C['r900'])
                       + t(1160, y + 28, '›', 20, 600, C['e600'], 'middle') + t(1080, y + 28, b, 12, 400, C['r700'], 'middle', .8))
    body = (earth(150, 430, 340, 'eclip')
            + g('Hero text', g('Draft chip', rect(740, 104, 250, 34, 17, 'none', C['e400'], 1.2)
                                                       + t(865, 126, 'DRAFT · PRIVATE PREVIEW', 12, 600, C['e400'], 'middle', ls=1.6))
                + t(740, 220, 'Ayush', 84, 700) + t(740, 304, 'Chhari', 84, 700, C['e400'])
                + para(740, 352, 'Atmospheric scientist. I study how new particles form in the air, from Delhi to Helsinki.', 52, 19, fill=C['white'], op=.8)[0])
            + g('Explore card', rect(720, 470, 520, 330, 24, C['white'], op=.08, stroke=C['white'], sop=.25) + card_body
                + button(760, 744 + 0, 440, 'See my research', 'primary')))
    return h, g('Hero', body)


def c_stats():
    h = 460
    stats = [(220, 80, '2', 'institutions'), (610, 40, '2', 'countries'), (1000, 100, '6+', 'months of CI-APi-TOF operation')]
    top = ''
    for x, y, n, lab in stats:
        top += g(f'Stat / {lab}', f'<circle cx="{x}" cy="{y}" r="6" fill="{C["white"]}"/>' + rect(x - .5, y, 1, 260 - y + 40, 0, C['white'], op=.35)
                 + t(x + 18, y + 8, n, 48, 700) + t(x + 18, y + 36, lab, 15, 400, C['white'], op=.75))
    waves = (f'<path d="M0,330 C260,270 520,380 820,330 S1220,270 1440,340 L1440,{h} L0,{h}Z" fill="url(#wave1)"/>'
             f'<path d="M0,400 C300,350 560,430 860,390 S1240,350 1440,410 L1440,{h} L0,{h}Z" fill="url(#wave2)"/>')
    return h, g('Stats band', top + g('Horizon (Indo-Gangetic Plain)', waves))


def c_about():
    h = 640
    left = (rect(120, 60, 420, 520, 28, 'url(#portrait)', C['e400'], 1.5)
            + f'<circle cx="330" cy="260" r="80" fill="{C["white"]}" fill-opacity=".22"/>'
            + f'<path d="M170,580 C170,430 250,380 330,380 C410,380 490,430 490,580Z" fill="{C["white"]}" fill-opacity=".22"/>'
            + t(330, 560, 'portrait.webp · 720 × 900', 12, 500, anchor='middle', op=.6))
    p1, h1 = para(600, 160, 'I study how the air makes its own particles. I am a doctoral researcher at INAR, University of Helsinki, working on new particle formation and secondary aerosol in the Indo-Gangetic Plain.', 58, 20, fill=C['white'])
    p2, h2 = para(600, 160 + h1 + 14, 'At Sonipat, Haryana, I set up and ran a nitrate CI-APi-TOF mass spectrometer for more than six months, alongside SMPS, NAIS, BAM and OPS instruments, and I am responsible for its calibration, data processing and analysis.', 70, 16, op=.72)
    sk, y2 = flow(600, 160 + h1 + 14 + h2 + 18, 1320, ['Aerosol science', 'Atmospheric chemistry', 'CI-APi-TOF mass spectrometry', 'TD-GC-MS', 'VOC characterisation', 'Instrumentation', 'Python'])
    gl, _ = flow(600, y2 + 22, 1320, ['NPF', 'HOM', 'CI-APi-TOF', 'Condensation sink'], 'outline')
    body = left + eyebrow(600, 90, 'About') + t(600, 134, 'Who I am', 44, 700) + p1 + p2 + g('Skills', sk) + g('Glossary tooltips', gl)
    return h, g('About', body)


def c_timeline():
    items = [('SEP 2026 – NOW', 'Doctoral researcher', 'INAR, University of Helsinki, Finland', 'New particle formation and secondary aerosol in the Indo-Gangetic Plain, continuing the COENHANCIN campaign at Sonipat.'),
             ('JUL 2024 – JUL 2026', 'MS (Research), Atmospheric Sciences', 'Centre for Atmospheric Sciences, IIT Delhi', 'Operated the nitrate CI-APi-TOF at Sonipat with SMPS, NAIS, BAM and OPS: calibration, data pipeline and analysis.'),
             ('FEB 2025 – JUL 2026', 'VOC sampling and TD-GC-MS', 'With the Finnish Meteorological Institute', 'Tenax-tube sampling at Sonipat, two weeks of training at FMI, and VOC sampling at the Hyytiälä forest station.'),
             ('19 – 29 NOV 2025', 'CAS–INAR Intensive Course', 'University of Helsinki', 'Used ACTRIS data to compare long-term air quality trends in Barcelona with an air quality analysis for Paris.'),
             ('SEP – NOV 2025', 'Visiting researcher', 'ACTRIS Laboratory, INAR, University of Helsinki', 'Two months of CI-APi-TOF training, including sulphuric acid and transmission calibration.')]
    body = eyebrow(120, 90, 'Path') + t(120, 134, 'Where I have worked', 44, 700)
    body += rect(279.5, 190, 1, 5 * 150 - 30, 0, C['e400'], op=.5)
    for i, (when, title, org, text) in enumerate(items):
        y = 180 + i * 150
        pr, _ = para(330, y + 92, text, 92, 15, op=.75)
        body += g(f'Timeline item / {title}', f'<circle cx="280" cy="{y + 36}" r="9" fill="{C["e500"]}" stroke="{C["r900"]}" stroke-width="4"/>'
                  + t(250, y + 41, when, 13, 600, C['e400'], 'end', ls=1)
                  + card(330, y, 960, 124, t(356, y + 40, title, 22, 700) + t(356, y + 64, org, 14, 500, C['e400']) + pr.replace(f'x="330"', 'x="356"'), True))
    return 5 * 150 + 220, g('Timeline', body)


def c_explainer():
    h = 800
    names = [('Nitrate CI-APi-TOF', 'Vapours', 'ion'), ('SMPS', 'Particle sizes', 'smps'), ('NAIS', 'Ions and clusters', 'nais'),
             ('DustTrak', 'Particle mass', 'dust'), ('Tenax tubes', 'VOC sampling', 'tenax'), ('TD-GC-MS', 'VOC analysis', 'gcms')]
    btns = ''
    for i, (n, s, k) in enumerate(names):
        x, act = 120 + i * 216, i == 0
        btns += g(f'Icon button / {n}' + (' (active)' if act else ''),
                  rect(x, 200, 204, 112, 18, C['e500'] if act else C['white'], op=.16 if act else .07, stroke=C['e400'] if act else C['white'], sop=1 if act else .2, sw=1.5)
                  + icon(x + 18, 214, k, C['e400'] if act else C['white']) + t(x + 18, 280, n, 15, 700) + t(x + 18, 300, s, 12, 400, op=.65))
    canvas = (rect(150, 400, 1140, 290, 14, C['r900'], C['e400'], 1, dash='6 6')
              + ''.join(f'<circle cx="{300 + i * 130}" cy="{540 + (i % 3 - 1) * 55}" r="{9 + (i % 4) * 3}" fill="{C["e400"] if i % 2 else C["white"]}" fill-opacity=".85"/>' for i in range(8))
              + f'<path d="M300,540 C400,470 520,610 650,540 S900,470 1160,540" fill="none" stroke="{C["e400"]}" stroke-width="2" stroke-dasharray="3 6"/>'
              + t(720, 680, 'canvas animation area (drawn by app.js)', 12, 500, anchor='middle', op=.5))
    panel = (card(120, 340, 1200, 440, '')
             + t(150, 384, 'Nitrate CI-APi-TOF', 22, 700) + button(1050, 356, 110, 'Pause', 'ghost', 40) + button(1176, 356, 110, 'Close', 'ghost', 40)
             + canvas + t(150, 716, 'Step caption: reagent ions charge the sample vapours at atmospheric pressure.', 15, 400, op=.8)
             + ''.join(f'<circle cx="{156 + i * 22}" cy="745" r="{6 if i == 1 else 4.5}" fill="{C["e500"] if i == 1 else C["white"]}" fill-opacity="{1 if i == 1 else .4}"/>' for i in range(5))
             + t(1290, 750, 'Sources: cited literature', 12, 400, anchor='end', op=.55))
    body = (eyebrow(120, 90, 'How I measure') + t(120, 134, 'Tap an instrument to see how it works', 40, 700)
            + g('Icon button bar', btns) + g('Animated panel', panel))
    return h, g('Instrument explainer (also used for "Why I chase specks" with 5 buttons)', body)


def c_outreach():
    items = [('Teaching', 'Instrument tutorials at the Sonipat observatory', 'Hands-on demonstrations for visiting students and researchers: how SMPS, BAM, NAIS, OPS, DustTrak, ACSM and the nitrate CI-APi-TOF work.'),
             ('Schools', 'Children for Change', 'A hands-on session with school children, part of a science communication course on climate change and air pollution.'),
             ('Campus', 'QS Sustainability data inventory', "Member of the CAS team that collected data for IIT Delhi's QS Sustainability reporting."),
             ('Community', 'CAScade 25 and the Hiking Club', "Organised the 2025 welcome programme for incoming PhD and Master's students at CAS. Student President of the IIT Delhi Hiking Club.")]
    body = eyebrow(120, 90, 'Teaching & outreach') + t(120, 134, 'Sharing the measurements', 44, 700)
    body += t(120, 172, 'Aerosol science only helps people if it is understood. This is how I try to share it.', 17, 400, op=.75)
    for i, (k, title, text) in enumerate(items):
        x, y = 120 + (i % 2) * 610, 214 + (i // 2) * 240
        pr, _ = para(x + 28, y + 108, text, 62, 15, op=.75)
        body += g(f'Card / {title}', card(x, y, 590, 210, eyebrow(x + 28, y + 40, k) + t(x + 28, y + 76, title, 21, 700) + pr))
    return 740, g('Outreach cards', body)


def c_research():
    tabs = ['Site', 'Wind', 'Acids', 'Smoke', 'Organics', 'Day/Night', 'Compare', 'Overview']
    tb, x = '', 120
    for i, s in enumerate(tabs):
        w = 40 + len(s) * 9
        tb += g(f'Tab / {s}' + (' (active)' if i == 0 else ''),
                rect(x, 220, w, 42, 21, C['e500'] if i == 0 else C['white'], op=1 if i == 0 else .08, stroke=None if i == 0 else C['white'], sop=.2)
                + t(x + w / 2, 247, s, 15, 600, C['r900'] if i == 0 else C['white'], 'middle'))
        x += w + 10
    stage = (rect(120, 292, 680, 440, 22, 'url(#portrait)', C['e400'], 1.2) + t(460, 520, 'poster-site.webp (figure)', 14, 500, anchor='middle', op=.6)
             + eyebrow(850, 340, 'Figure 1 · Site') + t(850, 388, 'Where the air is sampled', 34, 700)
             + para(850, 430, 'Caption text for the selected poster figure appears here and changes with each tab.', 40, 17, op=.78)[0]
             + button(850, 640, 190, 'Open full figure', 'secondary', 44))
    body = eyebrow(120, 90, 'Research') + t(120, 134, 'From the poster', 44, 700) \
        + t(120, 172, 'New particle formation in the Indo-Gangetic Plain, measured with nitrate CI-APi-TOF.', 17, 400, op=.75) + g('Tabs', tb) + g('Stage', stage)
    return 780, g('Research tabs and stage', body)


def c_pubs():
    items = [('Poster', 'Precursor vapours of new particle formation in the Indo-Gangetic Plain', 'ACCC-FASN Science Conference 2026, Tampere University · Poster 20'),
             ('Talk', 'Sonipat CI-APi-TOF measurements', 'Seminar, INAR, University of Helsinki · 28 October 2026'),
             ('In prep.', 'Nitrate-CIMS measurements of H2SO4, HIO3, MSA and HOMs in the Indo-Gangetic Plain', 'Journal article, based on the MS(R) thesis · results not yet public'),
             ('Thesis', "Master's thesis, Atmospheric Sciences", 'IIT Delhi, 2026 · link added when public'),
             ('Poster', 'VOC measurements', 'CAS Day 2025, IIT Delhi · February 2025')]
    body = eyebrow(120, 90, 'Presented') + t(120, 134, 'Posters and thesis', 44, 700)
    for i, (tag, title, meta) in enumerate(items):
        y = 180 + i * 104
        body += g(f'Publication row / {tag}', card(120, y, 1200, 88, '', False)
                  + rect(146, y + 28, 92, 32, 16, C['e500']) + t(192, y + 50, tag, 13, 700, C['r900'], 'middle')
                  + t(270, y + 40, title if len(title) < 82 else title[:80] + '…', 19, 600) + t(270, y + 66, meta, 14, 400, op=.65))
    return 740, g('Publications list', body)


def c_gallery():
    caps = ['Frozen pond at a Himalayan campsite', 'Snow peaks above the forest', 'Ridges fading into haze', 'Alpine succulent in the sun', 'Pines above a Himalayan river valley']
    body = eyebrow(120, 90, 'Beyond research') + t(120, 134, 'Where I go to think', 44, 700)
    for i, c in enumerate(['On foot · Hiking', 'On two wheels · Biking', 'On the map · Exploring']):
        body += g(f'Tile / {c}', card(120 + i * 410, 170, 380, 96, eyebrow(146 + i * 410, 208, c.split(' · ')[0]) + t(146 + i * 410, 244, c.split(' · ')[1], 22, 700)))
    for i, c in enumerate(caps):
        cols = 3 if i < 3 else 2
        w = 380 if i < 3 else 585
        x = 120 + (i % 3 if i < 3 else i - 3) * ((w + 30))
        y = 310 if i < 3 else 650
        body += g(f'Gallery photo / {c}', rect(x, y, w, 260, 18, 'url(#portrait)', C['white'], 1, sop=.2) + t(x + w / 2, y + 136, 'watermarked photo', 13, 500, anchor='middle', op=.5)
                  + t(x + 4, y + 284, c, 14, 500, op=.8))
    body += g('Lock card', card(120, 960, 1200, 76, t(150, 1004, '🔒  More photos: photos with other people are private. Message me on Instagram to ask.', 16, 500), True))
    return 1100, g('Beyond research and gallery', body)


def c_network():
    body = eyebrow(120, 90, 'People') + t(120, 134, 'Who I collaborate with', 44, 700)
    body += rect(120, 170, 1200, 480, 24, C['r900'], C['e400'], 1, sop=.6)
    pts = {'Ayush Chhari': (720, 410, 38, C['e500']), 'Shahzad Gani': (360, 300, 24, C['white']), 'Pauli Paasonen': (1060, 280, 26, C['white']),
           'Petri Clusius': (930, 540, 20, C['r400']), 'Nina Sarnela': (500, 560, 20, C['r400']), 'Roseline Thakur': (760, 235, 18, C['r400'])}
    lines = ''.join(f'<line x1="720" y1="410" x2="{x}" y2="{y}" stroke="{C["white"]}" stroke-opacity=".3"/>' for n, (x, y, r, c) in pts.items() if n != 'Ayush Chhari')
    nodes = ''.join(g(f'Node / {n}', f'<circle cx="{x}" cy="{y}" r="{r + 10}" fill="{c}" fill-opacity=".18"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
                      + t(x, y + r + 24, n, 14 if n != 'Ayush Chhari' else 16, 600, anchor='middle')) for n, (x, y, r, c) in pts.items())
    zoom = ''.join(g(f'Zoom {s}', rect(1250, 190 + i * 46, 40, 40, 10, C['white'], op=.12) + t(1270, 217 + i * 46, s, 22, 600, anchor='middle')) for i, s in enumerate(['+', '−']))
    body += g('Network canvas', lines + nodes + zoom)
    body += t(120, 690, 'Drag to rotate, scroll or pinch to zoom, tap a name to open their public institutional page.', 14, 400, op=.65)
    return 740, g('Collaborator network', body)


def c_connect():
    links = ['CV', 'ORCID', 'LinkedIn', 'GitHub', 'Instagram', 'Helsinki profile', 'IIT Delhi · CAS']
    body = eyebrow(120, 90, 'Connect') + t(120, 134, 'Elsewhere', 44, 700)
    x, y = 120, 180
    for l in links:
        w = 90 + len(l) * 9
        if x + w > 1320:
            x, y = 120, y + 76
        body += g(f'Link chip / {l}', rect(x, y, w, 56, 28, C['white'], op=.08, stroke=C['white'], sop=.25)
                  + f'<circle cx="{x + 30}" cy="{y + 28}" r="14" fill="{C["e500"]}"/>' + t(x + 30, y + 34, l[0], 15, 700, C['r900'], 'middle') + t(x + 56, y + 34, l, 16, 600))
        x += w + 14
    body += t(120, y + 120, 'The best way to reach me is LinkedIn or my University of Helsinki research portal profile.', 15, 400, op=.7)
    return 380, g('Connect links', body)


def c_footer():
    items = [('All rights reserved', 'Images and content here are © Ayush Chhari. No reuse without written permission.'),
             ('Faces and places', 'Only my own face appears publicly. Locations are kept general and image metadata is removed.'),
             ('Research', 'Only publicly available results are shown. Nothing unpublished or under review.'),
             ('Images', 'Gallery photographs carry a watermark; campus photographs and logos belong to their owners and are shown with credit.')]
    body = eyebrow(120, 90, 'Privacy & copyright') + t(120, 134, 'Ground rules', 40, 700)
    for i, (h, p) in enumerate(items):
        x, y = 120 + (i % 2) * 610, 176 + (i // 2) * 130
        body += g(f'Privacy / {h}', t(x, y + 20, h, 18, 700, C['e400']) + para(x, y + 48, p, 66, 15, op=.75)[0])
    body += rect(120, 450, 1200, 1, 0, C['white'], op=.15)
    body += g('Affiliations', t(120, 496, 'AFFILIATIONS', 12, 600, C['e400'], ls=2) + rect(260, 470, 150, 44, 10, C['white'], op=.9) + t(335, 498, 'INAR · UH', 13, 700, C['r900'], 'middle')
              + rect(430, 470, 150, 44, 10, C['white'], op=.9) + t(505, 498, 'IIT Delhi · CAS', 13, 700, C['r900'], 'middle'))
    body += t(720, 570, '© Ayush Chhari · All rights reserved · Last updated 13 December 2026', 13, 400, anchor='middle', op=.55)
    return 610, g('Footer and privacy', body)


def c_system():
    h = 1000
    body = eyebrow(120, 90, 'Design system') + t(120, 134, 'Royal blue · Emerald · White', 44, 700)
    sw = [('royal-900', C['r900']), ('royal-800', C['r800']), ('royal-700', C['r700']), ('royal-600', C['r600']), ('royal-400', C['r400']),
          ('emerald-600', C['e600']), ('emerald-500', C['e500']), ('emerald-400', C['e400']), ('white', C['white'])]
    for i, (n, c) in enumerate(sw):
        x = 120 + i * 134
        body += g(f'Swatch / {n}', rect(x, 180, 120, 96, 16, c, C['white'], 1, sop=.25) + t(x, 304, n, 13, 600) + t(x, 322, c, 12, 400, op=.6))
    for i, (n, a) in enumerate([('white 8%', .08), ('white 16%', .16), ('white 25%', .25), ('white 60%', .6)]):
        x = 120 + i * 134
        body += g(f'Alpha / {n}', rect(x, 350, 120, 56, 12, C['white'], op=a, stroke=C['white'], sop=.3) + t(x, 430, n, 12, 500, op=.7))
    body += t(120, 490, 'Type', 20, 700, C['e400'])
    for i, (lab, sz, wt) in enumerate([('H1 · Space Grotesk 84/700', 44, 700), ('H2 · 44/700', 34, 700), ('H3 · 22/700', 22, 700), ('Body · Inter 16/400', 16, 400), ('EYEBROW · 13/600 · +2.4', 13, 600)]):
        body += t(120, 540 + i * 44, lab, sz, wt, C['e400'] if 'EYEBROW' in lab else C['white'], ls=2.4 if 'EYEBROW' in lab else 0)
    body += t(720, 490, 'Controls', 20, 700, C['e400'])
    body += button(720, 520, 190, 'Primary', 'primary') + button(930, 520, 190, 'Secondary', 'secondary') + button(1140, 520, 180, 'Ghost', 'ghost')
    c1, _ = chip(720, 600, 'Chip'); c2, _ = chip(810, 600, 'Chip outline', 'outline')
    body += c1 + c2 + rect(720, 660, 360, 44, 10, C['white']) + t(738, 688, 'Input / field text', 15, 500, C['r900'])
    body += rect(1100, 660, 220, 44, 10, C['white'], op=.08, stroke=C['e400'], sop=.8) + t(1118, 688, 'Focus ring', 14, 500, C['e400'])
    body += card(720, 740, 600, 150, eyebrow(748, 780, 'Card') + t(748, 816, 'Outlined emerald card', 21, 700) + t(748, 846, 'White 6% fill · emerald 55% 1px stroke · radius 20', 14, 400, op=.7))
    body += t(120, 800, 'Radius: 10 inputs · 20 cards · full pills', 14, 500, op=.75) + t(120, 826, 'Grid: 1440 canvas, 120 gutters, 1200 content', 14, 500, op=.75)
    body += t(120, 852, 'Text on emerald uses royal-900 (white on emerald fails contrast).', 14, 500, op=.75)
    return h, g('Design system', body)


COMPONENTS = [('00-design-system', c_system), ('01-nav', c_nav), ('02-hero-earth', c_hero), ('03-stats-horizon', c_stats), ('04-about', c_about),
              ('05-timeline', c_timeline), ('06-instrument-explainer', c_explainer), ('07-outreach-cards', c_outreach), ('08-research-tabs', c_research),
              ('09-publications', c_pubs), ('10-beyond-gallery', c_gallery), ('11-collaborator-network', c_network), ('12-connect', c_connect),
              ('13-footer-privacy', c_footer)]

page, y = '', 0
for i, (name, fn) in enumerate(COMPONENTS):
    h, body = fn()
    (OUT / f'{name}.svg').write_text(frame_svg(name, h, body, seed=i + 3), encoding='utf-8')
    if i:
        page += g(f'Section / {name}', rect(0, y, W, h, 0, 'url(#bg)') + g('stars', stars(h, i + 3, int(h / 6)), 0, y).replace('id="stars"', 'id="stars-bg"') + g(name, body, 0, y))
        y += h
(OUT / '99-full-page-desktop.svg').write_text(frame_svg('99-full-page-desktop', y, page, bg=False), encoding='utf-8')

tokens = {'color': {k: v for k, v in C.items()}, 'font': {'display': 'Space Grotesk', 'body': 'Inter'},
          'radius': {'input': 10, 'card': 20, 'pill': 999}, 'grid': {'canvas': 1440, 'gutter': 120, 'content': 1200}}
(HERE / 'tokens.json').write_text(json.dumps(tokens, indent=2), encoding='utf-8')
css = ':root{\n' + ''.join(f'  --{k}: {v};\n' for k, v in {**{('c-' + a): b for a, b in C.items()}}.items()) + '}\n'
(HERE / 'tokens.css').write_text(css, encoding='utf-8')
print('frames:', len(COMPONENTS) + 1, 'full page height:', y)
