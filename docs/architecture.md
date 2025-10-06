# Système de Gestion des Employés - Documentation d'Architecture

## Aperçu du Système
Application web fullstack pour la gestion des employés et départements avec authentification JWT.

## Stack Technologique

### Backend
- **Framework** : Spring Boot 2.7.5
- **Langage** : Java 11
- **Sécurité** : Spring Security + JWT
- **Bases de données** : MySQL (principal) + MongoDB
- **Documentation API** : OpenAPI 3 (Swagger)
- **Outil de build** : Maven

### Frontend
- **Framework** : React 18.3.1
- **UI Library** : Material-UI (MUI)
- **Routing** : React Router
- **Graphiques** : Chart.js + react-chartjs-2
- **Outil de build** : npm

### Infrastructure
- **Containerisation** : Docker + Docker Compose
- **Serveur Web** : Nginx (frontend)
- **Bases de données** : MySQL 8.0 + MongoDB 6.0


## Points de Terminaison API

### Authentification
- `POST /authenticate` - Connexion utilisateur
- `POST /register` - Enregistrement utilisateur
- `GET /verify-username/{username}` - Vérification nom d'utilisateur
- `POST /reset-password` - Réinitialisation mot de passe

### Employés
- `GET /api/employees` - Obtenir tous les employés
- `POST /api/employees` - Créer un employé
- `PUT /api/employees/{id}` - Modifier un employé
- `DELETE /api/employees/{id}` - Supprimer un employé

### Départements
- `GET /api/departments` - Obtenir tous les départements
- `POST /api/departments` - Créer un département
- `PUT /api/departments/{id}` - Modifier un département
- `DELETE /api/departments/{id}` - Supprimer un département

## Schéma de Base de Données

### Tables MySQL
- `employees` - Enregistrements des employés
- `departments` - Enregistrements des départements  
- `users` - Authentification utilisateur

### Collections MongoDB
- Réservé pour extensions futures (logs d'audit, analytics)

## Sécurité
- Authentification basée sur JWT
- Chiffrement des mots de passe avec BCrypt
- Configuration CORS pour le frontend
- Validation des entrées côté frontend et backend

## Déploiement
L'application est conteneurisée avec Docker Compose :
- Déploiement en une commande : `docker-compose up -d`
- Configurations spécifiques à l'environnement
- Persistance des données avec volumes Docker