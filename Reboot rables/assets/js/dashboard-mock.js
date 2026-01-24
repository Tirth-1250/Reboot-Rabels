// assets/js/dashboard-mock.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Update Username
    const welcomeMsg = document.querySelector('h1, .welcome-text');
    if (welcomeMsg) welcomeMsg.innerHTML = "Welcome back, <strong>Hackathon Judge</strong> 👋";

    // 2. Mock "Recent Activity" or "Stats"
    // Find containers by guessing common class names or IDs based on your structure
    const statsContainer = document.querySelector('.stats-grid') || document.querySelector('.dashboard-content');

    if (statsContainer) {
        // If empty, inject cards
        if (statsContainer.children.length < 2) {
            statsContainer.innerHTML = `
                <div class="card stat-card" style="background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155; color: white;">
                    <h3 style="color: #94a3b8; font-size: 0.9em;">Current Streak</h3>
                    <div style="font-size: 2em; font-weight: bold; color: #f59e0b;">🔥 12 Days</div>
                </div>
                <div class="card stat-card" style="background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155; color: white;">
                    <h3 style="color: #94a3b8; font-size: 0.9em;">Knowledge Mastery</h3>
                    <div style="font-size: 2em; font-weight: bold; color: #22c55e;">84%</div>
                </div>
                <div class="card stat-card" style="background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155; color: white;">
                    <h3 style="color: #94a3b8; font-size: 0.9em;">Next Goal</h3>
                    <div style="font-size: 1.2em; font-weight: bold; color: #6366f1;">Organic Chemistry II</div>
                    <div style="font-size: 0.8em; color: #94a3b8; margin-top: 5px;">Due: Tomorrow</div>
                </div>
             `;
            statsContainer.style.display = 'grid';
            statsContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(200px, 1fr))';
            statsContainer.style.gap = '20px';
        }
    }
});