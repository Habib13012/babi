# 3. Guide d'importation des produits

## Étape 1 : créer les champs méta

**Paramètres → Champs méta et métaobjets → Produits → Ajouter une définition.** Espace de noms et clé doivent être exacts. Script équivalent : `modeles/champs-meta.graphql`.

| Nom | Espace de noms et clé | Type | Usage |
|---|---|---|---|
| Résumé court | `securite.resume` | texte multiligne | sous le prix |
| Matière | `securite.matiere` | texte multiligne | onglet Matière et entretien |
| Entretien | `securite.entretien` | texte multiligne | idem |
| Caractéristiques | `securite.caracteristiques` | liste de textes | une ligne « Nom : valeur » par entrée |
| Normes et certifications | `securite.normes` | liste de textes | **seulement avec le certificat en main** |
| Guide des tailles | `securite.guide_tailles` | page | ouvre le guide dans la fiche |
| Fabricant | `securite.fabricant` | texte multiligne | nom, adresse, contact électronique |
| Personne responsable dans l'UE | `securite.personne_responsable` | texte multiligne | obligatoire si le fabricant est hors UE |
| Avertissements | `securite.avertissements` | texte multiligne | consignes de sécurité |
| Personnalisable | `securite.personnalisable` | vrai ou faux | affiche les champs de marquage |
| Vente restreinte | `securite.vente_restreinte` | vrai ou faux | retire prix et achat, renvoie au contact |
| Motif de restriction | `securite.motif_restriction` | texte multiligne | explication affichée |
| Délai annoncé | `securite.delai` | texte | sous la disponibilité |
| Référence fournisseur | `securite.reference_fournisseur` | texte | **interne, jamais affichée** ; décochez l'accès à la boutique en ligne |

Pour les collections : `securite.texte_seo`, type « texte enrichi », affiché sous les produits.

## Étape 2 : préparer le fichier

Ouvrez `modeles/produits-exemple.csv` dans Google Sheets ou LibreOffice (UTF-8, virgule). Les lignes sont des **exemples en brouillon**, sans prix, code-barres ni marque : remplacez-les.

- Une ligne par variante. Les lignes suivantes d'un même produit reprennent le même `URL handle` et laissent le titre vide.
- `Price` : prix TTC. `Compare-at price` : prix barré, soit le plus bas des 30 jours précédant la réduction.
- `Barcode` : le GTIN fourni par le fabricant. Inconnu : **laissez vide**, n'en inventez jamais.
- `Vendor` : la vraie marque. Produit sans marque ou à votre marque : votre nom commercial, si vous en êtes réellement le vendeur sous cette marque.
- `Tags` : elles rangent le produit dans les collections (guide 1).
- `Cost per item` : prix de revient, invisible du client. Comptez achat, transport, droits de douane et transitaire.
- Photos : adresses publiques en `https`. Sinon, ajoutez-les dans l'admin après l'import.

Les colonnes de champs méta suivent le format `Nom (product.metafields.securite.cle)` ([aide Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv)). Les champs doivent exister avant l'import. Les champs de type liste et page sont plus sûrs à remplir dans l'admin.

## Étape 3 : importer

1. **Produits → Importer**, choisissez le fichier, lisez l'aperçu.
2. Essayez d'abord avec **un seul produit**. Si une colonne est refusée, exportez ce produit depuis Shopify et recopiez les en-têtes de l'export.
3. Contrôlez la fiche, puis importez le reste.
4. Passez en « Actif » produit par produit, après vérification de la liste ci-dessous.

## Avant d'activer un produit

- [ ] Photos de **votre** article, sans logo de tiers ; au moins une photo sur fond neutre.
- [ ] Matière et composition reprises de l'étiquette ou de la fiche technique.
- [ ] Tailles mesurées, car les tailles fournisseur chinoises diffèrent souvent des tailles françaises.
- [ ] Fabricant, personne responsable et avertissements remplis.
- [ ] Certificats reçus, au nom du bon modèle, et vérifiés auprès de l'organisme.
- [ ] Article vérifié dans le guide 8 s'il est réglementé.
- [ ] Stock réel. Coupez la vente en rupture tant que l'arrivage n'est pas certain.
