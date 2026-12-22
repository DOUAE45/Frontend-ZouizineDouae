# Frontend — Gestion des produits

TP DevOps · EMSI · Douae Zouizine · Professeur Mohamed Kouissi

Angular 22.3 avec SSR, Node 26, Express et Vitest. L'interface CRUD utilise /api/products. Le serveur Express relaie les requêtes vers BACKEND_URL (par défaut http://localhost:8081). Le rendu SSR utilise le même backend, configuré côté serveur. Aucun secret n'est nécessaire dans le navigateur.

## Exécution PowerShell

    npm.cmd ci
    npm.cmd test -- --watch=false
    npm.cmd run build
    $env:BACKEND_URL = 'http://localhost:8081'
    $env:PORT = '4200'
    npm.cmd run serve:ssr:gestion-produits

Ouvrir http://localhost:4200. Le backend doit être démarré.

## Docker et Jenkins

    docker build -t douaeee/frontend:local-tp-1 .

Le Dockerfile exécute les tests puis génère dist/gestion-produits (browser et server). Jenkins archive ce dossier, le rapport JUnit et image-ref.txt. L'image finale est identifiée par BUILD_NUMBER-GIT_COMMIT. PUBLISH est désactivé par défaut. En cas d'autorisation, Jenkins utilise dockerhub-creds pour publier uniquement l'image versionnée.

## Git

Créer le dépôt GitHub Frontend-ZouizineDouae puis suivre les commandes dans PUBLICATION.md à la racine du TP.
