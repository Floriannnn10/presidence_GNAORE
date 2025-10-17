# Configuration EmailJS - Résolution de l'erreur d'envoi d'email

## Problème identifié
L'erreur "Erreur lors de l'envoi de l'email" se produit car EmailJS n'est pas correctement configuré avec de vrais identifiants.

## Solution

### 1. Créer un compte EmailJS
1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Créez un compte gratuit
3. Vérifiez votre email

### 2. Configurer un service email
1. Dans le dashboard EmailJS, allez dans "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez votre fournisseur email (Gmail, Outlook, etc.)
4. Suivez les instructions pour connecter votre compte
5. Notez le **Service ID** généré

### 3. Créer un template d'email
1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. Utilisez ce template :

```
Sujet: Nouvelle suggestion de {{from_name}}

De: {{from_name}} ({{from_email}})
Catégorie: {{category}}
Type: {{type}}
Anonyme: {{anonymous}}

Message:
{{message}}

---
Envoyé depuis le site de campagne GNAORE
```

4. Sauvegardez et notez le **Template ID**

### 4. Obtenir la clé publique
1. Allez dans "Account" > "General"
2. Copiez votre **Public Key**

### 5. Mettre à jour la configuration
1. Ouvrez le fichier `src/config.js`
2. Remplacez les valeurs par vos vrais identifiants :

```javascript
export const EMAILJS_CONFIG = {
    serviceId: 'votre_service_id_ici',
    templateId: 'votre_template_id_ici', 
    publicKey: 'votre_public_key_ici',
    toEmail: 'gnaore.presidence@college.edu'
};
```

### 6. Tester la configuration
1. Rechargez votre site
2. Essayez d'envoyer un email
3. Vérifiez la console du navigateur pour les logs

## Messages d'erreur améliorés

Le code a été mis à jour pour afficher des messages d'erreur plus spécifiques :
- "EmailJS n'est pas configuré" si les identifiants sont incorrects
- "Problème de connexion internet" si EmailJS ne peut pas se charger
- "Template d'email non trouvé" si le template ID est incorrect
- "Service email non disponible" si le service ID est incorrect

## Alternative : Utilisation de Firebase uniquement

Si vous préférez ne pas utiliser EmailJS, le système sauvegarde automatiquement les suggestions dans Firebase même en cas d'erreur d'email. Les utilisateurs verront le message "Suggestion sauvegardée dans la base de données".

## Support

Si vous rencontrez encore des problèmes :
1. Vérifiez la console du navigateur (F12)
2. Assurez-vous que vos identifiants EmailJS sont corrects
3. Vérifiez que votre compte EmailJS est actif
4. Testez avec un autre navigateur
