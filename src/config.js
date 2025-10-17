// Configuration EmailJS
// ✅ CONFIGURATION TERMINÉE - EmailJS est maintenant configuré avec les vrais identifiants

export const EMAILJS_CONFIG = {
    // Configuration EmailJS complète
    serviceId: 'service_yhgtr7x',    // ✅ Service ID configuré
    templateId: 'template_vo09z56',  // ✅ Template ID correct
    publicKey: 'S98FDeqAa_3V5vtn_',  // ✅ Public Key configuré
    
    // Email de destination
    toEmail: 'bangageorgesemmanuel10@gmail.com'
};

// Vérifier si EmailJS est configuré avec des vraies valeurs
export function isEmailJSConfigured() {
    const config = EMAILJS_CONFIG;
    // EmailJS est maintenant configuré avec les vrais identifiants
    return config.serviceId === 'service_yhgtr7x' && 
           config.templateId === 'template_vo09z56' && 
           config.publicKey === 'S98FDeqAa_3V5vtn_';
}

// Instructions de configuration
export const EMAILJS_SETUP_INSTRUCTIONS = `
Pour configurer EmailJS :

1. Créez un compte sur https://www.emailjs.com/
2. Créez un service email (Gmail, Outlook, etc.)
3. Créez un template d'email
4. Obtenez votre clé publique
5. Remplacez les valeurs dans src/config.js :
   - serviceId: votre Service ID
   - templateId: votre Template ID
   - publicKey: votre Public Key

Template d'email suggéré :
- De: {{from_name}} ({{from_email}})
- Catégorie: {{category}}
- Type: {{type}}
- Message: {{message}}
- Anonyme: {{anonymous}}
`;
