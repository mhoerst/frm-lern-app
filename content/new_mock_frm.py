# Mock-Prüfungen (Dez 2026): zusätzliche, doppelt verifizierte Rechenfragen für FRM
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from gen.calc_mock import questions
AREA = 'FRM'
CARDS = [
    ('frm5', 'Minimum-Varianz-Portfolio aus zwei Anlagen: Gewicht?', 'Anteil in Anlage 1: $w_1^*=\\frac{\\sigma_2^2-\\rho\\sigma_1\\sigma_2}{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}$. Bei $\\rho=1$ lässt sich das Risiko ganz wegdiversifizieren (Leerverkauf nötig); bei $\\rho<1$ liegt die minimale Varianz unter beiden Einzelvarianzen, solange $\\rho<\\sigma_{klein}/\\sigma_{groß}$.'),
    ('frm7', 'RAROC (Risk-Adjusted Return on Capital)?', '$RAROC=\\frac{\\text{Ertrag}-\\text{Kosten}-EL}{\\text{ökonomisches Kapital}}$. Vergleicht Geschäftsbereiche nach Rendite je Risikokapital; Zielgröße ist der Vergleich mit den Eigenkapitalkosten (Hurdle Rate). Ist $RAROC>$ Hurdle Rate, schafft der Bereich Wert.'),
]
QUESTIONS = questions('FRM')
