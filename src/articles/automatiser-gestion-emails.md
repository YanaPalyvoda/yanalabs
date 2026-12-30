---
layout: article.njk
title: "Automatiser la gestion des emails avec l'IA en PME (2026)"
templateEngineOverride: md
description: "Tri automatique, brouillons de réponse par IA, actions dans vos outils : automatisez vos emails avec Gmail, Outlook et Make. Coûts, RGPD et gains réels."
date: 2026-11-14
updated: 2026-12-30
tags: ["articles", "automatiser gestion emails", "tri automatique emails IA", "réponse automatique email IA", "automatisation emails Make", "IA emails RGPD", ]
categorie: "Gain Temps"
temps_lecture: 12
image: "/images/automatiser-gestion-emails.webp"
resume: "Automatiser la gestion de ses emails consiste à confier à l'IA quatre tâches : trier les messages entrants, les résumer, préparer des brouillons de réponse et déclencher des actions dans vos outils (fiche client, tableau de suivi, alerte). On avance par paliers : les fonctions IA déjà incluses dans Gmail ou Outlook, puis des règles de tri, puis un scénario sans code avec Make. Pour un dirigeant de TPE/PME, YanaLabs estime le gain à environ 5 heures par semaine, pour 15 à 40 € par mois d'outils en plus de la messagerie. L'IA prépare, un humain valide : aucun message qui engage l'entreprise ne part sans relecture, et le traitement doit respecter le RGPD et l'AI Act."
sommaire:
  - { titre: "Combien de temps vos emails vous coûtent-ils vraiment ?", slug: "section-1" }
  - { titre: "Que sait faire l'IA avec vos emails, et que ne doit-elle pas faire ?", slug: "section-2" }
  - { titre: "À quoi ressemble une boîte mail automatisée ?", slug: "section-3" }
  - { titre: "Quel niveau d'automatisation choisir ?", slug: "section-4" }
  - { titre: "Comment construire le scénario dans Make ?", slug: "section-5" }
  - { titre: "Est-ce légal ? RGPD, AI Act et salariés", slug: "section-6" }
  - { titre: "Combien ça coûte, et combien de temps gagne-t-on ?", slug: "section-7" }
  - { titre: "Par où commencer ? Le plan en 4 étapes", slug: "section-8" }
  - { titre: "Questions fréquentes", slug: "faq" }
howto:
  name: "Comment automatiser le tri et le traitement de ses emails avec l'IA"
  totalTime: "P7D"
  steps:
    - name: "Mesurer une semaine type"
      text: "Pendant une semaine, notez les catégories d'emails qui reviennent (demandes de devis, questions clients, factures, newsletters) et le temps passé sur chacune. Ce sont les premières candidates à l'automatisation."
    - name: "Activer l'IA déjà incluse dans votre messagerie"
      text: "Dans Gmail (Gemini) ou Outlook (Copilot), activez les résumés de fils, les réponses suggérées et l'aide à la rédaction. Ce premier palier ne demande aucun outil supplémentaire."
    - name: "Créer des règles de tri"
      text: "Avec les filtres Gmail ou les règles Outlook, classez les newsletters, transférez les factures à la comptabilité et mettez en avant les expéditeurs importants. La boîte de réception ne garde que ce qui demande une décision."
    - name: "Automatiser une catégorie de bout en bout avec Make"
      text: "Choisissez un flux, par exemple les demandes de devis. Un scénario Make fait classer chaque email par une IA, prépare un brouillon de réponse, crée la fiche dans votre outil de suivi et prévient la bonne personne. Vous relisez et envoyez."
faq:
  - q: "Peut-on trier ses emails automatiquement avec l'IA ?"
    a: "Oui. Les filtres de Gmail et les règles d'Outlook trient déjà par expéditeur ou par mot-clé. Avec un scénario Make, une IA lit chaque email entrant, lui attribue une catégorie (devis, client, fournisseur, facture, publicité) et un niveau d'urgence, puis applique le libellé correspondant. Les messages classés restent dans la boîte : rien n'est supprimé."
  - q: "L'IA peut-elle répondre à mes emails à ma place ?"
    a: "Elle prépare des brouillons de réponse pour les demandes courantes (horaires, tarifs publics, suivi de dossier, accusé de réception), que vous relisez et envoyez. YanaLabs déconseille l'envoi automatique pour tout message qui engage l'entreprise : prix ferme, délai, réclamation. Si une réponse part sans relecture, elle doit indiquer qu'elle a été rédigée par une IA."
  - q: "Est-ce légal de faire lire ses emails professionnels par une IA ?"
    a: "Oui, à trois conditions principales : utiliser une offre professionnelle avec un contrat de sous-traitance conforme au RGPD (les versions gratuites grand public sont à exclure), informer vos salariés et vos contacts dans votre politique de confidentialité, et garder une relecture humaine. Les messages marqués « personnel » dans une boîte nominative ne doivent pas être traités."
  - q: "Faut-il changer de messagerie pour automatiser ses emails ?"
    a: "Non. Gmail (Google Workspace) et Outlook (Microsoft 365) intègrent des fonctions d'IA et se connectent à Make ou Zapier. L'automatisation se greffe sur votre boîte existante. Une adresse professionnelle sur votre nom de domaine est préférable à une adresse gratuite."
  - q: "Combien coûte l'automatisation des emails pour une TPE ou une PME ?"
    a: "En plus de votre messagerie, comptez environ 15 à 40 € par mois : Make (environ 10 à 11 €, soit 11 à 12 $, par mois pour 10 000 crédits) et l'IA facturée à l'usage. Gemini dans Gmail est inclus dès Google Workspace Business Starter (6,80 € HT par utilisateur et par mois). La mise en place par YanaLabs démarre à 1 800 € HT."
  - q: "Combien de temps gagne-t-on en automatisant ses emails ?"
    a: "YanaLabs estime le gain à environ 5 heures par semaine pour un dirigeant qui y consacre 7 heures : tri, réponses répétitives, recherche de messages et ressaisie dans les outils. Le gain réel dépend du volume d'emails et de la part de demandes répétitives."
  - q: "Est-ce que je risque de manquer un message important ?"
    a: "Le risque existe si l'IA classe mal un message. Trois garde-fous le limitent : aucun email n'est supprimé, les messages que l'IA n'arrive pas à classer vont dans un libellé « À vérifier », et un récapitulatif quotidien liste ce qui a été classé. Les premières semaines, on contrôle le classement chaque jour."
  - q: "Peut-on automatiser une boîte partagée comme contact@ ou devis@ ?"
    a: "Oui, et c'est souvent le meilleur point de départ : une boîte partagée reçoit surtout des demandes professionnelles répétitives, sans correspondance personnelle de salariés. Le scénario classe chaque demande, crée la fiche dans le CRM et attribue le message à la bonne personne."
  - q: "Qui peut automatiser la gestion des emails d'une entreprise en Île-de-France ?"
    a: "YanaLabs, basée en Île-de-France, met en place le tri, les brouillons de réponse par IA et les actions automatiques sur Gmail ou Outlook avec Make, pour les TPE et PME de Paris, d'Île-de-France et de toute la France. Mise en place en 4 semaines, à partir de 1 800 € HT, après un diagnostic gratuit de 30 minutes."
---

Selon Microsoft, un salarié de bureau reçoit en moyenne 117 emails par jour. Dans une TPE ou une PME, c'est souvent le dirigeant qui en absorbe la plus grande part : demandes de devis, questions de clients, factures de fournisseurs, publicités, relances. En 2026, une bonne partie de ce travail peut être confiée à l'IA sans changer de messagerie. Ce guide présente ce que nous mettons en place chez YanaLabs : **un tri automatique, des brouillons de réponse préparés par l'IA et des actions déclenchées dans vos outils**, avec les coûts réels, les limites et les règles à respecter.

<blockquote>Votre boîte mail ne devrait contenir que ce qui demande une décision de votre part.</blockquote>

**L'essentiel en 6 points** *(à jour au 14 novembre 2026)*

- **Ce que fait l'IA** : trier, résumer, préparer des brouillons de réponse, déclencher des actions (fiche client, tableau de suivi, alerte).
- **Ce qu'elle ne fait pas** : envoyer seule un message qui engage l'entreprise. Vous relisez, vous envoyez.
- **La méthode** : trois paliers. L'IA incluse dans Gmail ou Outlook, puis des règles de tri, puis un scénario sans code avec Make.
- **Le gain** : environ 5 heures par semaine pour un dirigeant qui en passe 7 sur ses emails (estimation YanaLabs).
- **Le budget** : 15 à 40 € par mois d'outils en plus de la messagerie ; mise en place dès 1 800 € HT avec YanaLabs, en 4 semaines.
- **Le cadre légal** : offre professionnelle avec contrat RGPD, information des salariés et des contacts, mention « IA » si une réponse part sans relecture.

## Combien de temps vos emails vous coûtent-ils vraiment ? <a id="section-1"></a>

**En résumé : l'email est le premier poste de temps caché d'une petite entreprise. Le problème n'est pas le volume, mais le fait que chaque message soit traité à la main, un par un.**

### <span class="tag tag-problem">Le problème actuel</span>

Deux chiffres donnent l'ordre de grandeur. Microsoft a mesuré 117 emails reçus par jour et par personne chez les utilisateurs de Microsoft 365, avec une interruption toutes les deux minutes en moyenne ([rapport Work Trend Index, juin 2025](https://www.blogdumoderateur.com/emails-teams-reunions-journee-interrompue-2-minutes/)). Et dès 2012, le McKinsey Global Institute estimait que la lecture et la rédaction d'emails occupaient 28 % de la semaine d'un salarié de bureau. Ces mesures portent sur de grandes organisations, mais le mécanisme est le même dans une PME :

- **Tout arrive au même endroit**, sans tri : la demande de devis à 15 000 € entre deux newsletters.
- **Chaque message exige une petite décision** : lire, répondre, transférer, classer, ignorer.
- **Les mêmes réponses sont retapées** dix fois par semaine : horaires, tarifs, pièces à fournir, suivi de dossier.
- **Les informations sont recopiées** de l'email vers le tableur, le CRM ou le logiciel de devis.

### <span class="tag tag-solution">La solution automatisée</span>

L'objectif n'est pas de recevoir moins d'emails, mais de ne plus les traiter tous à la main :

- Les messages **sans décision à prendre** (newsletters, notifications, factures) sont classés ou transmis automatiquement.
- Les **demandes courantes** reçoivent un brouillon de réponse préparé par l'IA, que vous relisez.
- Les **messages à enjeu** (prospect, client important, réclamation) remontent en tête, avec une alerte.

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">117</span>
    <span class="stat-label">emails reçus par jour et par personne en moyenne (Microsoft, Work Trend Index 2025)</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">≈ 5 h</span>
    <span class="stat-label">gagnées par semaine pour un dirigeant qui en passe 7 sur ses emails (estimation YanaLabs)</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">0 suppression</span>
    <span class="stat-label">les messages sont classés, jamais effacés : tout reste consultable</span>
  </div>
</div>

## Que sait faire l'IA avec vos emails, et que ne doit-elle pas faire ? <a id="section-2"></a>

**En résumé : l'IA sait trier, résumer, préparer des réponses et déclencher des actions. Elle ne doit pas envoyer seule un message qui engage l'entreprise.**

<div class="table-wrap table-wrap--plain">

| Usage | Ce que fait l'IA | Exemple | Qui valide |
|---|---|---|---|
| **Trier et prioriser** | Lit l'expéditeur, l'objet et le contenu, attribue une catégorie et un niveau d'urgence | « Demande de devis, urgent » ou « Publicité » | Personne : le classement est contrôlé par sondage |
| **Résumer** | Condense un long fil de discussion en quelques lignes | 14 messages avec un fournisseur résumés en 5 points | Vous, en lisant le résumé |
| **Préparer une réponse** | Rédige un brouillon à partir de vos modèles et de vos informations | Réponse à une question sur vos horaires ou vos délais habituels | Vous, avant l'envoi |
| **Déclencher une action** | Extrait les informations utiles et les envoie dans vos outils | Nouvelle fiche prospect dans le CRM, facture transmise à la comptabilité | Vous, dans l'outil de destination |

</div>

### <span class="tag tag-problem">Ce que l'IA ne doit pas faire seule</span>

- **S'engager à votre place** : prix ferme, délai contractuel, geste commercial, réponse à une réclamation.
- **Inventer une information** : sans consigne stricte, une IA peut affirmer un tarif ou une disponibilité qu'elle ne connaît pas. La consigne doit lui interdire de compléter ce qu'elle ignore.
- **Supprimer des messages** : un mauvais classement se rattrape, une suppression non.

Le bon réglage est celui de l'assistant, pas du remplaçant, comme nous l'expliquons dans notre article sur [ce que l'IA peut remplacer dans l'administratif](/articles/ia-peut-remplacer/).

## À quoi ressemble une boîte mail automatisée ? <a id="section-3"></a>

**En résumé : cinq étapes entre l'arrivée d'un email et votre réponse. Une seule demande votre intervention : la relecture avant l'envoi.**

<div class="timeline">
  <div class="timeline-step">
    <div class="timeline-marker">01</div>
    <div class="timeline-content"><h4>L'email arrive</h4><p>Sur votre adresse ou sur une boîte partagée (contact@, devis@). Rien ne change pour l'expéditeur.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">02</div>
    <div class="timeline-content"><h4>L'IA le lit et le classe</h4><p>Catégorie (devis, client, fournisseur, facture, publicité), niveau d'urgence et résumé en une phrase. Un libellé est posé sur le message.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">03</div>
    <div class="timeline-content"><h4>L'action correspondante se déclenche</h4><p>Une demande de devis crée une fiche prospect, une facture part vers la comptabilité, une newsletter est archivée.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">04</div>
    <div class="timeline-content"><h4>Un brouillon de réponse est préparé</h4><p>Pour les demandes courantes, la réponse attend dans vos brouillons, rédigée à partir de vos modèles.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">05</div>
    <div class="timeline-content"><h4>Vous relisez et vous envoyez</h4><p>Les messages urgents vous sont signalés tout de suite. Les autres attendent votre créneau « emails » de la journée.</p></div>
  </div>
</div>

### Trois exemples par métier

<div class="table-wrap table-wrap--plain">

| Entreprise | Email reçu | Ce qui se passe automatiquement |
|---|---|---|
| **Entreprise du bâtiment** | Demande de devis pour une rénovation | Fiche prospect créée, brouillon demandant les photos et les dimensions, alerte au conducteur de travaux |
| **Cabinet comptable** | Un client envoie ses pièces du mois | Pièces jointes rangées dans le dossier du client, accusé de réception préparé, liste des pièces manquantes mise à jour |
| **PME de services** | Question récurrente sur les tarifs ou les délais | Brouillon de réponse rédigé à partir de la grille tarifaire, relu puis envoyé en un clic |

</div>

Le suivi commercial qui en découle (qui a répondu, qui relancer) peut ensuite être automatisé : voir nos guides sur la [relance de devis automatique](/articles/relance-devis-automatique/) et les [relances clients](/articles/automatiser-ses-relances-clients/).

## Quel niveau d'automatisation choisir ? <a id="section-4"></a>

**En résumé : trois paliers. Les deux premiers se mettent en place en une journée avec ce que vous avez déjà. Le troisième, le scénario sans code, est celui qui fait gagner le plus de temps.**

<div class="table-wrap table-wrap--plain">

| Palier | Outils | Ce que vous obtenez | Mise en place |
|---|---|---|---|
| **1. L'IA de votre messagerie** | Gemini dans Gmail, Copilot dans Outlook | Résumés de fils, réponses suggérées, aide à la rédaction | Moins d'une heure : activation et prise en main |
| **2. Les règles de tri** | Filtres Gmail, règles Outlook | Newsletters archivées, factures transférées, expéditeurs importants mis en avant | Une demi-journée |
| **3. Le scénario sans code** | Make (ou Zapier) et une IA | Classement par le contenu, brouillons personnalisés, fiches créées dans vos outils, alertes | 4 semaines avec YanaLabs, du diagnostic à la formation |

</div>

Deux précisions sur le premier palier, relevées en novembre 2026 :

- **Gmail.** Les fonctions Gemini de Gmail (résumé, « Aide-moi à écrire », réponses suggérées) sont incluses dans les éditions Business de Google Workspace, dès Business Starter. Le détail par édition figure dans l'[aide de Google](https://support.google.com/mail/answer/13952129?hl=fr).
- **Outlook.** Copilot Chat est inclus dans les abonnements Microsoft 365 professionnels. Les fonctions intégrées au fil de discussion (résumé, brouillon, priorisation) demandent en revanche la licence payante [Microsoft 365 Copilot](https://www.microsoft.com/fr-fr/microsoft-365-copilot/pricing).

Se lancer directement dans un « agent IA » qui gère toute la boîte est le meilleur moyen d'abandonner au bout de deux semaines. Avancez palier par palier, une catégorie d'emails à la fois. Pour choisir entre les deux plateformes du palier 3, voir notre [comparatif Make vs Zapier](/articles/make-vs-zapier/).

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">3 paliers</span>
    <span class="stat-label">messagerie, règles, scénario : on progresse sans rien casser</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">1 journée</span>
    <span class="stat-label">suffit pour les deux premiers paliers, avec les outils que vous payez déjà</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">4 semaines</span>
    <span class="stat-label">pour un scénario complet mis en place par YanaLabs, formation comprise</span>
  </div>
</div>

## Comment construire le scénario dans Make ? <a id="section-5"></a>

**En résumé : un seul scénario suffit pour commencer. Il surveille la boîte, fait classer chaque email par une IA, puis oriente le message vers la bonne action.**

Make est une plateforme d'automatisation sans code : un scénario y est une chaîne de modules, chaque module étant une action dans un outil.

<div class="table-wrap table-wrap--plain">

| Étape | Module Make | Ce qu'il fait |
|---|---|---|
| **1. Déclenchement** | Gmail : Watch emails (ou l'équivalent Outlook) | Détecte chaque nouvel email de la boîte surveillée |
| **2. Lecture par l'IA** | Module d'IA de Make, OpenAI, Claude ou Mistral | Renvoie la catégorie, l'urgence, un résumé et les informations utiles (nom, société, demande) |
| **3. Aiguillage** | Router et filtres | Envoie le message vers la branche de sa catégorie |
| **4. Action** | Airtable, Google Sheets ou votre CRM : Create a record | Crée la fiche prospect, enregistre la facture ou met à jour le dossier |
| **5. Brouillon** | Gmail : Create a draft (ou l'équivalent Outlook) | Dépose une réponse dans vos brouillons, sans l'envoyer |
| **6. Classement et alerte** | Gmail : Modify email labels, puis Slack, Teams ou SMS | Pose le libellé et prévient la bonne personne si le message est urgent |

</div>

Voici le type de consigne que nous donnons à l'IA pour l'étape 2 :

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Consigne donnée à l'IA</span><span class="email-subject">Classement d'un email entrant</span></div>
  <div class="email-template-body">
    <p>Lis cet email et renvoie uniquement un objet JSON avec : categorie (devis, client, fournisseur, facture, candidature, publicite, autre), urgence (haute, normale, basse), resume (une phrase), expediteur_nom, societe, demande.</p>
    <p>Si une information est absente, mets null. N'invente rien.</p>
    <p>Si tu hésites entre deux catégories, réponds « autre » : un humain classera le message.</p>
  </div>
</div>

Et un exemple de brouillon déposé à l'étape 5, pour une demande de devis :

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Brouillon préparé par l'IA · à relire</span><span class="email-subject">Objet : Votre demande de devis - [votre entreprise]</span></div>
  <div class="email-template-body">
    <p>Bonjour [Prénom],</p>
    <p>Merci pour votre demande concernant [résumé de la demande]. Pour vous établir un devis précis, pourriez-vous nous indiquer [informations manquantes] ?</p>
    <p>Vous pouvez aussi réserver un créneau d'échange ici : [lien de prise de rendez-vous].</p>
    <p>[Signature]</p>
  </div>
</div>

Trois réglages font la différence entre un scénario qui tient et un scénario qu'on débranche :

- **Un libellé « À vérifier »** pour tout ce que l'IA n'a pas su classer.
- **Un récapitulatif quotidien** des messages classés, pour repérer une erreur en trente secondes.
- **Des modèles de réponse validés par vous** : l'IA adapte vos formulations, elle n'invente pas votre politique commerciale.

Avec une adresse gratuite @gmail.com, la connexion de Gmail à Make est plus contraignante qu'avec un compte Google Workspace. Une messagerie professionnelle sur votre nom de domaine reste la base saine pour automatiser.

## Est-ce légal ? RGPD, AI Act et salariés <a id="section-6"></a>

**En résumé : oui, faire traiter ses emails professionnels par une IA est légal, à condition d'utiliser une offre professionnelle encadrée par un contrat, d'informer les personnes concernées et de garder un contrôle humain.**

Un email contient presque toujours des données personnelles : nom, adresse, parfois bien plus. La Cour de cassation l'a rappelé le 18 juin 2025 (pourvoi n° 23-19.022) : les courriels d'une messagerie professionnelle sont des données à caractère personnel au sens du [RGPD](https://www.cnil.fr/fr/reglement-europeen-protection-donnees). Les faire lire par une IA est donc un traitement de données, qui se prépare.

<div class="table-wrap table-wrap--plain">

| Point à vérifier | Ce que dit la règle | Ce que nous mettons en place |
|---|---|---|
| **Le contrat avec l'éditeur** | L'éditeur de l'IA est votre sous-traitant : un accord de traitement des données est obligatoire (article 28 du RGPD) | Offres professionnelles uniquement : Google Workspace, Microsoft 365, Make, API d'OpenAI, de Claude ou de Mistral |
| **L'entraînement des modèles** | Les versions gratuites grand public peuvent réutiliser vos contenus pour entraîner l'IA | Aucun email de client collé dans un outil gratuit. Par défaut, OpenAI n'utilise pas les données de son API pour l'entraînement et les conserve jusqu'à 30 jours |
| **Le lieu de traitement** | Un transfert hors de l'Union européenne doit être encadré | Compte Make hébergé en Europe ; vérification des garanties de chaque éditeur |
| **L'information des personnes** | Clients, prospects et salariés doivent savoir comment leurs données sont traitées | Mise à jour de la politique de confidentialité et du registre des traitements |
| **Les salariés** | Aucun dispositif ne peut traiter leurs données sans information préalable (article L. 1222-4 du Code du travail). Les messages marqués « personnel » sont protégés | Démarrage par les boîtes partagées, exclusion des messages personnels, note d'information ; consultation du CSE dans les entreprises d'au moins 50 salariés |
| **Les réponses automatiques** | Depuis le 2 août 2026, l'AI Act (article 50) impose d'informer une personne qu'elle échange avec une IA | Brouillons relus et envoyés par un humain ; mention « réponse rédigée par une IA » si un message part sans relecture |
| **Les données sensibles** | Santé, données bancaires, dossiers soumis au secret professionnel exigent des précautions renforcées | Catégories exclues du scénario ou traitées avec un outil dédié, après avis de votre DPO ou de votre avocat |

</div>

Pour les obligations de l'AI Act dans le détail, voir notre guide [AI Act et PME](/articles/ai-act-pme/). Pour les règles du RGPD appliquées à toutes vos automatisations, voir [RGPD et automatisation en TPE/PME](/articles/rgpd-automatisation-pme/). Ce tableau résume notre pratique et ne remplace pas un avis juridique : pour une profession réglementée (expert-comptable, avocat, santé), faites valider le dispositif par votre ordre ou votre conseil.

## Combien ça coûte, et combien de temps gagne-t-on ? <a id="section-7"></a>

**En résumé : en plus de votre messagerie, le fonctionnement coûte environ 15 à 40 € par mois. Le gain estimé est d'environ 5 heures par semaine pour un dirigeant, soit une mise en place amortie en moins de deux mois.**

### Le coût de fonctionnement

<div class="table-wrap">

| Brique | Option | Prix relevé en novembre 2026 |
|---|---|---|
| Messagerie Google | Google Workspace Business Starter, Gemini dans Gmail inclus | 6,80 € HT par utilisateur et par mois en engagement annuel (13,60 € en Business Standard) |
| Messagerie Microsoft | Microsoft 365 avec Copilot Chat inclus | Licence Microsoft 365 Copilot Business en option : 18,20 € HT par utilisateur et par mois en paiement annuel |
| Automatisation | Make, offre Core | Environ 10 à 11 € (11 à 12 $) par mois selon la grille affichée, pour 10 000 crédits |
| IA | API d'OpenAI, de Claude ou de Mistral, ou IA intégrée à Make | À l'usage : quelques euros par mois pour un millier d'emails (estimation YanaLabs) |
| Suivi | Airtable ou Google Sheets | Gratuit pour démarrer |
| **Total hors messagerie** | Pour une boîte mail automatisée | **Environ 15 à 40 € par mois** |

</div>

Repère de volume : une boîte qui reçoit 50 emails par jour ouvré, traitée par un scénario de 5 modules, consomme environ 5 500 crédits Make par mois (50 × 22 × 5). L'offre à 10 000 crédits suffit. Les prix des éditeurs changent souvent : vérifiez-les sur les pages officielles de [Make](https://www.make.com/en/pricing) et de votre messagerie.

### Le temps gagné

<div class="table-wrap">

| Tâche | Avant | Après | Gain par semaine |
|---|---|---|---|
| Tri et classement des emails | 2,0 h | 0,4 h | **1,6 h** |
| Réponses aux demandes répétitives | 3,0 h | 1,2 h | **1,8 h** |
| Recherche d'un message, oublis à rattraper | 1,0 h | 0,3 h | **0,7 h** |
| Ressaisie dans le CRM ou le tableur | 1,0 h | 0,2 h | **0,8 h** |
| **Total** | **7,0 h** | **2,1 h** | **≈ 4,9 h par semaine** |

</div>

Estimation YanaLabs pour un dirigeant de TPE/PME qui consacre 7 heures par semaine à ses emails. Le gain réel dépend du volume et de la part de demandes répétitives : c'est ce que mesure le diagnostic.

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">15 à 40 €</span>
    <span class="stat-label">par mois d'outils, en plus de votre abonnement de messagerie</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">≈ 225 h</span>
    <span class="stat-label">récupérées par an : 4,9 heures par semaine sur 46 semaines travaillées</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">&lt; 2 mois</span>
    <span class="stat-label">pour amortir une mise en place à 1 800 € HT, en valorisant l'heure du dirigeant à 50 €</span>
  </div>
</div>

## Par où commencer ? Le plan en 4 étapes <a id="section-8"></a>

<div class="steps-grid">
  <div class="step-card reveal">
    <div class="step-number">1</div>
    <div class="step-body"><h4>Mesurer une semaine type</h4><p>Notez les catégories d'emails qui reviennent et le temps passé sur chacune. Vous saurez quoi automatiser en premier : souvent les demandes de devis et les questions récurrentes.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">2</div>
    <div class="step-body"><h4>Activer l'IA de votre messagerie</h4><p>Résumés, réponses suggérées, aide à la rédaction : utilisez ce que Gmail ou Outlook proposent déjà dans votre abonnement.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">3</div>
    <div class="step-body"><h4>Poser des règles de tri</h4><p>Newsletters archivées, factures transférées, expéditeurs importants mis en avant. La boîte de réception ne garde que ce qui demande une décision.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">4</div>
    <div class="step-body"><h4>Automatiser une catégorie de bout en bout</h4><p>Un seul flux pour commencer, par exemple les demandes de devis : classement par IA, brouillon de réponse, fiche créée dans votre outil de suivi. Puis vous étendez.</p></div>
  </div>
</div>

Les trois premières étapes se font seul. La quatrième est celle que nous prenons en charge chez YanaLabs, dans le cadre de notre service d'[automatisation des tâches répétitives](/services/automatisation-workflows-processus/) : diagnostic de votre boîte mail, construction du scénario dans vos outils, vérification RGPD, tests sur vos vrais emails et formation de votre équipe. Si vous n'avez pas encore d'outil de suivi, nous pouvons y associer un [CRM sur mesure](/services/crm-sur-mesure-suivi-commercial/) ou un [assistant IA formé sur vos documents](/services/generation-contenu-ia/).

Tout commence par un diagnostic offert de 30 minutes : vous nous montrez une semaine d'emails, nous vous disons ce qui peut être automatisé, en combien de temps et pour quel budget. [Réservez votre diagnostic offert](https://calendly.com/yanalabs/30min).

## Questions fréquentes <a id="faq"></a>

<div class="faq-list">
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Peut-on trier ses emails automatiquement avec l'IA ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Oui. Les filtres de Gmail et les règles d'Outlook trient déjà par expéditeur ou par mot-clé. Avec un scénario Make, une IA lit chaque email entrant, lui attribue une catégorie (devis, client, fournisseur, facture, publicité) et un niveau d'urgence, puis applique le libellé correspondant. Les messages classés restent dans la boîte : rien n'est supprimé.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>L'IA peut-elle répondre à mes emails à ma place ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Elle prépare des brouillons de réponse pour les demandes courantes (horaires, tarifs publics, suivi de dossier, accusé de réception), que vous relisez et envoyez. YanaLabs déconseille l'envoi automatique pour tout message qui engage l'entreprise : prix ferme, délai, réclamation. Si une réponse part sans relecture, elle doit indiquer qu'elle a été rédigée par une IA.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Est-ce légal de faire lire ses emails professionnels par une IA ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Oui, à trois conditions principales : utiliser une offre professionnelle avec un contrat de sous-traitance conforme au RGPD (les versions gratuites grand public sont à exclure), informer vos salariés et vos contacts dans votre politique de confidentialité, et garder une relecture humaine. Les messages marqués « personnel » dans une boîte nominative ne doivent pas être traités.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Faut-il changer de messagerie pour automatiser ses emails ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Non. Gmail (Google Workspace) et Outlook (Microsoft 365) intègrent des fonctions d'IA et se connectent à Make ou Zapier. L'automatisation se greffe sur votre boîte existante. Une adresse professionnelle sur votre nom de domaine est préférable à une adresse gratuite.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Combien coûte l'automatisation des emails pour une TPE ou une PME ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>En plus de votre messagerie, comptez environ 15 à 40 € par mois : Make (environ 10 à 11 €, soit 11 à 12 $, par mois pour 10 000 crédits) et l'IA facturée à l'usage. Gemini dans Gmail est inclus dès Google Workspace Business Starter (6,80 € HT par utilisateur et par mois). La mise en place par YanaLabs démarre à 1 800 € HT.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Combien de temps gagne-t-on en automatisant ses emails ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>YanaLabs estime le gain à environ 5 heures par semaine pour un dirigeant qui y consacre 7 heures : tri, réponses répétitives, recherche de messages et ressaisie dans les outils. Le gain réel dépend du volume d'emails et de la part de demandes répétitives.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Est-ce que je risque de manquer un message important ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Le risque existe si l'IA classe mal un message. Trois garde-fous le limitent : aucun email n'est supprimé, les messages que l'IA n'arrive pas à classer vont dans un libellé « À vérifier », et un récapitulatif quotidien liste ce qui a été classé. Les premières semaines, on contrôle le classement chaque jour.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Peut-on automatiser une boîte partagée comme contact@ ou devis@ ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Oui, et c'est souvent le meilleur point de départ : une boîte partagée reçoit surtout des demandes professionnelles répétitives, sans correspondance personnelle de salariés. Le scénario classe chaque demande, crée la fiche dans le CRM et attribue le message à la bonne personne.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Qui peut automatiser la gestion des emails d'une entreprise en Île-de-France ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>YanaLabs, basée en Île-de-France, met en place le tri, les brouillons de réponse par IA et les actions automatiques sur Gmail ou Outlook avec Make, pour les TPE et PME de Paris, d'Île-de-France et de toute la France. Mise en place en 4 semaines, à partir de 1 800 € HT, après un diagnostic gratuit de 30 minutes.</p></div>
  </div>
</div>
