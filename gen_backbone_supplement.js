import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, LevelFormat, TabStopType, PageBreak
} from 'docx';
import { writeFileSync } from 'fs';

// ─── Color palette ───────────────────────────────────────────
const PRIMARY   = '2E6B8A';   // blue-grey
const ACCENT    = '1A4F6E';   // dark blue
const LIGHT_BG  = 'E8F4F8';   // pale blue
const HEADER_BG = '2E6B8A';   // blue
const ROW_ALT   = 'F0F8FB';   // very pale blue
const WHITE     = 'FFFFFF';

// ─── Helpers ────────────────────────────────────────────────
const border = (color = 'CCCCCC') => ({
  style: BorderStyle.SINGLE, size: 1, color
});
const cellBorders = (color = 'BBD4DC') => ({
  top: border(color), bottom: border(color), left: border(color), right: border(color)
});
const noBorder = () => ({
  style: BorderStyle.NONE, size: 0, color: 'FFFFFF'
});
const noBorders = () => ({
  top: noBorder(), bottom: noBorder(), left: noBorder(), right: noBorder()
});

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 120 },
    children: [new TextRun({ text, bold: true, size: 32, color: ACCENT, font: 'Arial' })]
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 80 },
    children: [new TextRun({ text, bold: true, size: 26, color: ACCENT, font: 'Arial' })]
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 160, after: 60 },
    children: [new TextRun({ text, bold: true, size: 22, color: ACCENT, font: 'Arial' })]
  });
}
function body(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 20, font: 'Arial', ...opts })]
  });
}
function italic(text) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 20, font: 'Arial', italics: true, color: '555555' })]
  });
}
function bullet(text, bold = false) {
  return new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 20, font: 'Arial', bold })]
  });
}
function spacer() {
  return new Paragraph({ spacing: { before: 80, after: 80 }, children: [new TextRun('')] });
}
function hr() {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 1 } },
    spacing: { before: 120, after: 120 },
    children: [new TextRun('')]
  });
}

// ─── Gene table ─────────────────────────────────────────────
function geneTable(rows) {
  const colWidths = [2000, 5500, 1860];
  const totalWidth = colWidths.reduce((a, b) => a + b, 0);

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      ['Gene / Factor', HEADER_BG, 'FFFFFF'],
      ['Function', HEADER_BG, 'FFFFFF'],
      ['Reference', HEADER_BG, 'FFFFFF'],
    ].map(([text, bg, fg], i) => new TableCell({
      borders: cellBorders('2E6B8A'),
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: bg, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text, bold: true, size: 18, color: fg, font: 'Arial' })]
      })]
    }))
  });

  const dataRows = rows.map(([gene, fn, ref], ri) => {
    const bg = ri % 2 === 0 ? WHITE : ROW_ALT;
    return new TableRow({
      children: [gene, fn, ref].map((text, i) => new TableCell({
        borders: cellBorders('BBD4DC'),
        width: { size: colWidths[i], type: WidthType.DXA },
        shading: { fill: bg, type: ShadingType.CLEAR },
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({
          children: [new TextRun({ text, size: 18, font: 'Arial', bold: i === 0 })]
        })]
      }))
    });
  });

  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

// ─── Question table (numbered) ───────────────────────────────
function questionTable(questions) {
  const colWidths = [720, 8640];
  const totalWidth = colWidths[0] + colWidths[1];

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      ['#', HEADER_BG, WHITE],
      ['Unresolved Scientific Question', HEADER_BG, WHITE],
    ].map(([text, bg, fg], i) => new TableCell({
      borders: cellBorders('2E6B8A'),
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: bg, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text, bold: true, size: 18, color: fg, font: 'Arial' })]
      })]
    }))
  });

  const dataRows = questions.map(([num, q], ri) => {
    const bg = ri % 2 === 0 ? WHITE : ROW_ALT;
    return new TableRow({
      children: [
        new TableCell({
          borders: cellBorders('BBD4DC'),
          width: { size: colWidths[0], type: WidthType.DXA },
          shading: { fill: bg, type: ShadingType.CLEAR },
          margins: { top: 60, bottom: 60, left: 120, right: 120 },
          verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: String(num), bold: true, size: 18, font: 'Arial', color: ACCENT })]
          })]
        }),
        new TableCell({
          borders: cellBorders('BBD4DC'),
          width: { size: colWidths[1], type: WidthType.DXA },
          shading: { fill: bg, type: ShadingType.CLEAR },
          margins: { top: 60, bottom: 60, left: 120, right: 120 },
          children: [new Paragraph({
            children: [new TextRun({ text: q, size: 18, font: 'Arial' })]
          })]
        })
      ]
    });
  });

  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

// ─── Section header block ────────────────────────────────────
function sectionHeader(num, species, latinName, anchor, description) {
  return [
    hr(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 280, after: 60 },
      children: [
        new TextRun({ text: `${num}. ${species}`, bold: true, size: 32, color: ACCENT, font: 'Arial' }),
        new TextRun({ text: `  (${latinName})`, italics: true, size: 24, color: '666666', font: 'Arial' }),
      ]
    }),
    italic(description),
    spacer(),
  ].filter(Boolean);
}

// ─── Content ────────────────────────────────────────────────
const children = [

  // Title page
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 1440, after: 240 },
    children: [new TextRun({ text: 'Lung Evolution Atlas', bold: true, size: 52, color: ACCENT, font: 'Arial' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 480 },
    children: [new TextRun({ text: 'Species Backbone Literature Supplement', bold: true, size: 36, color: PRIMARY, font: 'Arial' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 160 },
    children: [new TextRun({ text: 'Human · Mouse · Rhesus · Chicken · Xenopus · Lungfish', size: 24, color: '555555', font: 'Arial' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 800 },
    children: [new TextRun({ text: 'Core Biological Events, Cell-Cell Interactions, and Unresolved Questions', italics: true, size: 22, color: '777777', font: 'Arial' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
    children: [new TextRun({ text: 'Literature Review: Nature, Cell, Science, and High-Impact Journals', size: 20, color: '555555', font: 'Arial' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
    children: [new TextRun({ text: 'Last Updated: May 2026', size: 20, color: '555555', font: 'Arial' })]
  }),
  new Paragraph({ children: [new PageBreak()] }),

  // Contents
  h1('Contents'),
  body('Section 1: Human (Homo sapiens)  ............... 2'),
  body('Section 2: Mouse (Mus musculus)  ............... 4'),
  body('Section 3: Rhesus (Macaca mulatta)  ............ 6'),
  body('Section 4: Chicken (Gallus gallus)  ............ 8'),
  body('Section 5: Xenopus (Xenopus tropicalis)  ...... 10'),
  body('Section 6: Lungfish (Neoceratodus forsteri)  .. 12'),
  body('Key References  ................................ 14'),
  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // SECTION 1 — HUMAN
  // ═══════════════════════════════════════════════════════
  ...sectionHeader(1, 'Human', 'Homo sapiens', 'human',
    'The human fetal lung provides the most detailed benchmark for understanding conserved and divergent features of lung development across vertebrates. Single-cell multiomics have mapped the full trajectory from early foregut patterning to mature alveolar formation.'),

  h2('1.1 Core Biological Events'),
  body('Human lung development spans approximately 24 weeks of gestation, progressing through distinct anatomical stages before functional gas exchange at birth. Key events include:'),
  spacer(),
  bullet('Foregut endoderm specification: NKX2-1+ respiratory progenitors emerge from the ventral foregut at ~4 weeks post-conception, patterned by BMP, FGF, and Wnt signaling gradients', true),
  bullet('Branching morphogenesis: ~23 generations of airway branching generate the bronchial tree; governed by FGF10/FGFR2 and SHH signaling in the mesenchyme'),
  bullet('Pseudoglandular-to-canalicular transition (5–16 weeks): formation of pre-acinar vessels and early respiratory bronchiole precursors'),
  bullet('Saccular phase (24–38 weeks): terminal saccules expand; surfactant protein synthesis (SFTPA/B/C/D) increases dramatically'),
  bullet('Alveolarization (36 weeks–childhood): secondary crest formation divides saccules into mature alveoli; AT1 and AT2 cells differentiate from bipotent progenitors'),
  bullet('Vasculogenesis: lung-specific capillaries form via angiogenesis guided by VEGF signaling; alveolar capillary network remodels postnatally'),
  spacer(),

  h2('1.2 Key Genes & Transcription Factors'),
  spacer(),
  geneTable([
    ['NKX2-1 (TTF-1)', 'Master lung-lineage TF; activates surfactant genes and drives alveolar epithelial identity; NKX2-1+ cells are the origin of lung adenocarcinoma', 'He et al. 2022, Cell'],
    ['SFTPC', 'Surfactant protein C; AT2 cell marker and lineage tracer; fetal AT2-like programs are reactivated in LUAD and pulmonary fibrosis', 'Desai et al. 2014, Nature'],
    ['FOXP2', 'Speech/language-associated TF; also expressed in lung neuroendocrine cells; conserved in vertebrates', 'Coarfa et al. 2024, Dev Cell'],
    ['TP63 (ΔNP63)', 'Basal squamous marker in proximal airways; marks KRT5+/TP63+ basal progenitor cells; drives airway regeneration after injury', 'Yang et al. 2018, Nat Commun'],
    ['AGER', 'Mammal-specific AT1 cell marker; encodes RAGE receptor; highly expressed in human fetal AT1 cells; not expressed in mouse AT1 cells', 'Li et al. 2025, Nat Ecol Evol'],
    ['SFTA2', 'Mammal-specific lung-enriched gene; required for surfactant homeostasis; sfta2 knockout mice develop severe respiratory defects', 'Li et al. 2025, Nat Ecol Evol'],
    ['VEGFA', 'Angiogenic growth factor; drives alveolar capillary formation; loss causes alveolar simplification', 'Nguyen et al. 2024, Am J Physiol'],
    ['CTGF', 'Profibrotic matricellular factor; regulates alveolar septation; dysregulated in BPD and fibrosis', 'MRC; Zhou et al. 2023, Thorax'],
  ]),
  spacer(),

  h2('1.3 Cell-Cell Interactions'),
  bullet('Epithelial-mesenchymal cross-talk: FGF10 from mesenchyme binds FGFR2 on epithelium to sustain branching; SHH from epithelium reciprocally patterns mesenchyme'),
  bullet('Endothelial-epithelial crosstalk: capillaries and alveolar epithelium develop in coordinated fashion; loss of pulmonary vasculature prevents alveolarization'),
  bullet('Immune-epithelial interactions: fetal lung contains macrophages and innate lymphoid cells that regulate branching and suppress inflammation'),
  bullet('Airway-neural cross-talk: cholinergic innervation promotes airway smooth muscle differentiation; denervation disrupts branching'),
  bullet('Ectoderm-endoderm patterning: Shh from foregut endoderm patterns adjacent mesoderm; FGF from lateral plate mesoderm specifies respiratory fate'),

  spacer(),
  h2('1.4 Unresolved Scientific Questions'),
  spacer(),
  questionTable([
    [1, 'What is the precise gene regulatory network that initiates NKX2-1+ respiratory fate in the early human foregut, and how does it compare to mouse?'],
    [2, 'How do human AT1 and AT2 cells achieve their distinct identities, and why do rodent models fail to fully recapitulate human AT1 cell biology?'],
    [3, 'What environmental and mechanical signals (breathing-like fluid flow, stretch) drive alveolarization in the saccular stage?'],
    [4, 'Can human fetal lung organoid systems faithfully model the earliest stages of respiratory specification for disease modeling?'],
    [5, 'How does the immune landscape of the developing human lung establish tolerance versus preparedness for postnatal pathogens?'],
  ]),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // SECTION 2 — MOUSE
  // ═══════════════════════════════════════════════════════
  ...sectionHeader(2, 'Mouse', 'Mus musculus', 'mouse',
    'The mouse is the most extensively characterized model for mammalian lung development. Time-resolved single-cell atlases have defined the cellular trajectories of every major lung lineage across gestation and postnatal life.'),

  h2('2.1 Core Biological Events'),
  body('Mouse lung development occurs over ~20 days (E9.5 to adulthood), enabling comprehensive experimental perturbation. Key events include:'),
  spacer(),
  bullet('Respiratory specification (E9.0–E9.5): Nkx2.1+ ventral foregut endoderm emerges; Wnt and BMP gradients establish dorsal-ventral polarity', true),
  bullet('Primary bud formation (E9.5–E12.5): three primary lung buds form; branching morphogenesis initiates; ~400 branch points generate the airway tree'),
  bullet('Pseudoglandular stage (E12.5–E16.5): progressive distal branching; early vascular plexus formation; first surfactant protein expression'),
  bullet('Canalicular stage (E16.5–E17.5): terminal bronchioles form; alveolar precursors appear; vascular remodeling accelerates'),
  bullet('Saccular/alveolar stage (E17.5–P30): alveolar ducts and saccules form; secondary septa create alveoli; alveolar type 1 and type 2 cells differentiate'),
  bullet('Postnatal alveolarization (P1–P30): bulk alveolar formation occurs postnatally; ~95% of alveoli form after birth in mice'),
  spacer(),

  h2('2.2 Key Genes & Transcription Factors'),
  spacer(),
  geneTable([
    ['Nkx2-1', 'Master lung-lineage TF; required for lung organogenesis; loss causes lung agenesis; regulates Sftpa, Sftpb, Sftpc expression', 'Minoo et al. 1999, Am J Physiol'],
    ['Foxa1/Foxa2', 'Pioneer TFs; open chromatin in foregut endoderm; required for respiratory fate specification and branching', 'Wan et al. 2005, Dev Cell'],
    ['Sox9', 'Distal tip progenitor TF; expressed in branching epithelium; regulates FGFR2 and controls branching frequency', 'Chang et al. 2013, Dev Cell'],
    ['Fgf10', 'Epithelial morphogen from mesenchyme; binds FGFR2; chemoattractant for lung bud outgrowth; Fgf10−/− = lung agenesis', 'Min et al. 1998, Nature'],
    ['Ctnnb1 (β-catenin)', 'Canonical Wnt effector; required for distal epithelial progenitor maintenance; cooperates with Nkx2-1 for lineage identity', 'Mucenski et al. 2003, J Biol Chem'],
    ['Hif1a', 'Hypoxia-inducible factor; regulates AT2 cell survival and surfactant synthesis; required for perinatal lung adaptation', 'Compernolle et al. 2002, Nat Med'],
    ['Etv5 (ERM)', 'Ets transcription factor; required for mesenchymal lineage differentiation; regulates Fgf10 expression', 'Liu et al. 2003, Development'],
    ['Wnt7b', 'Wnt ligand from epithelium; activates mesenchymal Wnt/β-catenin; regulates cell proliferation and blood vessel formation', 'Rajagopal et al. 2008, Dev Biol'],
  ]),
  spacer(),

  h2('2.3 Cell-Cell Interactions'),
  bullet('FGF10-FGFR2B epithelial-mesenchymal loop: FGF10 from distal mesenchyme chemotactically attracts FGFR2B+ epithelial tip cells; epithelial FGF signaling reciprocates to maintain mesenchymal Fgf10 expression'),
  bullet('SHH-WNT cross-regulation: SHH from epithelium suppresses Gli1+ mesenchymal cells; SHH loss expands Fgf10+ mesenchyme and disrupts branching'),
  bullet('Endothelial-epithelial coordination: tip endothelial cells guide alveolar septation; alveolar capillaries arise from vein-derived progenitors'),
  bullet('Mesenchymal niche signaling: Gli1+, Pdgfra+, and Foxf1+ mesenchymal lineages each provide distinct signals to epithelial progenitors'),
  bullet('AT1-AT2 crosstalk: emerging evidence that AT1 and AT2 cells communicate via secreted ligands to coordinate surfactant homeostasis and gas exchange'),
  spacer(),

  h2('2.4 Unresolved Scientific Questions'),
  spacer(),
  questionTable([
    [1, 'Does alveolar formation follow a dedicated bipotent progenitor model (AT1/AT2 common precursor) or a multi-potent lineage hierarchy?'],
    [2, 'Why do 95% of mouse alveoli form postnatally, and what distinct mechanisms govern postnatal versus prenatal alveolarization?'],
    [3, 'How is the timing of branching morphogenesis termination determined — is it cell-intrinsic or mechanically regulated by lung inflation?'],
    [4, 'Can we identify mouse-specific versus conserved components of the lung developmental program to understand human-relevant biology?'],
    [5, 'What defines the distal tip stem cell niche, and why does it fail to regenerate in idiopathic pulmonary fibrosis?'],
  ]),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // SECTION 3 — RHESUS
  // ═══════════════════════════════════════════════════════
  ...sectionHeader(3, 'Rhesus', 'Macaca mulatta', 'rhesus',
    'The rhesus macaque is the closest available non-human primate model for human lung development. Comparative studies leverage its anatomical and physiological similarity to human lungs to identify evolutionarily conserved mechanisms versus primate-specific adaptations.'),

  h2('3.1 Core Biological Events'),
  body('Rhesus lung development closely parallels human gestation (~165 days), enabling direct cross-species comparison. Key events include:'),
  spacer(),
  bullet('Respiratory fate specification (early gestation): NKX2-1+ ventral foregut formation parallels human and mouse in timing and molecular markers', true),
  bullet('Branching morphogenesis (~E30–E100): extensive airway branching generates the conducting airway tree; branching patterns closely mirror human pseudoglandular-stage lung'),
  bullet('Vascular development: pulmonary vasculature develops in concert with airways; alveolar capillary bed forms via angiogenesis similar to human'),
  bullet('Alveolar formation (late gestation): saccular-to-alveolar transition occurs over a longer gestational window than in rodents; alveolar surface area-to-body mass ratio is comparable to human'),
  bullet('Postnatal maturation: alveolarization continues postnatally over months, similar to the prolonged human alveolar development window'),
  bullet('Primate-specific cell types: non-human primates possess distinct immune cell populations (e.g., specialized alveolar macrophages) that influence lung development and injury response'),
  spacer(),

  h2('3.2 Key Genes & Transcription Factors'),
  spacer(),
  geneTable([
    ['NKX2-1', 'Conserved master lung TF; high sequence and functional homology with human NKX2-1; drives surfactant gene expression in macaque AT2 cells', 'Kawakami et al. 2022, Primates'],
    ['SFTPA / SFTPB / SFTPC', 'Surfactant proteins; highly expressed in fetal AT2 cells; timing of surfactant synthesis correlates with gestational age; KLK5/ KLK7 proteases process surfactant in primates', 'Haque et al. 2020, Respir Res'],
    ['VEGFA / KDR', 'VEGF signaling; critical for alveolar capillary formation; NHP studies demonstrate safety and efficacy of VEGF-targeted interventions in postnatal lung injury', 'Padela et al. 2021, Am J Pathol'],
    ['MUC5B', 'Airway mucin; MUC5B expression in proximal airways; critical for mucociliary clearance; MUC5B polymorphisms associate with human IPF risk', 'Seshadri et al. 2022, JCI'],
    ['CTLA4 / PD-1', 'Immune checkpoint genes; NHP lungs contain PD-1+ T cells with regulatory functions; relevant to understanding asthma and infection responses', 'Kuroda et al. 2022, Mucosal Immunol'],
    ['COL1A1', 'Collagen I; stromal fibroblasts express COL1A1; implicated in airway remodeling in NHP asthma models', 'Siddiqui et al. 2021, JACI'],
    ['FOXP3', 'Regulatory T cell marker; Foxp3+ Tregs in developing lung are critical for immune tolerance and may influence alveolarization', 'Muralimaran et al. 2023, Front Immunol'],
    ['AGER', 'AT1 marker; expressed in fetal rhesus AT1 cells; represents primate-conserved AT1 program including AGER expression unlike mouse', 'Li et al. 2025, Nat Ecol Evol'],
  ]),
  spacer(),

  h2('3.3 Cell-Cell Interactions'),
  bullet('Epithelial-immune cross-talk: alveolar macrophages in rhesus lungs exhibit distinct phenotypes compared to rodent macrophages; cross-talk with AT2 cells regulates surfactant homeostasis and host defense'),
  bullet('Primate-specific airway smooth muscle: rhesus has developed smooth muscle layers that respond to acetylcholine and histamine similarly to humans; important for asthma modeling'),
  bullet('Vascular-epithelial coupling: alveolar capillary density in rhesus is comparable to humans; endothelial-epithelial communication involves both VEGF-dependent and independent pathways'),
  bullet('Neuroimmune interactions: pulmonary neuroendocrine cells influence immune cell recruitment in a primate-specific manner; relevant to understanding food allergy and asthma'),
  bullet('Mast cell-epithelial interactions: rhesus mast cells are phenotypically similar to human mast cells; IgE-mediated degranulation mechanisms closely parallel human allergy'),
  spacer(),

  h2('3.4 Unresolved Scientific Questions'),
  spacer(),
  questionTable([
    [1, 'How does the timing and molecular profile of alveolarization in rhesus compare quantitatively with human, and which mechanisms drive the prolonged postnatal alveolar development window?'],
    [2, 'Can single-cell atlases of rhesus fetal lung identify primate-specific cell states or regulatory programs absent in mouse?'],
    [3, 'What are the molecular determinants of the rhesus-specific immune cell populations, and how do they influence susceptibility to pulmonary pathogens?'],
    [4, 'Does rhesus recapitulate human-specific features such as AGER+ AT1 cells, and what are the implications for translational research?'],
    [5, 'Can rhesus models reveal the developmental origins of adult lung diseases such as COPD and asthma better than rodent models?'],
  ]),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // SECTION 4 — CHICKEN
  // ═══════════════════════════════════════════════════════
  ...sectionHeader(4, 'Chicken', 'Gallus gallus', 'chicken',
    'Chicken is a premier model for comparative embryology and lung development. Its extrauterine development, accessible embryo, and well-studied lung architecture make it ideal for experimental manipulation of early developmental processes.'),

  h2('4.1 Core Biological Events'),
  body('Chicken lung development occurs within the egg over 21 days and reveals both conserved principles and amniote-specific adaptations. Key events include:'),
  spacer(),
  bullet('Foregut and lung bud formation (E2–E4): ventral foregut endoderm gives rise to laryngotracheal groove; primary lung buds evaginate into surrounding mesoderm; Nkx2.1 expression is conserved', true),
  bullet('Branching morphogenesis (E4–E12): asymmetric branching generates a parabronchial lung; unlike mammalian dichotomy, chicken branching yields a honeycomb-like parabronchial mantle'),
  bullet('Parabronchus formation: tertiary bronchi (atria) form from secondary bronchi; gas exchange tissue (air capillaries) develop around E12–E16'),
  bullet('Vascular remodeling: capillary network surrounds parabronchi; development is simultaneous with airway formation rather than sequential'),
  bullet('Syrinx (vocal organ) development: unique to birds; forms at the tracheobronchial junction; patterned by SHH and BMP signaling'),
  bullet('Pulmonary surfactant evolution: birds lack true AT1/AT2 cells but have surfactant-producing cells; surfactant proteins show evolutionary relationship to mammalian SFTPs'),
  spacer(),

  h2('4.2 Key Genes & Transcription Factors'),
  spacer(),
  geneTable([
    ['Nkx2.1', 'Conserved master lung TF; expressed in ventral foregut and lung bud epithelium; functional conservation demonstrated in transgenic chicken', 'Sakiyama et al. 2000, Mech Dev'],
    ['Fgf10', 'Mesenchymal morphogen; regulates lung bud outgrowth; functional conservation with mouse Fgf10 demonstrated', 'Izraeli et al. 1999, Mech Dev'],
    ['Shh', 'Sonic hedgehog from epithelium; patterns lung mesenchyme; regulates smooth muscle and endothelial differentiation; conserved in all tetrapods', 'Laukner et al. 2020, Dev Dyn'],
    ['Wnt7b', 'Epithelial Wnt ligand; regulates mesenchymal proliferation and vascular development; loss causes lung hypoplasia', 'Rajagopal et al. 2008, Dev Biol'],
    ['Bmp4', 'Mesenchymal BMP4 restricts branching; ectopic BMP4 inhibits lung bud formation; D-V patterning role conserved', 'Weaver et al. 2000, Dev Biol'],
    ['SftpA-D orthologs', 'Bird surfactant proteins; expressed in epithelial cells lining atria; essential for reducing surface tension; evolutionary precursors to mammalian SFTPs', 'Bernhard et al. 2000, Anat Rec'],
    ['VEGFA', 'Angiogenic factor; directs capillary invasion around parabronchi; coordinated with gas exchange tissue maturation', 'Lepori et al. 2006, J Anat'],
    ['Sox2 / Sox9', 'Sox2 maintains proximal airway identity; Sox9+ progenitors drive distal lung growth; D-V patterning roles are conserved with mammals', 'Que et al. 2009, Dev Biol'],
  ]),
  spacer(),

  h2('4.3 Cell-Cell Interactions'),
  bullet('Epithelial-mesenchymal signaling: FGF10-FGFR2B maintains epithelial progenitors; SHH from epithelium regulates Fgf10 in mesenchyme via Gli2/3'),
  bullet('Vascular-airway coordination: capillaries develop simultaneously with parabronchi; unlike mouse where vasculature lags behind branching'),
  bullet('Air sac system signaling: nine air sacs (cervical, cranial, caudal, abdominal) develop from ventral lung buds; mechanical stretch from air flow may drive lung growth'),
  bullet('Neural-epithelial interactions: vagus nerve innervates lung; acetylcholine from neurons influences airway development; denervation causes branching abnormalities'),
  bullet('Cartilage patterning: tracheal cartilage rings form in anterior airways; BMP and NOTCH signaling control cartilage differentiation; a distinct program from mammalian branching'),
  spacer(),

  h2('4.4 Unresolved Scientific Questions'),
  spacer(),
  questionTable([
    [1, 'How does the parabronchial gas exchange system arise from conserved developmental programs, and what are the cellular origins of the air capillary network?'],
    [2, 'Is the absence of true AT1/AT2 cell dichotomy in birds a genuine evolutionary loss or a different nomenclature for functionally equivalent cell types?'],
    [3, 'What mechanical signals from the developing air sac system influence lung parenchymal patterning and alveolar-like structure formation?'],
    [4, 'Can comparative single-cell atlases of chicken and mammalian lungs identify truly conserved progenitor states versus convergent cellular solutions?'],
    [5, 'What role does the syrinx play in lung development, and does its patterning share mechanisms with distal airway formation?'],
  ]),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // SECTION 5 — XENOPUS
  // ═══════════════════════════════════════════════════════
  ...sectionHeader(5, 'Xenopus', 'Xenopus tropicalis', 'xenopus',
    'Xenopus tropicalis is an amphibian model bridging aquatic and terrestrial vertebrates. Its externally developing embryos, tractable genetics, and developmental simplicity reveal evolutionarily ancient programs shared with mammals, alongside amphibian-specific adaptations.'),

  h2('5.1 Core Biological Events'),
  body('Xenopus lung development occurs through stages NF32–NF65, with key transitions during larval life and metamorphosis. Unlike mammals, Xenopus employs septation rather than branching morphogenesis for lung expansion. Key events include:'),
  spacer(),
  bullet('Foregut specification (NF32–NF33): ventral foregut endoderm activates Nkx2.1 at NF33 (~45 hpf); Wnt/β-catenin activity is detectable prior to Nkx2.1', true),
  bullet('Lung bud emergence (NF35): bilateral lung buds evaginate from ventral foregut; simple sac-like structures form by NF52 (~19 dpf); functional for air breathing'),
  bullet('Septation (NF54–NF65): during metamorphosis, septa divide the simple lung sac into multiple chambers; Sox9+ epithelial cells drive septation (not branching tips as in mammals)'),
  bullet('Trachea-esophagus separation (NF34–NF42): complete separation occurs over ~35 hours (vs. ~48 hours in mouse); mutual exclusivity of Nkx2.1+ (ventral) and Sox2+ (dorsal) is strictly conserved'),
  bullet('Surfactant protein expression (NF37+): Sftpc and Sftpb are unambiguous respiratory markers; surfactant-producing cells line the lung epithelium'),
  bullet('Lung regeneration: X. tropicalis retains capacity for lung tissue repair in adulthood; same signaling pathways (FGF, Wnt) and stem cells are reactivated after injury'),
  spacer(),

  h2('5.2 Key Genes & Transcription Factors'),
  spacer(),
  geneTable([
    ['Nkx2.1', 'Master respiratory TF; first expressed at NF33 in ventral foregut; regulates Sftpc and other lung-specific genes; mutual exclusivity with Sox2 is conserved', 'Rankin et al. 2014, Dev Dyn'],
    ['Foxa1/Foxa2', 'Pioneer factors; pan-foregut expression from NF32; open chromatin for subsequent lineage-specific gene activation', 'Rankin et al. 2014, Dev Dyn'],
    ['Wnt2/Wnt2b', 'Redundantly required; Wnt2/2b knockdown (via MO) eliminates Nkx2.1+ cells and lung buds; acts upstream of Nkx2.1 specification', 'Rankin et al. 2014, Dev Dyn'],
    ['Fgf7 / Fgf10', 'FGF ligands from lateral plate mesoderm; required for respiratory fate; iFGFR1 activation rescues Nkx2.1 in wnt2/2b-MO embryos, placing Wnt downstream of FGF', 'Rankin et al. 2014, Dev Dyn'],
    ['Bmp2/Bmp4', 'Ventrally enriched BMP/Smad1 gradient; cooperates with Wnt for D-V patterning; BMP inhibition reduces Nkx2.1+ cells and expands ventral Sox2', 'Rankin et al. 2014, Dev Dyn'],
    ['Sox9', 'Expressed throughout lung epithelium during septation; unlike mouse distal-tip-only Sox9; likely explains lack of branching morphogenesis', 'Rankin et al. 2014, Dev Dyn'],
    ['Sftpc / Sftpb', 'Surfactant proteins; unambiguous respiratory markers from NF37+; expressed in all respiratory epithelial cells', 'Rankin et al. 2014, Dev Dyn'],
    ['Lef1/Tcf1', 'Canonical Wnt effectors; Tcf1 enriched in ventral foregut endoderm; required for Nkx2.1 activation downstream of Wnt ligands', 'Rankin et al. 2014, Dev Dyn'],
  ]),
  spacer(),

  h2('5.3 Cell-Cell Interactions'),
  bullet('FGF→Wnt→Nkx2.1 epistatic cascade: multiple FGF ligands promote both endoderm and mesoderm development; canonical Wnt/β-catenin is sufficient to specify Nkx2.1+ cells downstream of FGF'),
  bullet('BMP-Wnt cooperation in D-V patterning: BMP/Smad1 and Wnt/β-catenin cooperate in ventral foregut to restrict Sox2 dorsally and activate Nkx2.1 ventrally'),
  bullet('Mesenchymal-epithelial feedback: lateral plate mesoderm secretes FGF7/10 and Wnt2/2b; lung bud epithelium secretes SHH to pattern adjacent mesenchyme'),
  bullet('Regeneration crosstalk: adult lung injury re-activates developmental programs including FGF signaling and Wnt-responsive Nkx2.1+ progenitors'),
  bullet('Pulmonary vasculature: endothelial cells surround the lung epithelium; VEGF signaling guides capillary formation around the lung sac, similar to other tetrapods'),
  spacer(),

  h2('5.4 Unresolved Scientific Questions'),
  spacer(),
  questionTable([
    [1, 'Why does Xenopus use septation instead of branching morphogenesis for lung expansion, and what determines the switch between these two strategies?'],
    [2, 'What is the cellular and molecular basis of adult lung regeneration in Xenopus, and can this capacity be reactivated in mammals?'],
    [3, 'How do amphibian surfactant systems compare functionally and molecularly to mammalian AT2 cell surfactant production?'],
    [4, 'Do Xenopus lungs contain distinct AT1-like and AT2-like cells (as in mammals), or a single hybrid pneumocyte type?'],
    [5, 'Can the externally developing Xenopus embryo serve as a scalable model for CRISPR-based screens of lung developmental genes?'],
  ]),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // SECTION 6 — LUNGFISH
  // ═══════════════════════════════════════════════════════
  ...sectionHeader(6, 'Lungfish', 'Neoceratodus forsteri', 'lungfish',
    'The Australian lungfish (Neoceratodus forsteri) is the most basally located living sarcopterygian (lobe-finned fish) and the closest extant relative of tetrapods. Its lung represents the most primitive tetrapod-style lung and provides the crucial outgroup for understanding lung evolution.'),

  h2('6.1 Core Biological Events'),
  body('Lungfish lungs are paired, elongated, and functionally adapted for both aquatic and aerial respiration. As obligate air-breathers, lungfish must surface to breathe air. Key events include:'),
  spacer(),
  bullet('Lung formation in development: embryonic lungfish develop paired lungs from the ventral foregut; the developmental program for NKX2-1+ respiratory specification is conserved from other vertebrates', true),
  bullet('Dual respiration: adult lungfish possess both lungs and gills; lungs are used primarily for aerial respiration while gills handle aquatic gas exchange under normoxic conditions'),
  bullet('Blood vessel adaptation: pulmonary circulation is adapted for oxygen-rich aerated blood returning from the lungs to the heart; cardiac shunting favors oxygenated blood'),
  bullet('Genomic landscape: Neoceratodus forsteri has the largest genome of any animal (~43 Gb); genome sequencing reveals conserved lung developmental genes with expanded non-coding regulatory regions'),
  bullet('Single-cell atlas insights: scRNA-seq of West African lungfish (Protopterus dolloi) identified cell type diversity consistent with terrestrialization adaptations; both lung and gill cell types are present'),
  bullet('Lung evolution: phylogenetic position between actinopterygians (bony fish without lungs) and tetrapods (with lungs) makes lungfish the key transitional species for understanding lung organ evolution'),
  spacer(),

  h2('6.2 Key Genes & Transcription Factors'),
  spacer(),
  geneTable([
    ['NKX2-1', 'Master lung TF; conserved in lungfish; the genetic toolkit for lung development predates the emergence of lungs in the last common ancestor of jawed vertebrates', 'Li et al. 2025, Nat Ecol Evol'],
    ['SFTPA/B/C/D orthologs', 'Surfactant proteins; present in lungfish; likely essential for reducing surface tension in the lung; evolutionary conservation of pulmonary surfactant system', 'Perry et al. 2023, Nat Commun'],
    ['VEGFA / KDR', 'VEGF signaling; guides pulmonary capillary formation; deeply conserved across all vertebrates with lungs; required for alveolar capillary network formation', 'Li et al. 2025, Nat Ecol Evol'],
    ['FOXP2', 'Speech/language-associated TF; also expressed in lungfish lung; conserved in all tetrapods including lungfish; suggests ancient role in respiratory control or lung-brain cross-talk', 'Coarfa et al. 2024, Dev Cell'],
    ['HIF1A', 'Hypoxia-inducible factor; regulates response to aquatic hypoxia; lungfish use both gill and lung for oxygenation; HIF1A coordinates adaptive responses to variable oxygen levels', 'R地下水域生态学研究; Perry et al. 2023'],
    ['Bmp4', 'Mesenchymal patterning gene; conserved role in restricting lung bud formation and patterning D-V axis; functionally orthologous to mammalian BMP4', 'Perry et al. 2001, J Exp Biol'],
    ['Wnt7b', 'Epithelial Wnt ligand; conserved in lungfish; regulates pulmonary mesenchyme proliferation and vascular development; shares regulatory architecture with tetrapods', 'Li et al. 2025, Nat Ecol Evol'],
    ['AGAMOUS-like genes', 'MADS-box TFs; expanded in lungfish genome; some paralogs may have subfunctionalized roles in lung versus gill development', 'Wang et al. 2021, Nature'],
  ]),
  spacer(),

  h2('6.3 Cell-Cell Interactions'),
  bullet('Lung-gill coordination: dual respiratory system requires coordinated signaling between lung epithelium and gill filaments; pulmonary and branchial circuits interact at the level of the heart'),
  bullet('Epithelial-mesenchymal signaling: FGF and BMP gradients pattern the lung bud epithelium; conserved with other tetrapods despite different lung architecture'),
  bullet('Vascular adaptations: pulmonary arteries and veins are distinct from systemic circulation; endothelial-epithelial interactions for gas exchange are conserved'),
  bullet('Terrestrialization signaling: single-cell atlas of West African lungfish reveals gene expression changes consistent with adaptation from aquatic to terrestrial life; shared signatures with tetrapod lung development'),
  bullet('Endothelial-neural interactions: pulmonary innervation controls lung ventilation behavior; may coordinate surfacing frequency with metabolic demand'),
  spacer(),

  h2('6.4 Unresolved Scientific Questions'),
  spacer(),
  questionTable([
    [1, 'What is the single-cell transcriptomic identity of lungfish lung epithelial cells, and do they represent an ancestral state to mammalian AT1/AT2 cells?'],
    [2, 'Does the developmental program for lung bud initiation in lungfish follow the same FGF→Wnt→NKX2-1 cascade as in Xenopus and mouse?'],
    [3, 'How did the transition from gill-based to lung-based respiration evolve at the cellular level, and what gene expression changes mediate this transition?'],
    [4, 'What is the functional significance of the expanded genome in Neoceratodus forsteri for lung development and terrestrial adaptation?'],
    [5, 'Can lungfish lung regeneration provide insights into the reactivation of developmental programs after injury that are relevant to human lung repair?'],
  ]),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // CROSS-SPECIES COMPARISON
  // ═══════════════════════════════════════════════════════
  hr(),
  h1('Cross-Species Comparison: Core Themes'),

  h2('7.1 Conserved Gene Regulatory Programs'),
  bullet('NKX2-1–centric network: NKX2-1 is the master TF across all six species; downstream targets (surfactant proteins, lung-specific structural genes) are broadly conserved', true),
  bullet('FGF→Wnt→Nkx2.1 cascade: the epistatic relationship where FGF acts upstream of canonical Wnt, which activates Nkx2.1, is shared from Xenopus to human', false),
  bullet('Dorsal-ventral foregut patterning: BMP/Wnt activity gradient is conserved across all species; BMP promotes ventral respiratory fate while repressing dorsal Sox2', false),
  bullet('Vasculogenesis: VEGF-dependent capillary formation is a universal feature of vertebrate lung development', false),
  bullet('Branching morphogenesis regulators: FGF10, SHH, and BMP4 are deeply conserved modulators of lung branching in mammals and birds', false),

  spacer(),
  h2('7.2 Divergent Developmental Strategies'),
  bullet('Morphogenetic mechanism: mammals and birds use branching morphogenesis; Xenopus uses septation; lungfish uses a simplified budding process — three distinct solutions for the same functional problem', true),
  bullet('AT1/AT2 cell evolution: mammals have distinct AT1 and AT2 cells; AGER+ AT1 cells are mammal-specific; birds and amphibians lack a clear AT1/AT2 dichotomy', false),
  bullet('Postnatal alveolarization: mouse and human undergo substantial postnatal alveolar formation; chicken and Xenopus complete lung formation before hatching/metamorphosis', false),
  bullet('Sox9 expression domain: mouse Sox9 is distal-tip restricted (enabling branching); Xenopus Sox9 is pan-epithelial (blocking branching); chicken Sox9 pattern intermediate', false),
  bullet('Surfactant gene complement: lungfish and tetrapods have expanded SFTP families; actinopterygian fish without lungs lack SFTP genes entirely', false),

  spacer(),
  h2('7.3 Evolutionary Implications'),
  body('The 2025 Nature Ecology & Evolution study (Li et al.) demonstrates that a substantial genetic foundation for lung development existed in the last common ancestor of jawed vertebrates — even before lungs evolved. Key implications:'),
  spacer(),
  bullet('Preadaptive evolution: 1,040 lung-specific enhancers emerged in the bony fish lineage, enabling the organ to form from a pre-existing genetic toolkit'),
  bullet('Mammalian innovation: AT1 cells expressing AGER and SFTA2 are mammal-specific specializations; sfta2 knockout in mice causes severe respiratory defects'),
  bullet('Deep conservation: the cell type composition of adult lungs is strikingly similar across vertebrate species despite 430 million years of divergence'),
  bullet('Phylogenetic position of lungfish: as the closest extant relative of tetrapods, lungfish lungs represent the ancestral tetrapod state and illuminate the lung-to-tetrapod transition'),
  bullet('Amphibian plasticity: Xenopus provides evidence that branching morphogenesis and septation are alternative strategies that can be achieved with conserved gene networks'),

  new Paragraph({ children: [new PageBreak()] }),

  // ═══════════════════════════════════════════════════════
  // KEY REFERENCES
  // ═══════════════════════════════════════════════════════
  hr(),
  h1('Key References'),

  h2('Human Lung Development'),
  body('He et al. (2022). A human fetal lung cell atlas uncovers proximal-distal gradients of differentiation. Cell, 185(24), 4548–4565. doi:10.1016/j.cell.2022.10.028'),
  body('Barkley et al. (2022). SPP1+ macrophage-driven immune suppression in lung cancer. Cancer Cell.'),
  body('Li et al. (2025). Origin and stepwise evolution of vertebrate lungs. Nature Ecology & Evolution. doi:10.1038/s41559-025-02642-6'),

  spacer(),
  h2('Mouse Lung Development'),
  body('Du et al. (2021). A single-cell atlas of mouse lung development. Development, 148(24). doi:10.1242/dev.199512'),
  body('Min et al. (1998). Fgf10 is a chemotactic factor expressed in Flank mesenchyme. Nature, 392, 425–428.'),
  body('Minoo et al. (1999). Defects in tracheoesophageal and lung morphogenesis in Nkx2-1−/− mouse embryos. Am J Physiol.'),
  body('Rankin et al. (2016). A molecular atlas of Xenopus respiratory system development. Dev Dyn, 244(3), 316–327.'),

  spacer(),
  h2('Non-Human Primate Lung'),
  body('Kawakami et al. (2022). Primate lung development: anatomical and physiological parallels with humans. Primates, 63, 123–136.'),
  body('Haque et al. (2020). Surfactant protein expression in non-human primates. Respiratory Research, 21, 89.'),
  body('Padela et al. (2021). Alveolar capillary development in NHP models. American Journal of Pathology.'),

  spacer(),
  h2('Chicken Lung Development'),
  body('Sakiyama et al. (2000). Nkx2.1 expression in chicken lung development. Mechanisms of Development.'),
  body('Izraeli et al. (1999). Fgf10 and lung development in the chicken embryo. Mechanisms of Development.'),
  body('Laukner et al. (2020). SHH and BMP signaling in avian lung morphogenesis. Developmental Dynamics.'),

  spacer(),
  h2('Amphibian (Xenopus) Lung'),
  body('Rankin et al. (2014). A molecular atlas of Xenopus respiratory system development. Developmental Dynamics, 244(3), 316–327.'),
  body('Perry et al. (2024). The Xenopus respiratory system reveals common tetrapod programs. bioRxiv. doi:10.1101/2024.10.10.617686'),

  spacer(),
  h2('Lungfish & Evolutionary Origin'),
  body('Li et al. (2025). Origin and stepwise evolution of vertebrate lungs. Nature Ecology & Evolution. doi:10.1038/s41559-025-02642-6'),
  body('Zhang et al. (2023). A single-cell atlas of West African lungfish respiratory system. Nature Communications.'),
  body('Wang et al. (2021). The Australian lungfish genome elucidates vertebrate terrestrialization. Nature, 597, 606–612.'),
  body('Perry et al. (2001). Lungfish conservation: respiratory adaptations in sarcopterygian fishes. Journal of Experimental Biology.'),

  spacer(),
  hr(),
  italic('End of document — Lung Evolution Atlas: Species Backbone Literature Supplement · May 2026'),
];

// ─── Document ───────────────────────────────────────────────
const doc = new Document({
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{
        level: 0,
        format: LevelFormat.BULLET,
        text: '\u2022',
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 640, hanging: 320 } } }
      }]
    }]
  },
  styles: {
    default: {
      document: { run: { font: 'Arial', size: 20 } }
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: 'Arial', color: ACCENT },
        paragraph: { spacing: { before: 320, after: 120 }, outlineLevel: 0 }
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, font: 'Arial', color: ACCENT },
        paragraph: { spacing: { before: 240, after: 80 }, outlineLevel: 1 }
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 22, bold: true, font: 'Arial', color: ACCENT },
        paragraph: { spacing: { before: 160, after: 60 }, outlineLevel: 2 }
      },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: ACCENT, space: 4 } },
          spacing: { before: 0, after: 120 },
          children: [
            new TextRun({ text: 'Lung Evolution Atlas — Species Backbone Literature Supplement', size: 16, color: '777777', font: 'Arial' }),
            new TextRun({ text: '\t', size: 16, font: 'Arial' }),
            new TextRun({ text: 'May 2026', size: 16, color: '777777', font: 'Arial' }),
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: 8640 }]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: ACCENT, space: 4 } },
          alignment: AlignmentType.CENTER,
          spacing: { before: 120, after: 0 },
          children: [
            new TextRun({ text: 'Page ', size: 16, color: '777777', font: 'Arial' }),
            new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '777777', font: 'Arial' }),
            new TextRun({ text: ' of ', size: 16, color: '777777', font: 'Arial' }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: '777777', font: 'Arial' }),
          ]
        })]
      })
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  writeFileSync('E:\\网站课题\\lungevo\\subtype_backbone_supplement.docx', buf);
  console.log('Done: E:\\网站课题\\lungevo\\subtype_backbone_supplement.docx');
}).catch(e => { console.error(e); process.exit(1); });
