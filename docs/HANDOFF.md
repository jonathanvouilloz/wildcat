# Reprise : Wildcat Muay Thai
Mise à jour : 2026-12-17

## Où on en est
- Blog : la vague 3 DTV (28 articles : pays, profils, autres visas, refus ; 13 EN, chacun avec sa version FR, plus 2 FR propres au marché français) est écrite et programmée du 22/12/2026 au 25/02/2027. Elle sort sans action, par le rebuild quotidien. Dates et statuts : `docs/editorial-calendar.md` ; plan : `docs/seo/topical-map-dtv-wave-3.md`.
- Pages DTV existantes alignées sur les pages officielles (âge, assurance, frais, fonds à l'entrée) : règle et lieux de lecture dans `DECISIONS.md` 2026-12-16, sources dans `.seo-data/dtv-2026-12/`.
- `/fighters` : galerie de combats `#gallery` (`src/lib/fight-photos.ts`), reprise sur la home quand le flux Instagram est vide. Page 404 de marque et mega menu qui mène aux ancres : en ligne.
- Titres du site refaits pour le SEO (surtitres supprimés, ~130 titres EN+FR réécrits puis raccourcis, H2 ajoutés sur `/fighters`, `/blog`, `/contact`) et apparition au scroll corrigée (`src/scripts/animations.ts`) : en ligne. Règle : `DECISIONS.md` 2026-12-16 « Titres ».
- Pilier `/en/dtv-visa` : refait le 30/11, « explorée, non indexée » à ce moment-là. Ce qui ranke sur le DTV, ce sont les articles de blog.

## Prochaine action
1. Mi-janvier : relancer l'inspection de `/en/dtv-visa` et les SERP DTV, comparer avec `.seo-data/serp-dtv-2026-11-30.json`, et vérifier que les premiers articles de la vague 3 sont sortis et indexés.
2. Avant le 15/02/2027 : pousser au moins un commit sur `main`. Le dépôt est public, et GitHub coupe les workflows planifiés après 60 jours sans activité. Sinon, le rebuild quotidien s'arrête avant les derniers articles (jusqu'au 25/02).
3. Fin février : rouvrir les pages d'ambassade citées (frais, casier, résidence) et rafraîchir la vague 3.

## Vérifications
- Session versions FR (17/12) : `npm run build` Complete ; second build avec la date de `src/lib/blog.ts` forcée au 01/03/2027 (fichier restauré, diff vide) : les 11 pages FR servies dans `dist/client/fr/blog/` avec hreflang EN. Script : chaque lien `/blog/x` des nouveaux FR vise un article FR publié le même jour ou avant ; plus aucun EN programmé sans FR. Couvertures relues une à une. Non vérifié : rendu au navigateur.
- Points restés lecture de notre part dans les articles FR (à rouvrir fin février) : PVT, H-1B et OCI traités comme non-résidence permanente (dépôt à Paris) ; « 15 000 euros/par mois » de l'ambassade de Paris, formulation ambiguë citée telle quelle ; page FBI non ouverte.
- Session titres : `npm run build` Complete ; parité EN/FR 1 518 clés, même ordre ; `curl` après le push : nouveaux titres servis sur `/en/classes`, `/en/fighters`, `/fr/blog`, aucun `sec-head` sur `/en/stay-train`. Non vérifié au navigateur : grille `/fighters` visible sans scroll, titres longs de `/about` et `/blog` sur mobile.
- `npm run build` : Complete, une fois normalement et une fois avec les articles futurs forcés (date de `src/lib/blog.ts` modifiée dans un worktree jetable) : 105 pages, aucun lien interne cassé sur les pages publiques après correction de l'article médical.
- `curl` après le push : `/en`, `/fr`, `/en/blog`, `/fr/blog`, `/en/dtv-visa`, `/en/fighters` en 200 ; texte corrigé servi sur `/fr/blog/visa-dtv-vs-elite-ltr-thailande`.
- `gh run list` : rebuilds planifiés des 14 et 15/12 réussis, lancement manuel du 16/12 réussi.
- Galerie `/fighters` contrôlée au navigateur, mobile et bureau.
- Non vérifié : rendu visuel des 17 articles, suite Playwright complète, indexation après ces changements.
- Les SERP de DataForSEO et open-seo masquent les URL (`google.com/goto`) : passer par `live/advanced` et lire `website_name` et `breadcrumb`.
- `doc-reviewer` et `doc-check` non lancés : pas de `harness.toml` dans ce dépôt.

## État non commité
Trois fichiers de recherche affiliation, volontairement hors du dépôt : `.seo-data/keywords-affiliation-2026-12-11.json`, `.seo-data/serp-affiliation-2026-12-11.json`, `docs/research/affiliation-2026-12.md`. Branche `main`.

## Bloquants et actions du propriétaire
Liste complète : `cerveau/10-Projets/wildcat/wildcat-human.md`. Ce qui touche ce chantier :
- Meaw : lettre de la Sports Authority of Thailand possible ou non (consulat de Los Angeles, extension de 180 jours).
- Meaw : forfait DTV long et remboursement en cas de refus ; durée minimum d'inscription pour un dossier DTV, conditions scooter, détails Stay & Train (`docs/checklist.md` §B, §D).
- Search Console : demander l'indexation de `/en/dtv-visa` et des trois pages listées.
- Fiches combattants à compléter : résultats du 12/12, nationalités d'Abel, Arun et Soraya. Déduits de publications Instagram, à confirmer : identité d'Ethan, 22 combats d'Edgar, 4 de Jade.

## En production
- `www` redirige en 301 vers le domaine nu (règle de redirection Cloudflare) et le HTTPS est forcé.
- Cloudflare Workers (Worker `wildcat`, Workers Builds sur `main`) ; rebuild quotidien par `.github/workflows/scheduled-rebuild.yml`, qui échoue si le deploy hook manque.
- `/api/inquiry` tourne côté serveur (copie des demandes vers Telegram et Resend) ; le reste du site est statique.
