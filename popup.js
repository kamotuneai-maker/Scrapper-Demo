// Function to update the UI with prompt data
function updateUI(promptData) {
    const display = document.getElementById('last-activity');
    if (!promptData) return;

    const localTime = new Date(promptData.time).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
    });

    display.innerHTML = `
        <div class="log-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span style="font-size: 11px; font-weight: bold; background: #e0e7ff; color: #4338ca; padding: 2px 8px; border-radius: 4px; text-transform: uppercase;">
                    ${promptData.platform}
                </span>
                <span class="info" style="font-size: 11px;">${localTime}</span>
            </div>
            <div class="prompt-text">"${promptData.text}"</div>
        </div>
    `;
}

// 1. Initial Load: Get the last prompt when the panel opens
chrome.storage.local.get(['lastPrompt'], (data) => {
    if (data.lastPrompt) updateUI(data.lastPrompt);
});

// 2. Real-time Update: Listen for changes in storage (More stable than direct messaging)
chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.lastPrompt) {
        console.log("📥 [KAM AI] Side Panel updated via storage");
        updateUI(changes.lastPrompt.newValue);
    }
});