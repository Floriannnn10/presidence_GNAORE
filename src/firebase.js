// Configuration Firebase - Configuration officielle pour presidentjunior
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuration Firebase - Configuration officielle pour presidentjunior
const firebaseConfig = {
  apiKey: "AIzaSyCvWCKBmYwLy9xeZXfpSYgiEdFa1xP7sY8",
  authDomain: "presidentjunior-6ac8f.firebaseapp.com",
  projectId: "presidentjunior-6ac8f",
  storageBucket: "presidentjunior-6ac8f.firebasestorage.app",
  messagingSenderId: "707034061833",
  appId: "1:707034061833:web:b06e7caacbdc9bd30aacd8"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Initialiser les services
export const db = getFirestore(app);
export const auth = getAuth(app);

// Fonctions utilitaires pour Firebase
export const firebaseUtils = {
  // Fonction pour sauvegarder les suggestions
  async saveSuggestion(suggestionData) {
    try {
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
      const suggestionsRef = collection(db, 'suggestions');
      await addDoc(suggestionsRef, {
        ...suggestionData,
        createdAt: serverTimestamp(),
        status: 'pending'
      });
      return { success: true, message: 'Suggestion enregistrée avec succès!' };
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      return { success: false, message: 'Erreur lors de l\'enregistrement' };
    }
  },

  // Fonction pour récupérer les suggestions
  async getSuggestions() {
    try {
      console.log('Tentative de récupération des suggestions...');
      const { collection, getDocs, orderBy, query } = await import('firebase/firestore');
      const suggestionsRef = collection(db, 'suggestions');
      const q = query(suggestionsRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      console.log('Snapshot reçu:', snapshot);
      console.log('Nombre de documents:', snapshot.docs.length);
      
      const suggestions = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      console.log('Suggestions formatées:', suggestions);
      return suggestions;
    } catch (error) {
      console.error('Erreur lors de la récupération:', error);
      console.error('Détails de l\'erreur:', error.message);
      return [];
    }
  },

  // Fonction pour enregistrer les soutiens
  async recordSupport(supportData) {
    try {
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
      const supportRef = collection(db, 'support');
      await addDoc(supportRef, {
        ...supportData,
        createdAt: serverTimestamp()
      });
      return { success: true, message: 'Merci pour votre soutien!' };
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement du soutien:', error);
      return { success: false, message: 'Erreur lors de l\'enregistrement' };
    }
  }
};

// Fonctions utilitaires pour WhatsApp (UNIQUEMENT pour les suggestions)
export const whatsappUtils = {
  // Fonction pour créer le lien WhatsApp avec les suggestions
  createWhatsAppLink(suggestionData) {
    const phoneNumber = "2250150270264"; // REMPLACEZ PAR VOTRE NUMÉRO WHATSAPP
    const message = this.formatSuggestionMessage(suggestionData);
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  },

  // Formater le message pour WhatsApp
  formatSuggestionMessage(data) {
    const anonymousText = data.anonymous ? " (Anonyme)" : "";
    const typeEmojis = {
      'suggestion': '💡',
      'avis': '⭐', 
      'probleme': '⚠️',
      'felicitation': '👏'
    };

    let message = `🗳️ *NOUVELLE SUGGESTION POUR GNAORE*

👤 *Étudiant:* ${data.nom}${anonymousText}
📧 *Contact:* ${data.email}
🏷️ *Domaine:* ${data.category}
📝 *Type:* ${typeEmojis[data.type] || '💡'} ${data.type}

💬 *Proposition:*
${data.message}`;

    // Ajouter le message personnel s'il existe
    if (data.personalMessage && data.personalMessage.trim()) {
      message += `

💭 *Message personnel:*
${data.personalMessage}`;
    }

    message += `

📅 *Reçu le:* ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'})}

---
*Campagne Présidentielle GNAORE 2024*`;

    return message;
  },

  // Fonction pour ouvrir WhatsApp
  openWhatsApp(link) {
    window.open(link, '_blank');
  }
};