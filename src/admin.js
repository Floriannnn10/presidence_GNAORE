// Système d'administration pour les suggestions
import { auth, firebaseUtils } from './firebase.js';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

// Variables globales
let currentUser = null;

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

// Fonction pour ouvrir la modal de connexion admin
function openAdminLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white p-8 rounded-xl max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold mb-6 text-center text-gray-800">Connexion Administrateur</h3>
            <form id="adminLoginForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" id="adminEmail" required 
                           class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                           placeholder="admin@example.com">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                    <input type="password" id="adminPassword" required 
                           class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                           placeholder="••••••••">
                </div>
                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                        Se connecter
                    </button>
                    <button type="button" id="closeLoginModal" 
                            class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
                        Annuler
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Gestionnaires d'événements
    const form = modal.querySelector('#adminLoginForm');
    const closeBtn = modal.querySelector('#closeLoginModal');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;
        
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            currentUser = userCredential.user;
            showMessage('Connexion réussie !');
            modal.remove();
            updateAdminUI();
        } catch (error) {
            console.error('Erreur de connexion:', error);
            showMessage('Erreur de connexion. Vérifiez vos identifiants.', 'error');
        }
    });
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    // Fermer en cliquant à l'extérieur
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Fonction pour ouvrir le tableau de bord admin
function openAdminDashboard() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div class="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 class="text-2xl font-bold text-gray-800">Tableau de Bord Administrateur</h3>
                <div class="flex gap-2">
                    <button id="addTestSuggestion" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm">
                        Ajouter test
                    </button>
                    <button id="refreshSuggestions" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">
                        Actualiser
                    </button>
                    <button id="closeDashboard" class="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg text-sm">
                        Fermer
                    </button>
                </div>
            </div>
            
            <div class="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                <div id="suggestionsList" class="space-y-4">
                    <div class="text-center py-8">
                        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
                        <p class="text-gray-600 mt-2">Chargement des suggestions...</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Gestionnaires d'événements
    const closeBtn = modal.querySelector('#closeDashboard');
    const refreshBtn = modal.querySelector('#refreshSuggestions');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    refreshBtn.addEventListener('click', () => {
        loadSuggestions();
    });
    
    // Fermer en cliquant à l'extérieur
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Charger les suggestions
    loadSuggestions();
}

// Fonction pour charger et afficher les suggestions
async function loadSuggestions() {
    const suggestionsList = document.getElementById('suggestionsList');
    
    if (!suggestionsList) return;
    
    try {
        console.log('Chargement des suggestions...');
        const suggestions = await firebaseUtils.getSuggestions();
        console.log('Suggestions récupérées:', suggestions);
        
        if (suggestions.length === 0) {
            suggestionsList.innerHTML = `
                <div class="text-center py-8">
                    <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <p class="text-gray-600">Aucune suggestion pour le moment.</p>
                </div>
            `;
            return;
        }
        
        // Fonction pour obtenir le label de catégorie
        function getCategoryLabel(category) {
            return category || 'Non spécifiée';
        }
        
        const typeLabels = {
            'suggestion': '💡 Suggestion',
            'avis': '⭐ Avis',
            'probleme': '⚠️ Problème',
            'felicitation': '👏 Félicitation'
        };
        
        suggestionsList.innerHTML = suggestions.map(suggestion => {
            const date = suggestion.createdAt ? 
                new Date(suggestion.createdAt.seconds * 1000).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }) : 'Date inconnue';
            
            return `
                <div class="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h4 class="text-lg font-semibold text-gray-800">${suggestion.nom}</h4>
                            <p class="text-sm text-gray-600">${suggestion.email}</p>
                        </div>
                        <div class="text-right">
                            <div class="text-sm text-gray-500">${date}</div>
                            <div class="flex gap-2 mt-1">
                                <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                    ${getCategoryLabel(suggestion.category)}
                                </span>
                                <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                    ${typeLabels[suggestion.type] || suggestion.type}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white p-4 rounded-lg border">
                        <p class="text-gray-700 leading-relaxed">${suggestion.message}</p>
                    </div>
                    
                    <div class="flex justify-between items-center mt-4">
                        <div class="flex gap-2">
                            <button onclick="markAsRead('${suggestion.id}')" 
                                    class="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg transition-colors">
                                Marquer comme lu
                            </button>
                            <button onclick="deleteSuggestion('${suggestion.id}')" 
                                    class="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors">
                                Supprimer
                            </button>
                        </div>
                        <span class="px-2 py-1 text-xs rounded-full ${
                            suggestion.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }">
                            ${suggestion.status === 'pending' ? 'En attente' : 'Traité'}
                        </span>
                    </div>
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Erreur lors du chargement des suggestions:', error);
        suggestionsList.innerHTML = `
            <div class="text-center py-8">
                <p class="text-red-600">Erreur lors du chargement des suggestions.</p>
            </div>
        `;
    }
}

// Fonction pour mettre à jour l'interface admin
function updateAdminUI() {
    const adminBtn = document.getElementById('adminLoginBtn');
    
    if (currentUser) {
        adminBtn.innerHTML = 'Dashboard';
        adminBtn.onclick = openAdminDashboard;
    } else {
        adminBtn.innerHTML = 'Admin';
        adminBtn.onclick = openAdminLoginModal;
    }
}

// Fonction pour se déconnecter
async function logout() {
    try {
        await signOut(auth);
        currentUser = null;
        updateAdminUI();
        showMessage('Déconnexion réussie');
    } catch (error) {
        console.error('Erreur de déconnexion:', error);
        showMessage('Erreur de déconnexion', 'error');
    }
}

// Initialiser le système admin
export function initAdmin() {
    // Gestionnaire pour le bouton admin
    const adminBtn = document.getElementById('adminLoginBtn');
    if (adminBtn) {
        adminBtn.addEventListener('click', () => {
            if (currentUser) {
                openAdminDashboard();
            } else {
                openAdminLoginModal();
            }
        });
    }
    
    // Écouter les changements d'état d'authentification
    onAuthStateChanged(auth, (user) => {
        currentUser = user;
        updateAdminUI();
    });
    
    // Exposer les fonctions globalement pour les boutons dans le HTML
    window.markAsRead = async (suggestionId) => {
        try {
            const result = await firebaseUtils.markSuggestionAsRead(suggestionId);
            if (result.success) {
                showMessage(result.message);
                loadSuggestions(); // Recharger la liste
            } else {
                showMessage(result.message, 'error');
            }
        } catch (error) {
            console.error('Erreur:', error);
            showMessage('Erreur lors de la mise à jour', 'error');
        }
    };
    
    window.deleteSuggestion = async (suggestionId) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette suggestion ?')) {
            try {
                const result = await firebaseUtils.deleteSuggestion(suggestionId);
                if (result.success) {
                    showMessage(result.message);
                    loadSuggestions(); // Recharger la liste
                } else {
                    showMessage(result.message, 'error');
                }
            } catch (error) {
                console.error('Erreur:', error);
                showMessage('Erreur lors de la suppression', 'error');
            }
        }
    };
}
