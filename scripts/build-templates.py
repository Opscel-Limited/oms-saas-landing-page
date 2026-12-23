"""Builds the free fillable PDF templates in public/templates/.

Run: python3 scripts/build-templates.py   (needs reportlab)

The layouts are Opscel's own. They are not copies of the model certificates
printed in the British Standards, which are BSI copyright.
"""
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

W, H = A4
M = 42
CW = W - 2 * M
INK, MUTED, LINE, FILL, BLUE = (HexColor(c) for c in ('#171717', '#595959', '#cfcfcf', '#f6f7fb', '#304fff'))


class Doc:
    def __init__(self, slug, title, standard):
        self.c = canvas.Canvas(f'public/templates/{slug}.pdf', pagesize=A4, invariant=1)
        self.c.setTitle(f'{title} template')
        self.c.setAuthor('Opscel')
        self.c.setSubject(standard)
        self.title, self.standard, self.n, self.page = title, standard, 0, 1
        self.header()

    def header(self):
        c = self.c
        c.setFillColor(INK)
        c.setFont('Helvetica-Bold', 15)
        c.drawString(M, H - 50, self.title)
        c.setFont('Helvetica', 9)
        c.setFillColor(MUTED)
        c.drawString(M, H - 64, self.standard)
        c.drawRightString(W - M, 26, f'Page {self.page}')
        c.drawString(M, 26, 'Free template from opscel.com/templates. Check it against the current standard before use.')
        c.setStrokeColor(BLUE)
        c.setLineWidth(1.5)
        c.line(M, H - 72, W - M, H - 72)
        self.y = H - 88

    def need(self, h):
        if self.y - h < 44:
            self.c.showPage()
            self.page += 1
            self.header()

    def field(self, label, x, y, w, h, multi=False):
        self.n += 1
        self.c.acroForm.textfield(
            name=f'f{self.n}', tooltip=label, x=x, y=y, width=w, height=h, fontSize=9, borderWidth=0.5,
            borderColor=LINE, fillColor=FILL, textColor=INK, forceBorder=True, maxlen=2000,
            fieldFlags='multiline' if multi else '')

    def section(self, text, keep=60):
        self.y -= 5
        self.need(keep)
        self.c.setFillColor(INK)
        self.c.setFont('Helvetica-Bold', 11)
        self.c.drawString(M, self.y - 8, text)
        self.y -= 18

    def row(self, labels, h=17, multi=False):
        self.need(h + 18)
        w = (CW - 10 * (len(labels) - 1)) / len(labels)
        for i, label in enumerate(labels):
            x = M + i * (w + 10)
            self.c.setFont('Helvetica', 8)
            self.c.setFillColor(MUTED)
            self.c.drawString(x, self.y - 6, label)
            self.field(label, x, self.y - 10 - h, w, h, multi)
        self.y -= h + 17

    def checks(self, items):
        rw = 62
        for item in items:
            lines = simpleSplit(item, 'Helvetica', 9, CW - rw - 14)
            h = max(20, 11 * len(lines) + 8)
            self.need(h)
            c = self.c
            c.setStrokeColor(LINE)
            c.setLineWidth(0.5)
            c.line(M, self.y - h, W - M, self.y - h)
            c.setFillColor(INK)
            c.setFont('Helvetica', 9)
            ty = self.y - (h - 11 * len(lines)) / 2 - 8.5
            for line in lines:
                c.drawString(M, ty, line)
                ty -= 11
            self.n += 1
            c.acroForm.choice(
                name=f'f{self.n}', tooltip=item, value=' ', options=[' ', 'Pass', 'Fail', 'N/A'],
                x=W - M - rw, y=self.y - h + 3, width=rw, height=14, fontSize=8.5, borderWidth=0.5,
                borderColor=LINE, fillColor=FILL, textColor=INK, forceBorder=True, fieldFlags='combo')
            self.y -= h
        self.y -= 10

    def text(self, s):
        lines = simpleSplit(s, 'Helvetica', 9, CW)
        self.need(12 * len(lines) + 6)
        self.c.setFont('Helvetica', 9)
        self.c.setFillColor(INK)
        for line in lines:
            self.c.drawString(M, self.y - 8, line)
            self.y -= 12
        self.y -= 6

    def parties(self):
        self.section('Servicing company', 110)
        self.row(['Company name', 'Phone or email'])
        self.row(['Address', 'Certification body and number (if any)'])
        self.section('Customer and site', 110)
        self.row(['Customer', 'Site name'])
        self.row(['Site address and postcode', 'Certificate number'])

    def sign(self, words):
        self.section('Declaration', 150)
        self.text(words)
        self.row(['Engineer name', 'Position', 'Date'])
        self.row(['Engineer signature', 'Customer name and signature (optional)'], h=34)
        self.c.save()


d = Doc('aov-smoke-control-service-certificate', 'Smoke Control (AOV) Service Certificate', 'For inspection and servicing to BS 7346-8:2013')
d.parties()
d.section('System')
d.row(['Control panel (make, model, location)', 'Type of visit (six-monthly, annual, other)'])
d.row(['Extent of the system covered by this certificate'], h=36, multi=True)
d.section('Inspection and test')
d.checks([
    'Control panel and fire service switches: normal indication, no faults showing',
    'Automatic operation: activated from its detection or the fire alarm and operated as designed',
    'Vents (AOVs) open fully on activation and close fully on reset',
    'Vents and actuators clear of obstruction, damage, corrosion and excessive wear',
    'Manual controls and fire service override operate correctly',
    'Mains supply removed: system transfers to its secondary supply and operates on it',
    'Standby batteries tested, dated and within service life; charger output checked',
    'Fault monitoring checked, where practicable by simulating faults',
    'Smoke shaft dampers and extract fans operate correctly (where fitted)',
    'Interfaces with other building systems operate as designed (where fitted)',
    'Work carried out and faults found entered in the system logbook',
])
d.section('Power supply readings')
d.row(['Charger voltage (V)', 'Charger current (A)', 'Quiescent current (A)', 'Alarm load (A)'])
d.row(['Battery type and size', 'Battery date'])
d.section('Result', 200)
d.row(['Overall result', 'Next service due'])
d.row(['Faults found and action needed'], h=48, multi=True)
d.row(['Variations from BS 7346-8:2013'], h=34, multi=True)
d.sign('I confirm that the smoke control system described above has been inspected and serviced in line with the recommendations of '
       'BS 7346-8:2013, except for any variations listed. My liability is limited to the system described above.')

d = Doc('fire-alarm-service-certificate', 'Fire Alarm Inspection and Servicing Certificate', 'For non-domestic systems serviced to BS 5839-1:2025')
d.parties()
d.section('System')
d.row(['Control panel (make, model, location)', 'System category (L1 to L5, M, P1, P2)'])
d.row(['Extent of the system covered', 'Date of previous service'])
d.row(['Automatic detectors on system', 'Devices tested this visit', 'ARC name and reference'])
d.section('Checked at every visit')
d.checks([
    'Logbook examined and any outstanding actions dealt with',
    'Site checked for changes in layout, use or decoration that affect the system',
    'Detectors and call points tested, and the panel responded correctly',
    'Sounders and visual alarm devices operate correctly',
    'Panel controls, indicators and fault indications operate correctly',
    'Panel clock checked and adjusted',
    'Standby batteries and charger checked; system operates with the mains removed',
    'Every signal type sent to the ARC and confirmed as received',
    'Interfaces and cause and effect operate as designed (where fitted)',
    'Areas affected by any disablement reported to the premises, and disablements removed',
])
d.section('Added at the 12-monthly visit')
d.checks([
    'Remote indicators operate and are not obstructed or painted over',
    'Smoke detectors in ventilation ducts functionally tested',
    'Zone shown on the panel matches the zone tested and the zone plan',
])
d.section('False alarms in the last 12 months')
d.row(['Number of false alarms', 'Rate per 100 detectors', 'Investigation needed?'])
d.text('Rate = 100 x false alarms / automatic detectors. Above 4: preliminary investigation. Above 5, on systems with more than 40 '
       'automatic detectors: in-depth investigation.')
d.section('Result')
d.row(['Overall result', 'Next service due (about six months)'])
d.row(['Faults found and action needed'], h=48, multi=True)
d.row(['Variations from BS 5839-1:2025 (record all of them in the logbook)'], h=34, multi=True)
d.sign('I confirm that the fire alarm system described above has been inspected and serviced in line with the recommendations of '
       'BS 5839-1:2025, except for any variations listed. My liability is limited to the system described above.')
