# Présentation Présidentielle Junior - GNAORE

Site web de présentation pour l'élection présidentielle du collège Saint-Viateur d'Abidjan, développé avec HTML, Tailwind CSS et Firebase.

## 🚀 Fonctionnalités

- **Page d'accueil moderne** avec design élégant et professionnel
- **Section hero** avec photo du candidat, slogan et appel à l'action
- **Programme détaillé** avec les propositions concrètes
- **Présentation de l'équipe** qui accompagne la candidature
- **Galerie photos** des événements de campagne
- **Boîte à suggestions** pour recueillir les avis des étudiants
- **Formulaire de contact** pour les questions et demandes
- **Tableau de bord administrateur** pour gérer les suggestions
- **Design responsive** adapté à tous les appareils
- **Intégration Firebase** pour la gestion des données et l'authentification

## 🛠️ Technologies utilisées

- **HTML5** - Structure de la page
- **Tailwind CSS** - Framework CSS pour le styling
- **Firebase** - Backend pour la gestion des données
- **Vite** - Outil de développement rapide
- **JavaScript ES6+** - Interactivité et logique métier

## 📦 Installation

1. **Cloner le projet** (si depuis un repository) ou utiliser les fichiers fournis

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Configurer Firebase** :
   - Créer un projet sur [Firebase Console](https://console.firebase.google.com/)
   - Récupérer les clés de configuration
   - Modifier le fichier `src/firebase.js` avec vos clés

4. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

5. **Ouvrir dans le navigateur** :
   - Le serveur se lance automatiquement sur `http://localhost:3000`

## 🔧 Configuration Firebase

Pour activer les fonctionnalités backend, vous devez :

1. **Créer un projet Firebase**
   - Allez sur [Firebase Console](https://console.firebase.google.com/)
   - Créez un nouveau projet ou sélectionnez un projet existant

2. **Activer les services nécessaires**
   - **Firestore Database** : pour stocker les suggestions et contacts
   - **Authentication** : pour l'accès administrateur
   - **Hosting** (optionnel) : pour déployer le site

3. **Configurer les règles de sécurité**
   - Utilisez les règles fournies dans `FIREBASE_RULES.md`
   - Pour le développement, vous pouvez utiliser des règles permissives temporairement

4. **Récupérer les clés de configuration**
   - Allez dans "Paramètres du projet" > "Vos applications"
   - Ajoutez une application Web
   - Copiez les valeurs de configuration

5. **Configurer les variables d'environnement**
   - Créez un fichier `.env` à la racine du projet
   - Ajoutez vos clés Firebase :
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

6. **Créer un compte administrateur**
   - Activez l'authentification par email/mot de passe
   - Créez un utilisateur administrateur
   - Configurez les Custom Claims pour les droits administrateur

## 📱 Fonctionnalités détaillées

### Page d'accueil
- Logo du collège Saint-Viateur en haut à gauche
- Navigation avec 6 sections principales (Accueil, Programme, Équipe, Galerie, Suggestions, Contact)
- Photo du candidat avec slogan "GNAORE Pour la PRÉSIDENCE"
- Bouton principal "Découvrez mon programme"
- Trois sections d'action en bas de page

### Boîte à Suggestions
- **Formulaire complet** pour recueillir les avis des étudiants
- **Catégories libres** : Les utilisateurs définissent eux-mêmes leur catégorie
- **Types de retours** : Suggestions, Avis, Problèmes, Félicitations
- **Option anonyme** pour encourager la participation
- **Sauvegarde Firebase** avec horodatage automatique

### Tableau de Bord Administrateur
- **Authentification sécurisée** avec Firebase Auth
- **Visualisation des suggestions** avec filtres et tri
- **Actions administrateur** : marquer comme lu, supprimer, ajouter des notes
- **Statistiques** : nombre total, en attente, traitées
- **Interface intuitive** avec design moderne

### Modals interactifs
- **Modal bénévoles** : Formulaire pour rejoindre l'équipe
- **Modal programme** : Affichage détaillé du programme politique
- **Modal soutien** : Options de soutien (financier, moral, idées)
- **Modal navigation** : Informations sur chaque section

### Design
- **Couleurs** : Bleu patriotique (#1e3a8a), Rouge (#dc2626), Blanc
- **Typographie** : Georgia pour les titres, Inter pour le texte
- **Responsive** : Adapté mobile, tablette et desktop
- **Animations** : Transitions fluides et effets hover

## 🚀 Déploiement

### Build de production
```bash
npm run build
```

### Prévisualisation
```bash
npm run preview
```

### Déploiement sur Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📝 Personnalisation

### Changer la photo du candidat
Remplacer l'URL dans `index.html` ligne 89 :
```html
<img src="VOTRE_PHOTO_ICI" alt="Photo du candidat">
```

### Modifier le nom et slogan
Éditer les lignes 95-106 dans `index.html`

### Ajouter des fonctionnalités
- Modifier `src/main.js` pour l'interactivité
- Étendre `src/firebase.js` pour les données
- Personnaliser `src/style.css` pour le styling

## 🤝 Contribution

Ce projet est développé pour une élection présidentielle scolaire. Pour toute suggestion ou amélioration, n'hésitez pas à proposer des modifications.

## 📄 Licence

Ce projet est développé à des fins éducatives et de campagne politique scolaire.
