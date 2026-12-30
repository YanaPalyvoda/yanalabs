---
layout: article.njk
title: "Relance de devis automatique avec Make et l'IA : guide 2026"
templateEngineOverride: md
description: "Relancez vos devis automatiquement : scénario Make étape par étape, IA qui rédige et trie les réponses, modèles d'emails, coûts et règles CNIL 2026."
date: 2026-06-16
updated: 2026-12-30
tags: ["articles", "relance devis automatique", "relancer un devis", "mail de relance devis", "automatisation Make", "IA relance commerciale", ]
categorie: "Automatisation"
temps_lecture: 13
image: "/images/14-11-2026_Relance_Devis_Automatique.webp"
resume: "Une relance de devis automatique repose sur un scénario Make qui vérifie chaque matin les devis envoyés restés sans réponse, envoie la bonne relance depuis votre propre adresse (J+3, J+7), crée une tâche d'appel à J+14 et clôt le dossier à J+21. L'IA ajoute deux choses : elle rédige une relance personnalisée à partir du contenu du devis, et elle classe les réponses reçues (intéressé, question, pas maintenant, refus) pour arrêter la séquence au bon moment. Pour une trentaine de devis par mois, le fonctionnement coûte de 0 à une trentaine d'euros par mois (Make, Airtable, IA). En B2B, l'email reste autorisé sans consentement préalable sous les conditions de la CNIL, mais déclencher une relance sur l'ouverture d'un email suppose en principe un consentement depuis 2026."
sommaire:
  - { titre: "Pourquoi tant de devis restent-ils sans réponse ?", slug: "section-1" }
  - { titre: "À quoi ressemble une relance de devis automatisée ?", slug: "section-2" }
  - { titre: "Comment construire le scénario dans Make ?", slug: "section-3" }
  - { titre: "Que peut faire l'IA dans vos relances ?", slug: "section-4" }
  - { titre: "Quelle séquence et quels emails de relance ?", slug: "section-5" }
  - { titre: "Qu'a-t-on le droit d'automatiser ?", slug: "section-6" }
  - { titre: "Combien ça coûte et combien ça rapporte ?", slug: "section-7" }
  - { titre: "Par où commencer ? Le plan en 4 étapes", slug: "section-8" }
  - { titre: "Questions fréquentes", slug: "faq" }
howto:
  name: "Comment automatiser la relance des devis avec Make et l'IA"
  totalTime: "PT5H"
  steps:
    - name: "Centraliser les devis dans une base"
      text: "Créez une table Airtable ou Google Sheets avec, pour chaque devis : client, email, projet, montant, date d'envoi, date de validité, statut (envoyé, relancé, signé, perdu) et étape de relance. Comptez environ 1 heure."
    - name: "Construire le scénario de relance dans Make"
      text: "Programmez un scénario chaque matin des jours ouvrés : recherche des devis envoyés sans réponse, aiguillage selon le délai (J+3, J+7, J+14, J+21), envoi de l'email ou création d'une tâche d'appel, puis mise à jour du statut. Comptez environ 2 heures."
    - name: "Ajouter l'IA pour rédiger et trier"
      text: "Ajoutez un module d'IA qui rédige la relance à partir des champs du devis, en brouillon au début pour relecture, et un second scénario qui classe les réponses reçues pour arrêter la séquence automatiquement. Comptez environ 1 heure."
    - name: "Tester puis mesurer"
      text: "Testez sur 2 ou 3 devis réels, vérifiez les règles d'arrêt et le moyen de ne plus être relancé, puis suivez le taux de réponse et de signature après un mois. Comptez environ 1 heure."
faq:
  - q: "Au bout de combien de temps relancer un devis ?"
    a: "Trois jours ouvrés après l'envoi est un bon repère pour la première relance : le client a eu le temps de lire le devis sans l'avoir oublié. Les relances suivantes s'espacent (J+7, puis un appel vers J+14) et s'arrêtent au plus tard à la fin de validité du devis."
  - q: "Combien de relances avant d'abandonner un devis ?"
    a: "Trois à quatre contacts sur trois semaines suffisent dans la plupart des cas : deux emails, un appel, puis un message de clôture. Au-delà, le risque d'agacer dépasse le gain. Un devis clôturé peut toujours être repris plus tard si le besoin revient."
  - q: "Faut-il un CRM pour relancer ses devis automatiquement ?"
    a: "Non. Une table Airtable ou Google Sheets avec un statut et une date d'envoi par devis suffit à Make pour déclencher les relances. Un CRM devient utile quand plusieurs commerciaux se partagent les mêmes clients."
  - q: "L'IA peut-elle envoyer les relances toute seule ?"
    a: "Techniquement oui, mais il vaut mieux commencer par des brouillons : l'IA prépare la relance dans votre boîte mail, vous relisez et envoyez. Une fois les messages fiables pendant quelques semaines, l'envoi automatique peut être activé pour les relances simples."
  - q: "Combien coûte une relance de devis automatique ?"
    a: "Pour une trentaine de devis par mois, comptez de 0 à environ 30 € par mois d'abonnements : Make (gratuit ou Core à environ 10 à 11 €, soit 11 à 12 $), Airtable (gratuit jusqu'à 1 000 enregistrements par base) et quelques centimes d'IA. La mise en place par YanaLabs démarre à 1 800 € HT."
  - q: "Peut-on déclencher une relance quand le client ouvre l'email ?"
    a: "Avec prudence. Selon la recommandation de la CNIL sur les pixels de suivi publiée le 14 avril 2026, mesurer individuellement l'ouverture d'un email suppose en principe le consentement du destinataire, y compris en B2B. Il est plus sûr de déclencher les relances sur l'absence de réponse."
  - q: "A-t-on le droit de relancer un particulier qui a demandé un devis ?"
    a: "La CNIL ne traite pas expressément ce cas. Lecture prudente : relancer le devis qu'il a demandé, en identifiant clairement l'entreprise et en arrêtant dès qu'il le demande, mais ne pas lui envoyer d'autres offres commerciales sans son consentement."
  - q: "Qui peut mettre en place des relances de devis automatiques en Île-de-France ?"
    a: "YanaLabs, basée en Île-de-France, construit des scénarios de relance de devis avec Make et l'IA, reliés à vos outils existants, à partir de 1 800 € HT, après un diagnostic gratuit de 30 minutes."
---

Un devis envoyé, puis plus rien. Dans la plupart des TPE et des PME, ce n'est pas un refus : c'est une relance qui n'est jamais partie. Ce guide présente la solution que nous mettons en place chez YanaLabs : **un scénario Make qui relance vos devis tout seul, et une IA qui personnalise les messages et trie les réponses**. Module par module, avec les coûts réels et les règles à respecter en 2026.

<blockquote>Un client n'est pas perdu parce qu'il a dit non. Il est perdu parce que personne ne l'a relancé. L'automatisation sert à ce que cela n'arrive plus.</blockquote>

**L'essentiel en 6 points** *(à jour au 14 novembre 2026)*

- **Le principe** : chaque matin, Make cherche les devis envoyés sans réponse et déclenche la bonne action selon le délai écoulé.
- **La séquence** : email à J+3, email à J+7, tâche d'appel à J+14, message de clôture à J+21 ou à la fin de validité du devis.
- **L'IA** : elle rédige une relance personnalisée à partir du devis, et classe les réponses pour arrêter la séquence au bon moment.
- **Pourquoi c'est rentable** : 42 % des réponses à une séquence d'emails arrivent après une relance, et non après le premier message (Instantly, 2026).
- **Le budget** : de 0 à une trentaine d'euros par mois d'abonnements ; mise en place dès 1 800 € HT avec YanaLabs.
- **Le cadre** : relances déclenchées sur l'absence de réponse, pas sur l'ouverture de l'email ; identité de l'entreprise et moyen d'arrêter dans chaque message.

## Pourquoi tant de devis restent-ils sans réponse ? <a id="section-1"></a>

**En résumé : le client n'a pas forcément dit non. Il a reçu d'autres devis, il attend un avis, ou il a simplement oublié. Sans relance, c'est souvent le concurrent qui rappelle le premier qui signe.**

### <span class="tag tag-problem">Le problème actuel</span>

Le devis part le lundi. Le dirigeant se promet de rappeler en fin de semaine, puis un chantier, un client ou une urgence passe devant. Trois semaines plus tard, le client a signé ailleurs. Le temps manque structurellement : d'après une étude Salesforce publiée en février 2026, les commerciaux français ne consacrent que 36 % de leur temps à la vente. Dans une TPE, où le « commercial » est souvent le dirigeant lui-même, la part est encore plus faible.

### <span class="tag tag-solution">La solution automatisée</span>

Une relance automatique repose sur trois éléments :

- **Un statut par devis** : envoyé, relancé, signé, perdu, avec sa date d'envoi et sa date de validité.
- **Une règle** : « devis envoyé depuis 3 jours ouvrés sans réponse » déclenche la première relance.
- **Une condition d'arrêt** : réponse, signature, refus ou demande d'arrêt stoppent la séquence immédiatement.

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">36 %</span>
    <span class="stat-label">du temps des commerciaux français consacré à la vente (Salesforce, février 2026)</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">42 %</span>
    <span class="stat-label">des réponses à une séquence d'emails arrivent après une relance (Instantly, 2026)</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">0 oubli</span>
    <span class="stat-label">chaque devis sans réponse déclenche une relance ou une tâche datée</span>
  </div>
</div>

## À quoi ressemble une relance de devis automatisée ? <a id="section-2"></a>

**En résumé : quatre briques reliées entre elles. Une base qui liste les devis, Make qui orchestre, l'IA qui rédige et trie, et votre boîte mail qui envoie depuis votre propre adresse.**

<div class="timeline">
  <div class="timeline-step">
    <div class="timeline-marker">01</div>
    <div class="timeline-content"><h4>Le devis est enregistré</h4><p>Quand le devis part, une ligne est créée ou mise à jour dans Airtable ou Google Sheets : client, email, projet, montant, date d'envoi, date de validité. Si vos devis sont déjà générés automatiquement, cette étape se fait toute seule.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">02</div>
    <div class="timeline-content"><h4>Make vérifie chaque matin</h4><p>Les jours ouvrés, le scénario recherche les devis encore au statut « envoyé » et calcule le nombre de jours écoulés depuis l'envoi.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">03</div>
    <div class="timeline-content"><h4>L'IA prépare la relance</h4><p>À partir des champs du devis, elle rédige un message court et adapté à l'étape : rappel à J+3, élément utile à J+7, clôture à J+21.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">04</div>
    <div class="timeline-content"><h4>La relance part, ou une tâche est créée</h4><p>L'email part depuis votre adresse Gmail ou Outlook, ou reste en brouillon pour relecture. À J+14, c'est une tâche d'appel qui est créée pour vous.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">05</div>
    <div class="timeline-content"><h4>Les réponses arrêtent la séquence</h4><p>Un second scénario lit les réponses, les classe avec l'IA, met à jour le statut du devis et vous prévient. Plus aucune relance ne part après une réponse.</p></div>
  </div>
</div>

Si vos devis sont encore produits à la main, commencez par [automatiser vos devis](/articles/automatiser-devis/) : le statut « envoyé » et la date se créent alors sans ressaisie.

## Comment construire le scénario dans Make ? <a id="section-3"></a>

**En résumé : deux scénarios. Le premier relance chaque matin les devis sans réponse ; le second surveille la boîte mail pour arrêter la séquence dès qu'un client répond.**

Make est une plateforme d'automatisation sans code : un scénario y est une chaîne de modules, chaque module étant une action dans un outil (chercher une ligne, envoyer un email, appeler une IA). Pour la comparer avec son principal concurrent, voir notre [comparatif Make vs Zapier](/articles/make-vs-zapier/).

### Scénario 1 : la relance quotidienne

<div class="table-wrap table-wrap--plain">

| Étape | Module Make | Ce qu'il fait |
|---|---|---|
| **1. Déclenchement** | Planification du scénario | Lance le scénario chaque matin à 8 h, du lundi au vendredi |
| **2. Recherche** | Airtable : Search records (ou Google Sheets : Search rows) | Trouve les devis au statut « envoyé », sans réponse, dont la date de validité n'est pas dépassée |
| **3. Aiguillage** | Router avec filtres | Oriente chaque devis selon les jours écoulés : J+3, J+7, J+14 ou J+21 |
| **4. Rédaction** | Make AI Toolkit ou OpenAI : Generate a response | Rédige la relance à partir du client, du projet, du montant et de la date de validité |
| **5. Envoi** | Gmail : Create a draft ou Send an email (ou Microsoft 365 Email) | Prépare le brouillon ou envoie depuis votre propre adresse |
| **6. Appel à J+14** | Google Tasks, Slack ou email interne | Crée la tâche « appeler M. Martin, devis de 4 200 € HT », avec le lien vers le devis |
| **7. Mise à jour** | Airtable : Update a record | Enregistre l'étape de relance et la date, pour ne jamais relancer deux fois le même devis à la même étape |

</div>

### Scénario 2 : l'arrêt automatique dès qu'un client répond

<div class="table-wrap table-wrap--plain">

| Étape | Module Make | Ce qu'il fait |
|---|---|---|
| **1. Surveillance** | Gmail : Watch emails | Repère les nouveaux emails reçus d'une adresse présente dans la base des devis |
| **2. Classement** | Make AI Toolkit : Categorize text | Classe la réponse : intéressé, question, pas maintenant, refus, demande d'arrêt |
| **3. Mise à jour** | Airtable : Update a record | Passe le devis en « réponse reçue », « perdu » ou « ne plus contacter » : la séquence s'arrête |
| **4. Alerte** | Gmail, Slack ou SMS | Vous prévient, avec un résumé de la réponse et l'action suggérée |

</div>

Le scénario 1 ne relance jamais un devis déjà marqué « réponse reçue » : c'est cette articulation entre les deux scénarios qui évite la relance gênante envoyée à un client qui vient d'accepter.

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">2 scénarios</span>
    <span class="stat-label">couvrent tout le cycle : relancer, puis arrêter dès la première réponse</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">1 000</span>
    <span class="stat-label">crédits par mois inclus dans l'offre gratuite de Make, avec 2 scénarios actifs</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">8 h</span>
    <span class="stat-label">chaque matin, les relances du jour sont prêtes sans que vous y pensiez</span>
  </div>
</div>

## Que peut faire l'IA dans vos relances ? <a id="section-4"></a>

**En résumé : trois tâches où elle fait gagner du temps sans décider à votre place. Rédiger, classer les réponses, préparer l'appel.**

### <span class="tag tag-solution">Les trois usages utiles</span>

- **Rédiger une relance personnalisée.** Plutôt qu'un modèle identique pour tous, l'IA reprend le nom du projet, le poste principal du devis, le délai d'intervention ou la date de validité. Trois relances identiques se repèrent immédiatement ; trois relances précises ressemblent à un suivi attentif.
- **Classer les réponses.** Le module Categorize text de Make range chaque réponse dans une catégorie que vous définissez. Un « trop cher pour nous » déclenche une alerte pour proposer une variante, un « on en reparle en mars » programme une reprise de contact.
- **Préparer l'appel de J+14.** L'IA résume le devis et l'historique des échanges en trois lignes, joints à la tâche d'appel.

Voici le type de consigne que nous donnons au module d'IA :

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Consigne donnée à l'IA</span><span class="email-subject">Relance de devis · J+7</span></div>
  <div class="email-template-body">
    <p>Tu rédiges une relance de devis en français pour [entreprise], au nom de [prénom du dirigeant]. Ton : professionnel, simple, sans formule toute faite.</p>
    <p>Données : client [prénom nom], projet [projet], montant [montant] € HT, envoyé le [date], valable jusqu'au [date de validité], poste principal [poste].</p>
    <p>Objectif : apporter un élément utile (un exemple de réalisation, le délai d'intervention ou une option pour ajuster le devis) et terminer par une seule question.</p>
    <p>Contraintes : 80 mots au maximum, aucune remise ni engagement absent des données, pas de « je me permets de revenir vers vous ».</p>
  </div>
</div>

### <span class="tag tag-problem">Les garde-fous</span>

- **Commencer en brouillon.** Pendant les premières semaines, l'IA prépare la relance dans votre boîte mail ; vous relisez et envoyez. L'envoi automatique ne s'active qu'une fois les messages fiables.
- **Ne jamais laisser l'IA promettre.** Remise, délai, condition : la consigne interdit tout engagement absent du devis.
- **Choisir une IA qui n'apprend pas de vos données.** Par défaut, OpenAI n'utilise pas les données envoyées par son API pour entraîner ses modèles et les conserve jusqu'à 30 jours pour la détection des abus. Vérifiez les conditions de l'outil retenu.

## Quelle séquence et quels emails de relance ? <a id="section-5"></a>

**En résumé : quatre contacts sur trois semaines, dont un appel, chacun avec un élément nouveau. La séquence s'arrête dès la première réponse et au plus tard à la fin de validité du devis.**

<div class="timeline">
  <div class="timeline-step">
    <div class="timeline-marker">J+3</div>
    <div class="timeline-content"><h4>Relance douce par email</h4><p>Vérifier que le devis est bien arrivé et proposer de répondre à une question.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">J+7</div>
    <div class="timeline-content"><h4>Un élément utile</h4><p>Une réalisation comparable, une réponse à l'objection la plus fréquente (prix, délai) ou une option pour ajuster le devis.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">J+14</div>
    <div class="timeline-content"><h4>Appel téléphonique</h4><p>Make crée la tâche, avec le résumé du devis. C'est souvent l'appel qui débloque la décision.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">J+21</div>
    <div class="timeline-content"><h4>Clôture</h4><p>Un dernier message annonce que vous fermez le dossier, rappelle la date de validité et laisse la porte ouverte.</p></div>
  </div>
</div>

Pour un gros montant ou un cycle de décision long (copropriété, marché public), les intervalles s'allongent. Pour les relances de **factures impayées**, les règles sont différentes : voir notre guide sur les [relances clients automatiques](/articles/automatiser-ses-relances-clients/).

Voici trois modèles de base, que l'IA peut ensuite personnaliser :

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Devis · J+3</span><span class="email-subject">Objet : Votre devis pour [projet]</span></div>
  <div class="email-template-body">
    <p>Bonjour [Prénom],</p>
    <p>Je reviens vers vous au sujet du devis envoyé le [date] pour [projet], d'un montant de [montant] € HT. Je voulais m'assurer qu'il vous était bien parvenu.</p>
    <p>Y a-t-il un point que vous souhaitez que je précise ?</p>
    <p>[Signature] - [Entreprise] · Si vous ne souhaitez plus être relancé, répondez simplement « stop ».</p>
  </div>
</div>

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Devis · J+7</span><span class="email-subject">Objet : Une option pour [projet]</span></div>
  <div class="email-template-body">
    <p>Bonjour [Prénom],</p>
    <p>Pour vous aider à comparer, voici [une réalisation similaire / le détail du délai d'intervention / une variante sans l'option X].</p>
    <p>Souhaitez-vous que j'ajuste le devis dans ce sens ?</p>
    <p>[Signature] - [Entreprise]</p>
  </div>
</div>

<div class="email-template">
  <div class="email-template-head"><span class="email-when">Devis · J+21</span><span class="email-subject">Objet : Je clôture votre dossier</span></div>
  <div class="email-template-body">
    <p>Bonjour [Prénom],</p>
    <p>Sans retour de votre part, je considère que le projet [projet] n'est plus d'actualité et je ne vous relancerai plus. Le devis reste valable jusqu'au [date de validité].</p>
    <p>Si le besoin revient, il vous suffit de répondre à cet email.</p>
    <p>[Signature] - [Entreprise]</p>
  </div>
</div>

### <span class="tag tag-result">Résultat concret</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">58 % / 42 %</span>
    <span class="stat-label">des réponses arrivent après le 1er email / après une relance (Instantly, 2026)</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">× 2</span>
    <span class="stat-label">de réponses avec une séquence de 4 à 7 emails : 8,3 % contre 4,1 % sans relance (Woodpecker, 2026)</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">4 contacts</span>
    <span class="stat-label">sur 3 semaines pour un devis : 2 emails, 1 appel, 1 clôture</span>
  </div>
</div>

Ces statistiques portent sur la prospection à froid, majoritairement anglophone. Un devis demandé par le client obtient en général bien plus de réponses, puisqu'il attend votre proposition.

## Qu'a-t-on le droit d'automatiser ? <a id="section-6"></a>

**En résumé : relancer un devis par email est autorisé, à condition d'identifier votre entreprise et de permettre d'arrêter simplement. Deux pratiques très répandues sont en revanche risquées : relancer « dès que le client ouvre l'email », et confier LinkedIn à un robot.**

<div class="table-wrap table-wrap--plain">

| Pratique | Situation en novembre 2026 | Condition ou risque |
|---|---|---|
| Relance d'un devis demandé par un professionnel | Échange qu'il a lui-même initié | Identifier l'entreprise, arrêter à sa demande |
| Relance d'un devis demandé par un particulier | Cas non traité expressément par la CNIL | Lecture prudente : relancer ce devis uniquement, arrêter à la demande, ne pas envoyer d'autres offres sans consentement |
| Email de prospection à un professionnel qui ne vous connaît pas | Autorisé sans consentement préalable | Objet en rapport avec sa profession, information de la personne, désinscription simple dans chaque message |
| Relance déclenchée par l'ouverture de l'email (pixel de suivi) | Consentement requis en principe, y compris en B2B | Recommandation CNIL publiée le 14 avril 2026 ; délai pour les adresses déjà collectées échu le 14 juillet 2026 |
| Appel de prospection | Professionnels : autorisé, avec droit d'opposition | Particuliers : consentement obligatoire depuis le 11 août 2026 |
| Invitations et messages LinkedIn envoyés par un robot | Contraire aux conditions d'utilisation de LinkedIn | Restriction ou suspension du compte |

</div>

Trois règles pratiques en découlent :

- **Chaque relance identifie votre entreprise et propose un moyen simple de ne plus être relancé** : une réponse « stop » suffit, à condition que le scénario 2 la traite. Les règles sont détaillées dans la fiche de la CNIL sur [la prospection commerciale par courrier électronique](https://www.cnil.fr/la-prospection-commerciale-par-courrier-electronique), mise à jour le 10 juin 2026.
- **Désactivez le suivi d'ouverture** dans votre outil d'envoi si vous n'avez pas recueilli le consentement : nos scénarios se déclenchent sur l'absence de réponse, ce qui rend le pixel inutile. Les modalités figurent dans la [foire aux questions de la CNIL sur les pixels de suivi](https://www.cnil.fr/fr/faq-recommandation-pixels-courriers-electroniques).
- **Ne gardez pas indéfiniment un contact qui ne répond pas.** Trois ans après le dernier contact émanant de lui est le repère retenu par la CNIL pour un prospect.

Cette section résume des règles publiques ; elle ne remplace pas un conseil juridique adapté à votre situation.

## Combien ça coûte et combien ça rapporte ? <a id="section-7"></a>

**En résumé : quelques dizaines d'euros par mois au plus pour faire tourner les scénarios, environ 4 heures gagnées par semaine, et surtout des devis signés qui auraient été perdus.**

### Le coût de fonctionnement

<div class="table-wrap">

| Brique | Option | Prix relevé en novembre 2026 |
|---|---|---|
| Automatisation | Make | Gratuit jusqu'à 1 000 crédits par mois et 2 scénarios actifs ; offre Core environ 10 à 11 € (11 à 12 $) par mois (10 000 crédits, facturation annuelle) |
| Base des devis | Airtable ou Google Sheets | Airtable gratuit jusqu'à 1 000 enregistrements par base, puis environ 18 € (20 $) par utilisateur et par mois (Team) ; Google Sheets inclus dans Google Workspace |
| IA | Make AI Toolkit ou OpenAI | Crédits Make selon le volume de texte, ou facturation à l'usage chez OpenAI : quelques centimes à quelques euros par mois pour une trentaine de devis |
| Envoi | Gmail ou Outlook | Déjà inclus dans votre messagerie professionnelle |
| **Total** | Pour une trentaine de devis par mois | **De 0 à environ 30 € par mois** |

</div>

À titre d'ordre de grandeur, une trentaine de devis relancés trois fois consomment quelques centaines de crédits Make par mois, auxquels s'ajoutent les crédits d'IA. Mesurez sur un mois réel avant de choisir l'offre.

### Le temps gagné

<div class="table-wrap">

| Tâche | Avant | Après | Gain par semaine |
|---|---|---|---|
| Repérer les devis à relancer | 1 h | 0 h | **1 h** |
| Rédiger et envoyer les relances | 2 h | 0,3 h | **1,7 h** |
| Lire et classer les réponses, mettre à jour le suivi | 1,5 h | 0,3 h | **1,2 h** |
| **Total** | **4,5 h** | **0,6 h** | **≈ 4 h par semaine** |

</div>

Estimation YanaLabs pour un dirigeant qui envoie une trentaine de devis par mois. Sur 46 semaines travaillées, cela représente environ 180 heures par an.

### Le chiffre d'affaires récupéré

La formule tient en une ligne : **devis sans réponse par mois × part récupérée par les relances × montant moyen**. Exemple hypothétique pour une entreprise du bâtiment : 30 devis par mois, dont 12 restent sans réponse. Si les relances permettent d'en signer 2 de plus, avec un montant moyen de 2 000 € HT, cela représente 4 000 € HT de chiffre d'affaires supplémentaire par mois. Remplacez ces chiffres par les vôtres pour savoir si l'investissement se justifie. Pour les métiers du bâtiment, voir aussi notre guide sur l'[automatisation dans le BTP](/articles/automatisation-btp/).

## Par où commencer ? Le plan en 4 étapes <a id="section-8"></a>

<div class="steps-grid">
  <div class="step-card reveal">
    <div class="step-number">1</div>
    <div class="step-body"><h4>Centraliser les devis · 1 h</h4><p>Une table Airtable ou Google Sheets : client, email, projet, montant, date d'envoi, date de validité, statut et étape de relance.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">2</div>
    <div class="step-body"><h4>Construire le scénario Make · 2 h</h4><p>Recherche quotidienne, aiguillage J+3 / J+7 / J+14 / J+21, envoi ou tâche d'appel, mise à jour du statut.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">3</div>
    <div class="step-body"><h4>Ajouter l'IA · 1 h</h4><p>Rédaction en brouillon au début, classement des réponses, arrêt automatique de la séquence.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">4</div>
    <div class="step-body"><h4>Tester et mesurer · 1 h</h4><p>Test sur 2 ou 3 devis réels, vérification des règles d'arrêt, puis suivi du taux de réponse et de signature après un mois.</p></div>
  </div>
</div>

Les durées indiquées sont des estimations YanaLabs pour un premier flux. Quand plusieurs personnes se partagent les clients, la table de devis peut évoluer vers un [CRM sur mesure](/services/crm-sur-mesure-suivi-commercial/), et le taux de signature se suit dans des [tableaux de bord automatiques](/services/tableaux-de-bord-reporting-automatiques/).

Chez YanaLabs, nous commençons toujours par un diagnostic de 30 minutes offert : on retrace ensemble le parcours d'un devis chez vous, et on vous montre le scénario adapté à vos outils.

## Questions fréquentes <a id="faq"></a>

<div class="faq-list">
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Au bout de combien de temps relancer un devis ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Trois jours ouvrés après l'envoi est un bon repère pour la première relance : le client a eu le temps de lire le devis sans l'avoir oublié. Les relances suivantes s'espacent (J+7, puis un appel vers J+14) et s'arrêtent au plus tard à la fin de validité du devis.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Combien de relances avant d'abandonner un devis ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Trois à quatre contacts sur trois semaines suffisent dans la plupart des cas : deux emails, un appel, puis un message de clôture. Au-delà, le risque d'agacer dépasse le gain. Un devis clôturé peut toujours être repris plus tard si le besoin revient.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Faut-il un CRM pour relancer ses devis automatiquement ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Non. Une table Airtable ou Google Sheets avec un statut et une date d'envoi par devis suffit à Make pour déclencher les relances. Un CRM devient utile quand plusieurs commerciaux se partagent les mêmes clients.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>L'IA peut-elle envoyer les relances toute seule ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Techniquement oui, mais il vaut mieux commencer par des brouillons : l'IA prépare la relance dans votre boîte mail, vous relisez et envoyez. Une fois les messages fiables pendant quelques semaines, l'envoi automatique peut être activé pour les relances simples.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Combien coûte une relance de devis automatique ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Pour une trentaine de devis par mois, comptez de 0 à environ 30 € par mois d'abonnements : Make (gratuit ou Core à environ 10 à 11 €, soit 11 à 12 $), Airtable (gratuit jusqu'à 1 000 enregistrements par base) et quelques centimes d'IA. La mise en place par YanaLabs démarre à 1 800 € HT.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Peut-on déclencher une relance quand le client ouvre l'email ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Avec prudence. Selon la recommandation de la CNIL sur les pixels de suivi publiée le 14 avril 2026, mesurer individuellement l'ouverture d'un email suppose en principe le consentement du destinataire, y compris en B2B. Il est plus sûr de déclencher les relances sur l'absence de réponse.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>A-t-on le droit de relancer un particulier qui a demandé un devis ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>La CNIL ne traite pas expressément ce cas. Lecture prudente : relancer le devis qu'il a demandé, en identifiant clairement l'entreprise et en arrêtant dès qu'il le demande, mais ne pas lui envoyer d'autres offres commerciales sans son consentement.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Qui peut mettre en place des relances de devis automatiques en Île-de-France ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>YanaLabs, basée en Île-de-France, construit des scénarios de relance de devis avec Make et l'IA, reliés à vos outils existants, à partir de 1 800 € HT, après un diagnostic gratuit de 30 minutes.</p></div>
  </div>
</div>
