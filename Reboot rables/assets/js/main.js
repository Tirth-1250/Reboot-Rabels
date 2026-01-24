/**
 * Personalized Learning Platform - Main JS
 * Handles Supabase auth, Gemini AI calls, and global state.
 */

// --- CONFIGURATION ---
// REPLACE THESE WITH YOUR ACTUAL KEYS!
const SUPABASE_URL = 'https://qvizprntipqpzyslibqq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2aXpwcm50aXBxcHp5c2xpYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkxNjI4NTYsImV4cCI6MjA4NDczODg1Nn0.2JJAcqTNETsRpi2ZgKaYsmjaqB0n4jau2PLYBNl483A';
const GEMINI_API_KEY = 'AIzaSyB9PS60-yV9iP_xWm_5NkhrRAX6GrGBGvU';

// Check if Supabase is loaded
let supabaseClient;
let createClientFn;

if (typeof supabase !== 'undefined' && supabase.createClient) {
    createClientFn = supabase.createClient;
} else if (typeof createClient !== 'undefined') {
    createClientFn = createClient;
}

if (createClientFn) {
    try {
        supabaseClient = createClientFn(SUPABASE_URL.trim(), SUPABASE_ANON_KEY.trim());
        window.supabaseClient = supabaseClient; // Make it globally accessible
    } catch (err) {
        console.error('Supabase initialization failed:', err);
    }
} else {
    console.warn('Supabase client not loaded. Make sure to include the CDN script.');
}

// --- AUTHENTICATION ---
async function checkAuth() {
    if (!supabaseClient) return null;
    const { data: { session } } = await supabaseClient.auth.getSession();

    // Redirect logic
    const path = window.location.pathname;
    const isAuthPage = path.includes('/auth/');

    if (!session && !isAuthPage) {
        window.location.href = '../auth/login.html';
    } else if (session && isAuthPage) {
        window.location.href = '../dashboard/dashboard.html';
    }

    return session?.user;
}

async function logout() {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        console.error('Error logging out:', error);
    } else {
        window.location.href = '../auth/login.html';
    }
}

// --- GEMINI AI INTEGRATION ---
let cachedModel = null;

async function getValidModel() {
    if (cachedModel) return cachedModel;

    // First, try to list available models to see what this key has access to
    try {
        const key = GEMINI_API_KEY.trim();
        const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
        const response = await fetch(listUrl);

        if (response.ok) {
            const data = await response.json();
            if (data.models) {
                // Find first model that supports generateContent
                const validModel = data.models.find(m =>
                    m.supportedGenerationMethods &&
                    m.supportedGenerationMethods.includes('generateContent') &&
                    m.name.includes('gemini')
                );

                if (validModel) {
                    // name comes as "models/gemini-pro", strip prefix if needed or use full
                    // The generate endpoint usually expects "models/NAME:generateContent"
                    // but usually we construct URL as .../models/NAME:generate...
                    // The list returns "models/gemini-pro".
                    // The generate URL format can use the full name safely.
                    // But we need to use the right version. List is v1beta, so we assume v1beta.
                    console.log('Discovered valid model:', validModel.name);
                    cachedModel = { name: validModel.name.replace('models/', ''), version: 'v1beta' };
                    return cachedModel;
                }
            }
        } else {
            console.warn('Failed to list models:', response.status);
        }
    } catch (e) {
        console.warn('Error listing models:', e);
    }

    // Fallback if list fails (e.g. strict permissions)
    return { name: 'gemini-1.5-flash', version: 'v1beta' };
}

async function generateAIContent(prompt) {
    if (!GEMINI_API_KEY || GEMINI_API_KEY.includes('your-')) {
        alert('Please set your Gemini API Key in assets/js/main.js');
        return null;
    }

    const modelConfig = await getValidModel();
    // Support attempting the discovered model, and if that fails, try a hard fallback
    // But for now, let's trust the discovery or the primary fallback.

    const key = GEMINI_API_KEY.trim();
    const url = `https://generativelanguage.googleapis.com/${modelConfig.version}/models/${modelConfig.name}:generateContent?key=${key}`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('API Error:', errorData);
            throw new Error(`API Error ${response.status}: ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json();

        if (data.candidates && data.candidates.length > 0) {
            return data.candidates[0].content.parts[0].text;
        } else {
            // Check for safety blocks
            if (data.promptFeedback && data.promptFeedback.blockReason) {
                return "I cannot answer this request due to safety guidelines.";
            }
            throw new Error('No content generated');
        }

    } catch (error) {
        console.error('Generation Failed:', error);
        // Only alert if it's a user-initiated action usually, but here it's fine
        // checkAuth handles page stuff mostly.
        return "I'm having trouble connecting to the AI. Please checking your API Key or try again later.";
    }
}

// --- UTILS ---
function showLoader(elementId) {
    const el = document.getElementById(elementId);
    if (el) el.innerHTML = '<div class="loader">Loading...</div>';
}

function renderMarkdown(text) {
    // Simple replacement for basic markdown, or use a library in real app
    // For this hackathon demo, we'll keep it simple or just display text
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Determine relative path to assets for checkAuth or others if needed
    // checkAuth(); // Uncomment to enforce auth globally
});
