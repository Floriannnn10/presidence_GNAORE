// Script principal pour l'interactivité de la page
import { initForms } from './forms.js';
import { initEmailWhatsAppButtons } from './email-whatsapp.js';

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les formulaires Firebase
    initForms();
    
    // Initialiser les boutons email et WhatsApp
    initEmailWhatsAppButtons();
    
    // Initialiser la navigation fluide
    initSmoothNavigation();
    
    // Initialiser le menu mobile
    initMobileMenu();
    
    // Animation d'entrée pour les éléments
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec la classe 'animate-on-scroll'
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Gestion des clics sur les sections d'action
    const actionSections = document.querySelectorAll('section > div > div');
    actionSections.forEach(section => {
        section.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            
            if (title.includes('BÉNÉVOLES')) {
                showVolunteerModal();
            } else if (title.includes('QUESTIONS POLITIQUES')) {
                showProgramModal();
            } else if (title.includes('SOUTENEZ-NOUS')) {
                showSupportModal();
            }
        });
    });

    // Gestion du bouton principal
    const mainButton = document.querySelector('.btn-primary');
    if (mainButton) {
        mainButton.addEventListener('click', function() {
            showSupportModal();
        });
    }

    // Navigation gérée par initSmoothNavigation() - code supprimé
});

// Fonction pour afficher le modal des bénévoles
function showVolunteerModal() {
    const modal = createModal(
        'Rejoindre nos bénévoles',
        `
        <div class="space-y-4">
            <p class="text-gray-600">Rejoignez notre équipe de bénévoles et aidez-nous à faire campagne pour un meilleur avenir de notre école!</p>
            <form id="volunteerForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                    <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" name="email" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                    <input type="tel" name="phone" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Message (optionnel)</label>
                    <textarea name="message" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"></textarea>
                </div>
                <button type="submit" class="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors">
                    Rejoindre l'équipe
                </button>
            </form>
        </div>
        `
    );
    
    document.getElementById('volunteerForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Ici vous pourriez utiliser Firebase pour sauvegarder
        console.log('Données bénévole:', data);
        alert('Merci! Nous vous contacterons bientôt.');
        closeModal();
    });
}

// Fonction pour afficher le modal du programme
function showProgramModal() {
    const modal = createModal(
        'Notre Programme Détaillé',
        `
        <div class="space-y-6">
            <div class="bg-blue-50 p-4 rounded-lg">
                <h3 class="font-semibold text-blue-900 mb-2">🎓 Éducation</h3>
                <ul class="text-blue-800 space-y-1">
                    <li>• Amélioration des équipements informatiques</li>
                    <li>• Création d'espaces d'étude supplémentaires</li>
                    <li>• Programme de tutorat entre étudiants</li>
                </ul>
            </div>
            
            <div class="bg-green-50 p-4 rounded-lg">
                <h3 class="font-semibold text-green-900 mb-2">⚖️ Égalité</h3>
                <ul class="text-green-800 space-y-1">
                    <li>• Lutte contre le harcèlement</li>
                    <li>• Promotion de la diversité</li>
                    <li>• Comité d'égalité des chances</li>
                </ul>
            </div>
            
            <div class="bg-purple-50 p-4 rounded-lg">
                <h3 class="font-semibold text-purple-900 mb-2">🏫 Vie Étudiante</h3>
                <ul class="text-purple-800 space-y-1">
                    <li>• Amélioration de la cafétéria</li>
                    <li>• Plus d'activités extra-scolaires</li>
                    <li>• Espaces de détente modernisés</li>
                </ul>
            </div>
            
            <div class="bg-yellow-50 p-4 rounded-lg">
                <h3 class="font-semibold text-yellow-900 mb-2">💡 Innovation</h3>
                <ul class="text-yellow-800 space-y-1">
                    <li>• Club de programmation</li>
                    <li>• Projets technologiques</li>
                    <li>• Partenariats avec les entreprises</li>
                </ul>
            </div>
        </div>
        `
    );
}

// Fonction pour afficher le modal de soutien
function showSupportModal() {
    const modal = createModal(
        'Soutenir la candidature',
        `
        <div class="space-y-4">
            <p class="text-gray-600">Votre soutien est précieux pour notre campagne. Choisissez comment vous souhaitez nous aider:</p>
            
            <div class="space-y-3">
                <button class="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 transition-colors" onclick="showSupportForm('financial')">
                    💰 Soutien financier
                </button>
                <button class="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors" onclick="showSupportForm('moral')">
                    👍 Soutien moral
                </button>
                <button class="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors" onclick="showSupportForm('ideas')">
                    💡 Proposer des idées
                </button>
            </div>
        </div>
        `
    );
}

// Fonction pour afficher les formulaires de soutien
function showSupportForm(type) {
    let formContent = '';
    let title = '';
    
    switch(type) {
        case 'financial':
            title = 'Soutien financier';
            formContent = `
                <div class="space-y-4">
                    <p class="text-gray-600">Aidez-nous financièrement pour notre campagne:</p>
                    <div class="grid grid-cols-2 gap-2">
                        <button class="p-3 border border-gray-300 rounded-md hover:bg-red-50 hover:border-red-500">5€</button>
                        <button class="p-3 border border-gray-300 rounded-md hover:bg-red-50 hover:border-red-500">10€</button>
                        <button class="p-3 border border-gray-300 rounded-md hover:bg-red-50 hover:border-red-500">20€</button>
                        <input type="number" placeholder="Autre montant" class="p-3 border border-gray-300 rounded-md">
                    </div>
                    <button class="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors">
                        Contribuer
                    </button>
                </div>
            `;
            break;
        case 'moral':
            title = 'Soutien moral';
            formContent = `
                <div class="space-y-4">
                    <p class="text-gray-600">Laissez-nous un message d'encouragement:</p>
                    <form id="moralSupportForm">
                        <textarea name="message" rows="4" placeholder="Votre message de soutien..." class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        <button type="submit" class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors mt-3">
                            Envoyer mon soutien
                        </button>
                    </form>
                </div>
            `;
            break;
        case 'ideas':
            title = 'Proposer des idées';
            formContent = `
                <div class="space-y-4">
                    <p class="text-gray-600">Partagez vos idées pour améliorer notre école:</p>
                    <form id="ideasForm">
                        <div class="space-y-3">
                            <input type="text" name="title" placeholder="Titre de votre idée" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                            <textarea name="description" rows="4" placeholder="Description détaillée..." class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
                            <button type="submit" class="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                                Proposer cette idée
                            </button>
                        </div>
                    </form>
                </div>
            `;
            break;
    }
    
    const modal = createModal(title, formContent);
    
    // Gestion des formulaires
    const form = document.getElementById(type + 'Form') || document.getElementById('moralSupportForm') || document.getElementById('ideasForm');
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Ici vous pourriez utiliser Firebase pour sauvegarder
            console.log('Données de soutien:', data);
            alert('Merci pour votre contribution!');
            closeModal();
        });
    }
}

// Fonction supprimée - plus de popups pour la navigation

// Fonction utilitaire pour créer un modal
function createModal(title, content) {
    // Supprimer le modal existant s'il y en a un
    const existingModal = document.getElementById('modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'modal';
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6">
                <div class="flex justify-between items-center mb-4">
                    <h2 class="text-xl font-semibold">${title}</h2>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                </div>
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    return modal;
}

// Fonction pour fermer le modal
function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.remove();
    }
}

// Fonction pour initialiser le menu mobile
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('translate-y-0');
            mobileMenu.classList.toggle('opacity-100');
            mobileMenu.classList.toggle('-translate-y-full');
            mobileMenu.classList.toggle('opacity-0');
            
            // Animation du bouton burger
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (mobileMenu.classList.contains('opacity-100')) {
                    // Menu ouvert
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    // Menu fermé
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
        
        // Fermer le menu quand on clique sur un lien
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('translate-y-0', 'opacity-100');
                mobileMenu.classList.add('-translate-y-full', 'opacity-0');
                
                // Reset bouton burger
                const spans = mobileMenuBtn.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }
}

// Fonction pour initialiser la navigation fluide
function initSmoothNavigation() {
    // Sélectionner tous les liens de navigation
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Calculer la position avec un offset pour le header
                const headerHeight = 100; // Hauteur approximative du header
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                // Scroll fluide vers la section
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Mettre à jour l'URL sans recharger la page
                history.pushState(null, null, `#${targetId}`);
                
                console.log(`Navigation vers: ${targetId}`);
            } else {
                console.warn(`Section avec l'ID "${targetId}" non trouvée`);
            }
        });
    });
    
    // Gérer le scroll pour mettre en surbrillance le lien actif
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // Mettre à jour les liens actifs
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

// Ajouter les styles d'animation et de navigation
const style = document.createElement('style');
style.textContent = `
    .animate-fade-in {
        animation: fadeIn 0.6s ease-in-out;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Style pour le lien de navigation actif */
    nav a.active {
        color: #dc2626 !important;
        font-weight: 600;
    }
    
    /* Améliorer le scroll */
    html {
        scroll-behavior: smooth;
    }
`;
document.head.appendChild(style);