document.addEventListener('DOMContentLoaded', () => {
    const enableToggle = document.getElementById('enableToggle');
    const maxMessagesInput = document.getElementById('maxMessages');
    const statusMsg = document.getElementById('statusMsg');

    // Load saved settings or set defaults
    chrome.storage.sync.get({
        isEnabled: true,
        maxMessages: 10
    }, (items) => {
        enableToggle.checked = items.isEnabled;
        maxMessagesInput.value = items.maxMessages;
    });

    // Save setting when toggle changes
    enableToggle.addEventListener('change', () => {
        saveSettings();
    });

    // Save setting when number input changes
    maxMessagesInput.addEventListener('change', () => {
        // Enforce limits
        let val = parseInt(maxMessagesInput.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        if (val > 100) val = 100; // Arbitrary sanity limit
        maxMessagesInput.value = val;

        saveSettings();
    });

    function saveSettings() {
        const isEnabled = enableToggle.checked;
        const maxMessages = parseInt(maxMessagesInput.value, 10);

        chrome.storage.sync.set({
            isEnabled: isEnabled,
            maxMessages: maxMessages
        }, () => {
            // Show status message briefly
            statusMsg.classList.add('show');
            setTimeout(() => {
                statusMsg.classList.remove('show');
            }, 1500);
        });
    }
});
