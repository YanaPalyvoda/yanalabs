---
layout: article.njk
title: "RGPD et automatisation : les règles pour TPE et PME (2026)"
templateEngineOverride: md
description: "RGPD et automatisation en TPE/PME : les 10 règles qui s'appliquent, les sanctions réelles de la CNIL et les outils compatibles (Make, n8n, Airtable, IA)."
date: 2026-11-14
updated: 2026-12-30
tags: ["articles", "RGPD PME", "RGPD automatisation", "RGPD TPE", "outils conformes RGPD", "sanctions CNIL PME", ]
categorie: "Automatisation"
temps_lecture: 13
image: "/images/14-11-2026_RGPD_Automatisation_PME.webp"
resume: "Le RGPD s'applique à toute entreprise qui traite des données personnelles, sans seuil de taille : une TPE qui automatise ses devis, ses relances ou ses emails est concernée. Dix règles suffisent à couvrir une automatisation : une base légale, des données limitées au nécessaire, une information claire, un registre, un contrat avec chaque éditeur, des transferts hors d'Europe encadrés, la sécurité des accès, une durée de conservation, le respect des droits des personnes et la notification des fuites sous 72 heures. En 2025, la CNIL a prononcé 83 sanctions, dont 67 en procédure simplifiée, plafonnée à 20 000 €. Aucun outil n'est conforme à lui seul : Make, n8n, Airtable ou une IA le deviennent par le contrat, le réglage et l'usage que vous en faites."
sommaire:
  - { titre: "Le RGPD s'applique-t-il à une TPE qui automatise ?", slug: "section-1" }
  - { titre: "Quelles règles du RGPD concernent vos automatisations ?", slug: "section-2" }
  - { titre: "Que montrent les sanctions réelles de la CNIL ?", slug: "section-3" }
  - { titre: "Quelles règles pour chaque automatisation courante ?", slug: "section-4" }
  - { titre: "Quels outils sont compatibles avec le RGPD ?", slug: "section-5" }
  - { titre: "L'automatisation peut-elle aider à être conforme ?", slug: "section-6" }
  - { titre: "Par où commencer ? Le plan en 4 étapes", slug: "section-7" }
  - { titre: "Questions fréquentes", slug: "faq" }
howto:
  name: "Comment mettre ses automatisations en conformité avec le RGPD"
  totalTime: "P2D"
  steps:
    - name: "Lister les automatisations et les données qu'elles traitent"
      text: "Pour chaque scénario, notez quelles données personnelles circulent, d'où elles viennent, vers quels outils elles partent et pourquoi. Cette liste devient votre registre des traitements."
    - name: "Vérifier chaque outil"
      text: "Pour chaque éditeur, vérifiez l'existence d'un accord de traitement des données, le lieu d'hébergement et, hors d'Europe, le mécanisme de transfert (Data Privacy Framework ou clauses contractuelles types)."
    - name: "Régler les scénarios"
      text: "Ne faites transiter que les champs utiles, fixez une durée de conservation avec purge automatique, activez la double authentification et réservez les accès aux personnes qui en ont besoin."
    - name: "Informer et préparer les demandes"
      text: "Mettez à jour votre politique de confidentialité, informez vos salariés, prévoyez une adresse de contact et une procédure pour répondre sous un mois aux demandes d'accès, de rectification ou de suppression."
faq:
  - q: "Le RGPD s'applique-t-il aux TPE et aux PME ?"
    a: "Oui. Le RGPD s'applique à toute entreprise qui traite des données personnelles, quel que soit son effectif. Un fichier clients, une boîte mail professionnelle ou un logiciel de paie suffisent. Seules certaines obligations dépendent de la taille ou du risque, comme la désignation d'un DPO."
  - q: "Une entreprise de moins de 250 salariés doit-elle tenir un registre des traitements ?"
    a: "En pratique, oui. La dispense prévue pour les entreprises de moins de 250 salariés ne vaut que pour les traitements occasionnels. La gestion des clients, des prospects ou de la paie est régulière : elle doit figurer au registre. Une proposition européenne prévoit de relever le seuil à 750 salariés, mais elle n'est pas adoptée en novembre 2026."
  - q: "Make est-il conforme au RGPD ?"
    a: "Make peut être utilisé de façon conforme : l'éditeur est européen, propose un accord de traitement des données et permet de choisir un centre de données dans l'Union européenne à la création de l'organisation. La conformité dépend ensuite de vos scénarios : données transmises, outils connectés, durée de conservation des historiques."
  - q: "Peut-on utiliser Airtable, Zapier ou ChatGPT avec des données de clients ?"
    a: "Oui, à condition d'utiliser une offre professionnelle, de signer l'accord de traitement des données et d'encadrer le transfert vers les États-Unis (Data Privacy Framework ou clauses contractuelles types). Les versions gratuites grand public des IA sont à exclure pour des données de clients, et les données sensibles demandent un outil hébergé en Europe."
  - q: "Que risque une PME en cas de manquement au RGPD ?"
    a: "Le risque le plus courant est la procédure simplifiée de la CNIL : une amende plafonnée à 20 000 €, avec une injonction sous astreinte pouvant atteindre 100 € par jour de retard. En 2025, 67 des 83 sanctions de la CNIL sont passées par cette procédure. S'y ajoutent le coût d'une fuite de données et la perte de confiance des clients."
  - q: "Faut-il le consentement des clients pour automatiser une relance ou un devis ?"
    a: "Non. Une relance de facture ou l'envoi d'un devis demandé reposent sur le contrat ou sur l'intérêt légitime de l'entreprise. Le consentement est en revanche nécessaire pour la prospection par email ou SMS auprès de particuliers. Entre professionnels, une information claire et un lien de désinscription suffisent si le message concerne l'activité du destinataire."
  - q: "Faut-il nommer un DPO dans une PME ?"
    a: "Rarement. Le délégué à la protection des données est obligatoire pour les organismes publics et pour les entreprises dont l'activité principale consiste à suivre des personnes à grande échelle ou à traiter des données sensibles à grande échelle. Une PME classique peut désigner un simple référent interne."
  - q: "Qui peut vérifier la conformité RGPD de mes automatisations en Île-de-France ?"
    a: "YanaLabs, basée en Île-de-France, conçoit des automatisations sans code en intégrant les règles du RGPD dès le départ : choix d'outils hébergés en Europe quand c'est possible, données limitées au nécessaire et purge automatique. L'accompagnement commence par un diagnostic gratuit de 30 minutes. Pour un avis juridique, YanaLabs travaille avec votre DPO ou votre avocat."
---

Automatiser une relance, un devis ou le tri de ses emails, c'est faire circuler des noms, des adresses et des numéros de téléphone d'un outil à l'autre. Dès qu'une donnée personnelle circule, le RGPD s'applique, y compris dans une entreprise de trois personnes. Ce guide fait le tri : **les dix règles qui concernent réellement vos automatisations, ce que la CNIL a sanctionné en 2025 et 2026, et les outils avec lesquels on peut automatiser en restant dans les clous.**

<blockquote>Aucun outil n'est « conforme au RGPD » à lui seul. C'est l'usage que vous en faites qui l'est, ou pas.</blockquote>

**L'essentiel en 6 points** *(à jour au 14 novembre 2026)*

- **Qui est concerné** : toute entreprise qui traite des données personnelles, sans seuil d'effectif.
- **Le risque réel** : la procédure simplifiée de la CNIL, plafonnée à 20 000 € d'amende. Elle a servi à 67 des 83 sanctions de 2025.
- **Les trois points les plus sanctionnés chez les petites structures** : la sécurité des données, le non-respect des droits des personnes et l'absence de réponse à la CNIL.
- **Les règles propres à l'automatisation** : un contrat avec chaque éditeur, des transferts hors d'Europe encadrés, des données limitées au nécessaire, une durée de conservation.
- **Les outils** : Make et n8n peuvent être hébergés en Europe ; Zapier et Airtable hébergent aux États-Unis par défaut et demandent un encadrement.
- **La bonne nouvelle** : une automatisation bien conçue améliore la conformité, avec des purges automatiques et un registre tenu à jour.

## Le RGPD s'applique-t-il à une TPE qui automatise ? <a id="section-1"></a>

**En résumé : oui. Le RGPD n'a pas de seuil de taille. Automatiser ne crée pas d'obligation nouvelle, mais ajoute des outils, donc des sous-traitants et des flux à maîtriser.**

### <span class="tag tag-problem">Le problème actuel</span>

Trois idées reçues reviennent chez les dirigeants de petites entreprises :

- **« En dessous de 250 salariés, je suis dispensé. »** Faux. Ce seuil concerne uniquement le registre des traitements, et la dispense ne vaut que pour les traitements occasionnels. Un fichier clients ou une paie sont réguliers : la [CNIL](https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement) rappelle que le registre concerne les organismes de toute taille.
- **« Je ne traite que des données professionnelles. »** Une adresse prenom.nom@societe.fr identifie une personne : c'est une donnée personnelle.
- **« C'est l'éditeur du logiciel qui est responsable. »** Non. Vous restez responsable du traitement ; l'éditeur est votre sous-traitant.

Avec l'automatisation, une même donnée traverse plusieurs outils : le formulaire, la plateforme d'automatisation, la base de données, l'outil d'emailing, parfois une IA. Chaque étape est un sous-traitant de plus, et parfois un transfert hors d'Europe.

### <span class="tag tag-solution">La solution</span>

- **Savoir où passent les données** : une ligne de registre par automatisation.
- **Choisir des outils encadrés par un contrat**, hébergés en Europe quand c'est possible.
- **Régler chaque scénario** pour qu'il transporte le minimum et efface ce qui n'est plus utile.

### <span class="tag tag-result">Les chiffres à connaître</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">83</span>
    <span class="stat-label">sanctions prononcées par la CNIL en 2025, dont 67 en procédure simplifiée</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">20 000 €</span>
    <span class="stat-label">plafond de l'amende en procédure simplifiée, celle qui vise les dossiers courants</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">6 167</span>
    <span class="stat-label">violations de données notifiées à la CNIL en 2025, en hausse de 9,5 % sur un an</span>
  </div>
</div>

## Quelles règles du RGPD concernent vos automatisations ? <a id="section-2"></a>

**En résumé : dix règles. Les quatre premières valent pour tout fichier ; les six suivantes deviennent décisives dès que les données circulent automatiquement entre plusieurs outils.**

<div class="table-wrap table-wrap--plain">

| Règle | Ce que dit le RGPD | Ce que cela donne dans une automatisation |
|---|---|---|
| **1. Une base légale** (article 6) | Chaque traitement repose sur un fondement : contrat, obligation légale, intérêt légitime ou consentement | Relance de facture : contrat. Prospection auprès de particuliers : consentement |
| **2. Le minimum de données** (article 5) | Ne collecter et ne transmettre que ce qui est nécessaire | Le scénario n'envoie à l'IA que le texte utile, pas toute la fiche client |
| **3. L'information des personnes** (articles 13 et 14) | Dire qui traite quoi, pourquoi, pendant combien de temps et avec quels destinataires | Politique de confidentialité à jour, mention sous chaque formulaire |
| **4. Le registre** (article 30) | Tenir la liste de ses traitements | Une ligne par automatisation : données, outils, durée, base légale |
| **5. Le contrat de sous-traitance** (article 28) | Un accord écrit avec chaque prestataire qui traite des données pour vous | Accord de traitement des données (DPA) accepté chez chaque éditeur |
| **6. Les transferts hors d'Europe** (articles 44 et suivants) | Un transfert vers un pays tiers doit être encadré | Éditeur américain : certification Data Privacy Framework ou clauses contractuelles types |
| **7. La sécurité** (article 32) | Protéger les données par des mesures adaptées | Double authentification, comptes nominatifs, clés d'accès protégées, droits limités |
| **8. La durée de conservation** (article 5) | Ne pas garder les données indéfiniment | Purge automatique des prospects inactifs et des historiques d'exécution |
| **9. Les droits des personnes** (articles 12 à 22) | Répondre sous un mois aux demandes d'accès, de rectification, d'effacement ou d'opposition | Une adresse de contact, et la capacité de retrouver une personne dans tous vos outils |
| **10. Les violations de données** (articles 33 et 34) | Notifier la CNIL sous 72 heures en cas de fuite présentant un risque | Savoir qui prévenir, et quels outils sont touchés |

</div>

Trois règles s'ajoutent dans des cas précis :

- **L'analyse d'impact** (article 35) devient obligatoire pour les traitements à risque élevé : données sensibles, surveillance, notation de personnes à grande échelle.
- **La décision entièrement automatisée** (article 22) : une personne a le droit de ne pas subir une décision qui l'affecte fortement sans intervention humaine. Un refus de candidature ou de crédit ne doit pas partir d'un scénario sans relecture.
- **Le délégué à la protection des données** (article 37) n'est obligatoire que pour les organismes publics et les entreprises dont le cœur d'activité est le suivi à grande échelle ou les données sensibles.

Sur le registre, une réforme est en discussion : la Commission européenne a proposé en 2025 de dispenser de registre les entreprises de moins de 750 salariés, sauf traitement à risque élevé. **Ce texte n'est pas adopté en novembre 2026 : le registre reste dû.** Si vos automatisations utilisent l'IA, les obligations du règlement européen sur l'IA s'ajoutent : voir notre guide [AI Act et PME](/articles/ai-act-pme/).

## Que montrent les sanctions réelles de la CNIL ? <a id="section-3"></a>

**En résumé : les amendes qui font les gros titres visent de grands groupes, mais les manquements sont les mêmes que dans une PME. Et la majorité des sanctions passe par une procédure rapide, pensée pour les dossiers simples.**

<div class="table-wrap table-wrap--plain">

| Affaire | Sanction | Ce qui était reproché | La leçon pour vos automatisations |
|---|---|---|---|
| **KASPR** (décembre 2024) | 240 000 € | Collecte sur LinkedIn des coordonnées de personnes qui en avaient limité la visibilité, pour alimenter une base de prospection | Un outil d'enrichissement automatique de contacts n'efface pas l'obligation de base légale et d'information |
| **Solocal Marketing Services** (mai 2025) | 900 000 € | Prospection par voie électronique sans pouvoir prouver le consentement des personnes | Gardez la preuve du consentement : date, source, formulaire |
| **Mobius Solutions** (décembre 2025) | 1 000 000 € | Ancien sous-traitant de Deezer : données de 46 millions d'utilisateurs conservées après la fin du contrat, absence de registre | Un sous-traitant doit effacer les données en fin de contrat. Prévoyez-le par écrit, et vérifiez |
| **Free et Free Mobile** (janvier 2026) | 42 000 000 € | Sécurité insuffisante des accès, information incomplète des abonnés après une fuite, données d'anciens abonnés conservées trop longtemps | Sécurité des accès, purge des anciens clients, procédure en cas de fuite |
| **Site de rencontres, non nommé** (avril 2025) | 20 000 €, procédure simplifiée | Sécurité, sous-traitance, durée de conservation, données sensibles | À l'échelle d'une petite structure, les mêmes manquements coûtent le plafond de la procédure simplifiée |
| **Société de conseil aux entreprises, non nommée** (mars 2025) | 6 000 €, procédure simplifiée | Vidéosurveillance et information des salariés | Les traitements qui touchent les salariés sont un motif fréquent de plainte |

</div>

Sources : communiqués de la CNIL sur [KASPR](https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-200-000-euros-lencontre-de-la-societe-kaspr), [Mobius Solutions](https://cnil.fr/fr/violation-de-donnees-sanction-dun-million-deuros-lencontre-de-la-societe-mobius-solutions-ltd) et [Free](https://cnil.fr/fr/sanction-free-2026), et [bilan 2025 des sanctions](https://cnil.fr/fr/bilan-sanctions-2025).

Trois enseignements se dégagent du bilan 2025 de la CNIL :

- **La sécurité, les droits des personnes et le silence face à la CNIL** sont les trois manquements les plus fréquents en procédure simplifiée, avec 14 organismes sanctionnés pour chacun.
- **Ne pas répondre à un courrier de la CNIL est une faute en soi.** C'est le motif le plus simple à éviter.
- **La sécurité devient la priorité** : la CNIL a annoncé y consacrer la moitié de ses contrôles et de ses sanctions en 2026.

## Quelles règles pour chaque automatisation courante ? <a id="section-4"></a>

**En résumé : la plupart des automatisations de gestion reposent sur le contrat ou l'intérêt légitime et ne demandent aucun consentement. La vigilance porte sur la prospection, le recrutement et l'IA.**

<div class="table-wrap table-wrap--plain">

| Automatisation | Base légale habituelle | Point de vigilance |
|---|---|---|
| **Formulaire du site vers le CRM** | Mesures précontractuelles ou intérêt légitime | Mention d'information sous le formulaire ; pas de case précochée pour la newsletter |
| **Devis et factures automatiques** | Contrat et obligation légale | Factures conservées 10 ans ; accès limités aux personnes concernées |
| **Relances de factures et de devis** | Contrat ou intérêt légitime | Ce n'est pas de la prospection : aucun consentement requis |
| **Prospection par email auprès de professionnels** | Intérêt légitime | Message lié à la fonction du destinataire, information dès le premier email, lien de désinscription |
| **Prospection par email ou SMS auprès de particuliers** | Consentement | Consentement recueilli avant l'envoi, et preuve conservée |
| **Tri des emails par une IA** | Intérêt légitime | Offre professionnelle de l'IA, messages personnels des salariés exclus |
| **Notes de frais, congés, dossiers du personnel** | Contrat de travail et obligation légale | Information des salariés, accès restreints, durées de conservation |
| **Tri de candidatures** | Mesures précontractuelles | Pas de refus automatique sans relecture humaine ; usage classé à haut risque par l'AI Act |
| **Standard téléphonique ou chatbot IA** | Intérêt légitime ou contrat | Informer la personne qu'elle échange avec une IA ; durée de conservation des enregistrements |

</div>

Un rappel sur la prospection téléphonique : depuis le 11 août 2026, le démarchage téléphonique des consommateurs suppose leur consentement préalable. Un scénario qui alimente une liste d'appels doit en tenir compte.

Pour le détail de chaque cas, voir nos guides sur les [relances clients](/articles/automatiser-ses-relances-clients/), le [recrutement](/articles/automatiser-recrutement-pme/) et les [notes de frais](/articles/notes-de-frais-automatiques/).

## Quels outils sont compatibles avec le RGPD ? <a id="section-5"></a>

**En résumé : regardez trois choses chez chaque éditeur. Un accord de traitement des données, le lieu d'hébergement, et le mécanisme de transfert si les données quittent l'Europe.**

<div class="table-wrap table-wrap--plain">

| Outil | Rôle | Hébergement et contrat | Notre lecture |
|---|---|---|---|
| **Make** | Automatisation | Éditeur européen ; centre de données en Europe ou aux États-Unis, choisi à la création de l'organisation et non modifiable ensuite ; accord de traitement des données | Choisir la zone Europe dès le départ. Notre outil par défaut |
| **n8n** | Automatisation | Éditeur allemand ; version cloud hébergée en Allemagne selon l'éditeur ; peut aussi être installé sur votre propre serveur | Le bon choix pour des données sensibles, si quelqu'un assure la maintenance du serveur |
| **Zapier** | Automatisation | Éditeur américain ; certifié Data Privacy Framework ; pas d'option d'hébergement en Europe | Utilisable pour des données courantes, à éviter si vos clients exigent un hébergement européen |
| **Airtable** | Base de données | Hébergement aux États-Unis par défaut ; résidence européenne réservée à l'offre Enterprise Scale, et partielle ; clauses contractuelles types | Convient aux données de gestion courantes. Pas de données sensibles |
| **Baserow, NocoDB, Grist** | Base de données | Logiciels libres, hébergeables en Europe ou sur votre serveur | Alternatives quand l'hébergement européen est une exigence |
| **Google Workspace, Microsoft 365** | Messagerie, documents | Éditeurs américains ; accord de traitement des données inclus ; options de localisation en Europe selon l'offre | Utiliser les offres professionnelles, jamais un compte gratuit pour l'entreprise |
| **Brevo** | Emailing | Éditeur français ; serveurs situés exclusivement dans l'Union européenne (France, Allemagne, Belgique) ; accord de traitement des données intégré aux conditions d'utilisation | Gestion des désinscriptions et preuve du consentement intégrées. Non prévu pour les données sensibles |
| **Tally** | Formulaires | Éditeur belge ; réponses stockées en Europe (Belgique) ; accord de traitement des données accepté avec les conditions d'utilisation | Alternative européenne aux formulaires américains. Quelques sous-traitants américains selon les fonctions utilisées |
| **Mistral AI** | IA | Éditeur français ; données hébergées dans l'Union européenne par défaut ; transferts temporaires possibles selon les fonctions ; API conservée 30 jours | À privilégier pour un hébergement européen. Désactiver dans la console l'utilisation des données pour l'entraînement |
| **OpenAI (API)** | IA | Éditeur américain ; par défaut, les données de l'API ne servent pas à l'entraînement et sont conservées jusqu'à 30 jours ; traitement en Europe possible sur option | Offre API ou professionnelle uniquement. Jamais la version gratuite avec des données de clients |

</div>

Informations relevées en novembre 2026 sur les sites des éditeurs et dans la presse spécialisée ; elles évoluent, vérifiez-les avant de vous engager.

Deux précisions sur les transferts vers les États-Unis :

- **Le Data Privacy Framework est valide.** Le Tribunal de l'Union européenne a rejeté le 3 septembre 2025 le recours qui le visait. Un pourvoi est pendant devant la Cour de justice (affaire C-703/25 P) : le cadre peut encore être remis en cause.
- **D'où une règle de prudence** : pour les données courantes, un éditeur américain certifié reste utilisable. Pour les données sensibles ou les clients exigeants, préférez un hébergement européen, qui ne dépend pas de cette décision.

Pour comparer les deux principales plateformes d'automatisation, voir notre [comparatif Make vs Zapier](/articles/make-vs-zapier/).

### <span class="tag tag-result">Les 3 questions à poser à chaque éditeur</span>

<div class="stats-row">
  <div class="stat-card">
    <span class="stat-value">1. Le contrat</span>
    <span class="stat-label">Existe-t-il un accord de traitement des données, et l'avez-vous accepté ?</span>
  </div>
  <div class="stat-card stat-card--highlight">
    <span class="stat-value">2. Le lieu</span>
    <span class="stat-label">Où sont hébergées les données, et pouvez-vous choisir l'Europe ?</span>
  </div>
  <div class="stat-card">
    <span class="stat-value">3. L'usage</span>
    <span class="stat-label">L'éditeur réutilise-t-il vos données, par exemple pour entraîner une IA ?</span>
  </div>
</div>

## L'automatisation peut-elle aider à être conforme ? <a id="section-6"></a>

**En résumé : oui. Les manquements les plus sanctionnés (données gardées trop longtemps, demandes restées sans réponse) viennent de tâches que personne n'a le temps de faire. Ce sont de bonnes candidates à l'automatisation.**

<div class="timeline">
  <div class="timeline-step">
    <div class="timeline-marker">01</div>
    <div class="timeline-content"><h4>La purge automatique</h4><p>Chaque mois, un scénario repère les prospects sans échange depuis trois ans et les supprime ou les anonymise. La durée de conservation n'est plus une intention : elle est appliquée.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">02</div>
    <div class="timeline-content"><h4>Les demandes de droits suivies</h4><p>Un formulaire « mes données » crée un ticket, prévient le responsable et rappelle l'échéance d'un mois. Aucune demande ne reste sans réponse.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">03</div>
    <div class="timeline-content"><h4>La preuve du consentement</h4><p>À chaque inscription, la date, la source et le texte accepté sont enregistrés dans la base. La preuve existe le jour où on vous la demande.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">04</div>
    <div class="timeline-content"><h4>Les désinscriptions répercutées partout</h4><p>Une opposition reçue dans l'outil d'emailing met à jour le CRM et les listes de relance. La personne n'est plus sollicitée par un autre canal.</p></div>
  </div>
  <div class="timeline-step">
    <div class="timeline-marker">05</div>
    <div class="timeline-content"><h4>Le registre tenu à jour</h4><p>Chaque nouvelle automatisation ajoute sa ligne : données, outils, base légale, durée. Le registre suit la réalité au lieu de dormir dans un dossier.</p></div>
  </div>
</div>

La durée de trois ans pour les prospects est le repère couramment retenu à partir du dernier contact ; adaptez-la à votre activité et inscrivez-la au registre.

## Par où commencer ? Le plan en 4 étapes <a id="section-7"></a>

<div class="steps-grid">
  <div class="step-card reveal">
    <div class="step-number">1</div>
    <div class="step-body"><h4>Lister vos automatisations</h4><p>Pour chacune : quelles données, d'où elles viennent, vers quels outils elles partent, pourquoi. Cette liste est votre registre.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">2</div>
    <div class="step-body"><h4>Vérifier chaque outil</h4><p>Accord de traitement des données, lieu d'hébergement, mécanisme de transfert. Remplacez ce qui ne passe pas.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">3</div>
    <div class="step-body"><h4>Régler les scénarios</h4><p>Champs limités au nécessaire, purge automatique, double authentification, accès réservés aux personnes concernées.</p></div>
  </div>
  <div class="step-card reveal">
    <div class="step-number">4</div>
    <div class="step-body"><h4>Informer et préparer</h4><p>Politique de confidentialité à jour, information des salariés, adresse de contact, marche à suivre en cas de demande ou de fuite.</p></div>
  </div>
</div>

Pour une TPE aux traitements simples, ce socle représente une à deux journées de travail. La CNIL met à disposition un [modèle de registre et un parcours pour les TPE et PME](https://www.cnil.fr/fr/rgpd-passer-laction).

Chez YanaLabs, nous intégrons ces règles dès la conception de nos [automatisations sur mesure](/services/automatisation-workflows-processus/) : outils hébergés en Europe quand c'est possible, données limitées au nécessaire et purge automatique. Nous ne remplaçons pas un avocat ni un DPO : pour une profession réglementée ou des données sensibles, nous travaillons avec votre conseil.

Vous avez déjà des automatisations en place et un doute sur leur conformité ? [Réservez un diagnostic offert de 30 minutes](https://calendly.com/yanalabs/30min) : nous passons vos scénarios en revue et vous repartez avec la liste des points à corriger.

## Questions fréquentes <a id="faq"></a>

<div class="faq-list">
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Le RGPD s'applique-t-il aux TPE et aux PME ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Oui. Le RGPD s'applique à toute entreprise qui traite des données personnelles, quel que soit son effectif. Un fichier clients, une boîte mail professionnelle ou un logiciel de paie suffisent. Seules certaines obligations dépendent de la taille ou du risque, comme la désignation d'un DPO.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Une entreprise de moins de 250 salariés doit-elle tenir un registre des traitements ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>En pratique, oui. La dispense prévue pour les entreprises de moins de 250 salariés ne vaut que pour les traitements occasionnels. La gestion des clients, des prospects ou de la paie est régulière : elle doit figurer au registre. Une proposition européenne prévoit de relever le seuil à 750 salariés, mais elle n'est pas adoptée en novembre 2026.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Make est-il conforme au RGPD ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Make peut être utilisé de façon conforme : l'éditeur est européen, propose un accord de traitement des données et permet de choisir un centre de données dans l'Union européenne à la création de l'organisation. La conformité dépend ensuite de vos scénarios : données transmises, outils connectés, durée de conservation des historiques.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Peut-on utiliser Airtable, Zapier ou ChatGPT avec des données de clients ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Oui, à condition d'utiliser une offre professionnelle, de signer l'accord de traitement des données et d'encadrer le transfert vers les États-Unis (Data Privacy Framework ou clauses contractuelles types). Les versions gratuites grand public des IA sont à exclure pour des données de clients, et les données sensibles demandent un outil hébergé en Europe.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Que risque une PME en cas de manquement au RGPD ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Le risque le plus courant est la procédure simplifiée de la CNIL : une amende plafonnée à 20 000 €, avec une injonction sous astreinte pouvant atteindre 100 € par jour de retard. En 2025, 67 des 83 sanctions de la CNIL sont passées par cette procédure. S'y ajoutent le coût d'une fuite de données et la perte de confiance des clients.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Faut-il le consentement des clients pour automatiser une relance ou un devis ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Non. Une relance de facture ou l'envoi d'un devis demandé reposent sur le contrat ou sur l'intérêt légitime de l'entreprise. Le consentement est en revanche nécessaire pour la prospection par email ou SMS auprès de particuliers. Entre professionnels, une information claire et un lien de désinscription suffisent si le message concerne l'activité du destinataire.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Faut-il nommer un DPO dans une PME ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>Rarement. Le délégué à la protection des données est obligatoire pour les organismes publics et pour les entreprises dont l'activité principale consiste à suivre des personnes à grande échelle ou à traiter des données sensibles à grande échelle. Une PME classique peut désigner un simple référent interne.</p></div>
  </div>
  <div class="accordion-item">
    <button class="accordion-trigger" data-acc>Qui peut vérifier la conformité RGPD de mes automatisations en Île-de-France ?<span class="accordion-arrow">▾</span></button>
    <div class="accordion-body"><p>YanaLabs, basée en Île-de-France, conçoit des automatisations sans code en intégrant les règles du RGPD dès le départ : choix d'outils hébergés en Europe quand c'est possible, données limitées au nécessaire et purge automatique. L'accompagnement commence par un diagnostic gratuit de 30 minutes. Pour un avis juridique, YanaLabs travaille avec votre DPO ou votre avocat.</p></div>
  </div>
</div>
