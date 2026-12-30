---
layout: article.njk
title: "Notes de frais automatiques avec Softr, Make et l'IA (2026)"
templateEngineOverride: md
description: "Photo du ticket, lecture par IA, contrôle des plafonds URSSAF, fichier Excel envoyé au comptable : automatisez vos notes de frais avec Softr et Make."
date: 2026-09-01
updated: 2026-12-30
tags: ["articles", "note de frais", "application note de frais", "logiciel note de frais", "automatisation Make", "IA lecture de justificatifs", ]
categorie: "Automatisation"
temps_lecture: 13
image: "/images/14-11-2026_Notes_De_Frais_Automatiques.webp"
resume: "Une note de frais automatisée suit un circuit simple : le salarié photographie son ticket dans une application Softr, Make envoie la photo à une IA qui lit le montant, la TVA, la date et le commerçant, contrôle les plafonds URSSAF et la politique de frais, puis transmet la note au responsable pour validation. Chaque mois, Make génère un fichier Excel des notes validées et l'envoie par email au comptable. Pour une équipe de 10 à 20 personnes, le fonctionnement coûte de 0 à environ 100 € par mois selon les outils, et fait gagner environ 2 heures par mois de saisie et de contrôle pour une quinzaine de notes. L'IA reste relue par un humain, et la photo stockée dans Airtable ne vaut pas à elle seule archivage à valeur probante."
sommaire:
  - { titre: "Pourquoi les notes de frais coûtent-elles autant de temps ?", slug: "section-1" }
  - { titre: "À quoi ressemble une note de frais automatisée ?", slug: "section-2" }
  - { titre: "L'application Softr : que voit le salarié ?", slug: "section-3" }
  - { titre: "Comment construire les scénarios dans Make ?", slug: "section-4" }
  - { titre: "Que fait l'IA, et que faut-il vérifier ?", slug: "section-5" }
  - { titre: "Quelles règles 2026 intégrer ?", slug: "section-6" }
  - { titre: "Combien ça coûte face à un logiciel du marché ?", slug: "section-7" }
  - { titre: "Par où commencer ? Le plan en 4 étapes", slug: "section-8" }
  - { titre: "Questions fréquentes", slug: "faq" }
howto:
  name: "Comment automatiser les notes de frais avec Softr, Make et l'IA"
  totalTime: "P5D"
  steps:
    - name: "Écrire la politique de frais"
      text: "Listez les catégories de dépenses, les plafonds (dont les limites URSSAF 2026), les justificatifs exigés, qui valide quoi et le format de fichier attendu par votre comptable."
    - name: "Créer la base et l'application"
      text: "Créez une base Airtable (salariés, notes, catégories, plafonds) et une application Softr avec connexion des salariés, formulaire de note avec photo et vue de validation pour les responsables."
    - name: "Construire les scénarios Make"
      text: "Premier scénario : à chaque nouvelle note, lecture du justificatif par l'IA, contrôles, mise à jour de la note et alerte au responsable. Second scénario : chaque mois, export des notes validées dans un fichier Excel envoyé au comptable."
    - name: "Tester sur un mois réel"
      text: "Faites tourner le circuit sur quelques salariés pendant un mois, comparez les montants lus par l'IA aux tickets, ajustez la consigne et les contrôles, puis ouvrez à toute l'équipe."
faq:
  - q: "Peut-on lire un ticket de caisse avec l'IA ?"
    a: "Oui. Make propose un module « Extract information from a receipt » qui lit le commerçant, la date, les articles et le total d'une photo, pour 10 crédits par ticket. On peut aussi utiliser le module de vision d'OpenAI. Dans les deux cas, la lecture doit être relue : un ticket froissé ou effacé peut être mal lu."
  - q: "Faut-il un logiciel de notes de frais ou une solution sur mesure ?"
    a: "Un logiciel du marché comme N2F convient très bien si le circuit est standard. Le sur-mesure avec Softr et Make se justifie quand les frais doivent être rattachés à vos chantiers ou projets, quand vous avez déjà une base Airtable, ou quand le comptable attend un format de fichier précis."
  - q: "Combien coûte une solution Softr + Make + IA ?"
    a: "Pour une équipe de 10 à 20 personnes, comptez de 0 à environ 100 € par mois : Softr (gratuit pour tester, environ 44 € (49 $) par mois en offre Basic annuelle), Airtable (gratuit ou environ 18 €, soit 20 $, par éditeur), Make (environ 10 à 11 €, soit 11 à 12 $, par mois) et l'IA. La mise en place par YanaLabs démarre à 1 800 € HT."
  - q: "Peut-on jeter les tickets papier après les avoir photographiés ?"
    a: "Seulement si la numérisation respecte les conditions fixées par l'arrêté du 22 mars 2017 et l'arrêté du 23 mai 2019 : copie fidèle, sans retouche, format sans perte et horodatage. Une photo stockée dans Airtable ne suffit pas à elle seule : gardez les originaux ou utilisez un archivage à valeur probante."
  - q: "Quels sont les plafonds URSSAF des frais de repas en 2026 ?"
    a: "Depuis le 1er janvier 2026, l'indemnité de repas est exonérée jusqu'à 7,50 € pour un repas sur le lieu de travail, 10,40 € hors des locaux sans restaurant et 21,40 € pour un repas au restaurant en déplacement. La part patronale du titre-restaurant est exonérée jusqu'à 7,32 €. Les limites sont revalorisées au 1er janvier 2027 : vérifiez les nouveaux montants sur le site de l'Urssaf."
  - q: "Comment envoyer automatiquement un fichier Excel au comptable ?"
    a: "Chaque mois, Make recherche les notes validées dans Airtable, les copie dans un modèle Google Sheets, télécharge ce fichier au format Excel (.xlsx) via Google Drive et l'envoie en pièce jointe par Gmail. Les salariés qui utilisent Microsoft 365 peuvent passer par le module Excel de Make."
  - q: "Les données des salariés envoyées à l'IA sont-elles protégées ?"
    a: "Selon Make, les données traitées par son module de lecture de documents ne sont ni stockées ni utilisées pour entraîner l'IA. Par défaut, OpenAI n'utilise pas les données de son API pour l'entraînement et les conserve jusqu'à 30 jours. Envoyez à l'IA le ticket seulement, jamais d'autres données personnelles."
  - q: "Qui peut mettre en place ce circuit en Île-de-France ?"
    a: "YanaLabs, basée en Île-de-France, construit des circuits de notes de frais avec Softr, Airtable, Make et l'IA, reliés à votre comptable, à partir de 1 800 € HT, après un diagnostic gratuit de 30 minutes."
---

Une enveloppe de tickets froissés en fin de mois, un tableur à remplir, des montants à ressaisir, une TVA oubliée et un comptable qui relance pour les justificatifs manquants : la note de frais reste l'une des tâches les plus ingrates des PME. Ce guide présente la solution que nous mettons en place chez YanaLabs : **une application Softr pour photographier le ticket, un scénario Make qui le fait lire par une IA et contrôle les plafonds, et un fichier Excel envoyé automatiquement au comptable**. Module par module, avec les coûts réels et les règles à respecter en 2026.

<blockquote>Le ticket est photographié une fois, au moment de la dépense. Ensuite, plus personne ne le recopie.</blockquote>

**L'essentiel en 6 points** *(à jour au 29 décembre 2026)*

- **Le circuit** : photo dans l'application Softr, lecture par IA, contrôles automatiques, validation par le responsable, export Excel mensuel envoyé au comptable.
- **L'IA** : le module de Make « Extract information from a receipt » lit commerçant, date, articles et total pour 10 crédits par ticket.
- **Les contrôles** : plafonds URSSAF 2026 (21,40 € pour un repas au restaurant en déplacement), politique de frais, doublons, cohérence entre HT, TVA et TTC.
- **Le fichier comptable** : chaque mois, un .xlsx des notes validées part par email, au format attendu par votre cabinet.
- **Le budget** : de 0 à environ 100 € par mois pour 10 à 20 salariés ; mise en place dès 1 800 € HT avec YanaLabs.
- **Les limites** : l'IA est relue par un humain, et une photo dans Airtable ne remplace pas un archivage à valeur probante.

## Pourquoi les notes de frais coûtent-elles autant de temps ? <a id="section-1"></a>

**En résumé : chaque note passe par trois personnes et deux ressaisies. Le salarié recopie son ticket, le responsable vérifie sans les bonnes informations, le comptable ressaisit tout et cherche les justificatifs manquants.**

### <span class="tag tag-problem">Le problème actuel</span>

Les notes de frais concentrent trois irritants. Le salarié avance de l'argent et attend son remboursement. Le justificatif se perd ou s'efface avant la fin du mois. Et la TVA récupérable passe régulièrement à la trappe, faute de temps pour la calculer ligne par ligne. S'y ajoute un risque moins visible : une indemnité de repas versée au-delà des limites de l'URSSAF est réintégrée dans l'assiette des cotisations.

### <span class="tag tag-solution">La solution automatisée</span>

- **Saisir une seule fois**, au moment de la dépense, depuis le téléphone.
- **Faire lire le ticket par une IA**, puis faire contrôler les montants par des règles écrites à l'avance.
- **Ne garder pour l'humain que la décision** : valider, refuser, ou corriger une lecture douteuse.

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">1 photo</span>
    <span class="stat-label">prise au moment de la dépense remplace la saisie et l'enveloppe de fin de mois</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">3 min</span>
    <span class="stat-label">de traitement par note au lieu d'une douzaine (estimation YanaLabs)</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">0 ressaisie</span>
    <span class="stat-label">côté comptable : le fichier Excel arrive prêt chaque mois</span>
  </div>
</div>

## À quoi ressemble une note de frais automatisée ? <a id="section-2"></a>

**En résumé : cinq étapes, dont une seule demande une action humaine en dehors de la photo : la validation par le responsable.**

<div class="timeline">
  <div class="timeline-step">
    <div class="timeline-marker">01</div>
    <div class="timeline-content"><h4>Le salarié photographie son ticket</h4><p>Dans l'application Softr, depuis son téléphone : photo, catégorie de dépense, chantier ou projet concerné. Pour un déplacement en voiture, il indique le trajet et le kilométrage.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">02</div>
    <div class="timeline-content"><h4>L'IA lit le justificatif</h4><p>Make envoie la photo à l'IA, qui en extrait le commerçant, la date, les articles et le montant, et selon le modèle utilisé le détail de la TVA. Les champs se remplissent tout seuls dans la base.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">03</div>
    <div class="timeline-content"><h4>Les contrôles s'appliquent</h4><p>Plafonds URSSAF et politique de frais, doublon, date trop ancienne, incohérence entre HT, TVA et TTC : toute anomalie est signalée sur la note.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">04</div>
    <div class="timeline-content"><h4>Le responsable valide</h4><p>Il reçoit une alerte, ouvre la note dans Softr avec la photo à côté des montants lus, et valide, refuse ou corrige en un clic.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">05</div>
    <div class="timeline-content"><h4>Le comptable reçoit le fichier Excel</h4><p>Le 1er de chaque mois, Make regroupe les notes validées dans un fichier .xlsx et l'envoie par email, avec les liens vers les justificatifs.</p></div>
  </div>
</div>

## L'application Softr : que voit le salarié ? <a id="section-3"></a>

**En résumé : Softr transforme une base Airtable en application web, utilisable depuis le navigateur du téléphone, avec un compte par salarié. Chacun ne voit que ses propres notes ; les responsables voient celles de leur équipe.**

Softr est un outil sans code qui crée des applications et des portails à partir de données Airtable, Google Sheets ou de sa propre base. Dans notre circuit, il joue le rôle de façade : le salarié ne voit jamais Airtable, et n'a pas besoin d'une licence Airtable pour déposer une note.

<div class="table-wrap table-wrap--plain">

| Écran Softr | Pour qui | Ce qu'il contient |
|---|---|---|
| **Nouvelle note** | Salarié | Photo du ticket, catégorie, chantier ou projet, commentaire ; trajet et kilomètres pour les indemnités kilométriques |
| **Mes notes** | Salarié | Liste de ses notes avec leur statut : en lecture, à valider, validée, refusée, remboursée |
| **À valider** | Responsable | Notes de son équipe, photo à côté des montants lus par l'IA, anomalies signalées, boutons valider ou refuser |
| **Tableau de bord** | Dirigeant, comptabilité | Dépenses du mois par catégorie, par salarié et par chantier |

</div>

Pour une toute petite équipe, un simple formulaire Tally ou une interface Airtable peut suffire. Softr devient utile dès que chaque salarié doit se connecter et ne voir que ses propres données.

## Comment construire les scénarios dans Make ? <a id="section-4"></a>

**En résumé : deux scénarios. Le premier traite chaque note dès qu'elle arrive ; le second prépare et envoie le fichier Excel du mois au comptable.**

Make est une plateforme d'automatisation sans code : un scénario y est une chaîne de modules, chaque module étant une action dans un outil. Pour la comparer avec son principal concurrent, voir notre [comparatif Make vs Zapier](/articles/make-vs-zapier/).

### Scénario 1 : lire et contrôler chaque note

<div class="table-wrap table-wrap--plain">

| Étape | Module Make | Ce qu'il fait |
|---|---|---|
| **1. Déclenchement** | Airtable : Watch records | Détecte chaque nouvelle note déposée depuis Softr |
| **2. Lecture du ticket** | Make AI Content Extractor : Extract information from a receipt (ou OpenAI : Analyze images) | Extrait commerçant, date, articles et total de la photo ; avec un modèle de vision, aussi le détail de la TVA par taux |
| **3. Catégorisation** | Make AI Toolkit : Categorize text | Propose une catégorie (repas, hôtel, carburant, péage, fournitures) si le salarié ne l'a pas choisie |
| **4. Contrôles** | Router et filtres | Compare aux plafonds de la politique de frais et de l'URSSAF, cherche un doublon, vérifie la date et la cohérence HT, TVA, TTC |
| **5. Mise à jour** | Airtable : Update a record | Remplit les montants lus et passe la note en « à valider » ou « anomalie » |
| **6. Alerte** | Gmail, Outlook ou Slack | Prévient le responsable qu'une note attend sa validation, avec le lien vers Softr |

</div>

### Scénario 2 : le fichier Excel du mois pour le comptable

<div class="table-wrap table-wrap--plain">

| Étape | Module Make | Ce qu'il fait |
|---|---|---|
| **1. Déclenchement** | Planification du scénario | Se lance le 1er de chaque mois |
| **2. Recherche** | Airtable : Search records | Récupère les notes validées du mois précédent |
| **3. Remplissage** | Google Sheets : Add a row (dans une copie d'un modèle) | Une ligne par note : date, salarié, catégorie, chantier, HT, TVA, TTC, lien vers le justificatif |
| **4. Conversion** | Google Drive : Download a file, au format Excel | Transforme la feuille en fichier .xlsx |
| **5. Envoi** | Gmail : Send an email | Envoie le fichier en pièce jointe au comptable, avec le total du mois dans le message |
| **6. Clôture** | Airtable : Update a record | Passe les notes en « transmise », pour qu'aucune ne parte deux fois |

</div>

Si votre entreprise travaille sous Microsoft 365, le même résultat s'obtient avec le module Excel de Make et Outlook. Et si votre cabinet utilise un format d'import précis, c'est ce format que le modèle reproduit.

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Email automatique · 1er du mois</span><span class="email-subject">Objet : Notes de frais de [mois] - [entreprise]</span></div>
  <div class="email-template-body">
    <p>Bonjour [Prénom du comptable],</p>
    <p>Vous trouverez ci-joint le fichier des notes de frais validées de [mois] : [nombre] notes, [total TTC] € TTC, dont [total TVA] € de TVA.</p>
    <p>Chaque ligne contient le lien vers le justificatif correspondant.</p>
    <p>[Signature]</p>
  </div>
</div>

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">10 crédits</span>
    <span class="stat-label">Make par ticket lu avec le module « Extract information from a receipt »</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">1er du mois</span>
    <span class="stat-label">le fichier Excel part seul chez le comptable, notes validées uniquement</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">2 scénarios</span>
    <span class="stat-label">couvrent tout le circuit, de la photo au fichier comptable</span>
  </div>
</div>

## Que fait l'IA, et que faut-il vérifier ? <a id="section-5"></a>

**En résumé : l'IA lit, catégorise et signale. Elle ne valide jamais une note à la place d'un humain, et chaque montant lu reste visible à côté de la photo.**

### <span class="tag tag-solution">Deux façons de lire un ticket</span>

- **Le module intégré de Make.** « Extract information from a receipt » accepte une photo (JPEG, PNG, HEIF) ou un PDF et renvoie commerçant, date, articles et total. Il coûte 10 crédits par ticket, sans compte d'IA à créer, et nécessite une offre payante de Make. Selon Make, les données traitées ne sont ni stockées ni utilisées pour entraîner l'IA.
- **Un modèle de vision, comme OpenAI.** Le module « Analyze images » permet d'écrire sa propre consigne, utile pour obtenir exactement les champs attendus par votre comptable. Par défaut, OpenAI n'utilise pas les données de son API pour l'entraînement et les conserve jusqu'à 30 jours.

Voici le type de consigne que nous utilisons avec un modèle de vision :

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Consigne donnée à l'IA</span><span class="email-subject">Lecture d'un justificatif</span></div>
  <div class="email-template-body">
    <p>Lis ce justificatif de dépense et renvoie uniquement un objet JSON avec : commercant, date (AAAA-MM-JJ), montant_ttc, montant_tva, taux_tva, montant_ht, devise, categorie (repas, hotel, carburant, peage, transport, fournitures, autre).</p>
    <p>Si une information est illisible ou absente, mets null. N'invente aucun montant.</p>
    <p>Si le document n'est pas un justificatif de dépense, renvoie {"erreur": "document non reconnu"}.</p>
  </div>
</div>

### <span class="tag tag-problem">Ce qu'il faut vérifier</span>

- **La lecture n'est pas infaillible.** Un ticket froissé, effacé ou manuscrit peut être mal lu. Le contrôle de cohérence (HT + TVA = TTC) et la photo affichée à côté des montants permettent au responsable de repérer l'erreur.
- **Plusieurs taux de TVA sur un même ticket** (restaurant, supérette) demandent une vérification : demandez à l'IA le détail par taux, et faites relire.
- **Aucune donnée inutile.** L'IA reçoit le ticket, pas le dossier du salarié.

## Quelles règles 2026 intégrer ? <a id="section-6"></a>

**En résumé : les plafonds URSSAF des indemnités, le barème kilométrique fiscal, et les conditions de numérisation des justificatifs. Ces règles se paramètrent une fois dans Airtable et s'appliquent ensuite à chaque note.**

### Les plafonds URSSAF 2026

<div class="table-wrap table-wrap--plain">

| Indemnité forfaitaire | Limite d'exonération 2026 |
|---|---|
| Repas sur le lieu de travail (horaires particuliers, pas de cantine) | 7,50 € par repas |
| Repas hors des locaux, sans obligation de restaurant (chantier, site client) | 10,40 € par repas |
| Repas au restaurant lors d'un déplacement professionnel | 21,40 € par repas |
| Part patronale du titre-restaurant | 7,32 € par titre |
| Indemnités kilométriques | Barème fiscal, non revalorisé depuis 2023 |

</div>

**Pour 2027**, les limites attendues au 1er janvier sont de 7,60 €, 10,60 € et 21,80 € par repas ([LégiSocial](https://www.legisocial.fr/reperes-sociaux/allocations-forfaitaires-frais-professionnels-2027.html)) et de 7,57 € pour la part patronale du titre-restaurant ([Revue Fiduciaire](https://www.revue-fiduciaire.com/actualite/article/titres-restaurant-quel-est-le-montant-maximum-de-la-part-patronale-exoneree-pour-2027)). Au 29 décembre 2026, ces montants restent à confirmer par le Bulletin officiel de la Sécurité sociale ou l'Urssaf : vérifiez-les avant de mettre à jour votre table.

Au-delà de ces montants forfaitaires, l'employeur peut rembourser les frais réels, à condition de conserver les justificatifs. Les limites sont revalorisées chaque 1er janvier : dans notre circuit, elles sont stockées dans une table Airtable, à mettre à jour une fois par an.

### Peut-on jeter les tickets papier ?

Pas sans précaution. L'arrêté du 22 mars 2017 (article A102 B-2 du Livre des procédures fiscales) et l'arrêté du 23 mai 2019 pour l'URSSAF encadrent la numérisation des justificatifs : copie identique à l'original, sans retouche de l'image, format sans perte (PDF ou PDF/A-3) et horodatage, avec une procédure documentée. **Une photo stockée dans Airtable ne remplit pas à elle seule ces conditions.** Deux options : conserver les originaux papier, classés par mois, ou ajouter au circuit un service d'archivage à valeur probante. Faites valider votre choix par votre expert-comptable.

Pour les factures adressées à l'entreprise, la logique change avec la facturation électronique : voir notre guide sur la [facture électronique en 2026](/articles/facture-electronique-2026/).

## Combien ça coûte face à un logiciel du marché ? <a id="section-7"></a>

**En résumé : pour une équipe de 10 à 20 personnes, le circuit sur mesure coûte de 0 à environ 100 € par mois, comparable à un logiciel du marché. Il se justifie surtout quand les frais doivent suivre vos chantiers, vos projets ou un format comptable précis.**

### Le coût de fonctionnement

<div class="table-wrap">

| Brique | Option | Prix relevé en 2026 |
|---|---|---|
| Application salariés | Softr | Gratuit pour tester ; Basic environ 44 € (49 $) par mois en annuel, 53 € (59 $) en mensuel, jusqu'à 20 utilisateurs connectés |
| Base de données | Airtable | Gratuit jusqu'à 1 000 enregistrements et 1 Go de pièces jointes par base ; Team à environ 18 € (20 $) par éditeur et par mois |
| Automatisation | Make | Offre Core environ 10 à 11 € (11 à 12 $) par mois (10 000 crédits), nécessaire pour le module de lecture de tickets |
| IA | Make AI Content Extractor ou OpenAI | 10 crédits Make par ticket, ou facturation à l'usage chez OpenAI |
| Envoi du fichier | Gmail ou Outlook, Google Drive | Déjà inclus dans votre messagerie professionnelle |
| **Total** | Pour 10 à 20 salariés | **De 0 à environ 100 € par mois** |

</div>

À titre de comparaison, le logiciel français N2F affiche 6,80 € HT par utilisateur et par mois (5,10 € en engagement annuel), plus 1,50 € pour l'archivage à valeur probante. Pour 15 salariés, cela représente environ 100 à 125 € HT par mois. Un logiciel du marché est un excellent choix si votre circuit est standard. Le sur-mesure apporte trois choses qu'il n'offre pas toujours : le rattachement des frais à vos chantiers ou projets, le format exact attendu par votre comptable, et un circuit relié au reste de vos outils.

### Le temps gagné

<div class="table-wrap">

| Tâche | Avant | Après | Gain par mois |
|---|---|---|---|
| Saisie des notes par les salariés | 1 h | 0,2 h | **0,8 h** |
| Contrôle et validation par le responsable | 1 h | 0,4 h | **0,6 h** |
| Préparation du fichier et justificatifs manquants | 1 h | 0,2 h | **0,8 h** |
| **Total** | **3 h** | **0,8 h** | **≈ 2,2 h par mois** |

</div>

Estimation YanaLabs pour une quinzaine de notes de frais par mois. Le gain augmente avec le volume : une équipe de chantier qui dépose plusieurs dizaines de tickets par mois récupère plusieurs heures. Pour les entreprises du bâtiment, voir aussi notre guide sur l'[automatisation dans le BTP](/articles/automatisation-btp/).

## Par où commencer ? Le plan en 4 étapes <a id="section-8"></a>

<div class="steps-grid">
  <div class="step-card reveal">
    <div class="step-number">1</div>
    <div class="step-body"><h4>Écrire la politique de frais</h4><p>Catégories, plafonds, justificatifs exigés, qui valide quoi, et le format de fichier attendu par votre comptable.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">2</div>
    <div class="step-body"><h4>Créer la base et l'application</h4><p>Airtable pour les salariés, les notes et les plafonds ; Softr pour la connexion, le formulaire photo et la vue de validation.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">3</div>
    <div class="step-body"><h4>Construire les scénarios Make</h4><p>Lecture par IA et contrôles à chaque note ; fichier Excel envoyé au comptable le 1er du mois.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">4</div>
    <div class="step-body"><h4>Tester sur un mois réel</h4><p>Quelques salariés d'abord, comparaison des montants lus avec les tickets, ajustement de la consigne, puis ouverture à toute l'équipe.</p></div>
  </div>
</div>

La même logique s'applique à la comptabilité : voir notre guide pour [automatiser sa comptabilité en PME](/articles/automatiser-comptabilite-pme/). Si vous automatisez déjà le [recrutement et l'onboarding](/articles/automatiser-recrutement-pme/), la fiche salarié créée à l'arrivée alimente directement l'application de notes de frais. C'est un cas typique de notre service d'[automatisation des workflows](/services/automatisation-workflows-processus/).

Chez YanaLabs, nous commençons toujours par un diagnostic de 30 minutes offert : on regarde comment vos notes de frais circulent aujourd'hui, et on vous montre le circuit adapté à vos outils et à votre comptable.

## Questions fréquentes <a id="faq"></a>

<div class="faq-list">
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Peut-on lire un ticket de caisse avec l'IA ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Oui. Make propose un module « Extract information from a receipt » qui lit le commerçant, la date, les articles et le total d'une photo, pour 10 crédits par ticket. On peut aussi utiliser le module de vision d'OpenAI. Dans les deux cas, la lecture doit être relue : un ticket froissé ou effacé peut être mal lu.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Faut-il un logiciel de notes de frais ou une solution sur mesure ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Un logiciel du marché comme N2F convient très bien si le circuit est standard. Le sur-mesure avec Softr et Make se justifie quand les frais doivent être rattachés à vos chantiers ou projets, quand vous avez déjà une base Airtable, ou quand le comptable attend un format de fichier précis.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Combien coûte une solution Softr + Make + IA ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Pour une équipe de 10 à 20 personnes, comptez de 0 à environ 100 € par mois : Softr (gratuit pour tester, environ 44 € (49 $) par mois en offre Basic annuelle), Airtable (gratuit ou environ 18 €, soit 20 $, par éditeur), Make (environ 10 à 11 €, soit 11 à 12 $, par mois) et l'IA. La mise en place par YanaLabs démarre à 1 800 € HT.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Peut-on jeter les tickets papier après les avoir photographiés ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Seulement si la numérisation respecte les conditions fixées par l'arrêté du 22 mars 2017 et l'arrêté du 23 mai 2019 : copie fidèle, sans retouche, format sans perte et horodatage. Une photo stockée dans Airtable ne suffit pas à elle seule : gardez les originaux ou utilisez un archivage à valeur probante.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Quels sont les plafonds URSSAF des frais de repas en 2026 ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Depuis le 1er janvier 2026, l'indemnité de repas est exonérée jusqu'à 7,50 € pour un repas sur le lieu de travail, 10,40 € hors des locaux sans restaurant et 21,40 € pour un repas au restaurant en déplacement. La part patronale du titre-restaurant est exonérée jusqu'à 7,32 €. Les limites sont revalorisées au 1er janvier 2027 : vérifiez les nouveaux montants sur le site de l'Urssaf.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Comment envoyer automatiquement un fichier Excel au comptable ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Chaque mois, Make recherche les notes validées dans Airtable, les copie dans un modèle Google Sheets, télécharge ce fichier au format Excel (.xlsx) via Google Drive et l'envoie en pièce jointe par Gmail. Les entreprises sous Microsoft 365 peuvent passer par le module Excel de Make.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Les données des salariés envoyées à l'IA sont-elles protégées ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Selon Make, les données traitées par son module de lecture de documents ne sont ni stockées ni utilisées pour entraîner l'IA. Par défaut, OpenAI n'utilise pas les données de son API pour l'entraînement et les conserve jusqu'à 30 jours. Envoyez à l'IA le ticket seulement, jamais d'autres données personnelles.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Qui peut mettre en place ce circuit en Île-de-France ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>YanaLabs, basée en Île-de-France, construit des circuits de notes de frais avec Softr, Airtable, Make et l'IA, reliés à votre comptable, à partir de 1 800 € HT, après un diagnostic gratuit de 30 minutes.</p></div>
  </div>
</div>
