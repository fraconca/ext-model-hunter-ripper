![Model Hunter Ripper Cover](assets/cover.png)

# Model Hunter Ripper

**Model Hunter Ripper** is a Chrome Extension (Manifest V3) designed to extract and download 3D models and high-resolution textures directly from Sketchfab's WebGL viewer.

## What It Does

When you open a 3D model on Sketchfab, the extension hooks into the viewer's rendering pipeline in the page context (`MAIN` world) to capture mesh geometry and texture data as they are loaded:

1. **Model Page (`TRY DOWNLOAD`)**: On Sketchfab model pages, a floating **TRY DOWNLOAD** button appears in the top-right corner, allowing you to open the clean embed viewer ready for extraction.
2. **Viewer Extraction (`DOWNLOAD MODEL`)**: Once the 3D model is loaded in the viewer, a floating **DOWNLOAD MODEL** button (always pinned above the WebGL canvas) lets you export the model's geometry and materials packaged into a `.zip` archive using **JSZip** and **FileSaver**.
   - Shows an animated spinner (`Baixando...`) while the archive is being generated.
   - Switches to a red **ERRO** state if an extraction or packaging error occurs.
3. **Download History & URL Check (Popup)**:
   - Displays whether the **current tab's URL** has already been downloaded by the extension, along with the file count and last download timestamp.
   - Lists all downloaded files with a search filter (by file name, model name, or URL), type badge (`3D` / `Texture`), and a **Clear** button.
4. **Multilingual Support (`i18n`)**:
   - Automatically adapts to the browser language with support for **English (`en`)**, **Portuguese (`pt_BR`)**, **German (`de`)**, and **French (`fr`)**.

## Installation (Developer Mode)

1. Open `chrome://extensions/` in Google Chrome (or `brave://extensions/` in Brave).
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select this repository's root folder.

## Testing Languages (macOS)

You can simulate any supported locale (`en-US`, `pt-BR`, `de`, `fr`) in an isolated browser window without affecting your main profile:

**Google Chrome:**

```bash
open -n -a "Google Chrome" --args --lang=fr --user-data-dir=/tmp/chrome-fr
```

**Brave Browser:**

```bash
open -n -a "Brave Browser" --args --lang=fr --user-data-dir=/tmp/brave-fr
```

Replace `fr` with `de`, `pt-BR`, or `en-US` to test the other languages, then load the extension in `chrome://extensions/` (or `brave://extensions/`) and open the popup.

## Credits

This extension is based on the original userscripts created by **Risk**:
- **Sketchfab Model Ripper V5+** (`v0.9.1`)
- **Sketchfab Texture Dumper V5+** (`v0.0.3`, MIT License)
- Original repository: [https://github.com/gamedev44/Fabulous-Ripper](https://github.com/gamedev44/Fabulous-Ripper)


