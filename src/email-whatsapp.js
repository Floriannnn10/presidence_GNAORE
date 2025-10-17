// Gestion de l'envoi par email et WhatsApp
import { firebaseUtils } from './firebase.js';
import { EMAILJS_CONFIG, isEmailJSConfigured } from './config.js';

// Numéro WhatsApp (remplacez par le vrai numéro)
const WHATSAPP_NUMBER = '+2250789502311'; // Format international

// Fonction pour initialiser EmailJS
async function initEmailJS() {
    try {
        // Vérifier si EmailJS est déjà chargé
        if (window.emailjs) {
            window.emailjs.init(EMAILJS_CONFIG.publicKey);
            return window.emailjs;
        }

        // Charger EmailJS via script tag (méthode plus fiable)
        console.log('Chargement d\'EmailJS...');
        
        return new Promise((resolve, reject) => {
            // Vérifier si le script existe déjà
            let existingScript = document.querySelector('script[src*="email.min.js"]');
            if (existingScript) {
                if (window.emailjs) {
                    window.emailjs.init(EMAILJS_CONFIG.publicKey);
                    console.log('EmailJS initialisé avec succès (script existant)');
                    resolve(window.emailjs);
                } else {
                    reject(new Error('EmailJS non disponible malgré le script existant'));
                }
                return;
            }

            // Créer et charger le script
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
            script.async = true;
            
            script.onload = () => {
                // Attendre un peu pour que EmailJS soit disponible
                setTimeout(() => {
                    if (window.emailjs) {
                        window.emailjs.init(EMAILJS_CONFIG.publicKey);
                        console.log('EmailJS initialisé avec succès');
                        resolve(window.emailjs);
                    } else {
                        reject(new Error('EmailJS non disponible après chargement du script'));
                    }
                }, 100);
            };
            
            script.onerror = () => {
                reject(new Error('Impossible de charger EmailJS depuis le CDN'));
            };
            
            document.head.appendChild(script);
        });
        
    } catch (error) {
        console.error('Erreur lors du chargement d\'EmailJS:', error);
        return null;
    }
}

// Fonction pour envoyer par email
export async function sendSuggestionByEmail(suggestionData) {
    try {
        // Vérifier si EmailJS est configuré
        if (!isEmailJSConfigured()) {
            throw new Error('EmailJS n\'est pas configuré. Veuillez configurer les identifiants EmailJS.');
        }

        const emailjs = await initEmailJS();
        if (!emailjs) {
            throw new Error('Impossible de charger EmailJS. Vérifiez votre connexion internet.');
        }

        // Préparer les données pour l'email
        const templateParams = {
            from_name: suggestionData.nom,
            from_email: suggestionData.email,
            category: suggestionData.category,
            type: suggestionData.type,
            message: suggestionData.message,
            anonymous: suggestionData.anonymous ? 'Oui' : 'Non',
            to_email: EMAILJS_CONFIG.toEmail, // Email de destination depuis la config
            reply_to: suggestionData.email
        };

        console.log('Tentative d\'envoi d\'email avec les paramètres:', templateParams);
        console.log('Configuration EmailJS utilisée:', {
            serviceId: EMAILJS_CONFIG.serviceId,
            templateId: EMAILJS_CONFIG.templateId,
            publicKey: EMAILJS_CONFIG.publicKey ? 'Configuré' : 'Non configuré'
        });

        // Envoyer l'email
        const result = await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            templateParams
        );

        console.log('Email envoyé avec succès:', result);
        return { success: true, message: 'Email envoyé avec succès !' };

    } catch (error) {
        console.error('Erreur détaillée lors de l\'envoi de l\'email:', error);
        
        // Messages d'erreur plus spécifiques
        let errorMessage = 'Erreur lors de l\'envoi de l\'email';
        
        if (error.message && error.message.includes('EmailJS n\'est pas configuré')) {
            errorMessage = 'EmailJS n\'est pas configuré. Contactez l\'administrateur.';
        } else if (error.message && error.message.includes('connexion internet')) {
            errorMessage = 'Problème de connexion internet. Vérifiez votre réseau.';
        } else if (error.message && error.message.includes('Invalid email')) {
            errorMessage = 'Adresse email invalide. Vérifiez votre email.';
        } else if (error.message && error.message.includes('Template')) {
            errorMessage = 'Template d\'email non trouvé. Vérifiez votre Template ID.';
        } else if (error.message && error.message.includes('Service')) {
            errorMessage = 'Service email non disponible. Vérifiez votre Service ID.';
        } else if (error.text && error.text.includes('template ID not found')) {
            errorMessage = 'Template ID incorrect. Vérifiez votre Template ID dans EmailJS.';
        } else if (error.status === 400) {
            errorMessage = 'Erreur de configuration EmailJS. Vérifiez vos identifiants.';
        }
        
        return { success: false, message: errorMessage, details: error.message };
    }
}

// Fonction pour envoyer par WhatsApp
export function sendSuggestionByWhatsApp(suggestionData) {
    try {
        // Formater le message pour WhatsApp
        const message = formatWhatsAppMessage(suggestionData);
        
        // Encoder le message pour l'URL
        const encodedMessage = encodeURIComponent(message);
        
        // Créer le lien WhatsApp
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
        
        // Ouvrir WhatsApp dans un nouvel onglet
        window.open(whatsappUrl, '_blank');
        
        return { success: true, message: 'Redirection vers WhatsApp...' };

    } catch (error) {
        console.error('Erreur lors de l\'envoi WhatsApp:', error);
        return { success: false, message: 'Erreur lors de l\'ouverture de WhatsApp' };
    }
}

// Fonction pour formater le message WhatsApp
function formatWhatsAppMessage(suggestionData) {
    const typeLabels = {
        'suggestion': '💡 Suggestion',
        'avis': '⭐ Avis',
        'probleme': '⚠️ Problème',
        'felicitation': '👏 Félicitation'
    };

    const typeLabel = typeLabels[suggestionData.type] || suggestionData.type;
    const anonymousText = suggestionData.anonymous ? ' (Anonyme)' : '';

    return `🎓 *NOUVELLE SUGGESTION POUR L'ÉCOLE* 🎓

👤 *De :* ${suggestionData.nom}${anonymousText}
📧 *Email :* ${suggestionData.email}
📂 *Catégorie :* ${suggestionData.category}
🏷️ *Type :* ${typeLabel}

💬 *Message :*
${suggestionData.message}

---
📱 Envoyé depuis le site de campagne GNAORE
🏫 Collège Saint-Viateur d'Abidjan`;
}

// Fonction pour initialiser les boutons d'envoi
export function initEmailWhatsAppButtons() {
    const sendEmailBtn = document.getElementById('sendEmailBtn');
    const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
    const suggestionForm = document.getElementById('suggestionForm');

    if (!sendEmailBtn || !sendWhatsAppBtn || !suggestionForm) return;

    // Gestionnaire pour l'envoi par email
    sendEmailBtn.addEventListener('click', async () => {
        const formData = new FormData(suggestionForm);
        const suggestionData = {
            nom: formData.get('nom'),
            email: formData.get('email'),
            category: formData.get('category'),
            type: formData.get('type'),
            message: formData.get('message'),
            anonymous: formData.get('anonymous') === 'on'
        };

        // Validation
        if (!suggestionData.nom || !suggestionData.email || !suggestionData.category || !suggestionData.message) {
            showMessage('Veuillez remplir tous les champs obligatoires', 'error');
            return;
        }

        // Désactiver le bouton pendant l'envoi
        sendEmailBtn.disabled = true;
        sendEmailBtn.innerHTML = '<span class="flex items-center justify-center space-x-2"><div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div><span>Envoi...</span></span>';

        try {
            // Envoyer l'email via EmailJS
            const result = await sendSuggestionByEmail(suggestionData);
            if (result.success) {
                showMessage('✅ Email envoyé avec succès !', 'success');
                // Sauvegarder aussi dans Firebase
                try {
                    await firebaseUtils.saveSuggestion(suggestionData);
                } catch (saveError) {
                    console.error('Erreur sauvegarde Firebase:', saveError);
                }
            } else {
                showMessage(`❌ ${result.message}`, 'error');
                console.error('Détails de l\'erreur:', result.details);
                
                // Sauvegarder quand même dans Firebase en cas d'erreur email
                try {
                    await firebaseUtils.saveSuggestion(suggestionData);
                    showMessage('💾 Suggestion sauvegardée dans la base de données', 'success');
                } catch (saveError) {
                    console.error('Erreur sauvegarde Firebase:', saveError);
                    showMessage('❌ Erreur lors de la sauvegarde', 'error');
                }
            }
        } catch (error) {
            console.error('Erreur inattendue:', error);
            console.error('Détails complets de l\'erreur:', {
                message: error.message,
                stack: error.stack,
                name: error.name
            });
            showMessage(`❌ Erreur inattendue: ${error.message}`, 'error');
            
            // Sauvegarder quand même dans Firebase
            try {
                await firebaseUtils.saveSuggestion(suggestionData);
                showMessage('💾 Suggestion sauvegardée dans la base de données', 'success');
            } catch (saveError) {
                console.error('Erreur sauvegarde Firebase:', saveError);
                showMessage('❌ Erreur lors de la sauvegarde', 'error');
            }
        } finally {
            // Réactiver le bouton
            sendEmailBtn.disabled = false;
            sendEmailBtn.innerHTML = '<span class="flex items-center justify-center space-x-2"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg><span>Envoyer par Email</span></span>';
        }
    });

    // Gestionnaire pour l'envoi par WhatsApp
    sendWhatsAppBtn.addEventListener('click', () => {
        const formData = new FormData(suggestionForm);
        const suggestionData = {
            nom: formData.get('nom'),
            email: formData.get('email'),
            category: formData.get('category'),
            type: formData.get('type'),
            message: formData.get('message'),
            anonymous: formData.get('anonymous') === 'on'
        };

        // Validation
        if (!suggestionData.nom || !suggestionData.email || !suggestionData.category || !suggestionData.message) {
            showMessage('Veuillez remplir tous les champs obligatoires', 'error');
            return;
        }

        try {
            const result = sendSuggestionByWhatsApp(suggestionData);
            if (result.success) {
                showMessage('Redirection vers WhatsApp...', 'success');
                // Optionnel : sauvegarder aussi dans Firebase
                firebaseUtils.saveSuggestion(suggestionData);
            } else {
                showMessage(result.message, 'error');
            }
        } catch (error) {
            console.error('Erreur:', error);
            showMessage('Erreur lors de l\'ouverture de WhatsApp', 'error');
        }
    });
}

// Fonction utilitaire pour afficher les messages
function showMessage(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}
