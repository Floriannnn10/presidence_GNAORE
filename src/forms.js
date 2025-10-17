// Gestion des formulaires avec Firebase
import { firebaseUtils, whatsappUtils } from './firebase.js';

// Fonction utilitaire pour afficher les messages
function showMessage(message, type = 'success') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification-message');
    existingNotifications.forEach(notif => notif.remove());
    
    // Créer un élément de notification
    const notification = document.createElement('div');
    notification.className = `notification-message fixed top-4 right-4 p-6 rounded-xl shadow-xl z-50 max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    
    // Ajouter une icône selon le type
    const icon = type === 'success' ? '✅' : '❌';
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <span class="text-2xl">${icon}</span>
            <span class="font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'transform 0.3s ease-in-out';
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Supprimer après 4 secondes avec animation
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Fonction pour afficher le message de succès avec lien WhatsApp
function showSuccessWithLink(whatsappLink, suggestionData) {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification-message');
    existingNotifications.forEach(notif => notif.remove());
    
    // Créer le message de succès avec bouton WhatsApp
    const notification = document.createElement('div');
    notification.className = 'notification-message fixed top-4 right-4 p-6 rounded-xl shadow-xl z-50 max-w-sm bg-green-500 text-white';
    
    notification.innerHTML = `
        <div class="space-y-4">
            <div class="flex items-center space-x-3">
                <span class="text-2xl">✅</span>
                <span class="font-medium">Votre message a été validé avec succès !</span>
            </div>
            
            <div class="bg-green-600 p-3 rounded-lg">
                <p class="text-sm mb-3">📱 Cliquez pour envoyer sur WhatsApp :</p>
                <button onclick="window.open('${whatsappLink}', '_blank')" 
                        class="w-full bg-white text-green-600 py-2 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    <span>Envoyer sur WhatsApp</span>
                </button>
            </div>
            
            <div class="text-xs text-green-100">
                <p><strong>Résumé :</strong></p>
                <p>👤 ${suggestionData.nom}</p>
                <p>🏷️ ${suggestionData.category}</p>
                <p>📝 ${suggestionData.type}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'transform 0.3s ease-in-out';
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Supprimer après 10 secondes (plus long car il y a un bouton)
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 10000);
}

// Fonction supprimée - Formulaire de contact retiré

// Gestionnaire pour le formulaire de suggestions (MODIFIÉ - WhatsApp)
export function initSuggestionBox() {
    const suggestionForm = document.getElementById('suggestionForm');
    
    if (!suggestionForm) return;
    
    suggestionForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(suggestionForm);
        const suggestionData = {
            nom: formData.get('nom'),
            email: formData.get('email'),
            category: formData.get('category'),
            type: formData.get('type'),
            message: formData.get('message'),
            personalMessage: formData.get('personalMessage') || '',
            anonymous: formData.get('anonymous') === 'on'
        };
        
        // Validation complète
        if (!suggestionData.nom || !suggestionData.email || !suggestionData.category || !suggestionData.message) {
            showMessage('❌ Veuillez remplir tous les champs obligatoires', 'error');
            return;
        }
        
        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(suggestionData.email)) {
            showMessage('❌ Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        // Validation de la longueur du message
        if (suggestionData.message.length < 10) {
            showMessage('❌ Votre suggestion doit contenir au moins 10 caractères', 'error');
            return;
        }
        
        // Si anonyme, masquer le nom et l'email
        if (suggestionData.anonymous) {
            suggestionData.nom = 'Anonyme';
            suggestionData.email = 'anonyme@example.com';
        }
        
        // Générer le lien WhatsApp sans l'ouvrir automatiquement
        try {
            const whatsappLink = whatsappUtils.createWhatsAppLink(suggestionData);
            
            // Afficher le message de succès avec le lien
            showSuccessWithLink(whatsappLink, suggestionData);
            
            // Réinitialiser le formulaire
            suggestionForm.reset();
            
            // Désactiver temporairement le bouton
            const submitButton = suggestionForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="flex items-center justify-center space-x-2"><span>✅ Prêt !</span></span>';
            
            // Réactiver après 2 secondes
            setTimeout(() => {
                submitButton.disabled = false;
                submitButton.innerHTML = originalText;
            }, 2000);
            
        } catch (error) {
            console.error('Erreur:', error);
            showMessage('❌ Erreur lors de la génération du message', 'error');
        }
    });
}

// Fonction supprimée - Sauvegarde des contacts retirée

// Initialiser tous les formulaires
export function initForms() {
    // initContactForm(); // Fonction supprimée
    initSuggestionBox();
}