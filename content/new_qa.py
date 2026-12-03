# Erweiterung (Dez 2026): QA-Karten von Hand, Fragen = Konzeptfragen + parametrisierte, doppelt verifizierte Rechenfragen
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from cards_qa import CARDS
from gen.assemble import questions
AREA = 'QA'
QUESTIONS = questions('QA')
