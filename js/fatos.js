/* Facts of "ZeroLINC: Training-Free Local Classification of Security Incident Reports"
   (SBSeg 2026, Tools Track, DOI 10.5753/sbseg_estendido.2026.33502). Values copied from the paper's LaTeX (main.tex and
   the results macros in macros.tex); "src" says the section. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'zerolinc',
    title: 'ZeroLINC: Training-Free Local Classification of Security Incident Reports',
    venue: 'SBSeg 2026 (Tools Track)',
    doi: '10.5753/sbseg_estendido.2026.33502',
    url: 'https://doi.org/10.5753/sbseg_estendido.2026.33502',
    code: 'https://github.com/CristhianKapelinski/zerolinc',
    page: 'https://zerolinc-br.github.io/',
    bibtex: String.raw`@inproceedings{kapelinski2026zerolinc,
  author    = {Cristhian Kapelinski and Beatriz Machado and Diego Kreutz},
  title     = {ZeroLINC: Training-Free Local Classification of Security Incident Reports},
  booktitle = {Anais Estendidos do XXVI Simp{\'o}sio Brasileiro de Ciberseguran{\c{c}}a},
  location  = {Arma{\c{c}}{\~a}o dos B{\'u}zios/RJ},
  year      = {2026},
  pages     = {270--279},
  publisher = {SBC},
  address   = {Porto Alegre, RS, Brasil},
  doi       = {10.5753/sbseg_estendido.2026.33502},
  url       = {https://sol.sbc.org.br/index.php/sbseg_estendido/article/view/44474}
}`
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Beatriz Machado', orcid: '0009-0002-2750-0323' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  corpus: {                          // src: Section 2 (Corpus), macros
    tickets: 182, runs: 293, categories: 12, populated: 8, reference: 89, test: 93, seeds: 5, k: 3
  },
  zero: {                            // src: Section 2 (What moves zero-shot accuracy, Cost), macros
    bestAcc: 70.9, bestMacroF: 0.54,
    gli: { acc: 67.0, wallS: 8.0, wh: 0.35, vramGb: 0.9 },
    deberta: { acc: 70.9, wallS: 56, wh: 2.5, vramGb: 1.4 }
  },
  memory: {                          // src: Section 2 (Protocol results, How many labels, Cost)
    meanAcc: 90.8, minAcc: 89.2, maxAcc: 92.5,
    curve: [                         // labeled tickets -> mean test accuracy
      { n: 10, acc: 77.6 },
      { n: 30, acc: 88.2 },
      { n: 45, acc: 90.5 },
      { n: 89, acc: 90.8 }
    ],
    looWallS: 28, looAcc: 90.7, vramGb: 3.2
  },
  floor: 63.4,                       // src: Table "Selection protocol", majority class, test accuracy (%)
  methods: [                         // src: Table "Selection protocol", given 89 labeled reference tickets
    { id: 'finetune', acc: 76.1, min: 74.2, max: 81.7, f1: 0.21, updates: true },
    { id: 'setfit', acc: 89.5, min: 86.0, max: 91.4, f1: 0.58, updates: true },
    { id: 'probe', acc: 90.5, min: 89.2, max: 91.4, f1: 0.53, updates: false },
    { id: 'centroid', acc: 91.0, min: 89.2, max: 92.5, f1: 0.62, updates: false },
    { id: 'knn', acc: 90.8, min: 89.2, max: 92.5, f1: 0.56, updates: false, shipped: true }
  ],
  cost: {                            // src: Section 2 (Cost) and the reference studies it cites
    gpuVramGb: 16,
    apiMinutesUnder: 25, apiHours: 3,
    onPremGb: [14, 140], onPremParams: [7, 70]
  },
  related: [
    { title: 'RAGtrap: Source Revocation and Indexed Provenance Lookup for Poisoned RAG Corpora', venue: 'SBSeg 2026 (WTICG)',
      paper: 'https://ragtrap.github.io/assets/paper/ragtrap.pdf', page: 'https://ragtrap.github.io/', code: 'https://github.com/CristhianKapelinski/sbseg2026-ragtrap' },
    { title: 'A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub', venue: 'SBSeg 2026',
      paper: 'https://chimangoscan.github.io/os-census-page/assets/paper/os-census.pdf', page: 'https://chimangoscan.github.io/os-census-page/', code: 'https://github.com/ChimangoScan/os-census' },
    { title: 'A Uniform Random-Sample Security Measurement of Docker Hub Images', venue: 'SBSeg 2026',
      paper: 'https://chimangoscan.github.io/chimango-baseline-page/assets/paper/chimango-baseline.pdf', page: 'https://chimangoscan.github.io/chimango-baseline-page/', code: 'https://github.com/ChimangoScan/chimango-baseline' },
    { title: 'CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub', venue: 'SBSeg 2026 (WTICG)',
      paper: 'https://cristhiankapelinski.github.io/cryptocensus-page/assets/paper/cryptocensus.pdf', page: 'https://cristhiankapelinski.github.io/cryptocensus-page/', code: 'https://github.com/CristhianKapelinski/cryptocensus' }
  ]
};
