// assets/js/ai-tutor.js
// HACKATHON VERSION: Direct API call (Client-side)

const API_KEY = 'AIzaSyAP5N2TCTmYsRoTp9TkSyCWTPwYF-b5BeY'; // TODO: Paste your Key

// Initialize Chat UI
document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.querySelector('.chat-container') || document.body;

    // Inject Chat UI if not present
    if (!document.getElementById('chat-history')) {
        const chatHTML = `
            <div id="ai-tutor-interface" style="background: #1e293b; padding: 20px; border-radius: 15px; margin-top: 20px;">
                <div id="chat-history" style="height: 300px; overflow-y: auto; margin-bottom: 15px; border: 1px solid #334155; padding: 10px; border-radius: 8px;">
                    <div class="msg ai" style="color: #94a3b8; margin-bottom: 10px;">🤖 <strong>AI Tutor:</strong> Hi! I'm ready to help. Paste a tricky paragraph or ask me to quiz you!</div>
                </div>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="user-input" placeholder="Ask me anything..." style="flex: 1; padding: 10px; border-radius: 8px; border: none; background: #0f172a; color: white;">
                    <button id="send-btn" style="padding: 10px 20px; background: #6366f1; color: white; border: none; border-radius: 8px; cursor: pointer;">Send</button>
                </div>
            </div>
        `;
        chatContainer.insertAdjacentHTML('beforeend', chatHTML);
    }

    document.getElementById('send-btn').addEventListener('click', sendMessage);
    document.getElementById('user-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});

async function sendMessage() {
    const input = document.getElementById('user-input');
    const history = document.getElementById('chat-history');
    const text = input.value;
    if (!text) return;

    // 1. Show User Message
    history.innerHTML += `<div class="msg user" style="color: #cbd5e1; text-align: right; margin-bottom: 10px;"><strong>You:</strong> ${text}</div>`;
    input.value = '';
    history.scrollTop = history.scrollHeight;

    // 2. Call Gemini API
    try {
        history.innerHTML += `<div id="loading" style="color: #6366f1; font-style: italic;">Thinking...</div>`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: `You are a Socratic tutor for high school students. Do not give the answer directly. Guide them with a hint. User asks: ${text}` }]
                }]
            })
        });

        const data = await response.json();
        const aiText = data.candidates[0].content.parts[0].text;

        document.getElementById('loading').remove();
        history.innerHTML += `<div class="msg ai" style="color: #94a3b8; margin-bottom: 10px;">🤖 <strong>AI Tutor:</strong> ${aiText.replace(/\n/g, '<br>')}</div>`;
        history.scrollTop = history.scrollHeight;

    } catch (err) {
        console.error(err);
        document.getElementById('loading').innerHTML = "⚠️ Error connecting to AI.";
    }
}