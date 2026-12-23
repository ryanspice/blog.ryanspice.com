---
title: "Ce que prouve vraiment une délégation dans Dot"
seo_title: "Délégation dans Dot : Astra Persistent, essais à blanc et limites d’utilisation"
summary: "Astra Persistent a fait le travail. Deux autres routes ont passé les essais à blanc. Voici ce que ces résultats disent de la promesse d’un Astra illimité."
seo_description: "Retour sur trois tours de délégation native à Astra Persistent, deux essais à blanc et la différence entre les quotas de Dot et de Codex."
image_alt: "Un ruban bleu forme le signe de l’infini. Un trait doré marque une limite distincte."
image_credit: "Illustration originale de Signal Check par Canopy Digital"
eyebrow: "Carnet de terrain : flux de travail avec l’IA"
locale: "fr"
translation_of: "what-a-dot-delegate-actually-proves"
translation_status: "published"
canonical_slug: "what-a-dot-delegate-actually-proves"
slug: "what-a-dot-delegate-actually-proves"
status: "published"
draft_type: "field-note"
date: "2026-12-15"
updated_date: "2026-12-17"
release_date: "2026-12-15"
sites:
  - "canopy"
release_time: "17:40"
image: "/img/articles/what-a-dot-delegate-actually-proves/limit-ribbon.webp"
image_position: "center center"
accent: "#b46523"
credits:
  - "Ryan Spice"
tags:
  - "GPT-6.3 Astra"
  - "ChatGPT"
  - "Délégation"
  - "Carnets de terrain"
references:
  - "OpenAI : quota partagé entre ChatGPT et Codex|https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
  - "OpenAI : prise en main de Dot|https://help.openai.com/en/articles/20001530-getting-started-with-your-dot"
  - "OpenAI : présentation de GPT-6.3 Astra|https://openai.com/index/introducing-gpt-6-3-astra/"
  - "La publication originale sur X|https://x.com/tutuMochi/status/2132812530892583231"
further_reading:
  - "Signal Check : la promesse originale et les éléments de preuve|https://canopydigital.ca/fr/signal-check/15-12-2026/ulimited-free-astra-6.3.html"
---

# Ce que prouve vraiment une délégation dans Dot

**Mise à jour le 17 déc. 2026 — l’essai à zéro : admis, puis bloqué à 0 %.**

La promesse d’un « Astra illimité » fait du bruit. Le truc utile est plus modeste : j’ai demandé à un assistant natif GPT‑6.3 Astra en mode Persistent de remonter à la source, de créer la page, puis de poursuivre avec une révision et un bilan. Ça a fonctionné ici. Je ne peux pas dire combien de fois ça marcherait ni ce que cela a consommé dans le quota de Dot.

Le [Signal Check](https://canopydigital.ca/fr/signal-check/15-12-2026/ulimited-free-astra-6.3.html) fait le tour de la publication originale, des témoignages sur Reddit et de la documentation d’OpenAI. Voici ce que j’en retiens pour mon prochain flux de travail.

**Mise à jour le 17 décembre 2026.** Un message Threads ce jour-là décrivait une autre route : appeler Dot par la voix, lui demander de faire le travail par jusqu’à six sous-agents GPT‑6.3 Astra Ultra et enregistrer cette règle en permanence. Une réponse disait que la méthode avait fonctionné jusqu’à plus tôt la même journée, puis corrigée, à côté d’une capture de la limite quotidienne de Dot sur Plus. Nous n’avons pas testé la route vocale Ultra. Nous avons plutôt testé des tâches Persistent tapées, avec assistance informatique, et à 0 % de quota hebdomadaire restant, les cinq ont été bloquées à l’exécution. Voir « L’essai à zéro » ci-dessous.

## Un assistant produit le livrable. L’autre relève les exigences.

Le premier a fait la recherche et construit la page. En gardant le même assistant pour les deux échanges suivants, la révision est partie du travail déjà fait. On a gardé le ton du titre, retiré les détails privés de la version publique et créé des composants de mise en page réutilisables. Le second assistant a relevé les exigences de façon indépendante. Il n’a ni vérifié les sources ni testé la page. Je sais qu’il a utilisé les réglages par défaut, mais pas quel modèle a été choisi.

Je garderais le premier rôle pour les révisions. J’ajouterais un second rôle seulement s’il répond à une question utile. Faire travailler deux assistants ne constitue pas une validation indépendante.

## Vérifier le routage ne produit pas une réponse

J’ai utilisé le même exemple fictif pour tester à blanc deux routes vers des modèles externes. Toutes deux pointaient vers le modèle prévu. Aucune requête d’inférence n’a été envoyée. D’un côté, je n’avais pas vérifié le quota inclus dans l’abonnement. De l’autre, le [catalogue public des modèles](https://opencode.ai/docs/console/models/) pouvait afficher « gratuit » alors que la route choisie exigeait toujours un identifiant d’accès.

Dans le prochain essai, je confirmerai d’abord le modèle et le fournisseur, puis l’accès et le coût sur cette route. Ensuite seulement, j’enverrai un exemple court dont je connais la réponse. Pas besoin de transmettre un dépôt entier pour vérifier que le modèle choisi répond.

## Ce que j’ai vérifié

Le 15 décembre, le même assistant natif GPT‑6.3 Astra en mode Persistent a fait l’article original, la révision et le bilan. Le second assistant a utilisé les réglages par défaut et a seulement relevé les exigences; je n’ai pas vérifié son modèle. Aucun troisième assistant n’a été lancé.

**Qu’est-ce que ça a consommé?** Aucun appel direct à l’API n’a été fait pour cet article. Les routes Xiaomi MiMo et DeepSeek via Fugu ont seulement passé des vérifications de configuration en local. Aucune requête d’inférence n’a été envoyée et aucuns frais d’inférence n’ont été engagés. Les sessions précédentes de GLM ou de Codex dans T3 Code étaient des essais distincts. Un octroi de crédits d’API ne prouve pas qu’ils ont été utilisés.

Le travail natif peut compter dans le quota propre à Dot. Je n’ai pas pu mesurer ce que ces tâches ont consommé. [OpenAI distingue le travail de Dot du quota partagé entre ChatGPT et Codex](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits) et [documente une limite quotidienne pour Dot sur Plus](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Que le compteur partagé bouge ou non, il ne mesure pas le coût de cet essai.

## L’essai à zéro (17 décembre)

Après la note du 15 décembre ci-dessus, j’ai lancé des séries parallèles de tâches durables Dot tapées (GPT‑6.3 Astra Persistent, vitesse Standard demandée) en lisant les réglages d’utilisation avant et après. La série 02 (six tâches, 111 min 40 s cumulées) a coïncidé avec un passage de 5 % à 4 % restants. La série 03 (six tâches, 76 min 39 s) a coïncidé avec un passage de 3 % à 2 %, après une baisse de 4 % à 3 % déjà observée avant l’envoi. La série 04 (cinq tâches, 48 min 11 s) est restée à 2 % sur 20 lectures. Ces variations d’un point ne sont pas des factures par tâche : l’affichage est arrondi, les mises à jour peuvent arriver en retard et d’autres activités du compte utilisent le même compteur. Le comportement a aussi semblé changer pendant la nuit du 16 au 17 décembre, pendant la préparation des séries, d’où l’importance de lectures horodatées et d’une fenêtre d’observation sans autre activité.

Pour la dernière série, le compteur indiquait 0 % restant et 0 crédit. Dot a admis les cinq tâches de 19 h 48 min 30 s à 19 h 48 min 32 s (heure de Toronto) — les métadonnées de première source confirmaient Dot, GPT‑6.3 Astra et Persistent — puis chaque tour d’exécution a échoué en environ une seconde avec une erreur de limite d’utilisation pointant vers la même réinitialisation du 21 décembre que Work/Codex. L’admission prouvait que les tâches avaient été créées. Elle ne prouvait pas qu’elles s’étaient exécutées, et aucune n’a produit de travail. La conversation Dot elle-même répondait encore. Voilà la distinction pratique : un délégué créé est une vérification de route, pas un travail achevé et sans compteur.

Je garderai la délégation native pour les revues ponctuelles dont le contexte est déjà dans Dot. Pour une aide externe, je choisirai d’abord un travail précis et un résultat que je peux vérifier. Pour les tâches durables avec assistance informatique, je présumerai qu’elles s’arrêtent à la limite partagée jusqu’à ce qu’un nouvel essai à zéro montre le contraire.

**Mise à jour le 17 déc. 2026 — l’essai à zéro : admis, puis bloqué à 0 %.**
