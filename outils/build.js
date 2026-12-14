const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Footer, AlignmentType, HeadingLevel,
  TableOfContents, PageNumber, SequentialIdentifier, HighlightColor, BorderStyle
} = require('docx');

const F = 'Arial';
const img = (file, w, h) => new ImageRun({ type: 'png', data: fs.readFileSync(file), transformation: { width: w, height: h } });

// Texte à remplacer : surligné en jaune
const todo = t => new TextRun({ text: t, highlight: HighlightColor.YELLOW });
// Paragraphe de corps de texte (style Corps de texte)
const body = (...parts) => new Paragraph({ style: 'BodyText', children: parts.map(p => typeof p === 'string' ? new TextRun(p) : p) });
const consigne = t => body(todo('[À remplacer] ' + t));
const h1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const h2 = t => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const center = (children, after = 160) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after }, children });
const figure = (n, txt) => [
  new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 }, children: [img('images/fig.png', 360, 200)] }),
  new Paragraph({ style: 'Caption', children: [new TextRun('Figure '), new SequentialIdentifier('Figure'), new TextRun(' : '), todo(txt)] })
];

const children = [
  // ---------- Page de garde ----------
  center([], 600),
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("Stage d'observation")] }),
  center([new TextRun({ text: 'chez ', size: 32 }), new TextRun({ text: "[nom de l'entreprise]", size: 32, highlight: HighlightColor.YELLOW })], 400),
  center([img('images/cover.png', 300, 200)], 500),
  center([new TextRun({ text: '[NOM Prénom]', bold: true, size: 28, highlight: HighlightColor.YELLOW })]),
  center([new TextRun({ text: 'Classe : ', size: 26 }), new TextRun({ text: '[3e…]', size: 26, highlight: HighlightColor.YELLOW })]),
  center([new TextRun({ text: 'Collège Notre-Dame — Beauvais', size: 26 })]),
  center([new TextRun({ text: 'Stage effectué du ', size: 26 }), new TextRun({ text: '[jour mois]', size: 26, highlight: HighlightColor.YELLOW }), new TextRun({ text: ' au ', size: 26 }), new TextRun({ text: '[jour mois année]', size: 26, highlight: HighlightColor.YELLOW })]),
  center([new TextRun({ text: 'Année scolaire 2026-2027', size: 26 })]),

  // ---------- Remerciements ----------
  h1('Remerciements'),
  consigne("remercie les personnes qui ont permis le bon déroulement de ton stage : la personne qui t'a aidé(e) à trouver le stage, ton responsable d'accueil, les professionnels qui t'ont présenté leur métier, et la personne qui a relu ton rapport. Écris de vraies phrases, en nommant chaque personne et sa fonction."),

  // ---------- Sommaire ----------
  new Paragraph({ style: 'TOCHeading', children: [new TextRun('Sommaire')] }),
  new TableOfContents('Sommaire', { hyperlink: true, headingStyleRange: '1-2' }),
  body(todo("[À faire à la fin] Mets le sommaire à jour avant d'exporter ton PDF : clic droit sur le sommaire → Mettre à jour (Word : « Mettre à jour les champs », LibreOffice : « Mettre à jour l'index »). Puis supprime ce paragraphe.")),

  // ---------- Introduction ----------
  h1('Introduction'),
  consigne("explique pourquoi tu as choisi ce stage et son lien avec ton projet d'orientation."),
  consigne('raconte tes démarches pour trouver le stage et les difficultés rencontrées.'),
  consigne("décris ton premier contact avec l'entreprise et ce que tu attends de ce stage. Tu peux écrire cette partie avant le stage."),

  // ---------- Partie 1 ----------
  h1("Partie 1 : Présentation de l'entreprise"),
  h2("1.1 Identité de l'entreprise"),
  body(todo("[À remplacer] Présente le nom, le logo et le site internet de l'entreprise. Exemple de renvoi à une illustration :"), new TextRun(' comme le montre la figure 1, …')),
  ...figure(1, "logo de l'entreprise"),
  h2('1.2 Historique'),
  consigne("raconte en quelques phrases l'histoire de l'entreprise : date de création, fondateurs, grandes étapes."),
  h2('1.3 Organisation et effectif'),
  body(todo("[À remplacer] Présente l'organigramme ou l'organisation des services, en montrant où tu étais placé(e) (voir figure 2), et le nombre de salariés.")),
  ...figure(2, "organigramme de l'entreprise"),
  h2('1.4 Localisation'),
  consigne("indique où se trouve l'entreprise et ajoute un plan de situation (avec sa légende, et cite-le dans le texte)."),
  h2('1.5 Activité'),
  consigne("explique le cœur d'activité de l'entreprise (ce qu'elle fabrique, vend ou propose), ses clients et toute information utile sur son contexte."),

  // ---------- Partie 2 ----------
  h1('Partie 2 : Présentation du métier'),
  h2('2.1 Fonctions et tâches quotidiennes'),
  consigne('présente le métier de ton responsable de stage : ses fonctions et ses tâches de tous les jours.'),
  h2('2.2 Compétences et formation'),
  consigne('indique les compétences nécessaires et la formation requise (diplômes, études).'),
  h2('2.3 Qualités, motivations et contraintes'),
  consigne('décris les qualités nécessaires, ce qui motive ton responsable, et les contraintes ou la pénibilité du métier.'),
  h2('2.4 Mes échanges avec mon responsable'),
  consigne("mets en valeur les échanges que tu as eus avec lui ou elle : ses réponses à tes questions, ses conseils."),

  // ---------- Partie 3 ----------
  h1('Partie 3 : Déroulement du stage'),
  body(todo("[À remplacer] Organise cette partie jour par jour (comme ci-dessous) ou par grandes activités. Décris les tâches effectuées et les situations observées, en précisant les outils ou matériels utilisés. Écris des paragraphes construits, pas une simple liste d'actions. Cette partie fait au moins 2 pages.")),
  h2('3.1 Lundi'), consigne("décris ta journée : tâches effectuées ou observées, outils utilisés, ce que tu en as pensé."),
  h2('3.2 Mardi'), consigne("décris ta journée : tâches effectuées ou observées, outils utilisés, ce que tu en as pensé."),
  h2('3.3 Mercredi'), consigne("décris ta journée : tâches effectuées ou observées, outils utilisés, ce que tu en as pensé."),
  h2('3.4 Jeudi'), consigne("décris ta journée : tâches effectuées ou observées, outils utilisés, ce que tu en as pensé."),
  h2('3.5 Vendredi'), consigne("décris ta journée : tâches effectuées ou observées, outils utilisés, ce que tu en as pensé."),
  h2('3.6 Mon ressenti'),
  consigne("développe tes réactions : comment ton regard sur le métier a évolué, et si ce métier correspond à tes qualités."),

  // ---------- Conclusion ----------
  h1('Conclusion'),
  consigne('dresse le bilan de ton stage : les points positifs et les points négatifs.'),
  consigne('partage ta vision du monde du travail.'),
  consigne("compare ce que tu attendais avant le stage avec ce que tu as vécu."),

  // ---------- Lexique ----------
  h1('Lexique (facultatif)'),
  body(todo('[À remplacer] Mot technique'), new TextRun(' : '), todo('définition en une phrase.')),
  body(todo('[À remplacer] Sigle'), new TextRun(' : '), todo('ce que veulent dire les lettres et ce que c\'est.')),
  body(todo("[Si tu n'as pas de lexique, supprime cette page.]")),

  // ---------- Annexe ----------
  h1("Annexe : fiche d'évaluation"),
  body(new TextRun("La figure 3 présente la fiche d'évaluation complétée et signée par mon maître de stage.")),
  new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 }, children: [img('images/scan.png', 330, 467)] }),
  new Paragraph({ style: 'Caption', children: [new TextRun('Figure '), new SequentialIdentifier('Figure'), new TextRun(" : fiche d'évaluation de mon stage")] }),
  body(todo("[Annexes facultatives] Tu peux ajouter ici d'autres documents (plaquette, flyer, schéma…), chacun avec sa légende.")),
];

const doc = new Document({
  creator: 'Collège Notre-Dame',
  title: "Rapport de stage d'observation",
  features: { updateFields: true },
  styles: {
    default: {
      document: { run: { font: F, size: 24 }, paragraph: { alignment: AlignmentType.JUSTIFIED } },
      title: { run: { font: F, size: 56, bold: true, color: '1F3864' }, paragraph: { alignment: AlignmentType.CENTER, spacing: { before: 0, after: 200 } } },
      heading1: { run: { font: F, size: 36, bold: true, color: '1F3864' }, paragraph: { alignment: AlignmentType.LEFT, outlineLevel: 0, pageBreakBefore: true, spacing: { before: 0, after: 240 }, keepNext: true } },
      heading2: { run: { font: F, size: 28, bold: true, color: '2E5597' }, paragraph: { alignment: AlignmentType.LEFT, outlineLevel: 1, spacing: { before: 280, after: 120 }, keepNext: true } },
      heading3: { run: { font: F, size: 26, bold: true, color: '2E5597' }, paragraph: { alignment: AlignmentType.LEFT, outlineLevel: 2, spacing: { before: 200, after: 100 }, keepNext: true } },
    },
    paragraphStyles: [
      { id: 'BodyText', name: 'Body Text', basedOn: 'Normal', quickFormat: true,
        run: { font: F, size: 24 }, paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { after: 160, line: 312 } } },
      { id: 'Caption', name: 'caption', basedOn: 'Normal', quickFormat: true,
        run: { font: F, size: 20, italics: true }, paragraph: { alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 } } },
      { id: 'TOCHeading', name: 'TOC Heading', basedOn: 'Normal',
        run: { font: F, size: 36, bold: true, color: '1F3864' }, paragraph: { alignment: AlignmentType.LEFT, pageBreakBefore: true, spacing: { after: 240 } } },
    ],
  },
  sections: [{
    properties: {
      titlePage: true,
      page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134, footer: 567 } },
    },
    footers: {
      first: new Footer({ children: [new Paragraph('')] }),
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 20 })] })] }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then(b => { fs.writeFileSync('modele.docx', b); console.log('ok'); });
