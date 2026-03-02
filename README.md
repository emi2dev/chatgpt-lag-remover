<div align="center">
  <img src="icon.png" alt="ChatGPT Lag Remover Logo" width="128" height="128">
  <h1>ChatGPT Lag Remover</h1>
  <p>A Chromium browser extension that removes lag in long ChatGPT conversations through intelligent message pagination.</p>
</div>

---

## 🚀 The Problem

When you have a very long conversation in ChatGPT, the web page tries to load and keep the entire chat history in memory. This causes excessive resource consumption, making the browser slow, scrolling jerky, and adding new messages a frustrating experience.

## 💡 The Solution

**ChatGPT Lag Remover** injects a lightweight script into the page that intelligently hides older messages from the conversation, leaving only the most recent ones visible (defaulting to the last 10). 

By freeing the browser from rendering hundreds of complex elements simultaneously, **performance becomes instantaneous again**, no matter how long the conversation is.

## ✨ Features

- ⚡ **Immediate Performance:** Say goodbye to lag and stuttering when typing or scrolling.
- 🔄 **Dynamic Pagination:** Adds an elegant "Show previous messages" button that loads history on demand without losing your reading position.
- 🎛️ **Configuration Popup:** A modern interface (Glassmorphism) to:
  - Enable / Disable the extension with one click.
  - Customize the number of messages visible on screen simultaneously.
- 💾 **Persistent Memory:** Your preferences are saved and automatically synced to your browser account.
- 🎨 **Native Integration:** The design seamlessly blends with ChatGPT's native dark and light modes.

## 📥 Installation (Developer Mode)

Currently, the extension is not in the Chrome Web Store, but you can easily install it in developer mode:

1. **Download** this repository as a `.zip` file by clicking the green `Code` > `Download ZIP` button, or clone it using git:
   ```bash
   git clone https://github.com/emi2dev/chatgpt-lag-remover.git
   ```
2. **Unzip** the `.zip` file into a folder on your computer.
3. Open your browser (Google Chrome, Microsoft Edge, Brave, etc.) and go to the extensions management page:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
4. Enable **"Developer mode"** (usually located in the top right corner or side panel).
5. Click on the **"Load unpacked"** button.
6. **Select the folder** you just unzipped (the one containing the `manifest.json` file).

And that's it! You can now go to ChatGPT and enjoy a lag-free experience. Remember to pin the extension to your taskbar to quickly access the settings.

## 🛠️ Technologies Used

- **HTML / CSS / JavaScript** Vanilla, no heavy frameworks, for maximum speed and efficiency.
- **Chrome Extensions API (Manifest V3):** Ensuring modern compatibility and current security standards (`storage`, `scripting`).

## 👨‍💻 Author

Created with ❤️ by **emi2dev**.

## ☕ Support the Project

Publishing extensions to the official **Chrome Web Store** requires paying a developer license fee to Google. If you've found this extension useful and would like to see it officially published making it easier to install and self-updating, donations are welcome!

Any contribution helps keep the project alive and covers publication costs.

[❤️ Donate Via PayPal](https://paypal.me/emiliomartintorres)

---

*Note: This extension is an independent open-source project and is not affiliated, associated, authorized, endorsed by, or in any way officially connected with OpenAI.*
