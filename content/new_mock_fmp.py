# Mock-Prüfungen (Dez 2026): zusätzliche, doppelt verifizierte Rechenfragen für FMP
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from gen.calc_mock import questions
AREA = 'FMP'
CARDS = []
QUESTIONS = questions('FMP')
