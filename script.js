const translations = {
    en: {
        headerTitle: "AI Feedback Assistant",
        headerSubtitle: "We value your opinion!",
        greeting: "Hello! 👋 I'm your AI feedback assistant. I'm here to collect your valuable feedback about our products and services. This will only take a few minutes!",
        askName: "To get started, may I have your name? (This is optional, you can skip if you prefer)",
        askContact: "Would you like to provide your contact information for follow-up? (Optional)",
        askProduct: "Which product or service would you like to provide feedback about?",
        askRating: "How would you rate your overall experience? Please select a number from 1 (very poor) to 5 (excellent):",
        askDetails: "Could you tell me more about your experience? What did you like or dislike?",
        thankYou: "Thank you so much for your valuable feedback! Here's a summary of what you shared:",
        inputPlaceholder: "Type your message...",
        skip: "Skip",
        product1: "Website",
        product2: "Mobile App",
        product3: "Customer Service",
        product4: "Product Quality",
        yes: "Yes",
        no: "No, thanks"
    },
    es: {
        headerTitle: "Asistente de Comentarios IA",
        headerSubtitle: "¡Valoramos tu opinión!",
        greeting: "¡Hola! 👋 Soy tu asistente de comentarios con IA. Estoy aquí para recopilar tus valiosos comentarios sobre nuestros productos y servicios. ¡Solo tomará unos minutos!",
        askName: "Para comenzar, ¿puedo saber tu nombre? (Esto es opcional, puedes omitirlo si prefieres)",
        askContact: "¿Te gustaría proporcionar tu información de contacto para seguimiento? (Opcional)",
        askProduct: "¿Sobre qué producto o servicio te gustaría dar comentarios?",
        askRating: "¿Cómo calificarías tu experiencia general? Por favor selecciona un número del 1 (muy malo) al 5 (excelente):",
        askDetails: "¿Podrías contarme más sobre tu experiencia? ¿Qué te gustó o no te gustó?",
        thankYou: "¡Muchas gracias por tus valiosos comentarios! Aquí tienes un resumen de lo que compartiste:",
        inputPlaceholder: "Escribe tu mensaje...",
        skip: "Omitir",
        product1: "Sitio Web",
        product2: "Aplicación Móvil",
        product3: "Servicio al Cliente",
        product4: "Calidad del Producto",
        yes: "Sí",
        no: "No, gracias"
    },
    fr: {
        headerTitle: "Assistant de Commentaires IA",
        headerSubtitle: "Nous valorisons votre opinion!",
        greeting: "Bonjour! 👋 Je suis votre assistant de commentaires IA. Je suis ici pour recueillir vos précieux commentaires sur nos produits et services. Cela ne prendra que quelques minutes!",
        askName: "Pour commencer, puis-je avoir votre nom? (C'est optionnel, vous pouvez passer si vous préférez)",
        askContact: "Souhaitez-vous fournir vos informations de contact pour un suivi? (Optionnel)",
        askProduct: "Sur quel produit ou service aimeriez-vous donner des commentaires?",
        askRating: "Comment évalueriez-vous votre expérience globale? Veuillez sélectionner un nombre de 1 (très mauvais) à 5 (excellent):",
        askDetails: "Pourriez-vous me parler davantage de votre expérience? Qu'avez-vous aimé ou pas aimé?",
        thankYou: "Merci beaucoup pour vos précieux commentaires! Voici un résumé de ce que vous avez partagé:",
        inputPlaceholder: "Tapez votre message...",
        skip: "Passer",
        product1: "Site Web",
        product2: "Application Mobile",
        product3: "Service Client",
        product4: "Qualité du Produit",
        yes: "Oui",
        no: "Non, merci"
    },
    de: {
        headerTitle: "KI-Feedback-Assistent",
        headerSubtitle: "Wir schätzen Ihre Meinung!",
        greeting: "Hallo! 👋 Ich bin Ihr KI-Feedback-Assistent. Ich bin hier, um Ihr wertvolles Feedback zu unseren Produkten und Dienstleistungen zu sammeln. Das dauert nur wenige Minuten!",
        askName: "Um zu beginnen, darf ich Ihren Namen erfahren? (Dies ist optional, Sie können überspringen, wenn Sie möchten)",
        askContact: "Möchten Sie Ihre Kontaktinformationen für die Nachverfolgung angeben? (Optional)",
        askProduct: "Zu welchem Produkt oder welcher Dienstleistung möchten Sie Feedback geben?",
        askRating: "Wie würden Sie Ihre Gesamterfahrung bewerten? Bitte wählen Sie eine Zahl von 1 (sehr schlecht) bis 5 (ausgezeichnet):",
        askDetails: "Könnten Sie mir mehr über Ihre Erfahrung erzählen? Was hat Ihnen gefallen oder nicht gefallen?",
        thankYou: "Vielen Dank für Ihr wertvolles Feedback! Hier ist eine Zusammenfassung dessen, was Sie geteilt haben:",
        inputPlaceholder: "Geben Sie Ihre Nachricht ein...",
        skip: "Überspringen",
        product1: "Website",
        product2: "Mobile App",
        product3: "Kundenservice",
        product4: "Produktqualität",
        yes: "Ja",
        no: "Nein, danke"
    }
};

let currentLanguage = 'en';
let conversationStep = 0;
let feedbackData = {
    name: '',
    contact: '',
    product: '',
    rating: 0,
    details: '',
    sentiment: '',
    timestamp: new Date().toISOString()
};

// Sentiment analysis (simplified)
function analyzeSentiment(text) {
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'love', 'perfect', 'wonderful', 'fantastic', 'awesome', 'satisfied', 'happy', 'pleased', 'bueno', 'excelente', 'fantástico', 'perfecto', 'bien', 'gut', 'ausgezeichnet', 'fantastisch', 'perfekt', 'bon', 'excellent', 'fantastique', 'parfait'];
    const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'horrible', 'disappointing', 'poor', 'worst', 'unsatisfied', 'angry', 'frustrated', 'malo', 'terrible', 'horrible', 'peor', 'schlecht', 'schrecklich', 'furchtbar', 'schlimmste', 'mauvais', 'terrible', 'horrible', 'pire'];

    const words = text.toLowerCase().split(' ');
    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) positiveCount++;
        if (negativeWords.includes(word)) negativeCount++;
    });

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
}

function changeLanguage() {
    currentLanguage = document.getElementById('languageSelect').value;
    document.getElementById('headerTitle').textContent = translations[currentLanguage].headerTitle;
    document.getElementById('headerSubtitle').textContent = translations[currentLanguage].headerSubtitle;
    document.getElementById('messageInput').placeholder = translations[currentLanguage].inputPlaceholder;
}

function addMessage(content, isBot = true, hasQuickReplies = false, quickReplies = []) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';

    if (isBot) {
        messageDiv.innerHTML = `
            <div class="bot-message">
                <div style="width: 30px; height: 30px; background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px;">🤖</div>
                <div class="message-content">
                    ${content}
                    ${hasQuickReplies ? '<div class="quick-replies" id="quickReplies"></div>' : ''}
                </div>
            </div>
        `;
    } else {
        const sentiment = analyzeSentiment(content);
        feedbackData.sentiment = sentiment;
        const sentimentClass = `sentiment-${sentiment}`;
        const sentimentEmoji = sentiment === 'positive' ? '😊' : sentiment === 'negative' ? '😞' : '😐';

        messageDiv.innerHTML = `
            <div class="user-message">
                <div class="message-content">
                    ${content}
                    <span class="sentiment-indicator ${sentimentClass}">${sentimentEmoji} ${sentiment}</span>
                </div>
            </div>
        `;
    }

    messagesContainer.appendChild(messageDiv);

    if (hasQuickReplies && quickReplies.length > 0) {
        const quickRepliesContainer = messageDiv.querySelector('#quickReplies');
        quickReplies.forEach(reply => {
            const button = document.createElement('button');
            button.className = 'quick-reply-btn';
            button.textContent = reply.text;
            button.onclick = () => handleQuickReply(reply.value);
            quickRepliesContainer.appendChild(button);
        });
    }

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addRatingButtons() {
    const messagesContainer = document.getElementById('chatMessages');
    const ratingDiv = document.createElement('div');
    ratingDiv.className = 'message';
    ratingDiv.innerHTML = `
        <div class="bot-message">
            <div style="width: 30px; height: 30px; background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px;">🤖</div>
            <div class="message-content">
                <div class="rating-buttons">
                    ${[1, 2, 3, 4, 5].map(num => `<button class="rating-btn" onclick="selectRating(${num})">${num}</button>`).join('')}
                </div>
            </div>
        </div>
    `;
    messagesContainer.appendChild(ratingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTyping() {
    const messagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="bot-message">
            <div style="width: 30px; height: 30px; background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px;">🤖</div>
            <div class="typing-indicator">
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTyping() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function handleQuickReply(value) {
    // Remove quick reply buttons
    const quickReplies = document.querySelectorAll('.quick-replies');
    quickReplies.forEach(qr => qr.remove());

    addMessage(value, false);
    processResponse(value);
}

function selectRating(rating) {
    feedbackData.rating = rating;
    // Remove rating buttons
    const ratingButtons = document.querySelectorAll('.rating-buttons');
    ratingButtons.forEach(rb => rb.parentElement.parentElement.parentElement.remove());

    addMessage(`${rating}/5`, false);
    nextStep();
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();

    if (message) {
        addMessage(message, false);
        input.value = '';
        processResponse(message);
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function processResponse(message) {
    showTyping();

    setTimeout(() => {
        hideTyping();

        switch (conversationStep) {
            case 1: // Name
                if (message.toLowerCase() !== 'skip') {
                    feedbackData.name = message;
                }
                nextStep();
                break;
            case 2: // Contact
                if (message.toLowerCase() !== translations[currentLanguage].no.toLowerCase()) {
                    feedbackData.contact = message;
                }
                nextStep();
                break;
            case 3: // Product selection
                feedbackData.product = message;
                nextStep();
                break;
            case 5: // Detailed feedback
                feedbackData.details = message;
                nextStep();
                break;
            default:
                nextStep();
        }
    }, 1500);
}

function nextStep() {
    conversationStep++;

    setTimeout(() => {
        switch (conversationStep) {
            case 1:
                addMessage(translations[currentLanguage].askName, true, true, [
                    { text: translations[currentLanguage].skip, value: 'skip' }
                ]);
                break;
            case 2:
                addMessage(translations[currentLanguage].askContact, true, true, [
                    { text: translations[currentLanguage].yes, value: translations[currentLanguage].yes },
                    { text: translations[currentLanguage].no, value: translations[currentLanguage].no }
                ]);
                break;
            case 3:
                addMessage(translations[currentLanguage].askProduct, true, true, [
                    { text: translations[currentLanguage].product1, value: translations[currentLanguage].product1 },
                    { text: translations[currentLanguage].product2, value: translations[currentLanguage].product2 },
                    { text: translations[currentLanguage].product3, value: translations[currentLanguage].product3 },
                    { text: translations[currentLanguage].product4, value: translations[currentLanguage].product4 }
                ]);
                break;
            case 4:
                addMessage(translations[currentLanguage].askRating, true);
                addRatingButtons();
                break;
            case 5:
                addMessage(translations[currentLanguage].askDetails, true);
                break;
            case 6:
                // Store feedback (demo - would normally send to database)
                storeFeedback();
                showFeedbackSummary();
                break;
        }
    }, 500);
}

function storeFeedback() {
    // Demo: Store in localStorage (in real app, would send to database)
    const existingFeedback = JSON.parse(localStorage.getItem('customerFeedback') || '[]');
    existingFeedback.push(feedbackData);
    localStorage.setItem('customerFeedback', JSON.stringify(existingFeedback));

    console.log('Feedback stored:', feedbackData);
}

function showFeedbackSummary() {
    const summaryHTML = `
        ${translations[currentLanguage].thankYou}
        <div class="feedback-summary">
            ${feedbackData.name ? `<div class="summary-item"><span class="summary-label">Name:</span> ${feedbackData.name}</div>` : ''}
            ${feedbackData.contact ? `<div class="summary-item"><span class="summary-label">Contact:</span> ${feedbackData.contact}</div>` : ''}
            <div class="summary-item"><span class="summary-label">Product/Service:</span> ${feedbackData.product}</div>
            <div class="summary-item"><span class="summary-label">Rating:</span> ${feedbackData.rating}/5 ⭐</div>
            <div class="summary-item"><span class="summary-label">Sentiment:</span> ${feedbackData.sentiment} ${feedbackData.sentiment === 'positive' ? '😊' : feedbackData.sentiment === 'negative' ? '😞' : '😐'}</div>
            <div class="summary-item"><span class="summary-label">Details:</span> ${feedbackData.details}</div>
        </div>
    `;

    addMessage(summaryHTML, true);
}

// Initialize chatbot
function initializeChatbot() {
    showTyping();
    setTimeout(() => {
        hideTyping();
        addMessage(translations[currentLanguage].greeting, true);
        nextStep();
    }, 1000);
}

// Start the chatbot
initializeChatbot();