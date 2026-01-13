# Cahier des Charges - Application "Répertoire Contact"

## 1. Présentation du Projet
Le projet consiste en une application mobile de gestion de contacts avancée, permettant non seulement de stocker des informations classiques (nom, téléphone, email), mais surtout de modéliser et visualiser les relations complexes entre les individus (amis, famille, collègues). L'application utilise une base de données orientée graphe pour gérer ces connexions de manière performante.

## 2. Objectifs
- Offrir une alternative enrichie aux répertoires classiques.
- Permettre de comprendre le réseau social de l'utilisateur (qui connaît qui).
- Garder une trace de l'historique des relations (ex: "Ex-collègue").

## 3. Spécifications Fonctionnelles

### 3.1 Gestion des Contacts
- **Création** : Ajouter un nouveau contact avec nom, téléphone, email.
- **Consultation** : Afficher la liste des contacts avec recherche par nom.
- **Modification** : Mettre à jour les informations d'un contact existant.
- **Suppression** : Supprimer un contact et ses relations associées.

### 3.2 Gestion des Relations
- **Ajout de Relation** : Lier deux contacts par un type de relation :
    - *Amis* (FRIEND_OF)
    - *Famille* (FAMILY_OF)
    - *Travail* (WORKS_WITH)
- **Blocage** : Bloquer un contact (BLOCKED).
- **Suppression** : Supprimer une relation active.
- **Historique** : Lors de la suppression d'une relation, celle-ci est archivée automatiquement (ex: *WAS_FRIEND_OF*) pour conserver l'historique.
- **Suppression Définitive** : Possibilité de supprimer définitivement une relation d'historique.

### 3.3 Visualisation et Import
- **Degrés de Séparation** : Calculer et afficher le chemin entre les contacts (implémentation backend).
- **Import Natif** : Importer les contacts depuis le répertoire du téléphone.

## 4. Spécifications Techniques

### 4.1 Architecture
- **Type** : Application Client-Serveur.
- **Frontend** : Application mobile cross-platform.
- **Backend** : API RESTful.

### 4.2 Stack Technique
- **Frontend** :
    - Framework : **React Native** (avec **Expo**).
    - Langage : JavaScript.
    - Navigation : React Navigation.
    - Requêtes HTTP : Axios.

- **Backend** :
    - Environnement : **Node.js**.
    - Framework Web : **Express.js**.
    - Langage : **TypeScript**.
    - Base de Données : **Neo4j** (Graph Database) pour une gestion native des relations.
    - Chauffeur DB : neo4j-driver.

### 4.3 Sécurité
- Validation des données entrantes (Zod).
- Gestion des erreurs centralisée.

## 5. Livrables
- Code source de l'application mobile (`frontend_repertoire`).
- Code source de l'API (`backend_repertoire`).
- Documentation d'installation (`README.md`).
