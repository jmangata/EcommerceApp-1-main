# Guide de test — MVP Clone LeBonCoin

Ce document explique comment lancer le projet et tester les trois profils
d'utilisation : **visiteur** (non connecté), **utilisateur inscrit** et
**administrateur**.

## 1. Prérequis & lancement

```bash
# Dépendances
composer install
npm install

# Configuration
cp .env.example .env        # si .env absent
php artisan key:generate

# Base de données + jeu de données de démonstration
php artisan migrate:fresh --seed

# Lien de stockage (photos d'annonces uploadées)
php artisan storage:link

# Frontend (Inertia + React)
npm run dev                 # développement
# ou : npm run build        # production

# Serveur
php artisan serve
```

Application : http://localhost:8000

> **Déploiement Laravel Cloud** : le disque local étant éphémère, configurer
> un stockage objet (S3) pour `FILESYSTEM_DISK` en production afin de conserver
> les photos d'annonces uploadées. En local/démo, le disque `public` suffit.

## 2. Comptes de test (créés par le seeder)

| Profil | Email | Mot de passe | Accès |
| --- | --- | --- | --- |
| **Administrateur** | `admin@leboncoin.test` | `password` | Site + panneau d'administration `/admin` |
| **Utilisateur lambda** | `user@leboncoin.test` | `password` | Site + dépôt / gestion de ses annonces |

Le seeder crée aussi 6 catégories et 8 annonces d'exemple (avec photos)
réparties entre les deux comptes.

## 3. Parcours VISITEUR (non connecté)

Objectif : vérifier ce qui est accessible **sans compte**.

1. Ouvrir http://localhost:8000 → la page d'accueil affiche les dernières
   annonces et les catégories.
2. Cliquer sur **Annonces** → liste paginée.
3. Tester la **recherche** (barre de recherche) et le **filtre par catégorie**
   ainsi que le **tri** (récentes / prix croissant / prix décroissant).
4. Ouvrir une annonce → page de détail (galerie photos, description, vendeur).
5. Vérifier la **distinction visiteur** :
   - La barre de navigation propose **Connexion** / **Inscription** (pas de
     « Déposer une annonce » ni « Mes annonces »).
   - Sur une annonce, le bouton invite à **se connecter** pour contacter le
     vendeur.
   - Accéder manuellement à `/annonces/deposer`, `/mes-annonces`, `/cart`
     redirige vers la page de **connexion**.

## 4. Parcours UTILISATEUR INSCRIT

Objectif : cycle de vie complet d'une annonce par son propriétaire.

1. **Inscription** : `/register` (ou se connecter avec `user@leboncoin.test`).
2. Après connexion, la navigation affiche **+ Déposer une annonce**,
   **Mes annonces**, **Panier** et le **profil**.
3. **Déposer une annonce** (`/annonces/deposer`) :
   - Remplir titre, catégorie, prix, description, ajouter 1 à 8 photos.
   - Publier → redirection vers l'annonce créée.
4. **Mes annonces** (`/mes-annonces`) : l'annonce apparaît avec son **statut**.
5. **Modifier** une annonce : changer le prix / le statut, supprimer une photo
   existante, ajouter une nouvelle photo.
6. **Supprimer** une annonce → confirmation puis disparition de la liste.
7. **Contrôle d'accès** : essayer de modifier l'annonce d'un autre utilisateur
   via son URL `/annonces/{slug}/modifier` → **403** (interdit).
8. **Panier / commande** (fonctionnalité e-commerce conservée) : ajouter au
   panier depuis une annonce, ouvrir `/cart`, passer au `/checkout`.
9. **Profil** (`/profile`) : modifier nom/email, changer le mot de passe,
   supprimer le compte.

## 5. Parcours ADMINISTRATEUR

Objectif : modération et gestion via le panneau Filament.

1. Se connecter avec `admin@leboncoin.test` / `password`.
2. Ouvrir le panneau d'administration : http://localhost:8000/admin
   (le lien **Admin** apparaît dans la navigation pour les administrateurs).
3. **Catégories** (`/admin/categories`) : créer, modifier, supprimer.
4. **Annonces / Produits** (`/admin/products`) : consulter toutes les annonces,
   modifier le **statut** (en attente / active / vendue / refusée), l'activation.
5. **Commandes** (`/admin/orders`) : suivi des commandes.
6. **Droits étendus** : en tant qu'admin, on peut modifier / supprimer
   **n'importe quelle** annonce (la policy autorise l'admin), contrairement à un
   utilisateur lambda limité à ses propres annonces.

## 6. Récapitulatif des règles d'accès

| Action | Visiteur | Inscrit | Admin |
| --- | :---: | :---: | :---: |
| Consulter / rechercher les annonces | ✅ | ✅ | ✅ |
| Voir le détail d'une annonce | ✅ | ✅ | ✅ |
| Déposer une annonce | ❌ | ✅ | ✅ |
| Modifier / supprimer **sa** annonce | ❌ | ✅ | ✅ |
| Modifier / supprimer **toute** annonce | ❌ | ❌ | ✅ |
| Panneau d'administration `/admin` | ❌ | ❌ | ✅ |
