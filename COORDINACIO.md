# Coordinació multi-IA · Les aventures de la Bruna

## 29/12/2026 · Segon grup de tres reptes · candidat

Candidat de tres reptes addicionals (no publicat): Ordena les lletres, Memòria musical i Completa el patró. Marc del segon mockup i il·lustracions del joc, sense modificar la lògica: totes les fitxes de paraules (incloses les repetides), tres instruments reals i els dos fanalets que falten. Pista al títol, accions secundàries en opcions, botó Comprova i desament/progrés originals. Es conserven els tres pilots publicats i altres pantalles. Proves de Chromium en 320×568, 390×844 i 844×390 i sis partides resoltes al menú de Jocs. No s'ha provat un dispositiu físic.

## 29/12/2026 · Tres reptes il·lustrats · candidat

Candidat de tres pantalles (no publicat): composició del mockup de les espurnes, el mercat i el Sudoku. Marc proporcionat a la pantalla útil, il·lustracions originals, botons de peces/pesos i llavors intactes, comprovació única, pista, menú secundari i recompenses. Es mantenen les altres pantalles i l'estat de les partides. Proves de Chromium en 320×568, 390×844 i 844×390; no s'ha provat un dispositiu físic.

Aquest document coordina el desenvolupament simultani entre diverses IAs (`Antigravity` i `ChatGPT`) sobre el repositori de **«Les aventures de la Bruna»**, per evitar conflictes i tenir sempre clar què està tocant cadascú.

## Regles de convivència Git i coordinació

1. **Sincronitza abans de començar**: executa sempre `git pull` abans d'iniciar qualsevol tasca.
2. **Treballa en branques separades**: crea una branca pròpia (`antigravity/<nom-tasca>` o `chatgpt/<nom-tasca>`) en lloc d'editar directament `main`. Cada `push` a `main` executa `.github/workflows/deploy.yml` i publica automàticament a GitHub Pages.
3. **Registra la tasca abans i després**:
   - Abans de començar a editar codi, anota la teva tasca i els fitxers principals a la taula **En curs**.
   - En acabar, mou la fila a **Últimes entregues**, actualitza `ESTAT.md` (i la resta de documentació que pertoqui) i deixa la taula **En curs** neta.
4. **Evita xocs en fitxers centrals**: coordina o evita modificar simultàniament `src/main.ts`, `src/ui.ts`, `src/progress.ts`, `ESTAT.md` i `ROADMAP.md`.
5. **Verificació mínima abans de fusionar a `main`**:
   - `npm run build` (`tsc --noEmit && vite build`) sense errors.
   - `npm test` (la fallada prèvia coneguda `orchard 0.13,0.58` no bloqueja, però no s'han d'introduir fallades noves).

## En curs

| IA | Branca | Zona / Tasca | Fitxers principals | Estat | Actualitzat |
| --- | --- | --- | --- | --- | --- |

## Pròximes tasques / Cua compartida

- Revisar la Clariana en Android físic i integrar la branca completa amb llibre. Fer servir carpetes de treball independents per a tasques simultànies.

- **Verificació visual i en dispositiu real**: comprovar en navegador i en Android físic els últims canvis de l'Hort dels Conills (conills 3D, bancals i Sudoku a pantalla completa).

## Últimes entregues

- 29/12/2026 · ChatGPT · chatgpt/portada-compacta. Menú principal reequilibrat en dues columnes amb Aventura destacada; candidat local, no publicat. Fitxers: `src/conte-illustrat.css`, `src/game-menu.ts`.

- 29/12/2026 · ChatGPT · chatgpt/conte-illustrat. Menú de conte i marc comú de proves amb validació explícita; candidat local, no publicat.

- 27/12/2026 · ChatGPT · chatgpt/pin-administracio. Porta local del menú de proves amb PIN, reblocatge en tornar al menú principal i prova tàctil simulada. No és autenticació de servidor.

- 21/12/2026 · ChatGPT · chatgpt/trams-roure. Clariana amb transport, nusos i rescat al roure. Validada localment amb salts de prova. Pendent de publicació.

| Data | IA | Branca | Resum | Referència |
| --- | --- | --- | --- | --- |
| 17/12/2026 | ChatGPT | chatgpt/escala-marc | Sis reptes d’escala, animació de la Gla, gol i llibre. Entrega local | ESTAT.md |
| 16/12/2026 | ChatGPT | chatgpt/clariana-marc | Rescat, sis mesures, gol i llibre | ESTAT.md |
| 16/12/2026 | Antigravity | `main` | Visibilitat del Sudoku a pantalla completa, conill 3D amb `LatheGeometry` i cuques sobre els bancals de l'Hort | `ESTAT.md` |
