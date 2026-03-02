<div align="center">
  <img src="icon.png" alt="ChatGPT Lag Remover Logo" width="128" height="128">
  <h1>ChatGPT Lag Remover</h1>
  <p>Una extensión para navegadores Chromium que elimina el lag en conversaciones largas de ChatGPT mediante paginación inteligente de mensajes.</p>
</div>

---

## 🚀 El Problema

Cuando tienes una conversación muy larga en ChatGPT, la página web intenta cargar y mantener en memoria toda la historia del chat. Esto provoca un consumo excesivo de recursos, haciendo que el navegador vaya lento, el scroll a tirones y añadir nuevos mensajes sea una experiencia frustrante.

## 💡 La Solución

**ChatGPT Lag Remover** inyecta un script ligero en la página que oculta inteligentemente los mensajes antiguos de la conversación, dejando visibles únicamente los más recientes (por defecto los últimos 10). 

Al liberar al navegador de renderizar cientos de elementos complejos simultáneamente, **el rendimiento vuelve a ser instantáneo**, sin importar lo larga que sea la conversación.

## ✨ Características

- ⚡ **Rendimiento Inmediato:** Adiós al lag y tirones al escribir o hacer scroll.
- 🔄 **Paginación Dinámica:** Añade un elegante botón para "Mostrar mensajes anteriores" que carga el historial a demanda sin perder tu posición de lectura.
- 🎛️ **Popup de Configuración:** Una interfaz moderna (Glassmorphism) para:
  - Activar / Desactivar la extensión con un clic.
  - Personalizar el número de mensajes visibles en pantalla simultáneamente.
- 💾 **Memoria Persistente:** Tus preferencias se guardan y sincronizan automáticamente en tu cuenta del navegador.
- 🎨 **Integración Nativa:** El diseño se funde perfectamente con el modo oscuro y claro nativo de ChatGPT.

## 📥 Instalación (Modo Desarrollador)

Actualmente la extensión no está en la Chrome Web Store, pero puedes instalarla fácilmente en modo desarrollador:

1. **Descarga** este repositorio como un archivo `.zip` haciendo clic en el botón verde `Code` > `Download ZIP`, o clónalo con git:
   ```bash
   git clone https://github.com/TU-USUARIO/chatgpt-lag-remover.git
   ```
2. **Descomprime** el archivo `.zip` en una carpeta de tu ordenador.
3. Abre tu navegador (Google Chrome, Microsoft Edge, Brave, etc.) y ve a la página de gestión de extensiones:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
4. Activa el **"Modo de desarrollador"** (suele estar en la esquina superior derecha o en el panel lateral).
5. Haz clic en el botón **"Cargar descomprimida"** (Load unpacked).
6. **Selecciona la carpeta** que acabas de descomprimir (la que contiene el archivo `manifest.json`).

¡Y listo! Ya puedes ir a ChatGPT y disfrutar de una experiencia sin bloqueos. Acuérdate de anclar la extensión en la barra de tareas para acceder rápidamente a la configuración.

## 🛠️ Tecnologías Usadas

- **HTML / CSS / JavaScript** Vanilla, sin frameworks pesados, para máxima velocidad y eficiencia.
- **Chrome Extensions API (Manifest V3):** Asegurando compatibilidad moderna y estándares de seguridad actuales (`storage`, `scripting`).

## 👨‍💻 Autor

Creado con ❤️ por **emi2dev**.

## ☕ Apoya el Proyecto

Publicar extensiones en la **Chrome Web Store** oficial requiere pagar una licencia de desarrollador a Google. Si te ha sido útil esta extensión y te gustaría verla publicada oficialmente para que sea más fácil de instalar y se actualice sola, ¡las donaciones son bienvenidas!

Cualquier aporte ayuda a mantener el proyecto vivo y a cubrir los costes de publicación.

[❤️ Donar Via PayPal](#)

---

*Nota: Esta extensión es un proyecto de código abierto independiente y no está afiliada, asociada, autorizada, respaldada por, ni conectada oficialmente de ninguna manera con OpenAI.*
