# Reprise : Wildcat Muay Thai
Mise à jour : 2026-12-16

## Où on en est
- Silo DTV : le pilier `/en/dtv-visa` était « explorée, actuellement non indexée » dans la Search Console et absent des 30 premiers résultats sur toutes les requêtes DTV (`.seo-data/serp-dtv-2026-11-30.json`). Il est refait en page d'offre et en ligne (`DECISIONS.md` 2026-11-30) : section `#price` après le hero, title et H1 sur « DTV visa Muay Thai Chiang Mai », FAQ de 33 à 16 questions.
- Ce qui ranke déjà sur le DTV, ce sont les articles de blog (`ed-visa-vs-dtv-muay-thai`, `dtv-visa-new-requirements-2026`, `cheapest-dtv-soft-power-activity`), pas les pages service.
- Blog : articles programmés par `publishDate` ; calendrier et statuts dans `docs/editorial-calendar.md`. La vague 3 DTV (17 articles : pays, profils, autres visas, refus) sort du 22/12/2026 au 23/02/2027 sans action, grâce au rebuild quotidien.
- Faits DTV : pas d'âge minimum publié pour le demandeur principal, pas d'assurance santé sur les listes officielles ouvertes, 20 000 THB par personne à l'entrée sans visa. Sources datées dans `docs/dtv-fact-check.md` et `.seo-data/dtv-2026-12/`.
- `/fighters` : 13 photos de combats (`src/lib/fight-photos.ts`), visionneuse `#gallery`, reprise sur la home quand le flux Instagram est vide.

## Prochaine action
1. Mi-janvier : relancer l'inspection de `/en/dtv-visa` et les SERP DTV, comparer avec le relevé du 30/11.
2. Fin février : relire les pages d'ambassade citées (frais, casier, résidence) avant de rafraîchir la vague 3.

## Vérifications
- `npm run build` : Complete, y compris avec les articles futurs forcés ; aucun lien interne cassé sur les pages publiques.
- HTML généré EN et FR : title, description avec « 5,000 THB », H1, tableau de prix (5 000 / 7 000 / 28 000 THB par mois), exemple 6 mois = 30 000 THB, FAQPage JSON-LD à 16 questions.
- `curl https://wildcatmuaythai.com/en/dtv-visa` et `/fr/dtv-visa` après le push : nouveau title servi, `id="price"` présent.
- Non vérifié : rendu visuel (mobile et bureau), tests Playwright, indexation des pages `how-to-apply`, `long-stay-training` et des articles de blog.
- Les SERP renvoyées par DataForSEO et open-seo masquent les URL (`google.com/goto`) : passer par l'endpoint `live/advanced` et lire `website_name` et `breadcrumb`.
- `doc-reviewer` et `doc-check` non lancés : pas de `harness.toml` dans ce dépôt.

## État non commité
Les trois fichiers de recherche affiliation (`.seo-data/*affiliation*`, `docs/research/affiliation-2026-12.md`) restent volontairement hors du dépôt. Branche `main`.

## Bloquants et actions du propriétaire
- Meaw : lettre de la Sports Authority of Thailand possible ou non (exigée par le consulat de Los Angeles ; l'immigration demande un certificat d'une autorité publique pour l'extension de 180 jours).
- Demander l'indexation de `/en/dtv-visa` dans la Search Console (`cerveau/10-Projets/wildcat/wildcat-human.md`).
- Meaw : remettre ou non un forfait DTV long (Muay Thai Fever vend 9 mois entre 15 000 et 25 000 THB ; chez Wildcat 9 mois d'illimité = 45 000 THB) et politique de remboursement si refus. La page ne dit pas « moins cher » et ne promet aucun remboursement.
- Meaw : durée minimum d'inscription pour un dossier DTV, conditions scooter, détails Stay & Train (`docs/checklist.md` §B, §D).
- Hypothèse non prouvée : la non-indexation viendrait du recouvrement entre le pilier et les articles de blog. Google ne donne pas la raison.

## En production
- Cloudflare Workers (Worker `wildcat`, Workers Builds sur `main`, rebuild quotidien pour les `publishDate`).
- `/api/inquiry` tourne côté serveur (copie des demandes vers Telegram et Resend) ; le reste du site est statique.
