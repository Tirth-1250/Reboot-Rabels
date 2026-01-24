// assets/js/voice-quiz.js

document.addEventListener('DOMContentLoaded', () => {
    // Inject Voice Button
    const quizHeader = document.querySelector('h1') || document.body;
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-microphone"></i> Start Oral Viva Mode';
    btn.className = 'btn btn-primary';
    btn.style.cssText = "margin: 20px 0; background: #e11d48; color: white; padding: 10px 20px; border-radius: 50px; border: none; cursor: pointer;";

    // Insert after header
    if (quizHeader.nextSibling) {
        quizHeader.parentNode.insertBefore(btn, quizHeader.nextSibling);
    } else {
        document.body.appendChild(btn);
    }

    btn.addEventListener('click', startVoiceQuiz);
});

function startVoiceQuiz() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Browser does not support Voice API. Try Chrome!");
        return;
    }

    const recognition = new SpeechRecognition();
    const synth = window.speechSynthesis;

    recognition.lang = 'en-US';
    recognition.start();

    // Visual Feedback
    const btn = document.querySelector('.btn-primary');
    btn.innerHTML = "🎤 Listening... Speak your answer!";
    btn.style.background = "#22c55e"; // Green

    recognition.onresult = (event) => {
        const answer = event.results[0][0].transcript;
        btn.innerHTML = `You said: "${answer}"`;

        // Simple Logic check (Mock)
        if (answer.toLowerCase().includes("carbon") || answer.toLowerCase().includes("force")) {
            speak("That is correct! Well done.");
        } else {
            speak(`You said ${answer}. That's close, but let's try again.`);
        }

        // Reset Button
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-microphone"></i> Start Oral Viva Mode';
            btn.style.background = "#e11d48";
        }, 3000);
    };
}

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
}