export const siteConfig = {
  siteName: 'LungEvo',
  tagline: 'Comparative lung evolution portal for species-linked programs and conserved biology.',
  themeKey: 'green',
  routes: ['home', 'species', 'programs', 'orthologs', 'datasets', 'about'],
  navLabels: {
    home: 'Home',
    species: 'Species',
    programs: 'Programs',
    orthologs: 'Orthologs',
    datasets: 'Datasets',
    about: 'About'
  },
  hero: {
    eyebrow: 'Evolution-focused prototype',
    title: 'Compare species, conserved programs, and ortholog-linked lung biology',
    description:
      'LungEvo is built for cross-species discovery, connecting conserved cell programs, ortholog markers, and evolutionary innovation across lung systems.'
  },
  metrics: [
    { label: 'Species represented', value: '9' },
    { label: 'Conserved programs', value: '31' },
    { label: 'Ortholog panels', value: '24' },
    { label: 'Comparative datasets', value: '13' }
  ],
  spotlightCards: [
    { title: 'Species browser', text: 'Contrast mammalian and non-mammalian lung references within one comparative frame.' },
    { title: 'Conserved programs', text: 'Track shared epithelial, stromal, and immune programs across species.' },
    { title: 'Innovation watchlist', text: 'Highlight species-specific features and candidate evolutionary innovations.' }
  ],
  moduleCards: [
    { title: 'Ortholog explorer', text: 'Link marker genes to ortholog tables and comparative annotations.' },
    { title: 'Program conservation', text: 'Rank pathways and cell states by conservation strength.' },
    { title: 'Comparative datasets', text: 'Access cross-species atlases, references, and downloadable summaries.' }
  ],
  datasets: [
    'Cross-species single-cell references',
    'Ortholog marker tables',
    'Conservation score matrices',
    'Phylogeny-linked annotation packs'
  ],
  about:
    'Prototype for the comparative evolution portal in the four-database lung program.'
};
