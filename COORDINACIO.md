## Candidat revisat, sense publicar — art fidel de la tercera tanda
- Conserva tot el candidat anterior validat (inclou Sudoku, balança, espurnes, paraules, portada i entrada optativa de pantalla completa).
- Nous recursos webp originals generats amb ImageGen (làmines separades amb alfa, retall de sprites i textures; 10 fitxers, cap imatge amb la UI incrustada). Pots de vidre blau/rosa, cuques amb volum, moneda gravada, bossa de cuir, paradeta, tauler amb veta i fulles; peça i forat SVG amb geometria real dinàmica, sense deformar la il·lustració. Les dades reals, validació, controls i noms continuen sent HTML/JS. No s'incorpora Three.js, atès que les animacions amb CSS i SVG són més lleugeres.
- Les cuques seleccionades apareixen també dins del pot i es poden recuperar/reassignar des de la safata. Les monedes mantenen valors reals en euros i cèntims i el total és llegible. La forma i la rotació segueixen els models reals del joc.
- Candidat pendent d’aprovació; no s’ha publicat ni canviat el repositori remot.

## Candidat pendent d’aprovació · tercera tanda de reptes i ajustos mòbils
- Reparteix per igual, Paga amb monedes i Formes i girs: maquetació pròpia Conte il·lustrat; preservades dades i mecàniques reals.
- Sudoku: verdures completes, noms només accessibles, goma conservada. Espurnes i pilots adaptats a l’àrea visible real (dvh), sense selecció involuntària de text; Comprova visible. Ordena les lletres: una fila de resposta, fins a 10 lletres; el banc conserva les dues files.
- Balança: només el comptador de pesos, agulla real d’equilibri; la suma no es revela.
- Portada: sense boira borrosa, fons original nítid. Set botons visibles.
- Per a El Raconet: opt-in explícit `?remena=1&fullscreen=1` al primer clic, consumit, sense reentrar en sortir. El portal ha d’afegir el senyal només quan està en fullscreen.
- QA Chromium mòbil: 35 entrades de Jocs i 20 proves de regressió a cinc mides; tres reptes resolts a quatre mides, selector Sudoku 3×3/4×4, 9 espurnes amb pista i eliminació; agulla menys/igual/més, menú i fullscreen. Build correcte; 187/188 unitàries, una fallada ja existent de coordenades de fanals. No publicat.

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

- 30/12/2026 · ChatGPT · chatgpt/drag-reptes. Candidat local: goma de memòria musical i arrossegament a posicions concretes; manté tocar i validació. No publicat.
- 31/12/2026 · ChatGPT · chatgpt/playtest-first-half-20261231. Revisió de les nou primeres zones: reintent de Formes i girs, fanal de l'hort i correccions de maquetació en horitzontal de cistells i formes. Publicació autoritzada.
- 31/12/2026 · ChatGPT · chatgpt/playtest-second-half-20261231. Reversió individual de cons, cintes, passos i obstacles; vinyetes i llegibilitat d'Ordena la història millorades. Publicació autoritzada.
- 31/12/2026 · ChatGPT · chatgpt/play-icon-center. Centrat el triangle del botó Escolta la melodia. Proves de reproducció i centrat en cinc mides de pantalla; publicació autoritzada.
