/* ============================================
   ÉducIA — Main Application JavaScript
   ============================================ */

// Chatbot Toggle
function toggleChatbot() {
  const panel = document.getElementById('chatbotPanel');
  if (panel) {
    panel.classList.toggle('open');
  }
}

function closeChatbot() {
  const panel = document.getElementById('chatbotPanel');
  if (panel) {
    panel.classList.remove('open');
  }
}

// Chatbot message simulation
const chatResponses = [
  "Bonne question ! Essaie de réfléchir à ce que tu sais déjà sur ce sujet. Quel est le premier élément qui te vient en tête ?",
  "Je ne vais pas te donner la réponse directement, mais voici un indice : pense à la relation entre les deux termes de l'équation.",
  "Tu es sur la bonne voie ! Continue dans cette direction. Qu'est-ce que tu obtiens si tu simplifies l'expression ?",
  "Rappelle-toi la règle que tu as apprise dans la leçon précédente. Elle pourrait t'aider ici.",
  "Excellent raisonnement ! Maintenant, essaie d'appliquer cette logique à la deuxième partie de l'exercice.",
  "Je vois que tu hésites. C'est normal ! Reprends l'énoncé calmement et identifie les informations importantes.",
  "Tu progresses bien ! N'oublie pas de vérifier ton résultat en remplaçant dans l'équation d'origine."
];

let chatResponseIndex = 0;

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  if (!input || !input.value.trim()) return;

  const messagesContainer = document.getElementById('chatMessages');
  const userMessage = input.value.trim();

  // Add user message
  const userBubble = document.createElement('div');
  userBubble.className = 'chat-message user animate-fadeIn';
  userBubble.innerHTML = `
    <div class="chat-bubble">${userMessage}</div>
    <div class="chat-avatar">LM</div>
  `;
  messagesContainer.appendChild(userBubble);

  input.value = '';

  // Simulate typing
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'chat-message bot animate-fadeIn';
  typingIndicator.id = 'typing-indicator';
  typingIndicator.innerHTML = `
    <div class="chat-avatar">🤖</div>
    <div class="chat-bubble" style="color: var(--neutral-400);">En train d'écrire...</div>
  `;
  messagesContainer.appendChild(typingIndicator);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  // Add bot response after delay
  setTimeout(() => {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();

    const botBubble = document.createElement('div');
    botBubble.className = 'chat-message bot animate-fadeIn';
    botBubble.innerHTML = `
      <div class="chat-avatar">🤖</div>
      <div class="chat-bubble">${chatResponses[chatResponseIndex % chatResponses.length]}</div>
    `;
    messagesContainer.appendChild(botBubble);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    chatResponseIndex++;
  }, 1200);

  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Exercise answer handling
function selectAnswer(el, isCorrect) {
  const options = el.parentElement.querySelectorAll('.exercise-option');
  options.forEach(opt => {
    opt.classList.remove('selected', 'correct', 'incorrect');
    opt.style.pointerEvents = 'none';
  });

  if (isCorrect) {
    el.classList.add('correct');
    showExerciseResult(true);
  } else {
    el.classList.add('incorrect');
    // Show correct answer
    options.forEach(opt => {
      if (opt.dataset.correct === 'true') {
        opt.classList.add('correct');
      }
    });
    showExerciseResult(false);
  }
}

function showExerciseResult(isCorrect) {
  const resultDiv = document.getElementById('exerciseResult');
  if (!resultDiv) return;

  resultDiv.style.display = 'block';
  resultDiv.className = isCorrect ? 'exercise-result success animate-fadeInUp' : 'exercise-result error animate-fadeInUp';

  if (isCorrect) {
    resultDiv.innerHTML = `
      <div class="result-icon">✅</div>
      <div class="result-text">
        <strong>Bravo !</strong> C'est la bonne réponse ! Tu gagnes <span class="xp-gain">+15 XP</span>
      </div>
      <a href="results.html" class="btn btn-success">Continuer</a>
    `;
  } else {
    resultDiv.innerHTML = `
      <div class="result-icon">💡</div>
      <div class="result-text">
        <strong>Pas tout à fait.</strong> La bonne réponse est mise en évidence. Consulte l'explication pour comprendre.
      </div>
      <button class="btn btn-primary" onclick="this.closest('.exercise-result').style.display='none'">Voir l'explication</button>
    `;
  }
}

// Progress animation
function animateProgress(element, targetWidth) {
  setTimeout(() => {
    element.style.width = targetWidth;
  }, 300);
}

// Initialize progress bars on page load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
    const target = bar.dataset.width;
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.width = target;
    }, 500);
  });

  // Chat input enter key
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendChatMessage();
      }
    });
  }
});

// Tab switching
function switchTab(el, tabGroup) {
  const tabContainer = el.closest('.tab-nav');
  tabContainer.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  el.classList.add('active');

  const tabId = el.dataset.tab;
  const contentContainer = document.querySelector(`[data-tab-group="${tabGroup}"]`);
  if (contentContainer) {
    contentContainer.querySelectorAll('.tab-content').forEach(content => {
      content.style.display = content.id === tabId ? 'block' : 'none';
    });
  }
}

// Notification animation
function showNotification(message, type = 'success') {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === 'success' ? 'var(--success-500)' : 'var(--primary-500)'};
    color: white;
    border-radius: var(--radius-lg);
    font-size: var(--text-sm);
    font-weight: 600;
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    animation: slideInRight 0.3s ease;
  `;
  notif.textContent = message;
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.style.opacity = '0';
    notif.style.transition = 'opacity 0.3s ease';
    setTimeout(() => notif.remove(), 300);
  }, 3000);
}
