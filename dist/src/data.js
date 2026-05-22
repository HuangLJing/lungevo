export const DATA_VERSION = '2026-04-03.lungevo-mvp.v1';
export const DETERMINISTIC_SEED = 20260403;

export const siteMeta = {
  siteId: 'lungevo',
  label: 'lungevo',
  title: 'Lung Evolution Atlas',
  githubPagesUrl: 'https://chichaumiao-openclaw.github.io/lungevo/',
  customDomain: 'lungevo.gznl.org',
  strapline:
    'A comparative single-cell atlas of lung evolution across human, mouse, rhesus, chicken, xenopus, and lungfish — revealing conserved and divergent respiratory cell programs from sarcopterygian outgroups to mammalian endpoints.',
  heroIntro:
    'Compare how respiratory structures and cell programs shift from primitive dipnoan lungs in lungfish to amphibian sac-lungs, avian parabronchi, and mammalian alveoli — tracking which programs are ancient and which are lineage innovations.',
  mission:
    'Create a comparative evolutionary resource for studying conserved and divergent respiratory cell programs across vertebrate species.',
  release: 'Release 0.1',
  coverage: 'Homology-first MVP across six vertebrate anchors',
  focus:
    'Homology mapping, conserved versus divergent programs, ortholog markers, and explicit comparative assumptions.',
  defaultTheme: 'lungevo'
};

export const databasePortfolio = [
  {
    id: 'lungdev',
    label: 'lungdev',
    axis: 'Development',
    status: 'Integrated MVP',
    url: 'https://chichaumiao-openclaw.github.io/lungdev/',
    customDomain: 'lungdev.gznl.org',
    summary: 'Stage-resolved developmental atlas from early fetal lung to mature adulthood.'
  },
  {
    id: 'lunginf',
    label: 'lunginf',
    axis: 'Infection / inflammation',
    status: 'Integrated MVP',
    url: 'https://chichaumiao-openclaw.github.io/lunginf/',
    customDomain: 'lunginf.gznl.org',
    summary: 'Host response, pathogen-specific remodeling, and injury-repair programs.'
  },
  {
    id: 'lungcancer',
    label: 'lungcancer',
    axis: 'Cancer',
    status: 'Integrated MVP',
    url: 'https://chichaumiao-openclaw.github.io/lungcancer/',
    customDomain: 'lungcancer.gznl.org',
    summary: 'Malignant ecosystems, microenvironment remodeling, and clinical heterogeneity.'
  },
  {
    id: 'lungevo',
    label: 'lungevo',
    axis: 'Evolution',
    status: 'Integrated MVP',
    url: 'https://chichaumiao-openclaw.github.io/lungevo/',
    customDomain: 'lungevo.gznl.org',
    summary: 'Cross-species respiratory programs, homology, and lineage innovation.'
  }
];

export const navigationItems = [
  { id: 'home', label: 'Home', kicker: 'Comparative program overview' },
  { id: 'species', label: 'Species', kicker: 'Human to lungfish backbone' },
  { id: 'programs', label: 'Programs', kicker: 'Conserved and divergent signals' },
  { id: 'orthologs', label: 'Orthologs', kicker: 'Homology map and marker search' },
  { id: 'datasets', label: 'Datasets', kicker: 'Comparative releases and provenance' },
  { id: 'about', label: 'About', kicker: 'Mission, scope, and assumptions' }
];

export const speciesBackbone = [
  {
    rank: 1,
    id: 'human',
    label: 'Human',
    color: '#3b82f6',
    ink: '#ffffff',
    clade: 'Mammal anchor',
    structure: 'Alveolar lung',
    headline: 'Human lungs define the mammalian endpoint for alveolar specialization',
    summary:
      'Human provides the primary reference for mammalian alveolar architecture, surfactant programs, and complex immune-stromal residency in mature lung tissue. As the best-annotated vertebrate lung system, it anchors the rightmost position of the comparative backbone.',
    traits: ['Mammal reference', 'Alveoli', 'Surfactant programs', 'Complex immune residency'],
    question: 'Which mammalian programs are true innovations rather than conserved vertebrate modules carried forward?',
    otherEvents: `<ul>
      <li>Foregut endoderm specification: NKX2-1+ respiratory progenitors emerge from the ventral foregut at ~4 weeks post-conception, patterned by BMP, FGF, and Wnt signaling gradients</li>
      <li>Branching morphogenesis: ~23 generations of airway branching generate the bronchial tree; governed by FGF10/FGFR2 and SHH signaling in the mesenchyme</li>
      <li>Pseudoglandular-to-canalicular transition (5-16 weeks): formation of pre-acinar vessels and early respiratory bronchiole precursors</li>
      <li>Saccular phase (24-38 weeks): terminal saccules expand; surfactant protein synthesis (SFTPA/B/C/D) increases dramatically</li>
      <li>Alveolarization (36 weeks-childhood): secondary crest formation divides saccules into mature alveoli; AT1 and AT2 cells differentiate from bipotent progenitors</li>
      <li>Vasculogenesis: lung-specific capillaries form via angiogenesis guided by VEGF signaling; alveolar capillary network remodels postnatally</li>
    </ul>`,
    cellInteractions: `<ul>
      <li>Epithelial-mesenchymal cross-talk: FGF10 from mesenchyme binds FGFR2 on epithelium to sustain branching; SHH from epithelium reciprocally patterns mesenchyme</li>
      <li>Endothelial-epithelial crosstalk: capillaries and alveolar epithelium develop in coordinated fashion; loss of pulmonary vasculature prevents alveolarization</li>
      <li>Immune-epithelial interactions: fetal lung contains macrophages and innate lymphoid cells that regulate branching and suppress inflammation</li>
      <li>Airway-neural cross-talk: cholinergic innervation promotes airway smooth muscle differentiation; denervation disrupts branching</li>
      <li>Ectoderm-endoderm patterning: Shh from foregut endoderm patterns adjacent mesoderm; FGF from lateral plate mesoderm specifies respiratory fate</li>
    </ul>`,
    moreQuestions: `<ul>
      <li>What is the precise gene regulatory network that initiates NKX2-1+ respiratory fate in the early human foregut, and how does it compare to mouse?</li>
      <li>How do human AT1 and AT2 cells achieve their distinct identities, and why do rodent models fail to fully recapitulate human AT1 cell biology?</li>
      <li>What environmental and mechanical signals (breathing-like fluid flow, stretch) drive alveolarization in the saccular stage?</li>
      <li>Can human fetal lung organoid systems faithfully model the earliest stages of respiratory specification for disease modeling?</li>
      <li>How does the immune landscape of the developing human lung establish tolerance versus preparedness for postnatal pathogens?</li>
    </ul>`
  },
  {
    rank: 2,
    id: 'mouse',
    label: 'Mouse',
    color: '#6366f1',
    ink: '#ffffff',
    clade: 'Mammalian model',
    structure: 'Alveolar lung',
    headline: 'Mouse lungs provide the mammalian model anchor for experimental perturbation',
    summary:
      'Mouse offers the primary experimental model for mammalian lung biology, enabling genetic manipulation, disease modeling, and developmental trajectory analysis. Core mammalian programs including alveolar architecture and surfactant systems are well conserved, though differences in airway branching and immune proportions exist.',
    traits: ['Genetic model', 'Perturbation access', 'Alveolar architecture', 'Mammalian program fidelity'],
    question: 'How well do mouse alveolar and immune programs mirror human counterparts, and where do model-specific divergences matter?',
    otherEvents: `<ul>
      <li>Respiratory specification (E9.0-E9.5): Nkx2.1+ ventral foregut endoderm emerges; Wnt and BMP gradients establish dorsal-ventral polarity</li>
      <li>Primary bud formation (E9.5-E12.5): three primary lung buds form; branching morphogenesis initiates; ~400 branch points generate the airway tree</li>
      <li>Pseudoglandular stage (E12.5-E16.5): progressive distal branching; early vascular plexus formation; first surfactant protein expression</li>
      <li>Canalicular stage (E16.5-E17.5): terminal bronchioles form; alveolar precursors appear; vascular remodeling accelerates</li>
      <li>Saccular/alveolar stage (E17.5-P30): alveolar ducts and saccules form; secondary septa create alveoli; alveolar type 1 and type 2 cells differentiate</li>
      <li>Postnatal alveolarization (P1-P30): bulk alveolar formation occurs postnatally; ~95% of alveoli form after birth in mice</li>
    </ul>`,
    cellInteractions: `<ul>
      <li>FGF10-FGFR2B epithelial-mesenchymal loop: FGF10 from distal mesenchyme chemotactically attracts FGFR2B+ epithelial tip cells; epithelial FGF signaling reciprocates to maintain mesenchymal Fgf10 expression</li>
      <li>SHH-WNT cross-regulation: SHH from epithelium suppresses Gli1+ mesenchymal cells; SHH loss expands Fgf10+ mesenchyme and disrupts branching</li>
      <li>Endothelial-epithelial coordination: tip endothelial cells guide alveolar septation; alveolar capillaries arise from vein-derived progenitors</li>
      <li>Mesenchymal niche signaling: Gli1+, Pdgfra+, and Foxf1+ mesenchymal lineages each provide distinct signals to epithelial progenitors</li>
      <li>AT1-AT2 crosstalk: emerging evidence that AT1 and AT2 cells communicate via secreted ligands to coordinate surfactant homeostasis and gas exchange</li>
    </ul>`,
    moreQuestions: `<ul>
      <li>Does alveolar formation follow a dedicated bipotent progenitor model (AT1/AT2 common precursor) or a multi-potent lineage hierarchy?</li>
      <li>Why do 95% of mouse alveoli form postnatally, and what distinct mechanisms govern postnatal versus prenatal alveolarization?</li>
      <li>How is the timing of branching morphogenesis termination determined — is it cell-intrinsic or mechanically regulated by lung inflation?</li>
      <li>Can we identify mouse-specific versus conserved components of the lung developmental program to understand human-relevant biology?</li>
      <li>What defines the distal tip stem cell niche, and why does it fail to regenerate in idiopathic pulmonary fibrosis?</li>
    </ul>`
  },
  {
    rank: 3,
    id: 'rhesus',
    label: 'Rhesus',
    color: '#8b5cf6',
    ink: '#ffffff',
    clade: 'Non-human primate',
    structure: 'Alveolar lung',
    headline: 'Rhesus fills the primate gap between rodent models and human reference',
    summary:
      'Rhesus macaque shares a recent common ancestor with human, making it the closest non-human reference for primate lung evolution. Diverging ~25–30 million years ago, it provides critical context for separating human-specific programs from broader mammalian conservation.',
    traits: ['Primate proximity', 'Closest to human non-human model', 'Shared immune architecture', 'Evolutionary bridging'],
    question: 'Which human lung programs emerged after the human-rhesus split versus those retained from the common primate ancestor?',
    otherEvents: `<ul>
      <li>Respiratory fate specification (early gestation): NKX2-1+ ventral foregut formation parallels human and mouse in timing and molecular markers</li>
      <li>Branching morphogenesis (~E30-E100): extensive airway branching generates the conducting airway tree; branching patterns closely mirror human pseudoglandular-stage lung</li>
      <li>Vascular development: pulmonary vasculature develops in concert with airways; alveolar capillary bed forms via angiogenesis similar to human</li>
      <li>Alveolar formation (late gestation): saccular-to-alveolar transition occurs over a longer gestational window than in rodents; alveolar surface area-to-body mass ratio is comparable to human</li>
      <li>Postnatal maturation: alveolarization continues postnatally over months, similar to the prolonged human alveolar development window</li>
      <li>Primate-specific cell types: non-human primates possess distinct immune cell populations (e.g., specialized alveolar macrophages) that influence lung development and injury response</li>
    </ul>`,
    cellInteractions: `<ul>
      <li>Epithelial-immune cross-talk: alveolar macrophages in rhesus lungs exhibit distinct phenotypes compared to rodent macrophages; cross-talk with AT2 cells regulates surfactant homeostasis and host defense</li>
      <li>Primate-specific airway smooth muscle: rhesus has developed smooth muscle layers that respond to acetylcholine and histamine similarly to humans; important for asthma modeling</li>
      <li>Vascular-epithelial coupling: alveolar capillary density in rhesus is comparable to humans; endothelial-epithelial communication involves both VEGF-dependent and independent pathways</li>
      <li>Neuroimmune interactions: pulmonary neuroendocrine cells influence immune cell recruitment in a primate-specific manner; relevant to understanding food allergy and asthma</li>
      <li>Mast cell-epithelial interactions: rhesus mast cells are phenotypically similar to human mast cells; IgE-mediated degranulation mechanisms closely parallel human allergy</li>
    </ul>`,
    moreQuestions: `<ul>
      <li>How does the timing and molecular profile of alveolarization in rhesus compare quantitatively with human, and which mechanisms drive the prolonged postnatal alveolar development window?</li>
      <li>Can single-cell atlases of rhesus fetal lung identify primate-specific cell states or regulatory programs absent in mouse?</li>
      <li>What are the molecular determinants of the rhesus-specific immune cell populations, and how do they influence susceptibility to pulmonary pathogens?</li>
      <li>Does rhesus recapitulate human-specific features such as AGER+ AT1 cells, and what are the implications for translational research?</li>
      <li>Can rhesus models reveal the developmental origins of adult lung diseases such as COPD and asthma better than rodent models?</li>
    </ul>`
  },
  {
    rank: 4,
    id: 'chicken',
    label: 'Chicken',
    color: '#22c55e',
    ink: '#052e16',
    clade: 'Avian anchor',
    structure: 'Parabronchial lung',
    headline: 'Avian lungs introduce flow-through parabronchial architecture and anti-mammalian specialization',
    summary:
      'Chicken captures a derived avian respiratory architecture that evolved independently from the mammalian line. Unidirectional airflow through parabronchi represents a major structural innovation that clarifies which respiratory programs are truly conserved and which were rewired for distinct gas-exchange strategies.',
    traits: ['Bird representative', 'Parabronchial lung', 'Flow-through specialization', 'Anti-mammalian design'],
    question: 'Which respiratory programs are retained despite avian airflow architecture being fundamentally different from mammalian ventilation?',
    otherEvents: `<ul>
      <li>Foregut and lung bud formation (E2-E4): ventral foregut endoderm gives rise to laryngotracheal groove; primary lung buds evaginate into surrounding mesoderm; Nkx2.1 expression is conserved</li>
      <li>Branching morphogenesis (E4-E12): asymmetric branching generates a parabronchial lung; unlike mammalian dichotomy, chicken branching yields a honeycomb-like parabronchial mantle</li>
      <li>Parabronchus formation: tertiary bronchi (atria) form from secondary bronchi; gas exchange tissue (air capillaries) develop around E12-E16</li>
      <li>Vascular remodeling: capillary network surrounds parabronchi; development is simultaneous with airway formation rather than sequential</li>
      <li>Syrinx (vocal organ) development: unique to birds; forms at the tracheobronchial junction; patterned by SHH and BMP signaling</li>
      <li>Pulmonary surfactant evolution: birds lack true AT1/AT2 cells but have surfactant-producing cells; surfactant proteins show evolutionary relationship to mammalian SFTPs</li>
    </ul>`,
    cellInteractions: `<ul>
      <li>Epithelial-mesenchymal signaling: FGF10-FGFR2B maintains epithelial progenitors; SHH from epithelium regulates Fgf10 in mesenchyme via Gli2/3</li>
      <li>Vascular-airway coordination: capillaries develop simultaneously with parabronchi; unlike mouse where vasculature lags behind branching</li>
      <li>Air sac system signaling: nine air sacs (cervical, cranial, caudal, abdominal) develop from ventral lung buds; mechanical stretch from air flow may drive lung growth</li>
      <li>Neural-epithelial interactions: vagus nerve innervates lung; acetylcholine from neurons influences airway development; denervation causes branching abnormalities</li>
      <li>Cartilage patterning: tracheal cartilage rings form in anterior airways; BMP and NOTCH signaling control cartilage differentiation; a distinct program from mammalian branching</li>
    </ul>`,
    moreQuestions: `<ul>
      <li>How does the parabronchial gas exchange system arise from conserved developmental programs, and what are the cellular origins of the air capillary network?</li>
      <li>Is the absence of true AT1/AT2 cell dichotomy in birds a genuine evolutionary loss or a different nomenclature for functionally equivalent cell types?</li>
      <li>What mechanical signals from the developing air sac system influence lung parenchymal patterning and alveolar-like structure formation?</li>
      <li>Can comparative single-cell atlases of chicken and mammalian lungs identify truly conserved progenitor states versus convergent cellular solutions?</li>
      <li>What role does the syrinx play in lung development, and does its patterning share mechanisms with distal airway formation?</li>
    </ul>`
  },
  {
    rank: 5,
    id: 'xenopus',
    label: 'Xenopus',
    color: '#f97316',
    ink: '#ffffff',
    clade: 'Amphibian outgroup',
    structure: 'Simple sac-like lungs',
    headline: 'Xenopus sac lungs mark the early tetrapod terrestrial air-breathing condition',
    summary:
      'African clawed frog (Xenopus laevis) provides the amphibian outgroup for tetrapod lung evolution. Its simple, poorly septated sac lungs represent an early terrestrial respiratory condition, useful for distinguishing ancestral tetrapod programs from later amniote-specific innovations.',
    traits: ['Tetrapod outgroup', 'Sac-like lungs', 'Minimal septation', 'Terrestrial transition'],
    question: 'What respiratory programs first appear with tetrapod air-breathing, before the septation complexity of amniotes?',
    otherEvents: `<ul>
      <li>Foregut specification (NF32-NF33): ventral foregut endoderm activates Nkx2.1 at NF33 (~45 hpf); Wnt/β-catenin activity is detectable prior to Nkx2.1</li>
      <li>Lung bud emergence (NF35): bilateral lung buds evaginate from ventral foregut; simple sac-like structures form by NF52 (~19 dpf); functional for air breathing</li>
      <li>Septation (NF54-NF65): during metamorphosis, septa divide the simple lung sac into multiple chambers; Sox9+ epithelial cells drive septation (not branching tips as in mammals)</li>
      <li>Trachea-esophagus separation (NF34-NF42): complete separation occurs over ~35 hours (vs. ~48 hours in mouse); mutual exclusivity of Nkx2.1+ (ventral) and Sox2+ (dorsal) is strictly conserved</li>
      <li>Surfactant protein expression (NF37+): Sftpc and Sftpb are unambiguous respiratory markers; surfactant-producing cells line the lung epithelium</li>
      <li>Lung regeneration: X. tropicalis retains capacity for lung tissue repair in adulthood; same signaling pathways (FGF, Wnt) and stem cells are reactivated after injury</li>
    </ul>`,
    cellInteractions: `<ul>
      <li>FGF-Wnt-Nkx2.1 epistatic cascade: multiple FGF ligands promote both endoderm and mesoderm development; canonical Wnt/β-catenin is sufficient to specify Nkx2.1+ cells downstream of FGF</li>
      <li>BMP-Wnt cooperation in D-V patterning: BMP/Smad1 and Wnt/β-catenin cooperate in ventral foregut to restrict Sox2 dorsally and activate Nkx2.1 ventrally</li>
      <li>Mesenchymal-epithelial feedback: lateral plate mesoderm secretes FGF7/10 and Wnt2/2b; lung bud epithelium secretes SHH to pattern adjacent mesenchyme</li>
      <li>Regeneration crosstalk: adult lung injury re-activates developmental programs including FGF signaling and Wnt-responsive Nkx2.1+ progenitors</li>
      <li>Pulmonary vasculature: endothelial cells surround the lung epithelium; VEGF signaling guides capillary formation around the lung sac, similar to other tetrapods</li>
    </ul>`,
    moreQuestions: `<ul>
      <li>Why does Xenopus use septation instead of branching morphogenesis for lung expansion, and what determines the switch between these two strategies?</li>
      <li>What is the cellular and molecular basis of adult lung regeneration in Xenopus, and can this capacity be reactivated in mammals?</li>
      <li>How do amphibian surfactant systems compare functionally and molecularly to mammalian AT2 cell surfactant production?</li>
      <li>Do Xenopus lungs contain distinct AT1-like and AT2-like cells (as in mammals), or a single hybrid pneumocyte type?</li>
      <li>Can the externally developing Xenopus embryo serve as a scalable model for CRISPR-based screens of lung developmental genes?</li>
    </ul>`
  },
  {
    rank: 6,
    id: 'lungfish',
    label: 'Lungfish',
    color: '#ef4444',
    ink: '#ffffff',
    clade: 'Sarcopterygian outgroup',
    structure: 'Dipnoan lung',
    headline: 'Lungfish lungs reveal that air-breathing predates the tetrapod–fish divergence',
    summary:
      'Lungfish represent the closest extant relatives of tetrapods among fish. Their dipnoan lungs, used for facultative air-breathing in hypoxic water, show that the genetic toolkit for lung organogenesis—including NKX2-1 and surfactant-like programs—predates the tetrapod transition and was not invented on land.',
    traits: ['Sarcopterygian anchor', 'Last common ancestor with tetrapods', 'Facultative air-breathing', 'Primitive lung genetic program'],
    question: 'Which lung programs predate the tetrapod–fish split, and which evolved specifically in the tetrapod lineage?',
    otherEvents: `<ul>
      <li>Lung formation in development: embryonic lungfish develop paired lungs from the ventral foregut; the developmental program for NKX2-1+ respiratory specification is conserved from other vertebrates</li>
      <li>Dual respiration: adult lungfish possess both lungs and gills; lungs are used primarily for aerial respiration while gills handle aquatic gas exchange under normoxic conditions</li>
      <li>Blood vessel adaptation: pulmonary circulation is adapted for oxygen-rich aerated blood returning from the lungs to the heart; cardiac shunting favors oxygenated blood</li>
      <li>Genomic landscape: Neoceratodus forsteri has the largest genome of any animal (~43 Gb); genome sequencing reveals conserved lung developmental genes with expanded non-coding regulatory regions</li>
      <li>Single-cell atlas insights: scRNA-seq of West African lungfish (Protopterus dolloi) identified cell type diversity consistent with terrestrialization adaptations; both lung and gill cell types are present</li>
      <li>Lung evolution: phylogenetic position between actinopterygians (bony fish without lungs) and tetrapods (with lungs) makes lungfish the key transitional species for understanding lung organ evolution</li>
    </ul>`,
    cellInteractions: `<ul>
      <li>Lung-gill coordination: dual respiratory system requires coordinated signaling between lung epithelium and gill filaments; pulmonary and branchial circuits interact at the level of the heart</li>
      <li>Epithelial-mesenchymal signaling: FGF and BMP gradients pattern the lung bud epithelium; conserved with other tetrapods despite different lung architecture</li>
      <li>Vascular adaptations: pulmonary arteries and veins are distinct from systemic circulation; endothelial-epithelial interactions for gas exchange are conserved</li>
      <li>Terrestrialization signaling: single-cell atlas of West African lungfish reveals gene expression changes consistent with adaptation from aquatic to terrestrial life; shared signatures with tetrapod lung development</li>
      <li>Endothelial-neural interactions: pulmonary innervation controls lung ventilation behavior; may coordinate surfacing frequency with metabolic demand</li>
    </ul>`,
    moreQuestions: `<ul>
      <li>What is the single-cell transcriptomic identity of lungfish lung epithelial cells, and do they represent an ancestral state to mammalian AT1/AT2 cells?</li>
      <li>Does the developmental program for lung bud initiation in lungfish follow the same FGF-Wnt-NKX2-1 cascade as in Xenopus and mouse?</li>
      <li>How did the transition from gill-based to lung-based respiration evolve at the cellular level, and what gene expression changes mediate this transition?</li>
      <li>What is the functional significance of the expanded genome in Neoceratodus forsteri for lung development and terrestrial adaptation?</li>
      <li>Can lungfish lung regeneration provide insights into the reactivation of developmental programs after injury that are relevant to human lung repair?</li>
    </ul>`
  }
];

export const heroMetrics = [
  { label: 'Species anchors', value: '6', detail: 'human to lungfish' },
  { label: 'Homology groups', value: '5', detail: 'cross-species cell programs' },
  { label: 'Ortholog markers', value: '10', detail: 'launch-ready examples' },
  { label: 'Datasets', value: '1', detail: 'comparative cross-species atlas with assumptions' }
];

export const homologyLegend = [
  { id: 'conserved', label: 'Conserved' },
  { id: 'emergent', label: 'Emergent' },
  { id: 'rewired', label: 'Rewired' },
  { id: 'specialized', label: 'Specialized' },
  { id: 'analogous', label: 'Analogous' }
];

export const homologyGroups = [
  {
    label: 'Respiratory epithelial specification',
    anchor: 'NKX2-1 core module',
    summary: 'A shared foregut-linked epithelial program remains one of the strongest homology anchors across vertebrate respiratory organs. NKX2-1+ epithelial identity is conserved from lungfish through mammals.',
    inference: 'Best-supported conserved epithelial identity axis',
    map: {
      lungfish: 'conserved',
      xenopus: 'conserved',
      chicken: 'conserved',
      rhesus: 'conserved',
      mouse: 'conserved',
      human: 'conserved'
    }
  },
  {
    label: 'Gas-interface epithelial compartment',
    anchor: 'EPCAM / AGER-linked distal logic',
    summary: 'The gas-exchange interface is broadly comparable across species, but its anatomical realization shifts from primitive dipnoan sacs to amphibian sac-lungs, avian parabronchi, and mammalian alveoli. AGER marks the specialized mammalian alveolar Type I cell.',
    inference: 'Conserved function with increasingly divergent structural packaging',
    map: {
      lungfish: 'analogous',
      xenopus: 'emergent',
      chicken: 'specialized',
      rhesus: 'specialized',
      mouse: 'specialized',
      human: 'specialized'
    }
  },
  {
    label: 'Mucociliary airway defense',
    anchor: 'FOXJ1-centered epithelial defense program',
    summary: 'Ciliated and barrier-defense programs are conserved in terrestrial tetrapods from Xenopus to human, though compartment boundaries and abundance vary. Lungfish lack a true airway compartment and mucociliary program.',
    inference: 'Conserved defense logic emerging with tetrapod terrestrial air-breathing',
    map: {
      lungfish: 'analogous',
      xenopus: 'conserved',
      chicken: 'conserved',
      rhesus: 'specialized',
      mouse: 'specialized',
      human: 'specialized'
    }
  },
  {
    label: 'Structural mesenchymal scaffold',
    anchor: 'COL1A1 / ACTA2 support network',
    summary: 'Mesenchymal support programs persist across all vertebrate lungs from lungfish to human. The basic fibroblast and contractile cell framework adapts to increasing organ size and structural complexity but remains a deeply shared scaffold.',
    inference: 'Deeply conserved stromal support axis',
    map: {
      lungfish: 'conserved',
      xenopus: 'conserved',
      chicken: 'conserved',
      rhesus: 'conserved',
      mouse: 'conserved',
      human: 'conserved'
    }
  },
  {
    label: 'Resident immune surveillance',
    anchor: 'CSF1R / C1QA macrophage logic',
    summary: 'Myeloid surveillance programs are broadly shared across lungfish, amphibians, birds, and mammals. Tissue-resident macrophage logic appears in the last common ancestor of lungfish and tetrapods, with mammalian enrichment of repair-coupled residency.',
    inference: 'Conserved immune core with mammalian residency enrichment',
    map: {
      lungfish: 'conserved',
      xenopus: 'conserved',
      chicken: 'conserved',
      rhesus: 'conserved',
      mouse: 'conserved',
      human: 'specialized'
    }
  }
];

export const programCatalog = [
  {
    name: 'Epithelial respiratory identity',
    category: 'Conserved program',
    comparison: 'Lungfish -> xenopus -> chicken -> mouse -> human',
    summary: 'Core epithelial specification logic (NKX2-1 / EPCAM / KRT8) is retained across the full backbone from lungfish to human, even as lung anatomy transforms from primitive dipnoan sacs to mammalian alveoli.',
    evidence: 'Anchored by transcription-factor continuity and epithelial marker orthology across >400 million years.',
    anchors: ['NKX2-1', 'EPCAM', 'KRT8']
  },
  {
    name: 'Distal gas-exchange specialization',
    category: 'Divergent program',
    comparison: 'Xenopus / chicken / mouse / human',
    summary: 'Gas-exchange cell states remain comparable in function while diverging in structural packaging: simple amphibian sac → avian parabronchi → mammalian alveoli. AGER marks the derived mammalian alveolar Type I program.',
    evidence: 'Best read as homologous function plus species-specific architectural innovation layered on top of conserved NKX2-1 identity.',
    anchors: ['AGER', 'SFTPB', 'CLDN18']
  },
  {
    name: 'Mucociliary airway defense',
    category: 'Conserved program',
    comparison: 'Xenopus -> chicken -> human',
    summary: 'FOXJ1-driven ciliated defense programs emerge with terrestrial tetrapod air-breathing and are broadly conserved, though the scale and anatomical compartmentalization intensify from amphibian to mammalian complexity.',
    evidence: 'Conservation is clearer in signaling and ciliogenesis logic than in exact anatomical compartment extent.',
    anchors: ['FOXJ1', 'KRT19', 'MUC1']
  },
  {
    name: 'Avian parabronchial remodeling',
    category: 'Divergent program',
    comparison: 'Chicken vs. xenopus -> human',
    summary: 'Avian lungs independently evolved parabronchial architecture for unidirectional airflow, rewiring structural and epithelial programs without erasing older respiratory modules. A strong example of convergent innovation layered on tetrapod identity.',
    evidence: 'Chicken retains NKX2-1 but reconfigures distal patterning and surfactant programs relative to mammalian alveoli.',
    anchors: ['SOX5', 'COL1A1', 'EPCAM']
  },
  {
    name: 'Mammalian alveolar and surfactant emphasis',
    category: 'Divergent program',
    comparison: 'Mouse / rhesus -> human',
    summary: 'Mammalian lungs intensify alveolar and surfactant programs beyond the amphibian and avian condition, producing a distinctive distal endpoint shared across primates and rodents. Rhesus bridges the rodent-to-human transition.',
    evidence: 'Useful for separating homologous distal logic from mammalian-specific elaboration and human-specific immune enrichment.',
    anchors: ['SFTPA1', 'SFTPC', 'AGER']
  }
];

export const orthologMarkerCatalog = [
  {
    gene: 'NKX2-1',
    homologGroup: 'Respiratory epithelial specification',
    speciesFocus: 'Lungfish -> human',
    interpretation: 'Core ortholog marker',
    program: 'Conserved epithelial identity',
    summary: 'Tracks the deepest shared respiratory epithelial specification logic across the full vertebrate backbone. Expressed in all lungfish and tetrapod respiratory organs, anchoring the most ancient conserved program in this resource.'
  },
  {
    gene: 'SOX9',
    homologGroup: 'Distal epithelial patterning',
    speciesFocus: 'Xenopus -> human',
    interpretation: 'Patterning-associated ortholog marker',
    program: 'Distal compartment emergence',
    summary: 'Helps compare distal epithelial patterning and branching logic across tetrapod lungs, from amphibian sac-lungs to avian parabronchi and mammalian alveoli.'
  },
  {
    gene: 'EPCAM',
    homologGroup: 'Gas-interface epithelial compartment',
    speciesFocus: 'Lungfish -> human',
    interpretation: 'Broad epithelial ortholog marker',
    program: 'Shared epithelial envelope',
    summary: 'Useful for comparing the epithelial surface logic of respiratory tissues from lungfish dipnoan lungs through all tetrapod lineages, regardless of anatomical divergence.'
  },
  {
    gene: 'FOXJ1',
    homologGroup: 'Mucociliary airway defense',
    speciesFocus: 'Xenopus -> rhesus',
    interpretation: 'Ciliogenesis ortholog marker',
    program: 'Barrier and clearance',
    summary: 'Anchors ciliated defense programs across tetrapod airway-like compartments. Not applicable to lungfish which lack a true mucociliary airway. Conserved in terrestrial tetrapods from amphibian to primate.'
  },
  {
    gene: 'COL1A1',
    homologGroup: 'Structural mesenchymal scaffold',
    speciesFocus: 'Lungfish -> human',
    interpretation: 'Support-stroma ortholog marker',
    program: 'Septation and support',
    summary: 'Highlights the conserved structural scaffold behind lungfish, amphibian, avian, and mammalian respiratory architecture. Deepest vertebrate-conserved stromal marker in the catalog.'
  },
  {
    gene: 'ACTA2',
    homologGroup: 'Structural mesenchymal scaffold',
    speciesFocus: 'Xenopus -> mouse',
    interpretation: 'Contractile support-state marker',
    program: 'Mechanical support and airway control',
    summary: 'Captures conserved contractile support programs across tetrapod lungs, highlighting how airway wall and vascular smooth muscle programs adapt to different lung architectures.'
  },
  {
    gene: 'AGER',
    homologGroup: 'Gas-interface epithelial compartment',
    speciesFocus: 'Mouse -> human',
    interpretation: 'Late distal specialization marker',
    program: 'Mammalian alveolar Type I specialization',
    summary: 'Best used to compare derived mammalian distal gas-interface states rather than the deepest conserved epithelial program. Expressed in avian parabronchi but most enriched in mammalian alveolar Type I cells.'
  },
  {
    gene: 'SFTPC',
    homologGroup: 'Gas-interface epithelial compartment',
    speciesFocus: 'Mouse -> human',
    interpretation: 'Mammalian specialization marker',
    program: 'Alveolar surfactant module',
    summary: 'Represents a mammalian surfactant program layered on top of the older vertebrate respiratory identity. Rhesus provides the closest primate reference for this program.'
  },
  {
    gene: 'CSF1R',
    homologGroup: 'Resident immune surveillance',
    speciesFocus: 'Lungfish -> human',
    interpretation: 'Myeloid surveillance marker',
    program: 'Tissue-resident immune logic',
    summary: 'Supports comparison of macrophage-like surveillance programs across the full backbone from lungfish dipnoan lungs through tetrapods. One of the deepest conserved immune programs in the catalog.'
  },
  {
    gene: 'C1QA',
    homologGroup: 'Resident immune surveillance',
    speciesFocus: 'Xenopus -> human',
    interpretation: 'Resident macrophage-associated marker',
    program: 'Repair-linked immune residency',
    summary: 'Helps distinguish broad myeloid surveillance in early tetrapods from mammalian tissue-residency enrichment. Expressed in avian and amphibian lungs but enriched in mammalian alveolar macrophages.'
  }
];

export const orthologSearchSuggestions = ['NKX2-1', 'SOX9', 'EPCAM', 'FOXJ1', 'C1QA'];

export const datasetReleases = [
  {
    id: 'LE-DS-001',
    speciesScope: 'Human · Mouse · Rhesus · Chicken · Xenopus · Lungfish',
    assays: 'snRNA-seq + scRNA-seq',
    status: 'Metadata',
    note: 'Cross-species single-cell atlas tracking evolutionary conservation and divergence in lung cell fates.',
    url: './#datasets/LE-DS-001'
  }
];

export const evidenceHighlights = [
  { label: 'Backbone species', value: '6 anchors', detail: 'human -> mouse -> rhesus -> chicken -> xenopus -> lungfish' },
  { label: 'Primary filters', value: '6', detail: 'species, clade, structure, cell type, homolog group, dataset' },
  { label: 'Homology groups', value: '5', detail: 'epithelial, gas-interface, mucociliary, stromal, immune' },
  { label: 'Assumption notes', value: '1', detail: 'each dataset carries homolog interpretation context' }
];

export const coreQuestions = [
  'How do respiratory structures and cell states evolve from lungfish sac-like dipnoan lungs to amphibian sac-lungs, avian parabronchi, and mammalian alveoli?',
  'Which respiratory programs are deeply conserved across vertebrate evolution?',
  'Which cell states appear as later lineage innovations rather than ancient shared programs?',
  'How should homologous versus analogous respiratory cell states be represented in a comparative single-cell portal?'
];

export const targetUsers = [
  'Evolutionary biologists',
  'Comparative genomics researchers',
  'Developmental biologists',
  'Lung biology researchers'
];

export const scopeBoundaries = [
  'The MVP is limited to a six-anchor vertebrate comparison rather than a full phylogenetic survey.',
  'The organizing axis is comparative homology, not a generic species catalog.',
  'Homolog assignments are presented as explicit assumptions rather than definitive final truth.'
];

export const metadataPriorities = [
  'Species',
  'Clade',
  'Respiratory structure / organ',
  'Cell type',
  'Homolog group',
  'Conserved or divergent program',
  'Dataset / source',
  'Provenance and homolog assumptions'
];

export const methodsResources = [
  {
    title: 'Homology interpretation guide',
    detail: 'Explains how conserved, emergent, rewired, specialized, and analogous labels should be read in the MVP.'
  },
  {
    title: 'Ortholog marker notes',
    detail: 'Summarizes which genes are treated as broad vertebrate anchors versus later lineage-specific specializations.'
  },
  {
    title: 'Comparative provenance cards',
    detail: 'Expose dataset scope, structure coverage, and current homolog-confidence assumptions for each release.'
  }
];

export const provenanceHistory = [
  '2026-03-18 four-database scientific program defined',
  '2026-04-03 lungevo selected as the next implementation target',
  '2026-04-03 lungevo homology-first MVP workspace created'
];

export const routeCopy = {
  home: {
    eyebrow: 'Evolution axis',
    title: 'Compare lung evolution across a six-species vertebrate backbone',
    description: 'Use the homepage to orient around species anchors, cell-type homology, conserved versus divergent programs, and comparative dataset scope.'
  },
  species: {
    eyebrow: 'Species backbone',
    title: 'Human to lungfish respiratory structure comparison',
    description: 'Browse the comparative backbone through human, mouse, rhesus, chicken, xenopus, and lungfish respiratory systems.'
  },
  programs: {
    eyebrow: 'Comparative programs',
    title: 'Conserved and divergent respiratory programs',
    description: 'Inspect which transcriptional and cellular programs appear retained, rewired, or newly specialized across the vertebrate backbone.'
  },
  orthologs: {
    eyebrow: 'Homology map',
    title: 'Cell-type homology and ortholog markers',
    description: 'Use the homology map and marker spotlight to connect cross-species cell programs without collapsing distinct anatomical innovations.'
  },
  datasets: {
    eyebrow: 'Comparative releases',
    title: 'Datasets, provenance, and homolog assumptions',
    description: 'Review the current datasets, their species coverage, and the explicit assumptions behind homology interpretation.'
  },
  about: {
    eyebrow: 'Mission and scope',
    title: 'Why lungevo exists inside the four-database program',
    description: 'Clarify the scientific mission, scope boundaries, target users, and how lungevo stays distinct from development, infection, and cancer portals.'
  }
};

export const bundleCrossLinks = {
  home: [
    {
      siteId: 'lungdev',
      route: 'atlas',
      title: 'Compare species anchors with the human developmental atlas',
      summary: 'Use developmental stage structure to separate vertebrate conservation from human maturation-specific programs.'
    },
    {
      siteId: 'lunginf',
      route: 'signals',
      title: 'Check conserved respiratory programs against inflammatory signaling',
      summary: 'Move into infection signal modules to see whether defense and repair genes overlap with comparative respiratory programs.'
    },
    {
      siteId: 'lungcancer',
      route: 'biomarkers',
      title: 'Compare conserved respiratory programs with tumor biomarkers',
      summary: 'Use lung cancer biomarkers to ask which malignant programs reuse broader respiratory lineage signals.'
    }
  ],
  species: [
    {
      siteId: 'lungdev',
      route: 'atlas',
      title: 'Compare species UMAP views with the human developmental atlas',
      summary: 'Use developmental stage views to keep temporal maturation visible while reading the comparative species backbone.'
    },
    {
      siteId: 'lunginf',
      route: 'conditions',
      title: 'Contrast comparative species anchors with infected lung conditions',
      summary: 'Move from species-centered comparison into healthy-versus-infected condition analysis.'
    }
  ],
  programs: [
    {
      siteId: 'lungdev',
      route: 'lineages',
      title: 'Compare conserved programs with developmental trajectories',
      summary: 'Use lineage stories to ask whether comparative programs map onto specific maturation transitions.'
    },
    {
      siteId: 'lungcancer',
      route: 'biomarkers',
      title: 'Check conserved programs against tumor ecosystem biomarkers',
      summary: 'Use biomarker search to compare retained respiratory programs with malignant and microenvironment signatures.'
    }
  ],
  orthologs: [
    {
      siteId: 'lungdev',
      route: 'markers',
      title: 'Compare ortholog markers with developmental marker genes',
      summary: 'Use developmental marker search to test which ortholog anchors remain interpretable in stage-resolved human lung data.'
    },
    {
      siteId: 'lunginf',
      route: 'signals',
      title: 'Compare ortholog markers with infection-linked signal genes',
      summary: 'Move to the infection signal workspace to check whether defense and injury genes stay comparable across species.'
    }
  ],
  datasets: [
    {
      siteId: 'lungdev',
      route: 'datasets',
      title: 'Inspect the development release table',
      summary: 'Compare comparative species releases against stage-resolved human development provenance.'
    },
    {
      siteId: 'lunginf',
      route: 'datasets',
      title: 'Inspect the infection release table',
      summary: 'Use the infection dataset route to contrast condition-based release framing with species-based comparative releases.'
    }
  ],
  about: [
    {
      siteId: 'lungdev',
      route: 'home',
      title: 'See how development keeps temporal order primary',
      summary: 'The development portal is organized around stage progression and lineage emergence rather than homolog mapping.'
    },
    {
      siteId: 'lunginf',
      route: 'home',
      title: 'See how infection keeps host response and disease context primary',
      summary: 'The infection portal reads lung biology through pathogen class, inflammatory state, and tissue repair rather than clade position.'
    },
    {
      siteId: 'lungcancer',
      route: 'home',
      title: 'See how cancer keeps malignant ecosystems and clinical heterogeneity primary',
      summary: 'The cancer portal uses subtype, treatment, and microenvironment context instead of species anchors and homolog confidence.'
    }
  ]
};

export const launchChecklist = [
  'Route-complete MVP across home, species, programs, orthologs, datasets, and about',
  'Homology-first homepage narrative tied to the six-species comparative chain',
  'Ortholog marker spotlight and searchable comparative catalog',
  'Comparative dataset table with provenance and homolog-assumption notes',
  'Cross-linked bundle metadata, mobile nav shell, and custom-domain deployment wiring',
  'Build and regression checks updated for lungevo'
];
