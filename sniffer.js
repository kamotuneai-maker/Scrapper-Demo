console.log("⚡ [KAM AI] Shadow-Buffer Sniffer Active");

let lastKnownValue = ""; // Our "Shadow Buffer" to beat the clearance race

function logPrompt(text) {
    const cleanText = text || lastKnownValue; // Use buffer if the box is already empty
    if (!cleanText || cleanText.trim().length < 2) return;
    
    const payload = {
        action: "NEW_PROMPT",
        text: cleanText.trim(),
        time: new Date().toISOString(),
        platform: window.location.hostname.replace('www.', '')
    };

    chrome.storage.local.set({ lastPrompt: payload });
    console.warn("🎯 [KAM AI] Captured: " + payload.platform);
}

// 1. THE BUFFER: Capture text as you type so we have it even if the box is cleared
document.addEventListener('input', (e) => {
    const target = e.target;
    if (target.isContentEditable || target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') {
        lastKnownValue = target.innerText || target.value;
    }
}, true);

// 2. THE ENTER KEY: Log the buffer immediately
window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        logPrompt(lastKnownValue);
        // Clear buffer after a short delay to prepare for next prompt
        setTimeout(() => { lastKnownValue = ""; }, 500);
    }
}, true);

// 3. THE CLICK: Log the buffer if a send button is clicked
window.addEventListener('click', (e) => {
    const btn = e.target.closest('button, [role=\"button\"], a');
    if (btn) {
        const btnContent = (btn.innerText + btn.ariaLabel + btn.innerHTML).toLowerCase();
        if (btnContent.includes('send') || btnContent.includes('arrow') || btn.querySelector('svg')) {
            logPrompt(lastKnownValue);
            setTimeout(() => { lastKnownValue = ""; }, 500);
        }
    }
}, true);