# Reprise : Wildcat Muay Thai
Mise à jour : 2026-11-30

## Où on en est
- Silo DTV : le pilier `/en/dtv-visa` était « explorée, actuellement non indexée » dans la Search Console et absent des 30 premiers résultats sur toutes les requêtes DTV (`.seo-data/serp-dtv-2026-11-30.json`). Il est refait en page d'offre et en ligne (`DECISIONS.md` 2026-11-30) : section `#price` après le hero, title et H1 sur « DTV visa Muay Thai Chiang Mai », FAQ de 33 à 16 questions.
- Ce qui ranke déjà sur le DTV, ce sont les articles de blog (`ed-visa-vs-dtv-muay-thai`, `dtv-visa-new-requirements-2026`, `cheapest-dtv-soft-power-activity`), pas les pages service.
- Blog E8 : articles programmés par `publishDate` (`docs/editorial-calendar.md`). Vague 2 DTV programmée (5 EN + 2 FR).

## Prochaine action
1. Poser dans les articles de blog DTV un lien vers `/dtv-visa` avec une ancre du type « DTV visa Muay Thai Chiang Mai » : fait le 2026-12-01 (6 articles), à pousser.
2. Une à deux semaines après la demande d'indexation : relancer l'inspection de `/en/dtv-visa` et les SERP DTV, comparer avec le relevé du 30/11.
3. Le 03/12 : repointer le lien wai kru de `mongkhon-bandeau-boxe-thai` vers `/fr/blog/wai-kru-ram-muay`.

## Vérifications
- `npm run build` : Complete.
- HTML généré EN et FR : title, description avec « 5,000 THB », H1, tableau de prix (5 000 / 7 000 / 28 000 THB par mois), exemple 6 mois = 30 000 THB, FAQPage JSON-LD à 16 questions.
- `curl https://wildcatmuaythai.com/en/dtv-visa` et `/fr/dtv-visa` après le push : nouveau title servi, `id="price"` présent.
- Non vérifié : rendu visuel (mobile et bureau), tests Playwright, indexation des pages `how-to-apply`, `long-stay-training` et des articles de blog.
- Les SERP renvoyées par DataForSEO et open-seo masquent les URL (`google.com/goto`) : passer par l'endpoint `live/advanced` et lire `website_name` et `breadcrumb`.
- `doc-reviewer` et `doc-check` non lancés : pas de `harness.toml` dans ce dépôt.

## État non commité
Rien après le commit `docs:` de fin de session. Branche `main`.

## Bloquants et actions du propriétaire
- Demander l'indexation de `/en/dtv-visa` dans la Search Console (`cerveau/10-Projets/wildcat/wildcat-human.md`).
- Meaw : remettre ou non un forfait DTV long (Muay Thai Fever vend 9 mois entre 15 000 et 25 000 THB ; chez Wildcat 9 mois d'illimité = 45 000 THB) et politique de remboursement si refus. La page ne dit pas « moins cher » et ne promet aucun remboursement.
- Meaw : durée minimum d'inscription pour un dossier DTV, conditions scooter, détails Stay & Train (`docs/checklist.md` §B, §D).
- Hypothèse non prouvée : la non-indexation viendrait du recouvrement entre le pilier et les articles de blog. Google ne donne pas la raison.

## En production
- Cloudflare Workers (Worker `wildcat`, Workers Builds sur `main`, rebuild quotidien pour les `publishDate`). Dernier push de code : `7e887ca` (refonte du pilier DTV).
- `/api/inquiry` tourne côté serveur (copie des demandes vers Telegram et Resend) ; le reste du site est statique.
