# 2. Guide de personnalisation

Tout se règle dans **Boutique en ligne → Thèmes → Personnaliser**.

## Réglages généraux (icône roue dentée)

| Groupe | Ce qu'il change |
|---|---|
| Marque | logo, favicon, image de partage |
| Couleurs | noir, marine, anthracite, accent jaune, promotions |
| Typographie | polices et tailles |
| Mise en page | largeur du site, arrondi des angles |
| Animations | activation, amplitude, titres, parallaxe, défilement fluide, zoom des photos |
| Fiches et cartes produits | deuxième photo au survol, ajout rapide, durée du badge « Nouveau », format des photos |
| Panier | seuil de livraison offerte, note, suggestions, lien vers le devis |
| Entreprise et mentions légales | informations reprises sur toutes les pages légales |
| Google et données structurées | livraison et retours lisibles par Google |
| Réseaux sociaux | liens du pied de page |

Le noir et le jaune sont choisis pour rester lisibles ensemble. Si vous changez l'accent, vérifiez que le texte des boutons reste bien contrasté.

## Sections

Cliquez sur une section pour changer textes, photos, couleur de fond, espacements et animation. **Ajouter une section** propose notamment : hero, présentation, catégories, sélection de produits, aperçu du marquage, texte et image, commandes en gros, avantages, produit phare, avis, newsletter, articles, FAQ, tableau des tailles, animation Lottie.

- **Photo d'accueil** : 2400 × 1500 px, sujet à droite, zone sombre à gauche pour le titre. Le reflet qui passe sur le marquage à l'arrivée est propre à la photo fournie : il disparaît avec la vôtre.
- **Lampe éclatée** (accueil) : la lampe s'ouvre pièce par pièce au défilement, puis l'équipement se pose autour. Textes, noms des pièces, photos détourées et liens se règlent dans la section. La lampe et la radio sont des images de synthèse, les rangers et le tee-shirt des photos libres retouchées : gardez la mention « Images d'illustration » tant que ce ne sont pas vos articles. Pour retirer l'effet, masquez la section.
- **Ronde de nuit** (accueil) : le visiteur avance dans un site industriel en faisant défiler la page, de 22 h au lever du jour. Quatre étapes au plus : heure, titre, texte et lien se règlent dans la section. Le décor est une suite de 100 images de synthèse (`assets/ronde-000.webp` à `ronde-099.webp`), chargées seulement à l'approche de la section ; il n'est pas modifiable depuis l'éditeur. En économie de données ou en mouvement réduit, une seule image fixe s'affiche avec les quatre étapes. Pour retirer l'effet, masquez la section.
- **En-tête des pages** : dans « Contenu de page », ajoutez une photo ou choisissez un visuel provisoire. Sans photo, le bandeau reste compact.
- **En-tête des rayons** : l'image de la collection s'affiche à droite du titre. Sans image, un visuel provisoire apparaît pour les rayons reconnus.
- **Tous les rayons** : une collection avec image devient une grande tuile ; les autres sont en liste. Ajoutez une image pour mettre une collection en avant.
- **Guide des tailles** : chaque tableau peut afficher un schéma de mesure (haut, pantalon ou pied).
- **Rétractation** : l'encadré « Après votre demande » reprend la page Retours. Faites relire les deux ensemble.
- **Avis clients** : la section reste vide tant que vous n'avez rien saisi. N'y mettez que des avis réels, avec l'accord de leurs auteurs.
- **Produit phare** : sans choix de votre part, le premier produit en vente libre s'affiche.
- **Animation Lottie** : collez l'adresse d'un fichier `.json` envoyé dans Contenu → Fichiers.

## Textes à confirmer

Ces phrases engagent votre société. Gardez-les si elles sont vraies, sinon modifiez-les :

- « Votre fichier logo est conservé pour les commandes suivantes »
- « Une même personne suit le devis, le marquage et les réassorts »
- « Plusieurs adresses par société » pour la livraison
- « Une fois par mois » pour la newsletter
- « Un bon à tirer montre le logo […] avant toute production »
- « Nous choisissons des vêtements et des équipements pour ce travail-là » et la page À propos

Le tableau des tailles est vide à dessein : demandez à votre fournisseur les mesures réelles, en centimètres.

## Animations

GSAP ne se charge qu'après l'affichage de la page. Un texte n'est masqué que s'il est encore sous l'écran. Si JavaScript est bloqué, ou si le visiteur a demandé moins de mouvement, tout s'affiche simplement. Le défilement fluide n'est actif que sur ordinateur, jamais dans l'éditeur.

Three.js n'est pas utilisé : l'aperçu du marquage remplit ce rôle sans alourdir la page de plusieurs centaines de kilo-octets.

## Modifier le code

- `assets/theme.js` : panier, variantes, filtres, formulaires.
- `assets/animations.js` : animations, avec un nettoyage par section dans l'éditeur.
- `locales/fr.default.json` : libellés des boutons. Aussi modifiables dans **Modifier le contenu du thème par défaut**.
- Dupliquez le thème avant toute modification de code.
