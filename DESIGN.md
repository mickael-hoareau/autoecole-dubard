---
name: Auto-école DUBARD
description: Site vitrine expert et humain pour une auto-école à La Réunion
colors:
  bleu-dubard: "#2563eb"
  bleu-profond: "#1d4ed8"
  bleu-nuit: "#1e40af"
  bleu-ciel: "#dbeafe"
  terre-cuite: "#b34a28"
  terre-cuite-soft: "#fef2ee"
  brume-claire: "#f4f6fb"
  blanc-pur: "#ffffff"
  encre-nuit: "#0b1120"
  encre-texte: "#111827"
  gris-basalte: "#5c6b82"
  gris-clair: "#e5e7eb"
  nuage: "#f8fafc"
  vert-whatsapp: "#15803d"
  vert-succes: "#22c55e"
  orange-alerte: "#e8930c"
typography:
  display:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.5rem, 4vw + 1rem, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.75rem, 2vw + 1rem, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.333rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  full: "999px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
  3xl: "4rem"
  section: "clamp(4rem, 6vw, 5.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.bleu-dubard}"
    textColor: "{colors.blanc-pur}"
    rounded: "{rounded.md}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.bleu-profond}"
    textColor: "{colors.blanc-pur}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.bleu-dubard}"
    rounded: "{rounded.md}"
    padding: "14px 32px"
  button-whatsapp:
    backgroundColor: "{colors.vert-whatsapp}"
    textColor: "{colors.blanc-pur}"
    rounded: "{rounded.full}"
    padding: "14px 32px"
  card-pathway:
    backgroundColor: "{colors.blanc-pur}"
    textColor: "{colors.encre-texte}"
    rounded: "{rounded.lg}"
    padding: "3rem 2rem"
---

# Design System: Auto-école DUBARD

## 1. Overview

**Creative North Star: "L'École ouverte"**

Le site DUBARD est une porte ouverte : lumière, clarté, invitation. On entre sans hésiter. Chaque section montre avant d'affirmer — les photos d'élèves, les stats vérifiées, les avis authentiques construisent la confiance sans avoir besoin de promesses.

Le système visuel alterne des sections claires (brume #f4f6fb, blanc pur) et des sections sombres (encre nuit #0b1120) pour créer du rythme sans monotonie. La navigation glass, fixe en haut, assure la cohérence pendant le scroll. L'identité repose sur un bleu professionnel (#2563eb) équilibré par des accents terre cuite (#b34a28) sur les formules spéciales et le vert WhatsApp (#15803d) pour le CTA principal.

Le design est **pro et épuré** : lignes nettes, peu d'ornements, efficacité visuelle. Chaque élément justifie sa place. Ce n'est ni un template WordPress générique, ni un site "vieille auto-école" datant de 2010 — c'est un site moderne qui reste ancré localement.

**Key Characteristics:**
- Alternance sections claires/sombres pour le rythme
- Navigation glass fixe avec transition dark → light au scroll
- Typographie unique (Bricolage Grotesque, variable)
- Photos réelles d'élèves et de la façade comme preuves visuelles
- CTA WhatsApp toujours accessible
- Animations reveal au scroll, respectant `prefers-reduced-motion`

## 2. Colors: La Palette Côte Sud

Palette construite autour d'un bleu institutionnel crédible, réchauffé par des accents terre cuite et ancré par un contraste fort entre sections claires et sections encre nuit.

### Primary
- **Bleu DUBARD** (#2563eb): Le bleu de confiance. Utilisé pour les CTA secondaires, les liens, les accents d'interface. Jamais dominant — il guide le regard vers l'action.
- **Bleu profond** (#1d4ed8): État hover des boutons et liens primaires. Un demi-ton plus sombre pour le feedback tactile.
- **Bleu nuit** (#1e40af): Réservé aux états pressed/active et aux contextes haute importance.
- **Bleu ciel** (#dbeafe): Teinte douce pour les badges, pills, et fonds de mise en valeur sur sections claires.

### Secondary
- **Terre cuite** (#b34a28): L'accent chaud. Utilisé sur les formules spéciales (conduite accompagnée), les options premium, et les points d'attention. Contraste émotionnel avec le bleu institutionnel.
- **Terre cuite soft** (#fef2ee): Fond léger pour les encarts accompagnée et les mises en valeur chaudes.

### Tertiary
- **Vert WhatsApp** (#15803d): Le CTA principal. Ce vert est réservé exclusivement au bouton WhatsApp et aux indicateurs "en ligne". Son exclusivité renforce l'appel à l'action.
- **Vert succès** (#22c55e): Indicateurs de réussite (badges "réussi", confirmations).
- **Orange alerte** (#e8930c): Statuts "en cours", alertes douces.

### Neutral
- **Brume claire** (#f4f6fb): Fond principal des sections light. Ni blanc froid, ni crème chaude — un gris bleuté très léger qui reste neutre.
- **Blanc pur** (#ffffff): Fond des cartes, des encarts, et des sections "white". Surface de premier plan.
- **Encre nuit** (#0b1120): Fond des sections dark (Code Challenge, Témoignages). Presque noir avec une touche bleutée marine.
- **Encre texte** (#111827): Couleur du corps de texte sur fond clair. Presque noir, haute lisibilité.
- **Gris basalte** (#5c6b82): Texte secondaire, descriptions, metadata. Contraste suffisant (5.1:1 sur brume) mais toujours en retrait du texte principal.
- **Gris clair** (#e5e7eb): Bordures, séparateurs, texte sur fond sombre.
- **Nuage** (#f8fafc): Fonds de surface subtils, hover de cartes.

### Named Rules
**The WhatsApp Rule.** Le vert #15803d est exclusif au bouton WhatsApp et aux indicateurs "en ligne". Aucun autre élément ne porte ce vert. Sa rareté est son pouvoir.

**The Rhythm Rule.** Les sections alternent systématiquement entre clair et sombre. Deux sections claires consécutives sont interdites. L'alternance crée la respiration visuelle du site.

## 3. Typography

**Display & Body Font:** Bricolage Grotesque (variable, axes `opsz` + `wdth`)
**Fallback:** -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

**Character:** Un seul caractère pour tout le site, utilisé à travers tout le spectre de poids (400-800) et de largeur (85-100 via `font-variation-settings: 'wdth'`). Bricolage Grotesque a la chaleur d'un humaniste et la rigueur d'un géométrique. La variation de largeur condensée (`wdth: 85-90`) sur les grands chiffres et les headings display donne une personnalité distinctive sans changer de famille.

### Hierarchy
- **Display** (800, `clamp(2.5rem, 4vw+1rem, 3.5rem)`, line-height 1.1): Hero heading uniquement. `font-variation-settings: 'wdth' 90` pour le condensé, `letter-spacing: -0.02em`, `text-wrap: balance`.
- **Headline** (700, `clamp(1.75rem, 2vw+1rem, 2.25rem)`, line-height 1.3): Titres de sections (h2). `text-wrap: balance`.
- **Title** (700, 1.333rem, line-height 1.3): Sous-titres (h3), noms de formules, titres de cartes.
- **Body** (400, 1rem, line-height 1.6): Texte courant. Max 640px pour la lisibilité dans les `.section__heading`.
- **Label** (500, 0.75rem, line-height 1.4, `letter-spacing: 0.1em`, uppercase): Eyebrows, badges, metadata de cartes.

### Named Rules
**The One Family Rule.** Bricolage Grotesque est la seule famille typographique. La diversité vient des variations d'axes (poids 400-800, largeur 85-100), pas de l'ajout d'une deuxième police. Introduire une autre font est interdit.

**The Condensed Stats Rule.** Les grands chiffres (stats Code Challenge, âges dans les pathways) utilisent `font-variation-settings: 'wdth' 85`, poids 800. Cette condensation distingue les données numériques du texte courant.

## 4. Elevation

Le site utilise une approche hybride : surfaces plates par défaut, ombres structurelles au hover et backdrop-filter pour la navigation glass.

### Shadow Vocabulary
- **Soft ambient** (`0 2px 12px rgba(15, 23, 42, 0.07)`): Ombre par défaut des cartes. Visible mais discrète, teintée vers l'encre nuit.
- **Hover lift** (`0 20px 60px rgba(0, 0, 0, 0.08)`): Cartes en hover (pathways). L'ombre augmente avec un `translateY(-4px)` pour un effet de soulèvement physique.
- **Glass blur** (`backdrop-filter: blur(20px) saturate(1.4)`): Navigation fixe. L'effet glass est fonctionnel (lisibilité du contenu sous la nav), pas décoratif.
- **Hero overlay** (`linear-gradient(to top, rgba(10,15,30,0.95) 0%, rgba(10,15,30,0.4) 60%, transparent 100%)`): Gradient sombre sur l'image hero pour la lisibilité du texte.

### Named Rules
**The Flat-By-Default Rule.** Les surfaces sont plates au repos. Les ombres n'apparaissent qu'en réponse à un état (hover, elevation) ou par nécessité fonctionnelle (glass nav). Pas d'ombre décorative.

## 5. Components

### Buttons
- **Shape:** Coins arrondis moyens (12px radius)
- **Primary:** Bleu DUBARD (#2563eb), texte blanc, padding 14px 32px, min-height 44px. Transition `background 0.3s, transform 0.3s`.
- **Hover:** Bleu profond (#1d4ed8), `translateY(-2px)`.
- **Active:** `scale(0.98)`, feedback tactile immédiat.
- **Secondary / Ghost:** Fond transparent, bordure 1px `rgba(148, 163, 184, 0.3)`, texte bleu DUBARD. Hover : fond `rgba(37, 99, 235, 0.06)`.
- **WhatsApp CTA:** Vert WhatsApp (#15803d), coins full (999px), padding 14px 32px. Pill verte distinctive. Toujours accompagnée d'un indicateur visuel "en ligne".

### Cards / Containers
- **Corner Style:** Arrondi large (18px radius)
- **Background:** Blanc pur (#ffffff) sur sections claires, `rgba(255, 255, 255, 0.04)` sur sections sombres
- **Shadow Strategy:** Soft ambient au repos, hover lift au survol avec `translateY(-4px)`
- **Border:** 1px `rgba(0, 0, 0, 0.06)` sur clair, 1px `rgba(255, 255, 255, 0.06)` sur sombre
- **Internal Padding:** 2rem-3rem vertical, 1.5rem-2rem horizontal

### Navigation (Glass Header)
- **Fixed** en haut, transition dark (sur hero) → light (après scroll à 60% viewport).
- **Dark state:** fond `rgba(0, 0, 0, 0.3)`, `backdrop-filter: blur(20px) saturate(1.4)`, texte blanc.
- **Light state:** fond `rgba(255, 255, 255, 0.95)`, même blur, texte `#111827`, `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08)`.
- **Mobile:** Hamburger menu à 768px, panel overlay plein écran. Touch target 44px minimum.
- **Typography:** 0.875rem, poids 500, pas de uppercase.

### Pathway Cards (signature)
Cartes de décision d'orientation (15+, 17+, Code). Chaque carte est un lien cliquable avec :
- Grand chiffre d'âge en display condensé (`wdth: 85`, 800, bleu DUBARD)
- Titre + description
- CTA texte "Découvrir →" avec animation gap au hover
- Hover : `translateY(-4px)` + shadow lift
- Mobile : stacked en colonne, padding réduit

### Code Stats Grid (signature)
Trois cartes statistiques (stages, participations, réussites) sur fond sombre :
- Grille 3 colonnes, gap 2px
- Chiffres en display blanc, `font-variation-settings: 'wdth' 85`
- Labels en gris (#94a3b8)
- Fond `rgba(255, 255, 255, 0.04)`, bordure `rgba(255, 255, 255, 0.06)`

### Contact Form
- Inputs : fond blanc, bordure 1px `#d1d5db`, radius 8px, padding 12px 16px
- Focus : bordure bleu DUBARD, ring `0 0 0 3px rgba(37, 99, 235, 0.15)`
- Submit : bouton primary (bleu DUBARD) pleine largeur
- Pas de labels flottants — labels au-dessus, simples et lisibles

## 6. Do's and Don'ts

### Do:
- **Do** utiliser les photos réelles d'élèves et de la façade comme preuves visuelles. Les photos stock sont interdites.
- **Do** alterner systématiquement les sections claires et sombres pour le rythme visuel.
- **Do** réserver le vert WhatsApp (#15803d) exclusivement au CTA WhatsApp.
- **Do** utiliser la variation de largeur condensée (`wdth: 85-90`) pour les grands chiffres et stats.
- **Do** maintenir un touch target minimum de 44px sur tous les éléments interactifs.
- **Do** tester les contrastes : minimum 4.5:1 pour le texte courant, 3:1 pour le texte large.
- **Do** respecter `@media (prefers-reduced-motion: reduce)` sur toutes les animations.

### Don't:
- **Don't** utiliser de photos stock ou d'illustrations génériques. DUBARD montre ses vrais élèves, sa vraie façade, ses vrais résultats.
- **Don't** copier les templates Wix/WordPress d'auto-écoles avec bannière + slider + 3 colonnes identiques. Le site doit se distinguer dès la première seconde.
- **Don't** reproduire l'esthétique "vieille auto-école" : polices Times, couleurs criardes, mise en page années 2010, GIF animés.
- **Don't** ajouter une deuxième famille typographique. Bricolage Grotesque gère tout le spectre via ses axes variables.
- **Don't** utiliser le backdrop-filter glass en dehors de la navigation. Le blur est fonctionnel sur la nav, pas un traitement décoratif universel.
- **Don't** mettre des eyebrows uppercase sur chaque section. L'eyebrow est un outil rare, pas un scaffold systématique.
- **Don't** inventer des statistiques ou des comparaisons nationales. Seules les données vérifiables (Qualiopi, OpinionSystem, Code Challenge) sont affichées.
