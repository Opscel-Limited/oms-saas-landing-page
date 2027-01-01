"""Builds the free fillable PDF templates in public/templates/.

Run: python3 scripts/build-templates.py   (needs reportlab, Pillow and pdftoppm)
Also writes the page 1 previews to public/images/templates/<slug>-preview.webp.

The layouts are Opscel's own. They are not copies of the model certificates
printed in the British Standards, which are BSI copyright.
"""
import glob
import os
import subprocess
import tempfile

from PIL import Image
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
        self.w, self.h, self.cw = W, H, CW
        self.header()

    def header(self):
        c = self.c
        c.setFillColor(INK)
        c.setFont('Helvetica-Bold', 15)
        c.drawString(M, self.h - 50, self.title)
        c.setFont('Helvetica', 9)
        c.setFillColor(MUTED)
        c.drawString(M, self.h - 64, self.standard)
        c.drawRightString(self.w - M, 26, f'Page {self.page}')
        c.drawString(M, 26, 'Free template from opscel.com/templates. Check it against the current standard before use.')
        c.setStrokeColor(BLUE)
        c.setLineWidth(1.5)
        c.line(M, self.h - 72, self.w - M, self.h - 72)
        self.y = self.h - 88

    def need(self, h):
        if self.y - h < 44:
            self.c.showPage()
            self.page += 1
            self.header()

    def turn(self, landscape):
        # Finish this page and carry on in the other orientation.
        self.c.showPage()
        self.w, self.h = (H, W) if landscape else (W, H)
        self.cw = self.w - 2 * M
        self.c.setPageSize((self.w, self.h))
        self.page += 1
        self.header()

    def choice(self, label, options, x, y, w, h):
        self.n += 1
        self.c.acroForm.choice(
            name=f'f{self.n}', tooltip=label, value=' ', options=[' ', *options], x=x, y=y, width=w, height=h,
            fontSize=8.5, borderWidth=0.5, borderColor=LINE, fillColor=FILL, textColor=INK, forceBorder=True,
            fieldFlags='combo')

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

    def row(self, labels, h=17, multi=False, picks={}):
        self.need(h + 18)
        w = (self.cw - 10 * (len(labels) - 1)) / len(labels)
        for i, label in enumerate(labels):
            x = M + i * (w + 10)
            self.c.setFont('Helvetica', 8)
            self.c.setFillColor(MUTED)
            self.c.drawString(x, self.y - 6, label)
            if label in picks:
                self.choice(label, picks[label], x, self.y - 10 - h, w, h)
            else:
                self.field(label, x, self.y - 10 - h, w, h, multi)
        self.y -= h + 17

    def checks(self, items, options=('Pass', 'Fail', 'N/A'), rw=62):
        for item in items:
            lines = simpleSplit(item, 'Helvetica', 9, self.cw - rw - 14)
            h = max(20, 11 * len(lines) + 8)
            self.need(h)
            c = self.c
            c.setStrokeColor(LINE)
            c.setLineWidth(0.5)
            c.line(M, self.y - h, self.w - M, self.y - h)
            c.setFillColor(INK)
            c.setFont('Helvetica', 9)
            ty = self.y - (h - 11 * len(lines)) / 2 - 8.5
            for line in lines:
                c.drawString(M, ty, line)
                ty -= 11
            self.choice(item, options, self.w - M - rw, self.y - h + 3, rw, 14)
            self.y -= h
        self.y -= 10

    def table(self, heads, widths, rows, h=19, head_h=24, picks={}, multi=(), numbered=False):
        # Widths are shares of the page width; every cell is fillable, except a numbered first column.
        c, total = self.c, sum(widths)
        ws = [self.cw * w / total for w in widths]

        def head():
            x = M
            c.setFont('Helvetica-Bold', 8)
            c.setFillColor(INK)
            for label, w in zip(heads, ws):
                for i, line in enumerate(simpleSplit(label, 'Helvetica-Bold', 8, w - 4)):
                    c.drawString(x + 2, self.y - 8 - 9 * i, line)
                x += w
            self.y -= head_h

        self.need(head_h + h * 2)
        head()
        for r in range(rows):
            page = self.page
            self.need(h)
            if self.page != page:
                head()
            x = M
            for i, (label, w) in enumerate(zip(heads, ws)):
                if numbered and i == 0:
                    c.setFont('Helvetica', 9)
                    c.setFillColor(MUTED)
                    c.drawString(x + 2, self.y - h / 2 - 3, str(r + 1))
                elif label in picks:
                    self.choice(f'{label}, row {r + 1}', picks[label], x, self.y - h, w, h)
                else:
                    self.field(f'{label}, row {r + 1}', x, self.y - h, w, h, label in multi)
                x += w
            self.y -= h
        self.y -= 12

    def text(self, s):
        lines = simpleSplit(s, 'Helvetica', 9, self.cw)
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
    'Logbook examined and any outstanding faults dealt with or reported',
    'Site checked for changes in layout or use that affect call points, detectors or alarms',
    'At least one detector or call point tested on each circuit, and recorded in the logbook',
    'Panel controls, indicators and fault indications operate correctly',
    'Panel clock checked and adjusted',
    'Battery charge voltage in range, and batteries load tested with the mains off',
    'Every signal type sent to the ARC and confirmed as received',
    'Links to other systems, such as door releases and plant shutdown, tested (where fitted)',
    'Printer, radio and other checks the manufacturer recommends (where fitted)',
    'Disablements kept to a minimum, reported to the premises, and removed',
    'Work done and faults found entered in the system logbook',
])
d.section('Yearly checks (these can be split across visits)')
d.checks([
    'Every manual call point tested',
    'Every automatic detector looked at for damage or paint, and functionally tested',
    'Every sounder and visual alarm operates; visual alarms are clean and can be seen',
    'Detector and remote indicator lights work and can be seen',
    'Smoke detectors in ventilation ducts tested to the manufacturer\'s instructions',
    'Cause and effect tested with at least one cause for each type of device, and logged',
    'All panels and repeaters show matching information',
    'Standby battery capacity is still enough for the system',
    'Zone plan at every panel, and its zones match those shown on the panel',
    'Radio signal strengths in range and recorded (where fitted)',
    'Cable fixings that can be reached are secure and undamaged',
])
d.section('False alarms in the last 12 months', 130)
d.row(['Number of false alarms', 'Rate per 100 detectors', 'Investigation needed?'])
d.text('Rate = 100 x false alarms from detectors / automatic detectors. Not applicable if there are no automatic detectors. Above 4: preliminary '
       'investigation. In-depth investigation: above 5 with more than 40 detectors, or more than two false alarms with 40 or fewer. '
       'Check the other triggers free at opscel.com/tools/fire-alarm-false-alarm-rate-calculator')
d.section('Result')
d.row(['Overall result', 'Next service due (about six months)'])
d.row(['Faults found and action needed'], h=48, multi=True)
d.row(['Variations from BS 5839-1:2025 (record them all in the logbook too)'], h=34, multi=True)
d.sign('I confirm that the fire alarm system described above has been inspected and serviced in line with the recommendations of '
       'BS 5839-1:2025, except for any variations listed. My liability is limited to the system described above.')

d = Doc('emergency-lighting-test-certificate', 'Emergency Lighting Test Certificate', 'For periodic tests to BS 5266-1:2025 and BS EN 50172:2024')
d.parties()
d.section('System')
d.row(['Extent of the system covered', 'System type (self-contained, central battery)'])
d.row(['Number of luminaires', 'Number of exit signs', 'Rated duration (hours)', 'Automatic test system?'])
d.section('Test')
d.row(['Type of test (monthly, annual)', 'Date of test', 'Date of previous test'])
d.row(['Time started', 'Time finished', 'Minutes on battery'])
d.section('Inspection')
d.checks([
    'Logbook examined and any outstanding faults dealt with',
    'Luminaires clean, secure and undamaged',
    'Exit signs visible, legible and pointing the right way',
    'Escape routes clear, and no change in layout that affects the lighting',
    'Charging indicators lit before the test',
])
d.section('Results', 130)
d.checks([
    'Mains failure simulated and every luminaire and exit sign came on',
    'Annual test only: every fitting stayed lit for the full rated duration',
    'Central battery and charger checked (where fitted)',
    'Mains restored and charging indicators lit again',
    'Results entered in the system logbook',
])
d.row(['Fittings tested', 'Passed', 'Failed'])
d.section('Failed fittings', 160)
d.table(['Fitting reference', 'Location', 'What was wrong', 'Action and date fixed'], [2, 3, 3, 3], 6)
d.section('Result', 160)
d.row(['Overall result', 'Next monthly test due', 'Next annual test due'])
d.row(['Variations from BS 5266-1:2025 and recommendations'], h=40, multi=True)
d.sign('I confirm that the emergency lighting described above has been inspected and tested in line with the recommendations of '
       'BS 5266-1:2025, except for any variations listed. My liability is limited to the system described above.')

d = Doc('emergency-lighting-log-book', 'Emergency Lighting Log Book', 'One year of tests, faults and repairs. BS 5266-1:2025 and BS EN 50172:2024')
d.section('Premises')
d.row(['Premises name', 'Year'])
d.row(['Address and postcode', 'Responsible person'])
d.row(['Maintenance company', 'Emergency contact number'])
d.section('System')
d.row(['System type (self-contained, central battery)', 'Rated duration (hours)'])
d.row(['Number of luminaires', 'Number of exit signs', 'Where the test switches are'])
d.section('Monthly tests')
d.text('Simulate a mains failure for just long enough to see that every fitting comes on. Then restore the mains and check the charging indicators.')
d.table(['Month', 'Date', 'All fittings came on? (Yes or No)', 'Charging again? (Yes or No)', 'Tested by'], [2, 2, 3, 3, 3], 12, h=21)
d.section('Annual full-duration test', 150)
d.text('Run every fitting on battery for the full rated duration, usually three hours. Cover is reduced until the batteries recharge, so plan '
       'it for a quiet time.')
d.row(['Date', 'Time started', 'Time finished', 'Fittings that failed'])
d.row(['Tested by (name and company)', 'Certificate number'])
d.section('Light level check', 100)
d.text('Measure the light levels at least every five years, and after a change that could affect them, such as a new layout.')
d.row(['Date last measured', 'Measured by (name and company)', 'Next check due'])
d.section('Faults and repairs', 160)
d.table(['Date', 'Fitting and location', 'Fault', 'Action taken', 'Fixed on'], [2, 3, 3, 3, 2], 12, h=21)
d.section('Changes to the system', 150)
d.table(['Date', 'What changed', 'Done by'], [2, 6, 3], 5, h=21)
d.c.save()

# Own layout: Annex H of BS 5839-1 prints a model logbook, which is BSI copyright. This holds what clause 48 lists.
d = Doc('fire-alarm-log-book', 'Fire Alarm Log Book', 'One year of tests, alarms, faults and visits. BS 5839-1:2025')
d.section('Premises')
d.row(['Premises name', 'Log book covers (from and to)'])
d.row(['Address and postcode', 'Person in charge of the fire alarm'])
d.row(['Stand-in when they are away', 'Weekly test day and time'])
d.section('System')
d.row(['Panel (make, model, location)', 'System category (L1 to L5, M, P1, P2)'])
d.row(['Number of call points', 'Number of automatic detectors', 'Date of handover'])
d.section('Who to call')
d.row(['Fire alarm company', 'Phone, day and night', 'Contract ends'])
d.row(['Alarm receiving centre (ARC), if any', 'ARC phone', 'Account or site number'])
d.section('Service visits this year', 130)
d.text('Plan a service about every six months. Keep the certificates with this log book.')
d.table(['Date', 'Engineer and company', 'Certificate number', 'Faults left open', 'Next visit due'], [2, 4, 2.5, 3.5, 2], 4, h=21)
d.section('How to do the weekly test')
for step in (
    '1. Look at the panel. If it shows a fault, write it under Faults.',
    '2. If the alarm goes to an ARC, tell them you are about to test.',
    '3. Set off one call point, a different one each week. Let the alarm sound for at least 5 seconds, and normally no more than 60.',
    '4. Silence and reset. Ask the ARC if they received the signal, and tell them you have finished.',
    '5. Fill in the row. Write down anyone who said the alarm was hard to hear.',
    'If some staff are never in at test time, run an extra test at least once a month when they are.',
):
    d.text(step)
d.section('Weekly tests', 200)
d.table(['Week', 'Date', 'Time', 'Call point number and location', 'Alarm sounded?', 'ARC got it?', 'Problems', 'Initials'],
        [0.9, 1.7, 1.2, 4.2, 1.5, 1.4, 3.8, 1.3], 52, h=20,
        picks={'Alarm sounded?': ['Yes', 'No'], 'ARC got it?': ['Yes', 'No', 'N/A']}, numbered=True)
d.section('Extra tests, such as for night staff', 130)
d.table(['Date', 'Time', 'What was tested', 'Result', 'Initials'], [1.7, 1.2, 5, 4, 1.3], 12, h=20)
d.turn(True)
d.section('False alarms')
d.text('Write down every one, even if you know the cause. Unwanted: something like steam, dust or cooking. Equipment: a fault in the system. '
       'Good intent: someone honestly thought there was a fire. Malicious: someone set it off on purpose.')
d.table(['Date', 'Time', 'Device and location', 'Cause, or what was going on nearby', 'Type', 'Fire service?', 'What was done about it', 'Initials'],
        [1.5, 1.1, 3.3, 4.2, 1.8, 1.8, 4, 1.2], 13, h=24,
        picks={'Type': ['Unwanted', 'Equipment', 'Good intent', 'Malicious', 'Not known'], 'Fire service?': ['Not called', 'Called', 'Attended']})
d.row(['False alarms this year', 'Of those, from automatic detectors', 'Rate per 100 detectors'])
d.text('Rate = 100 x false alarms from automatic detectors / number of automatic detectors. See what your rate means at '
       'opscel.com/tools/fire-alarm-false-alarm-rate-calculator')
d.section('Fires, drills and pre-alarms', 160)
d.table(['Date', 'Time', 'What it was', 'Device and location', 'What happened and what was done', 'Initials'],
        [1.5, 1.1, 1.8, 4, 7, 1.2], 16, h=24, picks={'What it was': ['Fire', 'Drill', 'Pre-alarm']})
d.section('Faults and anything switched off', 160)
d.table(['Date', 'Time', 'Fault, or what was switched off and why', 'Reported to', 'What was done', 'Fixed or back on', 'Initials'],
        [1.5, 1.1, 5, 2.4, 4, 1.8, 1.2], 16, h=24)
d.section('Repairs and other work', 160)
d.table(['Date', 'Why they came', 'Work done', 'Still to do', 'Engineer and company', 'Certificate number'],
        [1.5, 3, 4.6, 3, 3, 2], 16, h=24)
d.section('Agreed variations from BS 5839-1', 160)
d.text('A variation is a place where the system does not follow the standard and everyone has agreed that is acceptable. List them all, '
       'and copy in any from the certificates.')
d.table(['What is different', 'Clause', 'Why it is acceptable', 'Agreed by', 'Date'], [5, 1.4, 5, 3, 1.6], 15, h=24)
d.c.save()

# The routine checks follow GOV.UK's fire door guidance under article 50 of the Fire Safety Order (section 6.7),
# in our own layout. No fixed bottom gap is printed: it depends on the door's own evidence.
d = Doc('fire-door-inspection-checklist', 'Fire Door Inspection Checklist', 'Routine checks for existing fire doors, up to 35 doors a visit')
d.section('Building')
d.row(['Building name', 'Visit date'])
d.row(['Address and postcode', 'Responsible person'])
d.row(['Checked by (name and company)', 'Height to the top storey floor (m)', 'Next check due'])
d.row(['Doors on the register', 'Doors checked', 'Doors with a fault', 'No access'])
d.section('How often')
for line in (
    'Flats in England with the top storey over 11 m: shared fire doors at least every 3 months, and best endeavours to check flat entrance doors at least every 12 months (Regulation 10, Fire Safety (England) Regulations 2022).',
    'Any other building: use the interval in the fire risk assessment. Check busy doors more often.',
):
    d.text(line)
d.section('What to look at on each door')
for line in (
    '1. Door and frame. No splits, holes, warping or damage, in the door, the frame or the wall around it. No changes since last time, and the same door as before.',
    '2. Glass and letterbox. Glass and its fixings sound. Letterbox closes and is not jammed open.',
    '3. Hinges and locks. No loose or missing screws. Locks, handles and any air grille undamaged.',
    '4. Gaps. No more than 4 mm at the sides and top. As small as practicable at the bottom without catching the floor. If the door has its own certificate or data sheet, use the gaps in that.',
    '5. Strips and seals, if fitted. Undamaged, not painted over and touching the door or frame. An older door without them is not an automatic fault: check the fire risk assessment.',
    '6. Closer. Open the door fully and let go. Then open it about 15 degrees and let go. It must shut fully into the frame both times. If a magnet holds the door open, use its test button.',
    '7. Not wedged or tied open. Signs in place where they are needed. Double doors shut in the right order.',
):
    d.text(line)
d.text('Doors to plant rooms, cupboards and risers can be kept locked shut instead of having a closer. Mark the closer N/A.')
d.turn(True)
d.section('Door by door')
CHECK = ['OK', 'Fault', 'N/A']
CHECKS = ['Door and frame', 'Glass, letterbox', 'Hinges and locks', 'Gaps', 'Strips and seals', 'Closer', 'Not wedged, signs']
d.table(['Door number', 'Floor and location', 'Type', *CHECKS, 'Result'],
        [1.7, 3.6, 1.8, 1.4, 1.5, 1.4, 1.4, 1.4, 1.4, 1.6, 1.8], 35, h=24,
        picks={'Type': ['Shared', 'Flat', 'Riser, plant', 'Other'], **{k: CHECK for k in CHECKS}, 'Result': ['Pass', 'Repair', 'Replace', 'No access']})
d.section('Faults and repairs', 160)
d.table(['Door number', 'What is wrong', 'How soon', 'Repair needed', 'Who will do it', 'Done on'], [1.6, 5, 2, 4.4, 2.6, 1.6], 17, h=24,
        picks={'How soon': ['Now', 'Within 1 month', 'Within 3 months', 'Advice only']})
d.section('No access', 160)
d.text('For flats covered by Regulation 10, keep a record of what you did to get in. Letters, cards and calls all count.')
d.table(['Flat', 'Date tried', 'What was done to get access', 'Reply', 'Next try'], [1.4, 1.6, 6, 4, 1.6], 16, h=24)
d.turn(False)
d.section('Closer look at one door')
d.text('For a door with a fault, or a full inspection. Save or print a copy of this page for each door.')
d.row(['Door number', 'Location', 'Date'])
d.row(['Fire rating (such as FD30S)', 'Label, plug or certificate number', 'Opens on to'])
d.section('Gaps in millimetres')
d.row(['Hinge side', 'Lock side', 'Top', 'Between double doors', 'Bottom'])
d.row(['Gap allowed at the sides and top', 'Gap allowed at the bottom', 'Where that figure comes from'])
d.section('Condition')
d.checks([
    'Door leaf: no splits, holes, warping or unapproved changes',
    'Frame fixed firmly, with no gaps or loose filling between frame and wall',
    'Glass, beading and any panels beside or above the door undamaged',
    'Hinges secure, with every screw in place and no sign of wear',
    'Lock, latch and handles work and leave no open holes',
    'Letterbox or air grille, if fitted, undamaged and suitable for a fire door',
    'Fire strips and smoke seals, if fitted, complete and unpainted',
    'Closer shuts the door fully from wide open',
    'Closer shuts the door fully from about 15 degrees',
    'Hold-open device, if fitted, lets go when tested',
], options=('OK', 'Fault', 'N/A'))
d.section('Result', 150)
d.row(['Result (pass, repair or replace)', 'How soon'])
d.row(['What needs doing'], h=44, multi=True)
d.row(['Checked by', 'Signature', 'Photos taken'], h=26)
d.c.save()

# The EICR follows what BS 7671:2018+A4:2026 asks a condition report to cover, in Opscel's own layout and
# wording. The IET lets contractors copy its model form for their own business only, so don't reproduce it here.
YN = ['Yes', 'No']
OUTCOMES = ['OK', 'C1', 'C2', 'C3', 'FI', 'N/V', 'LIM', 'N/A']
d = Doc('eicr', 'Electrical Installation Condition Report (EICR)', 'Inspection and testing of an existing installation to BS 7671:2018+A4:2026')
d.section('Contractor')
d.row(['Company name', 'Phone or email'])
d.row(['Address', 'Scheme and registration number (if any)'])
d.section('Client and installation')
d.row(['Client (who ordered the report)', 'Client address'])
d.row(['Installation address and postcode', 'Occupier'])
d.row(['Type of premises', 'Estimated age of wiring (years)', 'Report number'])
d.row(['Additions or alterations?', 'Their estimated age (years)', 'Earlier records available?', 'Date of last inspection'],
      picks={'Additions or alterations?': ['Yes', 'None seen'], 'Earlier records available?': YN})
d.row(['Reason for this report', 'Date or dates of inspection and testing'])
d.section('What was covered')
d.row(['Parts of the installation inspected and tested'], h=34, multi=True)
d.row(['Limitations agreed before the work, with reasons'], h=34, multi=True)
d.row(['Agreed with (name and role)', 'Parts that could not be reached or tested on the day, with reasons'])
d.text('Unless agreed otherwise, hidden cables were not inspected (for example in conduit, under floors or inside walls), '
       'and equipment was not checked for product recalls.')
d.section('Result', 150)
d.row(['Overall result', 'Next inspection due by', 'Reason for that date'], picks={'Overall result': ['Satisfactory', 'Unsatisfactory']})
d.row(['General condition of the installation'], h=30, multi=True)
d.text('Any C1 or C2 makes the result Unsatisfactory and needs urgent action. C3 and FI are advisory and do not change the result.')
d.turn(False)
d.section('Observations that affect the result (C1 and C2)')
OBS = ['No.', 'What was found, and where', 'Checklist or circuit no.', 'Code']
d.table(OBS, [1, 11, 3, 1.6], 8, h=25, multi=OBS[1:2], picks={'Code': ['C1', 'C2']})
d.text('C1: danger is present and someone could be hurt. Act immediately.   C2: potentially dangerous. Act urgently.')
d.section('Advisory observations (C3 and FI)', 160)
d.table(OBS, [1, 11, 3, 1.6], 8, h=25, multi=OBS[1:2], picks={'Code': ['C3', 'FI']})
d.text('C3: improvement recommended.   FI: further investigation advised, because something could not be fully assessed.')
d.section('Declaration', 145)
d.text('I confirm that this report, with its observations, checklist and circuit schedules, is an accurate assessment of the '
       'installation described, within the extent and limitations stated.')
d.row(['Inspected and tested by', 'Position', 'Signature', 'Date'], h=26)
d.row(['Authorised for issue by', 'Position', 'Signature', 'Date'], h=26)
d.turn(False)
d.section('Supply and earthing')
d.row(['Earthing system', 'Phases and wires (or DC)', 'Nominal voltage (V)', 'Frequency (Hz)'],
      picks={'Earthing system': ['TN-S', 'TN-C-S (PME)', 'TN-C-S (PNB)', 'TN-C', 'TT', 'IT']})
d.row(['Prospective fault current, Ipf (kA)', 'External impedance, Ze (ohms)', 'Supply polarity confirmed?', 'Maximum demand (A or kVA)'],
      picks={'Supply polarity confirmed?': YN})
d.row(['Supply fuse or device: BS (EN)', 'Type', 'Rated current (A)', 'Breaking capacity (kA)'])
d.row(['Means of earthing', 'Earth electrode: type and location (if fitted)', 'Electrode resistance (ohms)'],
      picks={'Means of earthing': ['Distributor', 'Earth electrode']})
d.row(['Other sources of supply (solar, battery, generator)'])
d.section('Earthing and bonding conductors')
d.row(['Earthing conductor: material', 'Size (mm\u00b2)', 'Connection verified?'], picks={'Connection verified?': YN})
d.row(['Main bonding conductors: material', 'Size (mm\u00b2)', 'Connections verified?'], picks={'Connections verified?': YN})
d.row(['Bonded to (water, gas, oil, structural steel, lightning protection, other)'])
d.section('Main switch')
d.row(['Location', 'BS (EN)', 'Type', 'Poles'])
d.row(['Current rating (A)', 'Voltage rating (V)', 'Fuse or device rating (A)', 'Breaking capacity (kA)'])
d.row(['If an RCD: type', 'Rated residual current (mA)', 'Time delay (ms)', 'Measured time (ms)'])
d.turn(False)
d.section('Inspection checklist')
d.text('OK: acceptable.   C1, C2, C3 or FI: record it under Observations.   N/V: not verified.   LIM: limitation.   N/A: not applicable. '
       'Add any other checks the installation needs.')
d.section('1. Supply intake and other sources')
d.checks([
    '1.1  Service cable, cut-out, meter and meter tails: no visible damage. Look only. Tell the client and the electricity '
    'network about any fault. This item does not decide the result',
    '1.2  Means of isolation and tails on the consumer side are in good condition',
    '1.3  Solar, battery or generator connections are suitable, and warning notices are in place',
], OUTCOMES)
d.section('2. Earthing and bonding')
d.checks([
    '2.1  Earthing arrangement (distributor or electrode) is present and in good condition',
    '2.2  Earthing conductor is the right size, reachable and sound',
    '2.3  Main bonding conductors are the right size, connected and reachable',
    '2.4  Earthing and bonding labels are in place',
], OUTCOMES)
d.section('3. Consumer units and distribution boards')
d.checks([
    '3.1  Enough space to work, and the board is securely fixed',
    '3.2  Enclosure is undamaged and suitable for keeping out fingers, moisture and fire',
    '3.3  Main switch is present, and works',
    '3.4  Circuit-breakers and RCDs switch off when operated by hand',
    '3.5  Circuit chart, RCD test notice and other labels are present and correct',
    '3.6  Protective devices are the right type and rating, with no signs of heat or arcing',
    '3.7  Single-pole switches and protective devices are in the line conductor only',
    '3.8  Cable entries are protected from damage and from electromagnetic heating',
    '3.9  RCD protection is provided where it is needed',
    '3.10  Surge protection (SPD) and arc fault (AFDD) indicators show they are working, where fitted',
    '3.11  Connections, including busbars, are tight and correctly made',
], OUTCOMES)
d.section('4. Circuits')
d.checks([
    '4.1  Conductors are correctly identified, and their insulation is in good condition',
    '4.2  Cables are supported along their run and suited to where they are installed',
    '4.3  Cables without a sheath are enclosed in conduit, ducting or trunking',
    '4.4  Cable sizes match the load and the protective device',
    '4.5  A circuit protective conductor is present and the right size on every circuit',
    '4.6  Hidden cables are in the prescribed zones or protected from damage',
    '4.7  Sockets, outdoor equipment, hidden cables and lighting have 30 mA RCD protection where required',
    '4.8  Fire barriers and seals are in place where cables pass through',
    '4.9  Power cables are kept apart from data cables and from other services',
    '4.10  Joints and terminations are sound, enclosed and reachable where they need to be',
    '4.11  Sockets, switches and other accessories are undamaged, secure and suitable',
], OUTCOMES)
d.section('5. Isolation and switching')
d.checks([
    '5.1  Isolators and switches are present where needed, work correctly and are labelled',
    '5.2  Isolators can be secured in the off position where required',
], OUTCOMES)
d.section('6. Fixed equipment')
d.checks([
    '6.1  Fixed equipment is undamaged, secure, and suitable for its location',
    '6.2  Fixed equipment does not create a fire risk, including recessed downlights',
], OUTCOMES)
d.section('7. Special locations')
d.checks([
    '7.1  Bath and shower rooms: RCD protection, zones and bonding are correct',
    '7.2  Other special locations (list them in the notes) meet their own requirements',
    '7.3  Sites that generate or store their own electricity: extra checks done and listed in the notes',
], OUTCOMES)
d.row(['Checklist notes'], h=40, multi=True)
d.turn(True)
d.section('Circuit details')
BOARD = ['Board reference', 'Location', 'Supplied from', 'Supply device: BS (EN), type', 'Rating (A)', 'SPD type (T1, T2, T3)']
d.row(BOARD)
d.table(['No.', 'Circuit', 'Wiring type', 'Ref. method', 'Points', 'Live mm\u00b2', 'CPC mm\u00b2', 'Device BS (EN)', 'Type', 'Rating A',
         'Breaking kA', 'Max. Zs ohms', 'RCD BS (EN)', 'RCD type', 'RCD mA', 'RCD A'],
        [1.1, 5, 1.6, 1.6, 1.4, 1.3, 1.3, 2.4, 1.3, 1.5, 1.8, 1.6, 2.2, 1.3, 1.3, 1.3], 14, h=22, head_h=26)
d.text('Use one circuit details page and one test results page for each board.')
d.turn(True)
d.section('Test results')
d.row(['Board reference', 'Zdb (ohms)', 'Ipf (kA)', 'Polarity correct?', 'Phase sequence correct?', 'SPD working?'],
      picks={'Polarity correct?': YN, 'Phase sequence correct?': ['Yes', 'No', 'N/A'], 'SPD working?': ['Yes', 'No', 'N/A']})
d.table(['No.', 'Ring r1 ohms', 'Ring rn ohms', 'Ring r2 ohms', 'R1+R2 ohms', 'R2 ohms', 'Test volts', 'Live-live Mohm',
         'Live-earth Mohm', 'Polarity', 'Max. measured Zs', 'RCD time ms', 'RCD button', 'AFDD button', 'Remarks'],
        [1.1, 1.5, 1.5, 1.5, 1.6, 1.5, 1.4, 1.7, 1.8, 1.7, 1.9, 1.6, 1.5, 1.5, 5], 14, h=22, head_h=26)
d.row(['Test instruments used, with serial or asset numbers', 'Tested by', 'Signature', 'Date'])
d.c.save()

# Own layout and wording. The IET publishes its own model form, which contractors may copy for their own work only.
d = Doc('minor-works-certificate', 'Minor Electrical Installation Works Certificate', 'Addition or alteration to one existing circuit, to BS 7671:2018+A4:2026')
d.text('Use one certificate for each circuit you worked on. Do not use it for a new circuit or a consumer unit change: those need an '
       'Electrical Installation Certificate (EIC).')
d.section('The job')
d.row(['Client', 'Certificate number', 'Date work finished'])
d.row(['Address or location of the work'])
d.row(['What you did'], h=44, multi=True)
d.row(['Departures from BS 7671, or exceptions to the 30 mA RCD rule for sockets (write None if there are none)'], h=30, multi=True)
d.row(['Risk assessment attached?', 'Its reference or title'], picks={'Risk assessment attached?': ['Yes', 'Not needed']})
d.row(['Comments on the existing installation, including any defects you saw'], h=44, multi=True)
d.section('Earthing and bonding')
d.row(['Earthing system', 'Zdb at the board (ohms)', 'Earthing conductor adequate?', 'Main bonding adequate?'],
      picks={'Earthing system': ['TN-S', 'TN-C-S (PME)', 'TN-C-S (PNB)', 'TN-C', 'TT', 'IT'], 'Earthing conductor adequate?': YN,
             'Main bonding adequate?': YN})
d.row(['Main bonding connected to (water, gas, oil, structural steel, other)'])
d.section('The circuit')
d.row(['Board reference', 'Board location and type', 'Circuit number', 'Circuit description'])
d.row(['Reference method', 'Live conductor size (mm\u00b2)', 'CPC size (mm\u00b2)'])
d.row(['Fuse or breaker: BS (EN)', 'Type', 'Rating (A)', 'Breaking capacity (kA)'])
d.row(['RCD: BS (EN)', 'Type', 'Rating (A)', 'Residual current (mA)', 'Time delay (ms)'])
d.row(['AFDD: BS (EN)', 'AFDD rating (A)', 'SPD: BS (EN)', 'SPD type'])
d.turn(False)
d.section('Test results')
d.text('Test the whole circuit you changed, not only the new part. Write N/A for anything that does not apply.')
d.row(['R1+R2 (ohms)', 'or R2 (ohms)', 'Ring r1 (ohms)', 'Ring rn (ohms)', 'Ring r2 (ohms)'])
d.row(['Insulation test voltage (V)', 'Live to live (megohms)', 'Live to earth (megohms)', 'Polarity correct?'], picks={'Polarity correct?': YN})
d.row(['Highest measured Zs (ohms)', 'Highest Zs allowed (ohms)', 'RCD time at rated current (ms)'])
YNA = ['Yes', 'No', 'N/A']
d.row(['RCD test button works?', 'AFDD test button works?', 'SPD shows it is working?'],
      picks={k: YNA for k in ('RCD test button works?', 'AFDD test button works?', 'SPD shows it is working?')})
d.row(['Test instruments used, with serial numbers'])
d.section('Declaration', 190)
d.text('I confirm that this work does not make the existing installation less safe. It was designed, installed, inspected and tested to '
       'BS 7671:2018+A4:2026 and, as far as I know, met that standard when I inspected it, except for anything listed under The job.')
d.row(['Name', 'Position', 'Company'])
d.row(['Company address', 'Scheme and registration number (if any)'])
d.row(['Signature', 'Date'], h=30)
d.section('Notes for the customer', 170)
for note in (
    'Keep this certificate somewhere safe, and show it to anyone who works on the electrics later. If you do not own the property, pass a copy to the owner.',
    'It covers only the work described on page 1. It is not a report on the rest of the electrics.',
    'If you have an RCD, press its test button every six months. The power should go off. Then switch it back on. If the power stays on, call an electrician.',
    'If you have an arc fault device (AFDD) with a test button, press it every six months too, unless its instructions say otherwise.',
    'If you have a surge protector (SPD), look at its indicator now and then. If it shows a fault, call an electrician.',
    'The whole installation still needs checking from time to time by someone competent.',
):
    d.text(note)
d.c.save()

# The page to draw on, for people who don't use the zone plan maker on the site.
d = Doc('fire-alarm-zone-plan', 'Fire Alarm Zone Plan', 'One sheet for each floor. Display it next to the panel.')
d.row(['Building', 'Floor', 'Panel location'])
d.section('Plan')
d.text('Draw it as you see it when you face the panel, with the panel wall at the top. Show every way in, the corridors and stairs, and a line around each zone.')
step, gw, gh = 14.6, 35, 25
d.c.setStrokeColor(LINE)
d.c.setLineWidth(0.4)
for i in range(gw + 1):
    d.c.line(M + i * step, d.y, M + i * step, d.y - gh * step)
for i in range(gh + 1):
    d.c.line(M, d.y - i * step, M + gw * step, d.y - i * step)
d.y -= gh * step + 10
d.section('Zones on this floor')
d.table(['Zone', 'Name, the same as on the panel', 'Zone', 'Name, the same as on the panel'], [1, 5, 1, 5], 6, h=18, head_h=14)
d.turn(False)
d.section('Before you put it up')
d.checks([
    'Every way in to the building is shown',
    'The main corridors and stairs are shown',
    'Every part of the floor is inside a zone, with no gaps or overlaps',
    'Zone numbers and names match the panel',
    'If the building is over 300 square metres in total, each zone is on one floor only. Stairwells are the usual exception',
    'The panel wall is at the top, and left and right match what you see facing the panel',
    'It can be read at a glance, in the light you would have in a power cut',
    'It is fixed to the wall next to the panel, and next to each repeater panel used in a fire',
], options=('Yes', 'No', 'N/A'))
d.section('Who drew it')
d.row(['Drawn by', 'Company', 'Date'])
d.section('Checked against the building', 120)
d.text('Check it at each yearly service, and whenever rooms, walls or zones change.')
d.table(['Date', 'Checked by', 'Still right?', 'What changed'], [1.5, 3, 1.3, 5], 12, h=22, head_h=14, picks={'Still right?': ['Yes', 'No']})
d.c.save()

# One visit per register. No pass limits are printed: they depend on the appliance, its lead and the test used.
d = Doc('pat-testing-register', 'PAT Testing Register', 'Portable appliance inspection and test record. One register for each visit.')
d.section('Site and visit')
d.row(['Site name', 'Responsible person'])
d.row(['Address and postcode', 'Phone or email'])
d.row(['Tested by (name and company)', 'Test instrument and serial number', 'Calibration due'])
d.row(['Date of visit', 'Appliances on site', 'Appliances checked', 'Failed'])
d.section('Appliances')
d.text('Look at every item first: plug, cable, casing and signs of heat. If it fails the visual check, stop there and take it out of use. '
       'Leave a test blank if the item does not need it. Set the next check date from the risk, not by habit.')
d.table(['No. or label', 'Appliance', 'Location', 'Class', 'Visual', 'Earth (ohms)', 'Insulation (Mohm)', 'Works?', 'Result', 'Next check'],
        [1.5, 3.8, 2.9, 1.4, 1.6, 1.5, 1.9, 1.6, 1.6, 2.2], 60, h=18.5,
        picks={'Class': ['I', 'II', 'III'], 'Visual': ['Pass', 'Fail'], 'Works?': ['Yes', 'No'], 'Result': ['Pass', 'Fail']})
d.section('Failed items', 150)
d.table(['No. or label', 'What was wrong', 'Repaired, replaced or removed', 'Date', 'Done by'], [1.5, 4, 3.6, 1.8, 2.4], 8, h=20)
d.section('Not checked this time', 120)
d.table(['Appliance and location', 'Why', 'To be checked by'], [4, 4, 2], 4, h=20)
d.section('Sign-off', 110)
d.row(['Tester name', 'Signature', 'Date'], h=26)
d.row(['Received by', 'Signature', 'Date'], h=26)
d.c.save()

with tempfile.TemporaryDirectory() as tmp:
    for pdf in glob.glob('public/templates/*.pdf'):
        slug = os.path.basename(pdf)[:-4]
        subprocess.run(['pdftoppm', '-r', '90', '-singlefile', '-png', pdf, f'{tmp}/{slug}'], check=True)
        Image.open(f'{tmp}/{slug}.png').convert('RGB').resize((720, 1018)).save(f'public/images/templates/{slug}-preview.webp', quality=82)
