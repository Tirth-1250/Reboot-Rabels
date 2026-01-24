// assets/js/focus-tracker.js

let focusScore = 100;
let isTabActive = true;

document.addEventListener('DOMContentLoaded', () => {
    // Create specific HUD for Focus
    const hud = document.createElement('div');
    hud.id = 'focus-hud';
    hud.style.cssText = "position: fixed; bottom: 20px; right: 20px; background: rgba(0,0,0,0.8); color: #22c55e; padding: 15px; border-radius: 10px; border: 1px solid #334155; font-family: monospace; z-index: 1000;";
    hud.innerHTML = `
        <div>👁️ Focus Score: <span id="focus-val">100</span>%</div>
        <div style="font-size: 0.8em; color: #94a3b8; margin-top:5px;">Status: <span id="focus-status">Locked In</span></div>
    `;
    document.body.appendChild(hud);

    // Track Tab Switching
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            isTabActive = false;
            updateStatus("Distracted ⚠️");
            deductScore(10);
            playSound('alert');
        } else {
            isTabActive = true;
            updateStatus("Locked In");
        }
    });

    // Track Mouse leaving window
    document.body.addEventListener('mouseleave', () => {
        updateStatus("Looking away? 👀");
    });
});

function deductScore(amount) {
    focusScore = Math.max(0, focusScore - amount);
    const display = document.getElementById('focus-val');
    display.innerText = focusScore;

    if (focusScore < 50) {
        display.style.color = '#e11d48'; // Red
    } else if (focusScore < 80) {
        display.style.color = '#f59e0b'; // Orange
    }
}

function updateStatus(msg) {
    document.getElementById('focus-status').innerText = msg;
}

function playSound(type) {
    // Simple beep for demo
    // const audio = new Audio('assets/sounds/alert.mp3');
    // audio.play();
}