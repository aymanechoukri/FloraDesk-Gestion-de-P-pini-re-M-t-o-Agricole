# FloraDesk — Gestion de Pépinière & Météo Agricole

FloraDesk est une application web front-end qui permet de gérer l'inventaire d'une pépinière et de consulter les conditions météorologiques d'une ville afin d'obtenir un conseil adapté.

## Fonctionnalités

### Gestion de l'inventaire
- Afficher les plantes depuis un fichier JSON.
- Ajouter, modifier et supprimer une plante.
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier par nom, prix ou quantité.
- Parcourir l'inventaire avec la pagination.
- Identifier les plantes en stock critique (quantité inférieure ou égale à 5).

### Tableau de bord
- Afficher le nombre de références en stock.
- Calculer la quantité totale disponible.
- Calculer la valeur totale du stock.

### Météo agricole
- Rechercher une ville.
- Récupérer ses coordonnées avec l'API de géocodage Open-Meteo.
- Consulter la température, la température ressentie, l'humidité, la vitesse du vent et les conditions météo.
- Afficher un conseil lié aux conditions météo.

### Persistance des données
- Enregistrer les modifications de l'inventaire dans le LocalStorage.
- Mettre en cache les données météo et les coordonnées pendant une courte durée.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript (Vanilla JS, ES Modules, Fetch API, async/await, DOM)
- Tailwind CSS via Browser CDN
- Font Awesome
- LocalStorage
- API Open-Meteo (Geocoding et Forecast)

## Structure du projet

```text
FloraDesk/
├── css/
│   └── styles.css
├── data/
│   └── plants.json
├── public/
│   └── images/
├── src/
│   ├── main.js
│   ├── plants.js
│   ├── storage.js
│   ├── ui.js
│   ├── validation.js
│   └── weather.js
└── index.html
```

## Installation et lancement

Le projet utilise des modules JavaScript et charge les données depuis un fichier JSON. Il doit donc être lancé avec un serveur local, et non en ouvrant directement `index.html` avec le protocole `file://`.

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/aymanechoukri/FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole.git
   ```

2. Entrer dans le dossier :

   ```bash
   cd FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole
   ```

3. Ouvrir le dossier dans Visual Studio Code.
4. Démarrer un serveur local avec l'extension **Live Server**.
5. Ouvrir l'adresse locale fournie par Live Server dans le navigateur.

Aucune installation npm n'est nécessaire pour la version actuelle.

## APIs

FloraDesk utilise les services publics d'Open-Meteo :

- Géocodage : https://open-meteo.com/en/docs/geocoding-api
- Prévisions météo : https://open-meteo.com/en/docs

Une connexion Internet est nécessaire pour charger les données météo et les ressources externes (CDN).

## Données de démonstration

Les plantes initiales sont définies dans `data/plants.json`. Après le premier chargement, les modifications de l'inventaire sont conservées dans le LocalStorage du navigateur.

Pour repartir des données initiales, effacer la clé `plants` du LocalStorage du site puis recharger l'application.

## Auteur

**Aymane Chokri**  
Projet réalisé dans le cadre de la formation YouCode.
