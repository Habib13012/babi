# 4. Guide Google Merchant Center

Aucun thème ne garantit l'acceptation : Google juge aussi votre société, vos produits, vos prix et vos pages légales.

## Ce que le thème fournit

- Données `Product` avec `Offer` par variante : prix, devise, disponibilité, référence, code-barres et marque **uniquement s'ils existent**.
- Prix, stock et bouton d'achat présents dans le HTML, sans JavaScript.
- URL canoniques, fil d'Ariane, données de l'entreprise.
- Livraison et retours, à activer dans *Paramètres du thème → Google et données structurées*. **Désactivés au départ** : ne les activez qu'avec vos vrais tarifs et délais.
- Un article en « vente restreinte » n'émet pas d'offre.

## Avant de connecter

- [ ] Domaine à votre nom, mot de passe de la boutique retiré.
- [ ] Mentions légales, CGV, livraison, retours, contact complets et accessibles depuis le pied de page.
- [ ] Au moins deux moyens de contact réels ; adresse identique à celle du registre.
- [ ] Commande possible du début à la fin, sans surcoût caché.
- [ ] Aucun texte « À compléter » ni produit d'exemple visible.

## Connexion

1. Installez **Google & YouTube**, l'application officielle de Shopify.
2. Connectez le compte Google de la société, puis Merchant Center.
3. Vérifiez le domaine, le pays (France), la langue (français), la devise (euro).
4. Renseignez livraison et retours dans Merchant Center, **identiques au site**.
5. Choisissez les produits publiés sur le canal. **Excluez tout article restreint** : dans la fiche, décochez le canal Google & YouTube.

Le flux part des données réelles de Shopify. N'ajoutez pas de second flux par une autre application.

## Attributs des vêtements

Pour l'habillement, Google demande la couleur, le genre et la tranche d'âge, plus la taille pour vêtements et chaussures ([aide Google](https://support.google.com/merchants/answer/14916941)). Dans Shopify :

- choisissez la **catégorie de produit** précise (par ex. *Vêtements → Pantalons*) ;
- nommez les options « Couleur » et « Taille » ;
- renseignez genre et tranche d'âge (adulte) dans les champs de catégorie ou dans l'application ;
- les variantes sont regroupées automatiquement par Shopify.

## GTIN

- Le fabricant a un code-barres officiel : saisissez-le.
- Il n'en a pas : laissez vide et indiquez à Google que le produit n'a pas d'identifiant. Demandez toujours une preuve au fournisseur, car des codes copiés circulent.
- À votre propre marque : vous pouvez obtenir des codes auprès de GS1 France.

## Refus fréquents

| Motif | À vérifier |
|---|---|
| Présentation trompeuse | identité, contact, promesses, avis, délais réels |
| Prix ou stock différents | attendez la synchronisation, puis comparez fiche et flux |
| Produits dangereux ou armes | aérosols, matraques, menottes, couteaux : règles propres à Google, même si la vente est légale |
| Image | texte, filigrane ou logo sur la photo |
| Livraison manquante | tarifs dans Merchant Center |
