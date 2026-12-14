# rapport-stage-3e

Outils pour l'aide à la réalisation du rapport de stage d'observation de 3e (Collège Notre-Dame, 2026-2027).

## Contenu

- `index.html` : la page d'accueil des élèves, avec les 4 étapes (carnet, modèles, vérification, rendu).
- `verification/index.html` : le vérificateur. L'élève dépose son fichier (.docx, .odt ou .pages) et son PDF ; la page contrôle les consignes de mise en forme du livret et explique comment corriger. Tout se passe dans le navigateur : aucun fichier n'est envoyé.
- `modeles/` : les modèles de rapport déjà mis en forme, téléchargeables depuis la page.
  - `MODELE_Rapport_de_stage_Word.dotx` (Word)
  - `MODELE_Rapport_de_stage_LibreOffice.ott` (LibreOffice, OpenOffice)
  - `MODELE_Rapport_de_stage_Pages.docx` (à ouvrir dans Pages)
- `carnet/` : le carnet de stage. `carnet/index.html` est la version à remplir sur téléphone (notes enregistrées sur l'appareil, sauvegarde en fichier, export en texte) ; `Carnet_de_stage_3e.pdf` est la version papier à imprimer. Adresse : `https://mmeguyot.github.io/rapport-stage-3e/carnet/`.
- `outils/` : les scripts qui fabriquent les modèles (à utiliser seulement pour les modifier).

## Mise en ligne

Avec GitHub Pages (Settings → Pages → Deploy from a branch → `main`, dossier `/ (root)`), la page d'accueil est à l'adresse `https://mmeguyot.github.io/rapport-stage-3e/` ; le vérificateur à `…/verification/` et le carnet à `…/carnet/`.

## Refaire les modèles

Dans `outils/` (Node.js avec le paquet `docx`, Python et LibreOffice) :

```bash
node build.js                          # crée modele.docx
python3 fix.py modele.docx modele_ok.docx   # numérote les légendes
python3 uno_conv.py modele_ok.docx modele.ott modele.odt modele.pdf   # met le sommaire à jour, crée le .ott et lo.docx
```

Le fichier `lo.docx` sert de modèle Pages ; pour le `.dotx`, on remplace dans `[Content_Types].xml` le type `document.main+xml` par `template.main+xml`.
