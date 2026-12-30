# 9. Rapport de tests

## Réalisés

**Sur Shopify**, dans une boutique de prévisualisation vide créée pour l'occasion :
- import du ZIP accepté, toutes les pages, sections et fichiers présents ;
- affichage contrôlé par capture : accueil, collections, fiche produit, article à vente restreinte (ordinateur) ; accueil, fiche, collection, mentions légales (mobile) ; espace professionnel et liste des collections ;
- prix, promotions, variantes, filtres et champs méta lus depuis de vraies données Shopify ;
- scripts `champs-meta.graphql` et `pages.graphql` exécutés ; `collections.graphql` exécuté pour 7 des 13 collections, sur le même modèle.

**Analyse du code** : Theme Check de Shopify, aucune erreur ni alerte.

**Dans Chromium**, sur un rendu local imitant Shopify avec des données fictives :
- menu, recherche instantanée, onglets, aperçu du marquage ;
- changement de variante, rupture, zoom, barre d'achat ;
- panier : ajout, quantité, erreur de stock, retrait, page panier ;
- filtres, retour du navigateur, ajout rapide ;
- devis prérempli depuis un produit et depuis le panier, rétractation en deux étapes ;
- nettoyage des animations au rechargement d'une section ;
- contenu visible sans GSAP et avec mouvement réduit, page d'accueil affichée sans JavaScript ;
- aucun débordement horizontal sur 21 pages en 320, 390, 820 et 1100 px ;
- accessibilité : axe-core sur 25 pages, aucune anomalie imputable au thème.

**Après la refonte visuelle de toutes les pages**, en local : Theme Check sans erreur ni alerte ; parcours ci-dessus relancés ; aucun débordement sur 21 pages en 320, 390, 820 et 1100 px ; axe-core sur 25 pages, aucune anomalie ; contrastes mesurés sur 10 pages, tous au moins à 4,5:1 (textes posés sur une photo : contrôlés à l'œil) ; réglages des gabarits conformes aux schémas. Cette version n'a **pas** été réimportée sur Shopify : les contrôles « Sur Shopify » ci-dessus portent sur la version précédente.

**Section « Lampe éclatée »**, en local sous Chromium, en 1440 et 390 px : ouverture, noms des pièces, fermeture et arrivée de l'équipement contrôlés à l'image ; fluidité médiane de 60 images par seconde sur ordinateur ; accès au clavier ; version fixe et lisible en mouvement réduit et sans JavaScript.

**Section « Ronde de nuit »**, en local sous Chromium : textes contrôlés en 320, 390, 768 et 1440 px (contraste mesuré sur le décor, au moins 5:1, aucun texte hors écran) ; défilement à 60 images par seconde sur ordinateur ; aucune image chargée en haut de page ; liens au clavier et lien « Passer la ronde » ; version fixe et lisible en mouvement réduit et sans JavaScript. Tous les parcours ci-dessus ont été relancés sans échec.

## Non réalisés

- Paiement réel, e-mails, calcul des taxes et de la livraison.
- Panier, recherche et formulaires **sur Shopify même** : testés en rendu local seulement.
- Éditeur de thème manipulé à la main ; bannière de cookies ; comptes clients ; prix professionnels.
- Safari, Firefox et téléphones physiques.
- Score PageSpeed et Core Web Vitals réels.
- Import du CSV d'exemple.
- Validation par Google (résultats enrichis, Merchant Center).
- Relecture juridique.

Commencez par ces points avant l'ouverture.
