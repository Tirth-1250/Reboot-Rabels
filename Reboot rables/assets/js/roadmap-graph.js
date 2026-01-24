// assets/js/roadmap-graph.js

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Mermaid
    mermaid.initialize({ startOnLoad: true, theme: 'dark' });

    const container = document.querySelector('.roadmap-container') || document.body;

    // Define the graph structure (This simulates the AI generating a path)
    const graphDefinition = `
    graph TD
        A[Start: Class 12 Physics] --> B(Electrostatics)
        B --> C{Quiz Passed?}
        C -- Yes --> D[Current Electricity]
        C -- No --> E[Remedial: Vectors Refresher]
        E --> B
        D --> F[Magnetism]
        style A fill:#6366f1,stroke:#fff,stroke-width:2px
        style C fill:#e11d48,stroke:#fff,stroke-width:2px
        style D fill:#22c55e,stroke:#fff,stroke-width:2px
    `;

    // Create container for the graph
    const graphDiv = document.createElement('div');
    graphDiv.className = 'mermaid';
    graphDiv.innerHTML = graphDefinition;
    graphDiv.style.cssText = "display: flex; justify-content: center; margin-top: 30px;";

    // Clear old static list if needed and append new graph
    // container.innerHTML = ''; // Uncomment to replace existing content completely
    container.appendChild(graphDiv);
});