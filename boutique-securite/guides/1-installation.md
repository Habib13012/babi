# 1. Guide d'installation

## Importer le thème

1. Admin Shopify → **Boutique en ligne → Thèmes → Ajouter un thème → Importer un fichier ZIP**.
2. Choisissez `theme-securite-premium.zip`, sans le décompresser.
3. Le thème arrive **non publié**. Cliquez sur **Personnaliser** pour le voir. Ne le publiez qu'après la liste de contrôle en bas de page.

## Mettre la boutique en français

**Paramètres → Langues** : le français doit être la langue par défaut. Sinon, les boutons s'affichent en anglais. **Paramètres → Taxes** : cochez l'inclusion des taxes dans les prix pour afficher « TTC ».

## Créer les pages

Dans **Boutique en ligne → Pages**, créez chaque page, vérifiez son **identifiant d'URL** (bas de page, « Référencement »), puis choisissez le **modèle de thème**. Le contenu vient du modèle : laissez le texte vide.

| Titre | Identifiant d'URL | Modèle |
|---|---|---|
| Contact | `contact` | contact |
| À propos | `a-propos` | a-propos |
| Questions fréquentes | `faq` | faq |
| Demande de devis | `devis` | devis |
| Espace professionnel | `espace-professionnel` | espace-professionnel |
| Personnalisation | `personnalisation` | personnalisation |
| Guide des tailles | `guide-des-tailles` | guide-tailles |
| Livraison | `livraison` | livraison |
| Retours et remboursements | `retours` | retours |
| Garanties légales | `garanties` | garanties |
| Mentions légales | `mentions-legales` | mentions-legales |
| Conditions générales de vente | `cgv` | cgv |
| Politique de confidentialité | `confidentialite` | confidentialite |
| Politique de cookies | `cookies` | cookies |
| Se rétracter d'un achat | `retractation` | retractation |

Les modèles ne sont proposés que lorsque le thème est publié. Avant publication, utilisez le menu des modèles dans l'éditeur du thème pour prévisualiser.

> Raccourci : l'application gratuite **Shopify GraphiQL App** permet d'exécuter `modeles/pages.graphql`, `modeles/champs-meta.graphql` et `modeles/collections.graphql` et de tout créer d'un coup.

## Créer les collections

Collections **automatiques**, condition « balise du produit est égale à » :

| Titre | Identifiant d'URL | Balise(s) |
|---|---|---|
| Vêtements professionnels | `vetements-professionnels` | polos, pantalons ou vestes |
| Polos et tee-shirts | `polos-tee-shirts` | polos |
| Pantalons | `pantalons` | pantalons |
| Vestes et parkas | `vestes-parkas` | vestes |
| Chaussures et rangers | `chaussures-rangers` | chaussures |
| Accessoires | `accessoires` | accessoires |
| Équipements de surveillance | `equipements-surveillance` | surveillance |
| Agents cynophiles | `agents-cynophiles` | cynophile |
| Sociétés de gardiennage | `societes-gardiennage` | gardiennage |
| Packs professionnels | `packs-professionnels` | packs |
| Meilleures ventes | `meilleures-ventes` | meilleures-ventes, tri « Meilleures ventes » |
| Nouveautés | `nouveautes` | nouveautes, tri « Date, plus récent » |
| Produits populaires | `produits-populaires` | populaire |

N'intitulez une collection « Meilleures ventes » qu'une fois de vraies ventes réalisées. En attendant, masquez l'onglet dans l'éditeur.

## Créer les menus

**Contenu → Menus.** Menu principal (`main-menu`) :

- Vêtements : Polos et tee-shirts, Pantalons, Vestes et parkas
- Chaussures
- Équipement : Accessoires, Surveillance, Agents cynophiles, Packs professionnels
- Personnalisation
- Professionnels
- Conseils (le blog)

Menu `footer` : FAQ, Livraison, Retours, Guide des tailles, Contact. Les liens légaux du pied de page s'affichent seuls dès que les pages existent.

## Activer les services Shopify

- **Filtres** : installez l'application gratuite *Search & Discovery*, ajoutez les filtres Taille, Couleur, Prix, Disponibilité. Elle sert aussi à choisir les produits « Souvent pris avec ».
- **Cookies** : Paramètres → Confidentialité des clients → bannière de cookies, région Europe. Le lien « Gérer mes cookies » du pied de page rouvre la bannière. Testez qu'aucune mesure ne part avant l'accord.
- **Comptes clients** : Paramètres → Comptes clients. Le thème utilise les comptes actuels de Shopify (code par e-mail).
- **Livraison** : Paramètres → Expédition. Les mêmes tarifs doivent figurer sur la page Livraison.
- **Formulaires** : les messages arrivent à l'adresse d'expéditeur de la boutique. Envoyez-vous un essai de chaque formulaire.

## Rétractation en ligne

Depuis le 19 juin 2026, une fonction de rétractation en ligne est obligatoire pour les ventes aux consommateurs. Le thème fournit le lien permanent « Renoncer au contrat ici » et un formulaire en deux étapes.

**Le formulaire seul ne suffit pas** : la loi demande un accusé de réception sur support durable, avec le contenu et l'heure. Un formulaire de contact Shopify n'en envoie pas automatiquement au client. Trois possibilités :

1. régler les retours et annulations en libre-service de Shopify ([aide Shopify](https://help.shopify.com/en/manual/compliance/legal/eu-right-of-withdrawal)) ;
2. ajouter une application spécialisée, puis pointer le lien vers elle ;
3. répondre vous-même sans délai à chaque demande, ce qui tient seulement pour un petit volume.

Faites valider votre choix par un juriste.

## Espace professionnel et prix par société

Shopify B2B (sociétés, conditions de paiement, catalogues de prix, paliers) est proposé sur les offres Basic, Grow et Advanced avec un nombre limité de catalogues ; davantage de possibilités sur Plus ([détail par offre](https://help.shopify.com/en/manual/b2b/getting-started/plan-features)).

1. Un professionnel remplit la demande de devis et coche « Ouverture d'un compte professionnel ».
2. Vous vérifiez, puis créez la société dans **Clients → Entreprises**.
3. Vous lui affectez un catalogue. Une fois connecté, il voit ses prix : le thème affiche les paliers et respecte les quantités minimales.

## Liste de contrôle avant publication

- [ ] Paramètres du thème → **Entreprise et mentions légales** : tous les champs remplis.
- [ ] Plus aucun texte surligné en jaune « À compléter » sur les pages légales, livraison, retours, espace professionnel.
- [ ] CGV, confidentialité et retours relus par un juriste, puis copiés dans **Paramètres → Politiques**.
- [ ] Promesses de l'accueil vérifiées (voir guide 2, « Textes à confirmer »).
- [ ] Produits d'exemple supprimés, photos provisoires remplacées.
- [ ] Commande d'essai complète : ajout, paiement test, e-mail, remboursement.
- [ ] Les quatre formulaires testés : contact, devis, newsletter, rétractation.
- [ ] Site vérifié sur votre propre téléphone.
