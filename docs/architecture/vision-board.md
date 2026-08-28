# Vision Board App — conception fonctionnelle

Cette page regroupe les supports de conception fonctionnelle transmis avec le
cahier des charges : cas d'utilisation, MCD, wireframe et parcours utilisateur.
Les images sont versionnées dans le dépôt afin de rester accessibles
indépendamment des documents bureautiques d'origine.

## Diagramme de cas d'utilisation

Le diagramme distingue trois rôles :

- **Visiteur** : s'inscrire ou se connecter ;
- **Utilisateur authentifié** : gérer son profil, ses objectifs et leurs
  micro-étapes, consulter sa progression, son vision board, son tableau de bord
  et ses badges ;
- **Système** : envoyer les rappels programmés et attribuer les badges.

Les services externes sont représentés comme des dépendances incluses pour le
choix d'image, les suggestions d'étapes et l'envoi d'e-mails.

![Diagramme de cas d'utilisation](vision-board/cas-utilisation.png)

## Modèle conceptuel de données (MCD)

Le MCD présente les principales entités métier et leurs relations :
utilisateurs, catégories, objectifs, étapes, rappels, badges et attribution
des badges.

![Modèle conceptuel de données](vision-board/mcd.png)

## Wireframe

Le wireframe présente les écrans de référence du produit : connexion, vision
board, détail d'un objectif, création d'un objectif et tableau de bord.

![Wireframe de l'application](vision-board/wireframe.png)

## Parcours utilisateur

Le parcours nominal part de l'inscription ou de la connexion, puis guide
l'utilisateur vers la consultation du vision board, la création d'un objectif,
l'ajout de micro-étapes, le suivi de progression, la consultation du tableau
de bord, les rappels et le déblocage de badges.

![Parcours utilisateur](vision-board/parcours-utilisateur.png)

## Correspondance avec le cahier des charges

| Support | Fonctionnalités couvertes |
| --- | --- |
| Cas d'utilisation | Authentification, profil, objectifs, micro-étapes, progression, badges, rappels, images et suggestions IA |
| MCD | Persistance des utilisateurs, objectifs, étapes, rappels et gamification |
| Wireframe | Écrans et composants principaux de l'interface |
| Parcours utilisateur | Enchaînement fonctionnel du premier accès au suivi quotidien |
