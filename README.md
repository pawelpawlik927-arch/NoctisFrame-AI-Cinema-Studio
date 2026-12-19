# NoctisFrame AI Cinema Studio • 1.0

[Open the studio / Uruchom aplikację](https://pawelpawlik927-arch.github.io/NoctisFrame-AI-Cinema-Studio/)

A bilingual shot planner for filmmakers working with video generators. Start with a two-scene example or plan 5–60 seconds across up to six scenes. The studio creates prompts locally with templates. Rendering happens separately in your video tool. No API keys, analytics or accounts required in the studio.

## Quick start

1. Set a title, target, format and character description. For Image to Video describe the opening frame and attach your image separately in the generator.
2. Select duration, scene count and cuts per scene. Every shot lasts at least one second. Shortening a project may reduce scenes or cuts. Durations are divided evenly and rounded to whole frames.
3. Write each action and optional spoken line. Choose camera, lens, movement, light, atmosphere and style.
4. Select a numbered scene or the entire film. Copy the text or export TXT. Times refer to the full film. Adjust timing to your generator's supported durations.
5. Save locally or download JSON for backup. Import a 1.0 file under My projects. JSON is an editable project format, not a vendor API request. Version 0.1 exports are incompatible.

## Po polsku

1. Podaj tytuł i opisz bohatera. W trybie Image to Video opisz pierwszy kadr i dołącz zdjęcie osobno w generatorze.
2. Wybierz 5–60 sekund, 1–6 scen i 0–3 cięcia w każdej scenie. Każde ujęcie trwa co najmniej sekundę. Skrócenie filmu może zmniejszyć liczbę scen lub cięć.
3. Dodaj akcję, dialogi i dźwięk. Ustaw styl, ruch kamery, obiektyw i światło.
4. Skopiuj opis konkretnej sceny lub całego filmu. Czasy liczone są od początku filmu. Dostosuj je do możliwości swojego generatora. Aplikacja tworzy opisy z szablonów i nie renderuje filmów.
5. Użyj przycisku „Zapisz projekt”. Projekty są dostępne w tej samej przeglądarce pod tym samym adresem. Pobierz JSON i wczytaj go w sekcji „Moje projekty” na innym urządzeniu. Import wymaga formatu 1.0. Zmiana języka zachowuje własne opisy.

## Privacy and offline use / Prywatność

The app saves named projects in browser storage when you click Save. There is no autosave. Clearing site data removes local copies. JSON includes all input fields, including draft scenes hidden after reducing the count. Review it before sharing. TXT contains only the displayed prompt.

Brak automatycznego zapisu. Wyczyszczenie danych witryny usuwa lokalne kopie. Plik JSON zawiera również ukryte pola, w tym szkice po zmniejszeniu liczby scen. Do udostępnienia wybranego opisu użyj TXT.

Open once over HTTPS and wait for “Offline ready”. Use Install if offered, or the browser's installation menu. Otwórz online i poczekaj na „Dostępna offline”. Jeśli przeglądarka obsługuje instalację, wybierz „Instaluj” lub użyj jej menu.

## Development

Serve the repository root with a local HTTP server on localhost. No build step. Keep the manifest, both PNG icons, service worker and index together. For GitHub Pages publish the root of main. Increase the cache version in sw.js when changing the offline bundle.

Before a release, verify both languages, narrow screens, a 5-second project, 6 scenes at 60 seconds, reference prompts, TXT selection and JSON export/import. Check offline reload after initial caching. Issues and contributions are welcome in Polish and English.

MIT • Independent project. No affiliation with the named model or camera providers.
