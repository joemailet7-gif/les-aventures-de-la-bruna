# Context per a una IA o equip que reprèn el projecte

## Objectiu i forma de treballar

«Les aventures de la Bruna» és un videojoc web infantil en català per a la Bruna, de 7 anys i nivell aproximat de primer de primària. Ha d'ensenyar matemàtiques, llengua, música i lògica a través d'aventures, personatges i reptes divertits, amb qualitat visual alta. L'usuari, Josep, vol dirigir-ne l'evolució parlant amb l'assistent, sense haver de passar manualment els resultats entre converses.

Actua amb autonomia en les decisions habituals; parla en català; revisa abans de modificar; conserva el que funciona; implementa, prova i corregeix. Si el navegador o el dispositiu real no estan disponibles, indica-ho. No presentis un prototip com a obra gràfica acabada. Després de cada entrega, facilita un HTML autocontingut descarregable per mòbil i, quan sigui possible, el projecte en ZIP. L'usuari vol una manera senzilla de provar l'última millora des d'Administració en una partida temporal.

## Base actual i arquitectura real

Versió 0.84.0, TypeScript + Vite + Three.js, aplicació estàtica client. No hi ha servidor de comptes. Node és per al desenvolupament i l'empaquetat. El joc publicat com a HTML integra imatges, fonts, scripts i models; `projecte/art/empaqueta.mjs` genera el fitxer des de `dist/`.

**No descriguis tot el joc com a 3D real.**

- Bosc inicial: `src/world.ts`, Three.js amb models GLB i terreny 3D; `src/illustrated.ts` és una alternativa il·lustrada si WebGL2 falla. Hi ha col·lisions, pont, aigua i càmera.
- Les dotze zones exteriors posteriors usen `src/region-world.ts`: imatges WebP isomètriques, sprites i elements dibuixats en Canvas. La Bruna camina sobretot per camins restringits, calculats a `src/level-layout.ts`; no són paisatges 3D complets. L'usuari ha detectat aquesta diferència i voldria més llibertat i immersió. Una prova en una sola zona abans de migrar-ho tot és una proposta, no una decisió definitiva de convertir tot el joc a 3D.
- Botiga: `src/shop-world.ts`, interior basat en imatge, moviment i interaccions; hi ha un mateix catàleg a les botigues actualment. L'entrada requereix proximitat i toc explícit.
- Habitació: `src/decor-room.ts`, híbrid d'imatges i elements 3D; té fallback Canvas. Hi ha decoració adquirida/col·locada i projeccions; no és una habitació enterament modelada en 3D.
- Animació d'en Marcel: `src/marcel-motion.ts` i sprites en `public/illustrat/marcel*.webp`; diferents postures i interpolació visual, no esquelet 3D ni una animació realment contínua. L'última versió saluda, observa un invent, mira pel telescopi i es gira cap a la Bruna; falta inspecció real a la pantalla.

## Mapa de fitxers

| Fitxer | Funció |
| --- | --- |
| `src/main.ts` | Orquestració, modes, transicions i entrades a les zones. |
| `src/ui.ts`, `src/*.css` | Panells, botons, diàlegs, validació, botiga i presentació. |
| `src/regions.ts` | Ordre i metadades de les zones, desbloquejos i ruta de l'atles. |
| `src/level-layout.ts` | Entrades, sortides, parades, trajectes, límits de moviment i posició de les botigues. |
| `src/region-world.ts` | Dibuix, sprites, càmera i moviment de les zones il·lustrades. |
| `src/world.ts`, `src/illustrated.ts` | Dos modes del bosc inicial. |
| `src/chapters.ts`, `src/chapter-pages.ts` | Definicions i validació de reptes; pantalles d'activitats. |
| `src/new-adventures.ts` i fitxers especialitzats | Contingut de les aventures; veure també `hockey-cones.ts`, `word-puzzles.ts`, `cave-*`, `tower.ts`, `football*.ts`. |
| `src/progress.ts` | Esquema, migracions, localStorage, recompenses i validació de desament. |
| `src/regional-arcade.ts`, `src/sudoku.ts` | Màquines, generació de preguntes i sudokus. |
| `src/shop-world.ts`, `src/decor*.ts`, `src/decor-room.ts` | Botiga, compres, objectes i habitació. |
| `src/audio.ts`, `src/music.ts` | Àudio i cinc melodies sintetitzades localment. |
| `src/question-bank.ts`, `src/test-screens.ts`, `src/game-menu.ts` | Catàleg adult, proves temporals i Administració. |
| `qa/core.test.mjs` | Proves de lògica, migració, economia i altres comportaments. |
| `public/illustrat/`, `public/models/` | Imatges i models locals utilitzats pel joc. |
| `art/`, `notices/` | Scripts i documents relacionats amb generació de recursos i avisos. |

La clau localStorage és `aventures-bruna-v1`; el format actual té `version: 2` i inclou migracions. Els noms de la clau i de la versió de l'esquema no són la versió comercial del joc. No esborris, reiniciïs, sobreescriguis ni canviïs formats sense una migració i proves amb dades de versions anteriors. Atenció: `file://` pot tenir regles d'origen particulars segons el navegador; no s'ha confirmat que una descàrrega nova reutilitzi la partida anterior.

## Pantalles actuals

Ordre normal de progrés: bosc dels nombres → vall dels fanalets → turó dels molins → plaça de les parades → hort dels conills → clariana del futbol → placeta de l'Abril → muntanya → bosc de les paraules → coves de la llum → festival → pista d'hoquei patins → jardí dels estels. Les condicions exactes, com els cistells de la Gla, es verifiquen a `regions.ts` i `progress.ts`. Hi ha botigues, recreatives, habitatge, quadern, mapa i Administració.

Les sortides han de connectar visualment: si una pantalla acaba a dalt la següent entra per baix; si surt a la dreta la següent entra per l'esquerra, i a l'inrevés. Variar direccions per evitar que totes vagin de baix a dalt. No moure arbitràriament els punts de col·lisió sense comprovar el decorat i tots els sentits de viatge.

## Personatges i relacions conegudes

- **Bruna**, protagonista, 7 anys. L'usuari prefereix cabells llisos sense cuetes i un to rosa castany suau.
- **Marc**, amic de futbol; la seva germana petita és **Abril**. Abril no és germana de la Bruna.
- **Martí i Martina**, amics d'escola i muntanya; **Aina** és la germana petita d'en Martí. Abril i Aina comparteixen la torre.
- **Leo i Clàudia**, amics de gimnàstica. **Àlex** és germà petit d'en Leo; **Jana i Berta** són germanes petites de la Clàudia. Ja apareixen en una primera història conjunta al festival; no és una aventura completa per cadascú.
- **Jan** ha d'aparèixer amb la Jana i la Berta en una història futura; no s'ha especificat cap parentiu.
- **Benet**, 9 anys, juga a **hoquei patins al CP Manlleu**. Cal evitar la iconografia d'hoquei gel: patins de quatre rodes en dos eixos, estic corbat i bola; la indumentària actual s'inspira en el groc i vermell, sense reproduir ni afirmar l'equipació oficial exacta.
- **Marcel**, cosí de la Bruna, 7 anys, li agraden l'espai i els invents. Ja té una missió inicial.
- Cosina de 9 anys, rossa i aficionada al patinatge: el nom es va transcriure «Narina»; **cal confirmar-lo**. Nen de 6 anys, molt ros i aficionat al trial en bicicleta: el nom es va transcriure «magia»; **cal confirmar-lo**. No inventar noms ni parentius.
- **Roc** i **Gla** són mascotes que s'afegeixen progressivament; preservar les condicions i la persistència.

## Preferències de disseny que condicionen el treball

Prioritat a la qualitat gràfica i un estil coherent, acolorit i atractiu; controls grans i tàctils; animacions suaus, sense parpelleigs forts. La Bruna ha de tenir una mida visible. En entrar a l'habitació o la botiga s'ha de poder moure; l'habitació comença buida i s'omple quan es compren i col·loquen objectes. La casa de la Bruna ha de ser diferent de les botigues; els edificis comercials han de semblar botigues modernes, discretes i prou grans.

Les banderes, els cartells de canvi de pantalla, les portes i altres objectes s'han de destacar quan la Bruna s'hi acosta i mostrar una etiqueta clara que cal tocar: l'usuari va corregir el comportament d'entrada automàtica. Els cartells de sortida han de ser al final del camí i no tapar la botiga. A les botigues, il·luminar/ressaltar els objectes interactius de manera integrada i facilitar-ne el toc. Evitar fletxes de moviment si hi ha el joystick habitual.

A les preguntes es manté el **botó de validar**; després de mostrar el resultat, l'usuari prefereix avançar o tancar automàticament, sense un botó obligatori de «següent». Les activitats han de ser variades i adequades a 7 anys, amb pistes amables. En paraules es prefereix majoritàriament ordenar **lletres**; alguna activitat sil·làbica és acceptable. Les proves de l'hort han de tenir sudokus variats. Hi ha idees de monedes, pagaments, música, laberints i patrons. No afegeixis pagaments reals, anuncis ni funcions de pujada de fotos.

Les màquines cobren **1 moneda fictícia per partida** i poden concedir **fins a 3**; el cobrament i el premi han de ser visibles i evitar càrrecs/premis duplicats. No confondre euros didàctics amb la moneda fictícia. Comprova les regles concretes al codi; l'antic full de ruta descriu també versions gratuïtes ja superades.

En cas de conflicte, l'ordre és: instruccions explícites més recents de l'usuari → `FULL_DE_RUTA_PRIORITZAT.md` i codi actual → documents històrics. Molts fragments històrics proposen un botó de «següent» o una recreativa gratuïta i no són l'última preferència.
