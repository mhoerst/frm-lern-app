// FRM Part I – Themenbereiche (GARP-Gewichte) und Lerneinheiten.
// effort = relativer Aufwand innerhalb des Bereichs, fi = Fixed-Income-Vorwissen anrechenbar.
export const AREAS = [
  { id: 'FRM', name: 'Foundations of Risk Management', short: 'Foundations', weight: 0.20, color: '#6366f1' },
  { id: 'QA', name: 'Quantitative Analysis', short: 'Quant', weight: 0.20, color: '#0ea5e9' },
  { id: 'FMP', name: 'Financial Markets and Products', short: 'Markets', weight: 0.30, color: '#10b981' },
  { id: 'VRM', name: 'Valuation and Risk Models', short: 'Valuation', weight: 0.30, color: '#f59e0b' },
];

export const UNITS = [
  // Foundations of Risk Management (20 %)
  { id: 'frm1', area: 'FRM', effort: 1.0, title: 'Risikomanagement-Grundlagen: Risikoarten, EL vs. UL, Prozess' },
  { id: 'frm2', area: 'FRM', effort: 0.8, title: 'Wie Unternehmen Risiken managen: Hedging-Entscheidung' },
  { id: 'frm3', area: 'FRM', effort: 1.0, title: 'Corporate Governance, Risk Appetite & Three Lines' },
  { id: 'frm4', area: 'FRM', effort: 0.8, title: 'Credit Risk Transfer & Verbriefung' },
  { id: 'frm5', area: 'FRM', effort: 1.4, title: 'Modern Portfolio Theory & CAPM' },
  { id: 'frm6', area: 'FRM', effort: 1.0, title: 'APT & Multifaktormodelle' },
  { id: 'frm7', area: 'FRM', effort: 1.0, title: 'Risikoadjustierte Performance-Kennzahlen' },
  { id: 'frm8', area: 'FRM', effort: 0.8, title: 'ERM, Risk Data Aggregation & Risikokultur' },
  { id: 'frm9', area: 'FRM', effort: 1.2, title: 'Fallstudien: Finanzdesaster & GFC' },
  { id: 'frm10', area: 'FRM', effort: 0.5, title: 'GARP Code of Conduct' },
  // Quantitative Analysis (20 %)
  { id: 'qa1', area: 'QA', effort: 1.0, title: 'Wahrscheinlichkeitsrechnung & Bayes' },
  { id: 'qa2', area: 'QA', effort: 1.0, title: 'Zufallsvariablen & Momente' },
  { id: 'qa3', area: 'QA', effort: 1.2, title: 'Verteilungen (Normal, Lognormal, t, χ², F, Binomial, Poisson)' },
  { id: 'qa4', area: 'QA', effort: 0.9, title: 'Multivariate Zufallsvariablen, Kovarianz & Korrelation' },
  { id: 'qa5', area: 'QA', effort: 1.3, title: 'Stichproben, ZGS, Konfidenzintervalle & Hypothesentests' },
  { id: 'qa6', area: 'QA', effort: 1.2, title: 'Lineare Regression (eine Variable)' },
  { id: 'qa7', area: 'QA', effort: 1.3, title: 'Multiple Regression & Modelldiagnostik' },
  { id: 'qa8', area: 'QA', effort: 1.4, title: 'Zeitreihen: Stationarität, AR/MA/ARMA, Trends' },
  { id: 'qa9', area: 'QA', effort: 1.2, title: 'Renditen, Volatilität & Korrelation (EWMA, GARCH)' },
  { id: 'qa10', area: 'QA', effort: 1.0, title: 'Simulation, Bootstrapping & Machine Learning' },
  // Financial Markets and Products (30 %)
  { id: 'fmp1', area: 'FMP', effort: 1.2, title: 'Banken, Versicherer, Fonds & Pensionskassen' },
  { id: 'fmp2', area: 'FMP', effort: 1.0, title: 'Derivate, Börsen vs. OTC, CCPs & Clearing' },
  { id: 'fmp3', area: 'FMP', effort: 1.3, title: 'Futures-Märkte & Hedging mit Futures' },
  { id: 'fmp4', area: 'FMP', effort: 1.3, title: 'Forward- & Futures-Pricing (Cost of Carry, FX, Commodities)' },
  { id: 'fmp5', area: 'FMP', effort: 1.3, title: 'Zinsen: Compounding, Zero- & Forward-Rates, FRAs', fi: true },
  { id: 'fmp6', area: 'FMP', effort: 1.4, title: 'Zinsfutures & Swaps', fi: true },
  { id: 'fmp7', area: 'FMP', effort: 1.6, title: 'Optionen: Mechanik, Eigenschaften & Strategien' },
  { id: 'fmp8', area: 'FMP', effort: 0.8, title: 'Exotische Optionen' },
  { id: 'fmp9', area: 'FMP', effort: 1.2, title: 'FX-Risiko & Corporate Bonds' },
  { id: 'fmp10', area: 'FMP', effort: 1.0, title: 'Hypotheken & MBS', fi: true },
  // Valuation and Risk Models (30 %)
  { id: 'vrm1', area: 'VRM', effort: 1.2, title: 'Risikomaße: VaR, Expected Shortfall, Kohärenz' },
  { id: 'vrm2', area: 'VRM', effort: 1.3, title: 'VaR berechnen: Historisch, Delta-Normal, Monte Carlo' },
  { id: 'vrm3', area: 'VRM', effort: 0.8, title: 'Volatilität überwachen & Nicht-Normalität' },
  { id: 'vrm4', area: 'VRM', effort: 1.3, title: 'Bond-Pricing: Spot-, Forward- & Par-Rates, Renditen', fi: true },
  { id: 'vrm5', area: 'VRM', effort: 1.5, title: 'Duration, Konvexität, DV01 & Key Rates', fi: true },
  { id: 'vrm6', area: 'VRM', effort: 1.2, title: 'Binomialbäume' },
  { id: 'vrm7', area: 'VRM', effort: 1.2, title: 'Black-Scholes-Merton' },
  { id: 'vrm8', area: 'VRM', effort: 1.3, title: 'Greeks & Hedging' },
  { id: 'vrm9', area: 'VRM', effort: 1.0, title: 'Kreditratings & Länderrisiko' },
  { id: 'vrm10', area: 'VRM', effort: 1.3, title: 'Kreditrisiko messen: EL, UL, Vasicek' },
  { id: 'vrm11', area: 'VRM', effort: 1.0, title: 'Operationelles Risiko' },
  { id: 'vrm12', area: 'VRM', effort: 0.8, title: 'Stresstests' },
];

export const AREA_BY_ID = Object.fromEntries(AREAS.map((a) => [a.id, a]));
export const UNIT_BY_ID = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export const EXAM_INFO = {
  defaultExamDate: '2027-05-08',
  window: '8.–13. Mai 2027',
  earlyRegistrationEnd: '2027-01-31',
  standardRegistrationEnd: '2027-03-31',
  schedulingEnd: '2027-04-23',
  questions: 100,
  minutes: 240,
};
