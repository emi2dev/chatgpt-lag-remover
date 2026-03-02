// content.js

let extensionSettings = {
    isEnabled: true,
    maxMessages: 10
};

let currentVisibleLimit = extensionSettings.maxMessages;
let loadMoreButton = null;
let observer = null;
let isPaginating = false; // Flag to prevent observer loops

// Selectors for ChatGPT's DOM
// These might need updating if ChatGPT changes their structure
// Currently, messages are generally article elements or divs within a specific container
const CHAT_CONTAINER_SELECTOR = 'main div.flex.flex-col.text-sm';
const MESSAGE_SELECTOR = 'article[data-testid^="conversation-turn-"]';

function init() {
    console.log("ChatGPT Lag Remover Initialized");
    // Load initial settings
    chrome.storage.sync.get({
        isEnabled: true,
        maxMessages: 10
    }, (items) => {
        extensionSettings = items;
        currentVisibleLimit = extensionSettings.maxMessages;
        startObserving();
        paginateMessages();
    });

    // Listen for changes from the popup
    chrome.storage.onChanged.addListener((changes, namespace) => {
        if (namespace === 'sync') {
            if (changes.isEnabled !== undefined) {
                extensionSettings.isEnabled = changes.isEnabled.newValue;
            }
            if (changes.maxMessages !== undefined) {
                extensionSettings.maxMessages = changes.maxMessages.newValue;
                // Optionally, we could immediately clamp currentVisibleLimit to the new max
                // if we want the view to shrink immediately. Let's just reset it to the new default.
                currentVisibleLimit = extensionSettings.maxMessages;
            }
            // Repaginate immediately to apply new settings
            requestAnimationFrame(() => paginateMessages());
        }
    });
}

function startObserving() {
    const targetNode = document.body;
    const config = { childList: true, subtree: true };

    observer = new MutationObserver((mutationsList, observer) => {
        if (isPaginating) return;

        for (const mutation of mutationsList) {
            if (mutation.type === 'childList') {
                // Debounce or selectively run pagination to avoid performance issues
                // If an article is added, it's likely a new message
                const addedNodes = Array.from(mutation.addedNodes);
                const hasNewMessage = addedNodes.some(node =>
                    node.nodeType === 1 && (
                        node.matches?.(MESSAGE_SELECTOR) ||
                        node.querySelector?.(MESSAGE_SELECTOR) ||
                        node.tagName === 'ARTICLE'
                    )
                );

                if (hasNewMessage) {
                    // When a new message arrives, we typically want to reset the view
                    // to show only the last N messages, or append it if they are scrolled to bottom.
                    // For simplicity, let's re-evaluate pagination.
                    // If they are at the bottom, reset visible limit to default.

                    // Check if user is scrolled near bottom before resetting
                    const scrolledToBottom = (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500;

                    if (scrolledToBottom) {
                        currentVisibleLimit = extensionSettings.maxMessages;
                    } else {
                        // If they are scrolled up reading history, just increase the limit by 1 so we don't hide what they are reading
                        // Or let them see the new one + history.
                        currentVisibleLimit++;
                    }
                    requestAnimationFrame(() => paginateMessages());
                }
            }
        }
    });

    observer.observe(targetNode, config);
}

function createLoadMoreButton() {
    if (loadMoreButton) return loadMoreButton;

    loadMoreButton = document.createElement('button');
    loadMoreButton.className = 'chatgpt-lag-remover-load-more';
    loadMoreButton.textContent = 'Mostrar mensajes anteriores';

    loadMoreButton.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        loadMoreMessages();
    });

    return loadMoreButton;
}

function loadMoreMessages() {
    const LOAD_MORE_AMOUNT = extensionSettings.maxMessages;
    currentVisibleLimit += LOAD_MORE_AMOUNT;

    // Remember current scroll position relative to a specific message
    // to prevent jarring jumps when unhiding items above
    const messages = Array.from(document.querySelectorAll(MESSAGE_SELECTOR));
    if (messages.length === 0) return;

    // Find the first currently visible message to anchor scroll
    const firstVisibleMsg = messages.find(m => !m.classList.contains('chatgpt-lag-remover-hidden-message'));

    paginateMessages();

    // After pagination, if that message exists, scroll to line it back up
    if (firstVisibleMsg) {
        firstVisibleMsg.scrollIntoView({ behavior: "instant", block: "start" });
    }
}

function paginateMessages() {
    isPaginating = true;

    const messages = Array.from(document.querySelectorAll(MESSAGE_SELECTOR));

    if (messages.length === 0) {
        isPaginating = false;
        return;
    }

    // If extension is disabled globally, show all messages and return
    if (!extensionSettings.isEnabled) {
        messages.forEach(msg => {
            msg.classList.remove('chatgpt-lag-remover-hidden-message');
        });
        if (loadMoreButton && loadMoreButton.parentNode) {
            loadMoreButton.remove();
        }
        isPaginating = false;
        return;
    }

    const totalMessages = messages.length;

    // If we have fewer messages than the limit, show everything and hide button
    if (totalMessages <= currentVisibleLimit) {
        messages.forEach(msg => {
            msg.classList.remove('chatgpt-lag-remover-hidden-message');
        });
        if (loadMoreButton && loadMoreButton.parentNode) {
            loadMoreButton.remove();
        }
        isPaginating = false;
        return;
    }

    // Calculate which index to start hiding
    const hideUntilIndex = totalMessages - currentVisibleLimit;

    messages.forEach((msg, index) => {
        if (index < hideUntilIndex) {
            msg.classList.add('chatgpt-lag-remover-hidden-message');
        } else {
            msg.classList.remove('chatgpt-lag-remover-hidden-message');
        }
    });

    // Insert or move the load more button
    if (hideUntilIndex > 0) {
        const button = createLoadMoreButton();
        // Find the first visible message
        const firstVisibleMsg = messages[hideUntilIndex];

        if (firstVisibleMsg && firstVisibleMsg.parentNode) {
            // Insert button right before the first visible message
            firstVisibleMsg.parentNode.insertBefore(button, firstVisibleMsg);
        }
    } else {
        if (loadMoreButton && loadMoreButton.parentNode) {
            loadMoreButton.remove();
        }
    }

    isPaginating = false;
}

// Initial run
// Use a MutationObserver or interval to wait for initial load of messages
const checkInterval = setInterval(() => {
    const messages = document.querySelectorAll(MESSAGE_SELECTOR);
    if (messages.length > 0) {
        clearInterval(checkInterval);
        init();
    }
}, 500);

// Also try init immediately just in case it's a fast load/SPA nav
if (document.readyState === 'complete') {
    init();
} else {
    window.addEventListener('load', init);
}

// Handle SPA navigations in ChatGPT (URL changes without full reload)
let lastUrl = location.href;
new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
        lastUrl = url;
        // URL changed, reset pagination state
        currentVisibleLimit = extensionSettings.maxMessages;
        if (loadMoreButton && loadMoreButton.parentNode) {
            loadMoreButton.remove();
        }
        // Re-paginate for new chat
        setTimeout(paginateMessages, 1000); // Wait a bit for React to render new chat
    }
}).observe(document, { subtree: true, childList: true });
