export const DATA_VERSION = '2026-04-03.lungevo-mvp.v1';
export const DETERMINISTIC_SEED = 20260403;

export const siteMeta = {
  siteId: 'lungevo',
  label: 'lungevo',
  title: 'Lung Evolution Atlas',
  strapline:
    'A database of lung evolution from fish to amphibians, tortoise, chicken, and human, revealing conserved and divergent respiratory cell programs.',
  heroIntro:
    'Compare how respiratory structures and cell programs shift from swim bladder-like organs to sac-like lungs, septated reptilian lungs, avian parabronchi, and mammalian alveoli.',
  mission:
    'Create a comparative evolutionary resource for studying conserved and divergent respiratory cell programs across vertebrate species.',
  release: 'Prototype release 0.1',
  coverage: 'Homology-first MVP across five vertebrate anchors',
  focus:
    'Homology mapping, conserved versus divergent programs, ortholog markers, and explicit comparative assumptions.',
  defaultTheme: 'lungevo'
};

export const databasePortfolio = [
  {
    id: 'lungdev',
    label: 'lungdev',
    axis: 'Development',
    status: 'Implemented MVP',
    summary: 'Stage-resolved developmental atlas from early fetal lung to mature adulthood.'
  },
  {
    id: 'lunginf',
    label: 'lungInf',
    axis: 'Infection / inflammation',
    status: 'Architecture scoped',
    summary: 'Host response, pathogen-specific remodeling, and injury-repair programs.'
  },
  {
    id: 'lungcancer',
    label: 'lungcancer',
    axis: 'Cancer',
    status: 'Architecture scoped',
    summary: 'Malignant ecosystems, microenvironment remodeling, and clinical heterogeneity.'
  },
  {
    id: 'lungevo',
    label: 'lungevo',
    axis: 'Evolution',
    status: 'Active prototype',
    summary: 'Cross-species respiratory programs, homology, and lineage innovation.'
  }
];

export const navigationItems = [
  { id: 'home', label: 'Home', kicker: 'Comparative program overview' },
  { id: 'species', label: 'Species', kicker: 'Fish to human backbone' },
  { id: 'programs', label: 'Programs', kicker: 'Conserved and divergent signals' },
  { id: 'orthologs', label: 'Orthologs', kicker: 'Homology map and marker search' },
  { id: 'datasets', label: 'Datasets', kicker: 'Comparative releases and provenance' },
  { id: 'about', label: 'About', kicker: 'Mission, scope, and assumptions' }
];

export const speciesBackbone = [
  {
    rank: 1,
    id: 'fish',
    label: 'Fish',
    color: '#ef4444',
    ink: '#ffffff',
    clade: 'Teleost anchor',
    structure: 'Swim bladder-related respiratory organ',
    headline: 'Aquatic buoyancy organs frame the earliest comparative anchor',
    summary:
      'Fish provide the outgroup for respiratory epithelial logic and help separate ancestral gas-interface programs from later terrestrial lung innovations.',
    traits: ['Aquatic setting', 'Gas-bladder epithelium', 'Early epithelial specification'],
    question: 'Which respiratory epithelial programs predate terrestrial lungs?'
  },
  {
    rank: 2,
    id: 'amphibian',
    label: 'Amphibian',
    color: '#f97316',
    ink: '#ffffff',
    clade: 'Tetrapod transition',
    structure: 'Simple sac-like lungs',
    headline: 'Tetrapod sac lungs mark the transition to air-breathing tissues',
    summary:
      'Amphibians capture the early terrestrial lung condition, with broad sac-like respiratory compartments and relatively simple structural subdivision.',
    traits: ['Terrestrial transition', 'Sac-like lung', 'Early septation logic'],
    question: 'Which lung cell states appear with the first terrestrial respiratory organs?'
  },
  {
    rank: 3,
    id: 'tortoise',
    label: 'Tortoise',
    color: '#facc15',
    ink: '#1f2937',
    clade: 'Reptile anchor',
    structure: 'Septated faveolar lung',
    headline: 'Reptilian partitioning expands structural complexity without avian flow-through design',
    summary:
      'Tortoise acts as the reptilian anchor for compartmentalization, mesenchymal support, and epithelial diversification before avian and mammalian specializations split further.',
    traits: ['Reptile representative', 'Faveolar architecture', 'Septated support stroma'],
    question: 'What structural and stromal programs become more partitioned in reptilian lungs?'
  },
  {
    rank: 4,
    id: 'chicken',
    label: 'Chicken',
    color: '#22c55e',
    ink: '#052e16',
    clade: 'Avian anchor',
    structure: 'Parabronchial lung',
    headline: 'Avian lungs introduce highly derived airflow and epithelial organization',
    summary:
      'Chicken captures a derived avian architecture, clarifying which respiratory programs are conserved and which were rewired for unidirectional airflow.',
    traits: ['Bird representative', 'Parabronchi', 'Flow-through specialization'],
    question: 'Which cell programs are retained despite avian airflow innovations?'
  },
  {
    rank: 5,
    id: 'human',
    label: 'Human',
    color: '#3b82f6',
    ink: '#ffffff',
    clade: 'Mammal anchor',
    structure: 'Alveolar lung',
    headline: 'Mammalian alveoli define the distal specialization endpoint',
    summary:
      'Human provides the mammalian endpoint for alveolar specialization, surfactant programs, and complex immune-stromal residency in mature lung tissue.',
    traits: ['Mammal representative', 'Alveoli', 'Surfactant specialization'],
    question: 'Which mammalian cell programs are true innovations rather than conserved vertebrate modules?'
  }
];

export const heroMetrics = [
  { label: 'Species anchors', value: '5', detail: 'fish to human' },
  { label: 'Homology groups', value: '5', detail: 'cross-species cell programs' },
  { label: 'Ortholog markers', value: '10', detail: 'launch-ready examples' },
  { label: 'Prototype datasets', value: '5', detail: 'comparative releases with assumptions' }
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
    summary: 'A shared foregut-linked epithelial program remains one of the strongest homology anchors across vertebrate respiratory organs.',
    inference: 'Best-supported conserved epithelial identity axis',
    map: {
      fish: 'analogous',
      amphibian: 'conserved',
      tortoise: 'conserved',
      chicken: 'conserved',
      human: 'conserved'
    }
  },
  {
    label: 'Gas-interface epithelial compartment',
    anchor: 'EPCAM / AGER-linked distal logic',
    summary: 'The gas-exchange interface is broadly comparable across species, but its anatomical realization shifts from simple sacs and faveoli to parabronchi and alveoli.',
    inference: 'Conserved function with structurally divergent execution',
    map: {
      fish: 'analogous',
      amphibian: 'emergent',
      tortoise: 'rewired',
      chicken: 'specialized',
      human: 'specialized'
    }
  },
  {
    label: 'Mucociliary airway defense',
    anchor: 'FOXJ1-centered epithelial defense program',
    summary: 'Ciliated and barrier-defense programs recur across vertebrates, but airway compartment boundaries and scale vary substantially.',
    inference: 'Conserved defense logic with lineage-specific expansion',
    map: {
      fish: 'emergent',
      amphibian: 'conserved',
      tortoise: 'conserved',
      chicken: 'rewired',
      human: 'specialized'
    }
  },
  {
    label: 'Structural mesenchymal scaffold',
    anchor: 'COL1A1 / ACTA2 support network',
    summary: 'Mesenchymal support programs persist across the backbone while adapting to septation, parabronchial support, and alveolar microarchitecture.',
    inference: 'Deeply conserved stromal support axis',
    map: {
      fish: 'conserved',
      amphibian: 'conserved',
      tortoise: 'rewired',
      chicken: 'rewired',
      human: 'specialized'
    }
  },
  {
    label: 'Resident immune surveillance',
    anchor: 'CSF1R / C1QA macrophage logic',
    summary: 'Myeloid surveillance programs are broadly shared, but tissue residency and local repair coupling intensify in later vertebrate lungs.',
    inference: 'Conserved immune core with mammalian residency enrichment',
    map: {
      fish: 'conserved',
      amphibian: 'conserved',
      tortoise: 'conserved',
      chicken: 'conserved',
      human: 'specialized'
    }
  }
];

export const programCatalog = [
  {
    name: 'Epithelial respiratory identity',
    category: 'Conserved program',
    comparison: 'Fish -> amphibian -> tortoise -> chicken -> human',
    summary: 'Core epithelial specification logic is retained across the backbone even when organ geometry changes dramatically.',
    evidence: 'Anchored by transcription-factor continuity and epithelial marker orthology.',
    anchors: ['NKX2-1', 'EPCAM', 'KRT8']
  },
  {
    name: 'Distal gas-exchange specialization',
    category: 'Divergent program',
    comparison: 'Amphibian / tortoise / chicken / human',
    summary: 'Gas-exchange cell states remain comparable in function while diverging in structural packaging and terminal specialization.',
    evidence: 'Best read as homologous function plus species-specific architectural innovation.',
    anchors: ['AGER', 'SFTPB', 'CLDN18']
  },
  {
    name: 'Mucociliary barrier defense',
    category: 'Conserved program',
    comparison: 'Amphibian -> human',
    summary: 'Airway defense modules recur broadly across tetrapods, though epithelial boundaries and abundance shift by lineage.',
    evidence: 'Conservation is clearer in signaling logic than in exact anatomical compartment size.',
    anchors: ['FOXJ1', 'KRT19', 'MUC1']
  },
  {
    name: 'Flow-through avian remodeling',
    category: 'Divergent program',
    comparison: 'Tortoise -> chicken',
    summary: 'Avian lungs rewire structural and epithelial programs to support parabronchial airflow without erasing older respiratory modules entirely.',
    evidence: 'A strong example of lineage innovation layered on top of vertebrate respiratory identity.',
    anchors: ['SOX5', 'COL1A1', 'EPCAM']
  },
  {
    name: 'Alveolar maturation and surfactant emphasis',
    category: 'Divergent program',
    comparison: 'Chicken -> human',
    summary: 'Mammalian lungs intensify alveolar and surfactant programs beyond the avian condition, producing a distinctive distal endpoint.',
    evidence: 'Useful for separating homologous distal logic from mammalian-specific elaboration.',
    anchors: ['SFTPA1', 'SFTPC', 'AGER']
  }
];

export const orthologMarkerCatalog = [
  {
    gene: 'NKX2-1',
    homologGroup: 'Respiratory epithelial specification',
    speciesFocus: 'Fish -> human',
    interpretation: 'Core ortholog marker',
    program: 'Conserved epithelial identity',
    summary: 'Tracks the deepest shared respiratory epithelial specification logic across the comparative backbone.'
  },
  {
    gene: 'SOX9',
    homologGroup: 'Distal epithelial patterning',
    speciesFocus: 'Amphibian -> human',
    interpretation: 'Patterning-associated ortholog marker',
    program: 'Distal compartment emergence',
    summary: 'Helps compare distal epithelial branching and compartmentalization across tetrapod lungs.'
  },
  {
    gene: 'EPCAM',
    homologGroup: 'Gas-interface epithelial compartment',
    speciesFocus: 'Fish -> human',
    interpretation: 'Broad epithelial ortholog marker',
    program: 'Shared epithelial envelope',
    summary: 'Useful for comparing the epithelial surface logic of respiratory tissues even when anatomy differs.'
  },
  {
    gene: 'FOXJ1',
    homologGroup: 'Mucociliary airway defense',
    speciesFocus: 'Amphibian -> human',
    interpretation: 'Ciliogenesis ortholog marker',
    program: 'Barrier and clearance',
    summary: 'Anchors ciliated defense programs across airway-like compartments in multiple vertebrate lineages.'
  },
  {
    gene: 'COL1A1',
    homologGroup: 'Structural mesenchymal scaffold',
    speciesFocus: 'Tortoise -> human',
    interpretation: 'Support-stroma ortholog marker',
    program: 'Septation and support',
    summary: 'Highlights the structural scaffold behind reptilian, avian, and mammalian respiratory architecture.'
  },
  {
    gene: 'ACTA2',
    homologGroup: 'Structural mesenchymal scaffold',
    speciesFocus: 'Amphibian -> human',
    interpretation: 'Contractile support-state marker',
    program: 'Mechanical support and airway control',
    summary: 'Captures conserved contractile support programs despite major anatomical diversification.'
  },
  {
    gene: 'AGER',
    homologGroup: 'Gas-interface epithelial compartment',
    speciesFocus: 'Chicken -> human',
    interpretation: 'Late distal specialization marker',
    program: 'Mammalian distal specialization',
    summary: 'Best used to compare derived distal gas-interface states rather than the deepest conserved epithelial program.'
  },
  {
    gene: 'SFTPC',
    homologGroup: 'Gas-interface epithelial compartment',
    speciesFocus: 'Human-focused endpoint',
    interpretation: 'Mammalian specialization marker',
    program: 'Alveolar surfactant module',
    summary: 'Represents a strong mammalian endpoint program layered on top of older vertebrate respiratory logic.'
  },
  {
    gene: 'CSF1R',
    homologGroup: 'Resident immune surveillance',
    speciesFocus: 'Fish -> human',
    interpretation: 'Myeloid surveillance marker',
    program: 'Tissue-resident immune logic',
    summary: 'Supports comparison of macrophage-like surveillance programs across vertebrate respiratory tissues.'
  },
  {
    gene: 'C1QA',
    homologGroup: 'Resident immune surveillance',
    speciesFocus: 'Tortoise -> human',
    interpretation: 'Resident macrophage-associated marker',
    program: 'Repair-linked immune residency',
    summary: 'Helps distinguish broad myeloid surveillance from later mammalian tissue-residency enrichment.'
  }
];

export const orthologSearchSuggestions = ['NKX2-1', 'SOX9', 'EPCAM', 'FOXJ1', 'C1QA'];

export const datasetReleases = [
  {
    id: 'LE-DS-001',
    title: 'Teleost swim bladder epithelial reference',
    speciesScope: 'Fish',
    structure: 'Swim bladder-related organ',
    cells: '29,400 cells',
    assays: 'scRNA-seq',
    status: 'Prototype metadata',
    note: 'Outgroup-style anchor for separating ancestral epithelial logic from terrestrial lung innovations.'
  },
  {
    id: 'LE-DS-002',
    title: 'Amphibian sac-lung atlas',
    speciesScope: 'Amphibian',
    structure: 'Simple sac-like lung',
    cells: '24,800 cells',
    assays: 'scRNA-seq + histology anchors',
    status: 'Prototype metadata',
    note: 'Defines the early tetrapod respiratory reference for homology interpretation.'
  },
  {
    id: 'LE-DS-003',
    title: 'Tortoise septated lung comparative panel',
    speciesScope: 'Tortoise',
    structure: 'Faveolar reptilian lung',
    cells: '31,900 cells',
    assays: 'scRNA-seq',
    status: 'Prototype metadata',
    note: 'Provides the reptile anchor for support-stroma partitioning and epithelial compartment comparison.'
  },
  {
    id: 'LE-DS-004',
    title: 'Chicken parabronchial respiratory atlas',
    speciesScope: 'Chicken',
    structure: 'Parabronchial avian lung',
    cells: '36,200 cells',
    assays: 'scRNA-seq + spatial annotations',
    status: 'Prototype metadata',
    note: 'Captures avian airflow-related remodeling and derived epithelial organization.'
  },
  {
    id: 'LE-DS-005',
    title: 'Human alveolar endpoint reference',
    speciesScope: 'Human',
    structure: 'Alveolar mammalian lung',
    cells: '58,600 cells',
    assays: 'snRNA-seq + scRNA-seq',
    status: 'Prototype metadata',
    note: 'Defines the mammalian endpoint for alveolar specialization and ortholog interpretation.'
  }
];

export const evidenceHighlights = [
  { label: 'Backbone species', value: '5 anchors', detail: 'fish -> amphibian -> tortoise -> chicken -> human' },
  { label: 'Primary filters', value: '6', detail: 'species, clade, structure, cell type, homolog group, dataset' },
  { label: 'Homology groups', value: '5', detail: 'epithelial, gas-interface, mucociliary, stromal, immune' },
  { label: 'Assumption notes', value: '5', detail: 'each prototype dataset carries homolog interpretation context' }
];

export const coreQuestions = [
  'How do respiratory structures and cell states evolve from fish to amphibians, tortoise, chicken, and humans?',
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
  'The MVP is limited to a five-anchor vertebrate comparison rather than a full phylogenetic survey.',
  'The organizing axis is comparative homology, not a generic species catalog.',
  'Homolog assignments are presented as explicit prototype assumptions rather than definitive final truth.'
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
    title: 'Compare lung evolution across a five-species vertebrate backbone',
    description: 'Use the homepage to orient around species anchors, cell-type homology, conserved versus divergent programs, and comparative dataset scope.'
  },
  species: {
    eyebrow: 'Species backbone',
    title: 'Fish to human respiratory structure comparison',
    description: 'Browse the comparative backbone through fish, amphibian, tortoise, chicken, and human respiratory systems.'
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
    description: 'Review the current prototype datasets, their species coverage, and the explicit assumptions behind homology interpretation.'
  },
  about: {
    eyebrow: 'Mission and scope',
    title: 'Why lungevo exists inside the four-database program',
    description: 'Clarify the scientific mission, scope boundaries, target users, and how lungevo stays distinct from development, infection, and cancer portals.'
  }
};

export const launchChecklist = [
  'Route-complete MVP across home, species, programs, orthologs, datasets, and about',
  'Homology-first homepage narrative tied to the five-species comparative chain',
  'Ortholog marker spotlight and searchable comparative catalog',
  'Comparative dataset table with provenance and homolog-assumption notes',
  'Build and regression checks updated for lungevo'
];
