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

# Estat del projecte

## 29/12/2026 · Segon grup de tres reptes · candidat

Candidat de tres reptes addicionals (no publicat): Ordena les lletres, Memòria musical i Completa el patró. Marc del segon mockup i il·lustracions del joc, sense modificar la lògica: totes les fitxes de paraules (incloses les repetides), tres instruments reals i els dos fanalets que falten. Pista al títol, accions secundàries en opcions, botó Comprova i desament/progrés originals. Es conserven els tres pilots publicats i altres pantalles. Proves de Chromium en 320×568, 390×844 i 844×390 i sis partides resoltes al menú de Jocs. No s'ha provat un dispositiu físic.

## 29/12/2026 · Tres reptes il·lustrats · candidat

Candidat de tres pantalles (no publicat): composició del mockup de les espurnes, el mercat i el Sudoku. Marc proporcionat a la pantalla útil, il·lustracions originals, botons de peces/pesos i llavors intactes, comprovació única, pista, menú secundari i recompenses. Es mantenen les altres pantalles i l'estat de les partides. Proves de Chromium en 320×568, 390×844 i 844×390; no s'ha provat un dispositiu físic.

## 29/12/2026 · Portada compacta

La portada no depèn de l’alçada dels botons: una acció principal i dues columnes, menú sencer accessible a les resolucions comprovades. Queden intactes el progrés, l’aventura i els jocs. Candidat local; pendent publicar.

## 29/12/2026 · Conte il·lustrat i marc comú dels minijocs

Candidat local a partir de 0.101.0, sense publicar. Disseny de menú Conte il·lustrat i pantalla de repte basada en l’opció Hort encantat però amb decoració forestal neutra, sense imposar un hort a altres activitats. Segell reformat com a botó verd amb text explícit; es mantenen els estats i la lògica. Títol i regla del Sudoku recuperats. La mida dels sprites de mapa i botiga baixa de 120→94 i 150→110 px, respectivament, sense tocar el moviment ni la posició dels peus. Compilació correcta. 187/188 proves de nucli, amb l’únic error conegut i documentat del voral a l’Hort (orchard 0.13,0.58). Proves visuals del menú i cinc jocs a 320×568, 390×844, 844×390 i cinc reptes addicionals a 390×844; entrada de catàleg, retorn i preservació de progrés de pràctica. No s’ha provat en un Android físic.

- 27/12/2026: menú d’administració amb PIN local; les pestanyes de proves, música i preguntes demanen el codi abans d’obrir-se. Es torna a bloquejar en retornar al menú principal. Build correcte i 187/188 proves (fallada coneguda de l’Hort); navegador 390×844, PIN erroni/cancel·lació/correcte/reblocatge verificats.

## Retirada de la Gla de l’Hort i primer bancal en 3 × 3

- **La Gla fora de l’Hort (`src/orchard-scenery.ts`, `src/orchard-mission.ts`, `src/main.ts`)**: S’ha tret la presència de la Gla de l’escena de l’Hort dels Conills perquè pugui aparèixer més endavant en una altra pantalla. En completar el tercer bancal, la càmera se centra en el bancal 3 amb espurnes i els conillets celebren el final amb en Roc i la Bruna, dirigint-los cap a *La Clariana del Futbol*.
- **Primer bancal en 3 × 3 (`src/orchard-scenery.ts`)**: Eliminada la quarta columna de verdures del primer bancal i ajustat el requadre (`u: 0.6–0.736, v: 0.646–0.728`) perquè les nou verdures quedin centrades dins la fusta i la terra, igual que els altres dos bancals.

Verificat amb `tsc --noEmit && vite build` sense errors i **187 de 188** proves automatitzades passades (`npm.cmd test`, només la fallada prèvia `orchard 0.13,0.58`). Pendent de comprovació visual en navegador i en Android físic.

## 22/12/2026 · Conill 3D sense roba i caus a l’Hort dels Conills

- **Nou model 3D `public/models/conill-hort.glb`**: Substituït pel model `conill.glb` lliurat per l’usuari (2.34 MB, node arrel `Conill`, 4 textures incrustades i sis animacions: `rutina_cau_a_cau`, `sortir`, `correr`, `salt`, `entrar`, `repos`).
- **Dos conills fora del camí amb oclusió de vegetació (`src/rabbit-motion.ts`, `src/regional-foreground.ts`, `src/orchard-scenery.ts`)**: Un conill **marró en recorregut vertical** sobre la gespa centre-superior (`[0.515, 0.285]` ↔ `[0.515, 0.390]`) i un conill **blanc en recorregut horitzontal** sobre la gespa inferior entre el camí i el Bancal 1 (`[0.435, 0.625]` ↔ `[0.555, 0.625]`). Afegides 7 màscares de primer pla d’arbres i plantes (`arbre-centre-florit`, `margarides-centre`, `planta-centre-baixa`, `arbre-inferior-prat`, `planta-margarida-baixa`, `roseta-vora-bancal`, `flors-roses-bancal`) perquè qualsevol planta o arbre davant dels conills es pinti per sobre d’ells. Els caus incorporen terra càlida difuminada i brins d’herba verda.
- **Pelatge marró i blanc (`src/rabbit-model.ts`)**: Intercanvia la textura original de pelatge marró (`pelvis`) amb la blanca crema (`tail`) del mateix `conill-hort.glb` segons la variant (`0` marró, `1` blanc), conservant el detall i les proporcions del model lliurat.

## Millores del conill 3D saltador, acostament als bancals i «Salta la prova» al Sudoku

- **Botó «Salta la prova» al Sudoku (`src/main.ts`)**: Corregida la comprovació `if (finished)` a `if (finished !== false)` dins `sudokuInput`, ja que saltar la prova retorna `0` monedes i `0` era avaluat com a fals.
- **Acostament als tres bancals (`src/level-layout.ts`, `src/orchard-mission.ts`, `src/main.ts`)**: Afegits trams caminables fins a la vora de cada un dels tres bancals (`[1.15, 4.1]`, `[-2.2, -0.4]`, `[-0.25, -4.4]`) i ampliat el radi d’activació a `1.15` perquè la Bruna pugui acostar-s’hi molt més per començar la prova.
- **Conills 3D que salten d’un lloc a l’altre (`src/rabbit-model.ts`, `src/orchard-scenery.ts`)**: Millorades les proporcions i expressivitat del conill 3D (cap més gran i dolç, floc de pèl, ulls amb iris càlid i doble reflex, cos arrodonit i orelles corbades) i afegida animació de salts parabòlics entre tres punts al voltant de cada bancal.

Verificat amb `tsc --noEmit && vite build` sense errors i **187 de 188** proves automatitzades passades (`npm.cmd test`, només la fallada prèvia `orchard 0.13,0.58`). Pendent de comprovació visual en navegador i en Android físic.

## 21/12/2026 · L’escala d’en Marc

Tres trams al camí en lloc de les taules. En Marc els porta al roure després de cada parell de reptes. L’escala s’alça, la Gla recupera la pilota i en Marc dona les gràcies sense travessar l’arbre. Mateix progrés i recompenses. Build i HTML correctes. Chrome 390 × 800 amb partida temporal i salts dels sis reptes fins al llibre. 187/188 proves correctes, es manté orchard 0.13,0.58. Pendent Android físic i repetició manual dels puzles.


## 17/12/2026 · L’escala d’en Marc

La Clariana manté les tres parades i els sis encerts. Als dos bancs es munten la base i el tram central. Al roure s’acaba l’escala. La Gla hi puja i empeny la pilota perquè en Marc pugui marcar. Es conserva el paisatge renovat, la botiga, les cuques, el capítol «Un gol en equip» i la sortida a la placeta de l’Abril.

Compilació correcta. Passen 186 de 187 proves. Continua la fallada anterior de l’Hort (orchard 0.13,0.58). S’han verificat 3.000 taulers, solucions alternatives, la represa amb dos reptes ja fets i el premi únic. A Chrome, partida temporal d’Administració, sis reptes amb tocs i arrossegaments simulats, escenes del rescat i llibre. Revisió en vertical a 390 × 800 i 360 × 740 i del repte final a 320 × 600. Pendent Android físic.

Entrega local «Les-aventures-de-la-Bruna-Escala-i-Gol.html».

## 16/12/2026 · La pilota d’en Marc

A la sisena pantalla, dos bancs i una canya activen les sis mesures de la Clariana. Les cuques tornen al roure després del segon banc. El rescat acaba amb tres tocs, gol i la pàgina «Un gol en equip». La sortida porta a la placeta de l’Abril.

Compilació correcta. Passen 184 de 185 proves, inclosa la nova comprovació de la trajectòria i del llibre. Persisteix la fallada anterior orchard 0.13,0.58. Chrome amb perfil temporal, Administració i vista tàctil simulada de 390 × 800 i 360 × 740. Completats els sis reptes amb la barra a l’HTML autònom. També s’han provat la represa amb quatre encerts, el retorn, la relectura i la sortida en vista d’escriptori. Pendent Android físic i mesura de rendiment al dispositiu.

El commit ed9dd6d de main recull una versió parcial de la Clariana. La branca chatgpt/clariana-marc completa la integració amb la imatge del llibre.

## Visibilitat del Sudoku, conills 3D amb LatheGeometry i cuques sobre els bancals

- **Taula del Sudoku visible a pantalla completa (`src/storybook-chapters.css`)**: Corregit el col·lapse del contenidor `.sudoku-stage` en treure la capçalera (`grid-template-rows: minmax(0, 1fr)` a `.storybook-sudoku.storybook-game` i `min-height: 180px` / `140px` a `.sudoku-stage`).
- **Conill 3D millorat (`src/rabbit-model.ts`)**: Modelat més suau i expressiu amb `LatheGeometry` per al cos i les orelles corbades, espai de color `SRGBColorSpace` + `ACESFilmicToneMapping`, ulls amb doble reflex, celles, somriure, bigotis, mocador amb botó daurat i escala ampliada (`1.28`).
- **Cuques i marca activa damunt dels bancals (`src/orchard-scenery.ts`)**: Les cuques de llum orbiten directament damunt de cada bancal pendent (`BED_CENTERS`) i el cercle actiu i la zona tàctil se situen sobre el bancal corresponent, mantenint la parada caminable de la Bruna al voral del camí.

Verificat amb `tsc --noEmit && vite build` sense errors i **183 de 184** proves automatitzades passades (`npm.cmd test`, només la fallada prèvia `orchard 0.13,0.58`). Pendent de comprovació visual en navegador i en Android físic.

## Conills 3D, nou diorama de l’Hort i Sudoku a pantalla completa

- **Conills 3D articulats (`src/rabbit-model.ts`)**: Substituït el conill 2D per un model 3D Three.js amb tres variants de mocador, orelles articulades, cua esponjosa, potetes que saluden quan la Bruna s’acosta, gir del cap cap a la protagonista i saltirons de celebració.
- **Nou fons adaptat a la història (`public/illustrat/pantalla-orchard-historia.png`)**: Nou diorama 3D isomètric amb tres bancals de terra remenada buits alineats amb les tres parades i el berenador, sense animals estàtics ni escletxes. Les verdures (pastanagues, tomàquets, enciams i albergínies) broten animades dins de cada bancal en completar la parada (`src/orchard-scenery.ts`, `src/region-world.ts`).
- **Sudoku a pantalla completa i explicació per conversa (`src/sudoku.ts`, `src/ui.ts`, `src/storybook-chapters.css`, `src/orchard-mission.ts`)**: S’ha tret el text explicatiu superior del tauler i el títol redundant perquè el bancal ocupi tota la pantalla amb caselles i icones més grans. Les regles del Sudoku `3×3` i `4×4` s’expliquen ara dins de les converses amb el conillet.

Verificat amb `tsc --noEmit && vite build` sense errors i **183 de 184** proves automatitzades passades (`npm.cmd test`, es manté només la fallada prèvia del voral `orchard 0.13,0.58`). Pendent de comprovació visual en navegador i en Android físic.

## Les pistes de la Gla i el retrobament a l’Hort dels Conills

S’han substituït les tres pedres màgiques de l’Hort dels Conills per una missió narrativa dinàmica en tres parades (*Les pistes de la Gla*, `src/orchard-mission.ts`, `src/orchard-scenery.ts`, `src/orchard-trail-emblem.ts`) amb Sudokus de verdures a totes tres parades (`2 × 3×3` al primer bancal, `3×3` + `4×4` al segon bancal i `2 × 4×4` al berenador del nord):

- **Arribada i tres parades vives**: En entrar, en Roc, un conillet i la Bruna inicien la cerca de les tres pistes de la Gla. Els bancals comencen amb terra remenada i aglans escampats; en completar la parada 1, el bancal inferior brota amb espurnes, surt el primer conillet animat i apareix un rastre d’aglans brillants camí amunt. En completar la parada 2, brota el bancal superior, surt un segon conillet i el tros de mapa del llac surt volant des del banc central fins a la Bruna. A la parada 3, la Gla espera al berenador i salta animada cap a la Bruna i en Roc en un retrobament amb espurnes i un tercer conillet.
- **Llibre d’aventures, acompanyant i sortida**: En acabar el retrobament, la Gla s’uneix a l’equip, es pinta la pàgina dreta d’*El meu llibre d’aventures* (`public/illustrat/llibre-capitol-hort.jpg` + emblema de pilota a `src/adventure-book.ts`) i apareix el nou cartell de sortida (`public/illustrat/hort-cartell-pilota.png`, «Clariana →») cap a *La Clariana del Futbol*. També s’ha afegit el botó **Prova la missió de l’hort** a **Administració** (`src/game-menu.ts`, `src/main.ts`).

Verificat amb `tsc --noEmit && vite build` sense errors i **183 de 184** proves automatitzades passades (`npm.cmd test`, inclosa la nova prova de l’Hort, amb la fallada prèvia del voral `orchard 0.13,0.58`). Pendent de verificació visual en navegador i en Android físic.

## Eliminació del Sender de Mitjanit i de la Clariana dels Retrobaments

S’han eliminat del flux principal, del mapa, d’Administració, de l’assignació de jocs i de l’empaquetat les pantalles **El sender de mitjanit** i **La clariana dels retrobaments** (`src/interstage.ts`, `src/progress.ts`, `src/main.ts`, `src/ui.ts`, `src/test-screens.ts`, `src/game-assignment-menu.ts`, `src/companions.ts`, `src/story.ts`, `art/empaqueta.mjs`, `art/empaqueta-proves-escenes.mjs`). S’han retirat `prova-sender.html`, `src/sender-sample.ts` i `src/gla-clearing.ts`, i la càrrega de partides antigues amb `atNightPassage` o `grove: 'branques'` migra automàticament a la Vall o a l’Hort conservant les recompenses històriques.

Passen **182 de 183** proves automatitzades (`npm.cmd test`, només es manté la fallada prèvia del voral de l’Hort `orchard 0.13,0.58`), `tsc --noEmit` + `vite build` passen sense errors i s’ha generat l’HTML autocontingut. Pendent de comprovació visual en navegador i en Android físic.

## Foscor més intensa i pas fluid pel pont de la Vall dels Fanalets

S’ha ajustat la penombra inicial de la Vall dels Fanalets (`src/valley-lanterns.ts`) per fer la foscor més marcada (`rgba(4,9,26, 0.92)` i `daylight` inicial `0.10`) mantenint la revelació càlida dels fanalets (`0.93` al fanalet de mà) i el mateix nivell de claror final en completar la missió.

També s’ha resolt l’encallament al pont de la Vall (`src/scenes-25d.ts`): s’han eliminat els sortints dels pilars que formaven butxaques contra les baranes diagonals a `valley25D.obstacles` i s’ha incorporat lliscament angular suau a `sceneStep(...)` perquè el personatge llisqui naturalment al llarg de les parets diagonals en moure’s amb el joystick.

## Nova pista de patinatge catalana 3D, camí lliure, oclusió i retrat il·lustrat

Substituït el decorat anterior per una illa diorama 3D més gran i realista amb l'estil dels escenaris renovats (`public/illustrat/pantalla-skating-rodes.webp`, `1254 × 1254` amb fons transparent, sense neu, amb flors abundants, arbres mediterranis, faroles il·luminades, pavelló empedrat i pista de terracota), juntament amb el nou retrat il·lustrat d'estil conte de la Nerine per als panells de diàleg i premi (`public/illustrat/nerine-retrat.png`, `254 × 512`, enllaçat a `src/ui.ts` i `art/personatges.mjs`).

Implementada la navegació 2D lliure sobre el camí de sorra i la plaça empedrada (`src/skating-park-path.ts`, `src/level-layout.ts`), l'oclusió ordenada per profunditat al darrere de faroles, bancs, arbres, baranes i la caseta (`skatingForeground` i `skatingExtraForeground` a `src/skating-foreground.ts` i `src/region-world.ts`), les fites reubicades al voral (`src/region-signs.ts`) i les animacions ambientals pròpies (`src/regional-ambient.ts`: halos càlids de faroles, flors i herbes que es gronxen, cinc papallones i pètals en suspensió).

Verificat visualment amb captures en viu a Chrome headless, `tsc --noEmit` + `vite build` sense errors i **181 de 182** proves passades (`npm.cmd test`, només falla la prova prèvia `orchard 0.13,0.58`). Pendent de comprovació en Android físic.

## Redisseny 3D de la Nerine (pista de patins de rodes)

S’ha redissenyat el model 3D articulat de la Nerine (`art/genera-nerine.mjs` -> `public/models/nerine-patinatge.glb`) i s’han regenerat `public/illustrat/nerine-rodes-retrat.webp` i `public/illustrat/nerine-rodes-coreografia.webp`. El nou model conserva exactament els cinc clips originals (`lliscament`, `pirueta`, `angel`, `salt`, `salutacio`), elimina les separacions entre cames, malucs, genolls, turmells, espatlles i colzes amb perfils `LatheGeometry` i articulacions esfèriques contínues, millora el rostre, el cabell rosset amb monyo alt i llaç vermell, el maillot vermell-a-negre amb faldilleta plisada i els patins de quatre rodes, ajusta la mida a la pista (`characterScale = 1.16` a `src/nerine-model.ts`, ~1,49 unitats d’alçada base) perquè quedi lleugerament més alta que la Bruna i accelera la coreografia (`choreographySpeed = 1.65` a 30 fps) per fer el patinatge més àgil.

Verificat visualment amb Chrome headless (SwiftShader) tant el retrat com les vistes frontal, 3/4, lateral, posterior, les cinc postures clau i la pista en viu amb la Bruna. `tsc --noEmit` i `vite build` passen sense errors, i passen 180 de 181 proves automatitzades (es manté la fallada prèvia del voral de l’Hort `orchard 0.13,0.58`). Pendent de verificació en Android físic.

## En Josep humà 3D, carro pausat, cartell de l’aglà i capítol del llibre

Substituïts els antics personatges animals del Mercat i el carro estàtic per un nou model 3D articulat d’en Josep (`src/bernat-model.ts`, `src/bernat-motion.ts`) inspirat en les fotografies de referència (cabell molt curt rapat al zero, sense bigoti, barba curta a la mandíbula amb barbeta gris-blanca, buff fosc al coll, jaqueta verd oliva amb cremallera vermella i botes marrons) i un carro de fusta 3D dinàmic amb càrrega progressiva. El carro comença buit al principi del camí amb en Josep separat al costat saludant la Bruna; en superar cada tanda de bàscules, la càrrega vola suaument durant `2,15 s` amb estela daurada, halo, tres cuques guia i esclat d’espurnes i aparició elàstica (`cargoPop`) en entrar dins el carro, i en Josep l’empeny caminant tranquil·lament fins a la parada següent. El retrat de conversa i del panell de bàscules utilitza `public/illustrat/bernat-retrat.png`, il·lustrat amb l’estil dels personatges de la introducció.

S’han retirat els dos cartells antics del Mercat (inici i final) i, un cop completat el carregament, s’obre el nou capítol del llibre (`public/illustrat/llibre-capitol-mercat.jpg` amb la Bruna, en Roc, en Josep i el carro ple, on la cuca daurada pinta l’emblema de l’aglà dins el medalló buit) i apareix al final del camí el cartell il·lustrat `public/illustrat/mercat-cartell-agla.png` («Hort →»).

Passen 180 de 181 proves automatitzades (inclosa la nova prova de les tres fases d’en Josep i el carro al Mercat; es manté la fallada prèvia del voral de l’Hort `orchard 0.13,0.58`), i la compilació de TypeScript i Vite passa sense errors. Queden pendents la verificació visual en navegador (Chrome sense depuració remota activa) i la comprovació en Android físic.

## Parades vora les tres botigues, retirada del banc i llibre real sense pàgines repetides

S’han situat en Josep i el carro a tocar de cada una de les tres botigues del Mercat (parada de les fruites a la dreta inferior, parada de les verdures a l’esquerra i parada blava a la dreta superior) abans d’aparcar al fons de la plaça, i s’ha retirat el banc del costat de la parada de fruites tant de la il·lustració (`public/illustrat/pantalla-market-renovada.png`) com de les capes i obstacles (`src/scenes-25d.ts`, `src/regional-foreground.ts`, `src/level-layout.ts`). La càrrega surt volant des de l’aparador de cada parada fins al carro (`marketStallSources`), i tant el carro com en Josep tenen col·lisió dinàmica sòlida i dues capes ordenades per profunditat.

També s’ha renovat el comportament d’*El meu llibre d’aventures* (`src/adventure-book.ts`, `src/adventure-book-paint.ts`, `src/adventure-book.css`, `src/game-menu.ts`, `src/ui.ts`) com un llibre físic real sense pàgines repetides: `beginning` (esquerra) → `forest` (dreta, sense girar full) → gir de full → `valley` (esquerra) → `mill` (dreta, sense girar full) → gir de full → `market` (esquerra) → dreta en blanc, pintant la cuca directament a l’esquerra o a la dreta segons la pàgina que toca. Passen 181 de 182 proves automatitzades (es manté únicament la fallada prèvia del voral de l’Hort `orchard 0.13,0.58`), `tsc --noEmit` i `vite build` passen sense errors. Pendents de verificació visual en navegador i en Android físic.

## Botons del menú principal amb medallons il·lustrats

Redissenyat el menú principal (`src/menu-icons.ts`, `src/game-menu.ts` i `src/game-menu.css`) perquè coincideixi amb la maqueta de referència: píndoles de fusta amb doble vora daurada, sanefa floral gravada i medallons a tot color envoltats de fulles per a cada botó, cartell recte amb flor morada i píndola verda i daurada per a **Administració**. Queda pendent la verificació física en Android.

## Volum del menú al 15%, títol final a la introducció i música d’aventura

S’ha ajustat el nivell de la música del menú a un equivalent del `15%` (`menuMusicScale = 0,75`, guany `0,0675` sobre el `20%` per defecte de l’aventura) a `src/music.ts` i `src/audio.ts`. També es mantenen la introducció amb el títol *Les aventures de la Bruna* només al tram final (`14,2–18,2 s`), `Menu.mp3` com a `public/media/musica-menu.mp3` i la rotació de quatre pistes d’aventura (`musica-aventura-3.mp3`, `musica-aventura-1.mp3`, `musica-aventura-2.mp3` i `musica-aventura-4.mp3`). Queda pendent la verificació física en Android.

## Música de fons en MP3

Integrades tres pistes MP3 a `public/media/`: `musica-menu.mp3` (`1Curious Adventure.mp3`) al menú i `musica-aventura-1.mp3` + `musica-aventura-2.mp3` (`3Fresh Winding Path(1).mp3` i `5Forest Adventure.mp3`) alternades durant l’aventura, a un volum de fons suau per defecte (`20%`, guany `0,09`) perquè sobresurtin els efectes de so, amb control lliscant i botons `−`/`+` a **Opcions** i selecció de pistes a **Administració → Música**. Passen 176 de 177 proves automatitzades (es manté la fallada prèvia del voral de l’Hort) i la compilació de TypeScript i Vite ha passat.

## Menú d’inici i partides de jocs

El menú principal mostra les dues opcions principals curtes (**Aventura** i **Jocs**). Dins d’**Aventura** es pot escollir entre continuar la partida existent o començar-ne una de nova amb el vídeo d’introducció continu de 16 segons (`Video 1` + `Video 2` sense talls a `public/media/bruna-introduccio.mp4`). Passen 175 de 176 proves automatitzades (es manté la fallada prèvia del voral de l’Hort) i la compilació de TypeScript i Vite ha passat.

## Versió completa 0.101.0

L’HTML autocontingut incorpora el Sender i el Turó. A Chrome, amb la xarxa bloquejada, s’ha completat el novè repte del Turó, l’engegada del molí i l’estrena del llibre. El cartell ha obert el mapa i ha portat a les Parades. En recarregar, s’han conservat la pàgina i les monedes. L’inventari del fitxer inclou la Bruna original i l’art del Turó. Es manté la fallada prèvia de la prova del voral de l’Hort.

## Peces arrossegables del Turó

S’ha comprovat amb ratolí i tacte simulat que les peces es poden arrossegar, recol·locar i girar tocant-les. A la tercera parada el mirall s’obre en una demostració abans del repte. En acabar, el molí arrenca automàticament i es pot passar pel llibre i tocar el nou cartell de sortida. El fitxer final s’ha obert com a HTML local, amb la xarxa bloquejada.

## Taller de figures del Turó

La prova local de Chrome en vista tàctil ha completat els nou reptes i les tres reparacions. S’hi ha comprovat la pista després d’un error, el desament d’una peça col·locada a mig repte, l’encesa del molí i el llibre. Passen 173 de 174 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

## Aspes màgiques del Turó

S’han comprovat les tres taules als vorals i la reparació de les tres aspes en Chrome d’escriptori i en una vista tàctil simulada. En tornar al camí, el zoom recupera l’escala d’exploració. TypeScript valida el canvi i passen 172 de 173 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

## Prova del Turó amb el paisatge original

La prova autocontinguda s’ha obert a Chrome des del fitxer local amb la xarxa bloquejada. Les captures a 390 × 740 i 1280 × 800 s’han comparat amb el Turó anterior. S’han recorregut els vorals, la botiga i el catàleg i s’han completat les nou partides i les tres reparacions. En vista tàctil s’ha reprès una figura girada a mig repte i s’ha rellegit el llibre. En els moviments mesurats, el zoom s’ha mantingut fix i el canvi de mida del personatge entre fotogrames ha quedat per sota d’un píxel. Passen 172 de 173 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort. Pendent de provar en un Android físic.

## Càmera i acabats del Turó

`Bruna-Prova-Turo-dels-Molins-Camera-i-Acabats.html` s’ha comprovat a Chrome com a fitxer local amb la xarxa bloquejada. Les seqüències d’avanç, pausa i reculada, a 390 × 740 i 1280 × 800, han conservat l’escala del paisatge i la variació gradual de la mida de la Bruna. S’han revisat els marges, les nou partides, la represa, el gir de les aspes i el retorn al llibre. Passen 172 de 173 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

## Prova del Turó en mitja lluna

`Bruna-Prova-Turo-dels-Molins-Mitja-Lluna.html` s’ha provat a Chrome com a fitxer local amb la xarxa bloquejada, en vista tàctil de 390 × 740 i d’escriptori de 1280 × 800. S’han recorregut les tres parades i les nou partides, les reparacions successives de les aspes, l’encesa, l’arribada al símbol de sortida i la consulta del llibre sense repetir-ne l’estrena. També s’ha reprès un gir a mig repte i s’ha revisat l’enquadrament final. Passen 172 de 173 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

## Prova del Sender amb volades més llargues

`Bruna-Prova-1-Sender-Cuques-i-Horitzo.html` s’ha obert a Chrome com a fitxer local amb la xarxa bloquejada. A les vistes de 390 × 740 i 1280 × 800 s’han comprovat les volades, la pausa, la reculada i el desplaçament diferenciat de les estrelles, la lluna i les carenes fins a la part alta. Passen 170 de 171 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

## Prova del final del molí i del llibre

`Bruna-Prova-3-Final-dels-Molins.html` s’ha obert com a fitxer local a Chrome amb la xarxa bloquejada, en una vista tàctil simulada de 390 × 740. S’hi han comprovat els tres passos de la reparació, l’encesa, el sac, les bafarades, els dos girs de full, el dibuix de l’espiga i el cartell, el retorn al camí i la relectura després de recarregar. Amb un desament de reparació anterior i el moviment reduït, el llibre s’ha obert amb la pàgina revelada. La comprovació de TypeScript ha passat. Passen 168 de 169 proves automatitzades i es manté la fallada prèvia del voral de l’Hort.

## Prova de la reparació del molí

`prova-molins.html` obre el Turó amb un desament de prova propi. Chrome amb tacte simulat de 390 × 740 ha recorregut les tres parades i ha comprovat els errors, la restauració de la peça i del gir després de recarregar, l’encesa després del patró, el sac de farina, les bafarades i la sortida fins a la Plaça de les Parades. El desament principal ha quedat intacte. La comprovació de TypeScript ha passat. Passen 168 de 169 proves automatitzades i es manté la fallada prèvia del voral de l’Hort. Pendent de provar en un Android físic.

## El Sender de Mitjanit

L’HTML autocontingut `Les-aventures-de-la-Bruna-El-sender-de-mitjanit.html` és a la carpeta `Joc Bruna Aventures` de l’escriptori. A Chrome, en vista d’escriptori de 1280 × 800 i amb tacte simulat de 390 × 740, s’ha travessat el pont amb una partida existent, s’han verificat les dues bafarades i el vol d’espera de les cuques, i s’ha fet el recorregut fins a la part alta, de tornada pel voral esquerre i fins a la Vall. També s’han comprovat les vores ampliades del terreny, la col·lisió del carretó i l’obertura directa de l’HTML sense servidor. La compilació ha passat i passen 166 de 167 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort. Pendent de provar en un Android físic.

## El carretó del pont i el cadenat

L’HTML autocontingut `Les-aventures-de-la-Bruna-El-carreto-i-el-cadenat.html` s’ha generat per a l’escriptori. A Chrome amb tacte simulat de 390 × 740 s’han comprovat les bafarades, el toc directe al carretó, els set encaixos, la restauració d’un tauló desat i el bloqueig del pas fins al final. Al cadenat s’han comprovat les dues pistes visibles alhora, l’error i l’encert, la transparència entre les potes de l’arc i la posició del cos durant l’obertura. La compilació ha passat i passen 164 de 165 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort. Pendent de provar en Android físic.


## El pont i la porta

El llibre aprovat està integrat al bosc i a la Vall. L’HTML autocontingut `Les-aventures-de-la-Bruna-El-pont-i-la-porta.html` s’ha generat i s’ha obert directament a Chrome sense servidor. S’han verificat les bafarades inicials, l’estrena després del cadenat, el gir de full a la Vall, el moviment reduït i la relectura dels dos capítols després de recarregar amb tacte simulat de 390 × 740. La compilació ha passat i passen 163 de 164 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort. Pendent de provar en Android físic.


## El llibre il·lustrat de la Vall

L’HTML autocontingut `Les-aventures-de-la-Bruna-El-llibre-il-lustrat.html` s’ha generat i copiat a l’escriptori. A Chrome amb tacte simulat s’han comprovat l’estrena, l’opció de saltar-la, el moviment reduït i la relectura. L’HTML final s’ha obert sense servidor a 320 × 570 i 390 × 740. La compilació ha passat. Passen 163 de 164 proves automatitzades, amb la fallada prèvia del voral de l’Hort. Pendent de provar en un Android físic.


## El llibre de la Vall

L’HTML autocontingut `Les-aventures-de-la-Bruna-El-llibre-de-la-Vall.html` incorpora els diàlegs i la pàgina animada de la Vall. La compilació passa. Passen 163 de 164 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

Chrome amb tacte simulat de 390 × 740 ha recorregut els nou exercicis fins al retorn al camí. S’han comprovat les bafarades, la mitja lluna al llibre i al cartell, el salt de l’animació, el moviment reduït, la relectura després de recarregar una partida completada, la prova temporal d’Administració i l’obertura directa de l’HTML sense servidor. Pendent de provar en Android físic.

## Espurnes seguides · 02/12/2026

L’HTML autocontingut `Les-aventures-de-la-Bruna-Espurnes-seguides.html` recupera el disseny d’«Espurnes xispejants» i hi afegeix exercicis seguits i arrossegament. A Chrome amb tacte simulat de 390 × 740 s’ha verificat l’arrossegament en tots dos sentits i el progrés dels tres exercicis dins del mateix panell. La compilació passa. Passen 163 de 164 proves automatitzades. Es manté la fallada prèvia del voral de l’Hort.

## Prova 2.5D de la Vall dels Fanalets

El repte amb un quadrat passa a tenir una sola incògnita. El repartiment amb dues incògnites utilitza dos cistells seleccionables. En Chrome amb tacte simulat s’ha comprovat la pista del repte d’11 espurnes, el rebuig de 7 + 5 i la correcció a 6 + 6 amb la reserva buida. Passen la compilació i 162 de 163 proves automatitzades. Queda la fallada prèvia del voral de l’Hort.

### Espurnes preparades a la safata

S’ha aplicat el mockup escollit a la Vall oficial. En Chrome amb tacte simulat s’ha comprovat la selecció i la retirada d’espurnes, el rebuig de tres espurnes a `5 + ? = 9` i la resolució amb quatre. També s’han completat els nou reptes i s’ha recuperat la pàgina del llibre en recarregar. El botó **Valida** és visible en el repte del mockup a 390 × 740. Passen la compilació i 162 de 163 proves automatitzades. Queda la fallada prèvia del voral de l’Hort.

### El misteri dels fanalets apagats

La Vall oficial incorpora nou exercicis en tres etapes, la transferència d’espurnes, les cuques guia, l’encesa del paisatge i un capítol del llibre. El fitxer `Les-aventures-de-la-Bruna-Vall-25D-Flors.html` conserva la Vall anterior com a versió jugable. La còpia de treball actual no té metadades Git disponibles.

L’editor conserva les eines de traçat i les animacions ambientals. Les posicions i màscares dels fanals de la missió i els punts de les cuques es configuren al codi. La verificació amb pantalla i tacte simulats no substitueix una prova en Android físic.

La compilació de TypeScript i Vite i l’empaquetat de l’HTML han passat. Chrome ha validat els nou exercicis, la transferència i descoberta inicial, la celebració amb la pàgina del llibre, la recàrrega, la sortida fins al taller via mapa i el retorn a la Vall encesa. Amb un desament anterior completat, l’HTML autònom mostra els nou fanalets encesos quan s’hi arriba des del mapa. També s’han comprovat els controls de zoom i desplaçament del mode editor.

Passen 161 de 162 proves. La fallada del voral de la segona pedra de l’Hort dels Conills és prèvia. En un Chrome amb pantalla simulada de 430 × 820, quatre tandes de 48 fotogrames han donat una mediana d’1,7 ms de CPU per preparar les ordres de dibuix. Aquesta mesura és orientativa i exclou la presentació dels fotogrames a la pantalla.

La prova de navegació comprova l’accés a les tres pedres, la botiga, la sortida i la clariana, i bloqueja l’aigua i els obstacles mostrejats. Passen 159 de 160 proves automatitzades. La comprovació preexistent del voral de l’Hort continua fallant.

### Animacions ambientals

La compilació passa i 160 de 161 proves automatitzades superen la bateria. La prova pendent de l’Hort identifica la segona pedra. La posició predefinida `(0.13, 0.58)` de `region-signs.ts` cau dins de la zona transitable que comprova `onLevelPath`. La posició de l’Hort es manté en aquesta entrega de la Vall.

Chrome ha obert l’HTML autocontingut i les tres opcions de la Vall. Amb una pantalla simulada de 430 × 820 s’han comprovat el moviment cap a la primera pedra, la validació del repte de repartir cuques i l’edició tàctil amb zoom, historial, exportació i recuperació del JSON. En quatre tandes de 32 fotogrames, la mediana del temps CPU per preparar les ordres de dibuix ha estat de 0,89 ms amb els efectes i 0,39 ms amb els filtres desactivats. La cadència del Chrome de proves amb renderització per programari ha estat de 6,4 i 7,1 FPS respectivament. Falta una mesura en un Android físic.


## Ordre de pantalles i introducció panoràmica · 0.100.7

S’han restaurat les previsualitzacions de les pantalles. En Roc queda a l’esquerra de la Bruna i la Gla a la dreta si el camí ho permet. La introducció s’inicia en obrir una partida nova o reiniciar-la. A Chrome en format mòbil s’han comprovat les visites temporals, el retorn al desament habitual, les posicions laterals i l’inici i el final automàtics de la introducció. La compilació ha passat i 158 de 159 proves passen. Continua fallant la comprovació preexistent del voral de l’Hort.


## Introducció curta i pedres màgiques · 0.100.6

S’ha incorporat el muntatge curt amb la Bruna llegint, el somni i títols blancs. Les pedres apagades tenen la cara central fosca. En superar el repte mostren el gravat amb una resplendor breu. A Chrome s’han verificat Administració, la reproducció en format vertical i els estats de la pedra. La compilació ha passat i 156 de 157 proves passen. Continua fallant la comprovació preexistent del voral de l’Hort.


## En Roc i la Gla més a prop · 0.100.5

En Roc i la Gla deixen menys espai al costat de la Bruna quan s’atura. Als passos estrets també s’acosten més i mantenen espai entre ells.

## Els acompanyants caminen junts · 0.100.4

En Roc i la Gla s’acosten en aturar-se la Bruna i reprenen el seguiment quan torna a caminar. La compilació ha passat i passen 156 de 157 proves. Continua fallant la comprovació preexistent del voral de l’Hort. A Chrome s’ha comprovat al prat del festival que s’acosten pels costats i reprenen la marxa.

## En Roc i la Gla definitius · 0.100.3

S’han activat en Roc 2 i la Gla 3 tant a les partides noves com a les existents.

## Dues variants de la Gla · 0.100.2

- Les variants de la Gla apareixen a Administració amb retrats propis i una prova temporal de la clariana. La preferència és independent de la partida.
- A Chrome s’han comprovat els dos models en 3D, els fotogrames animats a la clariana i el guardat de la tria després de recarregar. La compilació ha passat. Passen 154 de 155 proves automatitzades. Continua fallant la comprovació preexistent del voral de l’Hort.

## En Roc quan s’atura · 0.100.1

- En Roc comença una seqüència d’espera en aturar-se i la reinicia quan torna a caminar. El moviment reduït ofereix la posa quieta.

## Variants de la Bruna i en Roc · 0.100.0

- Les aparences actuals continuen seleccionades per defecte. El canvi recarrega l’escena del desat i en conserva el progrés.
- A Chrome s’han verificat el canvi de cada personatge per separat, la persistència després de recarregar i el gest del mapa en el mode il·lustrat. La compilació ha passat i 153 de 154 proves generals passen. Es manté la fallada preexistent del voral de l’Hort.

## L’alçada i el cabell de la Nerine · 0.99.8

- La Nerine té dos terços de l’alçada de la 0.99.7 i conserva el dibuix 3D a la resolució de la pantalla.

## La Nerine amb més nitidesa · 0.99.7

- La Nerine es dibuixa a mida real de píxel amb un renderitzador propi a la pista. En absència de WebGL, es mostren els fotogrames de reserva amb el cabell castany.
- S’ha comprovat a Chrome el dibuix 3D en format d’ordinador i de mòbil, i el canvi als fotogrames de reserva en simular la pèrdua de WebGL. La compilació ha passat. Les proves generals han passat 153 de 154, amb la fallada preexistent del voral de l’Hort.

## La Nerine més visible · 0.99.6

- La Nerine fa la mateixa coreografia amb el doble d’escala. L’ombra i els patins s’ajusten al nou volum.
- Chrome ha reproduït la nova escala en format d’ordinador i de mòbil. Cap dels 360 fotogrames talla la silueta. La compilació ha passat i 153 de 154 proves passen. La prova del voral de l’Hort ja fallava.

## La Nerine sobre rodes · 0.99.5

- La nova Nerine i la pista de patins de rodes funcionen amb el desat existent. La coreografia es pausa amb el joc i queda en una posa fixa quan el dispositiu demana moviment reduït.
- El navegador ha reproduït la coreografia al circuit en format d’ordinador i de mòbil. La compilació ha passat i 153 de les 154 proves passen. Es manté la fallada preexistent del voral de l’Hort.

## Les maniobres d’en Magí · 0.99.4

- El cicle d’en Magí dura 18 segons. Les rodes segueixen el desplaçament i l’ombra acompanya els bots.
- A Chrome s’han verificat les tres maniobres i la pausa en format d’ordinador i de mòbil. La compilació ha passat i 153 de les 154 proves generals passen. La del voral de l’Hort continua fallant com a la versió anterior.

## En Magí al circuit de trial · 0.99.3

- El circuit mostra el nou Magí mentre la Bruna explora. El moviment s’atura quan el joc es pausa i se substitueix per una posa quieta amb moviment reduït.
- Chrome ha reproduït el pedaleig i el cavallet al circuit a mida d’ordinador i de mòbil. La compilació ha passat. De les 154 proves generals, 153 passen i continua fallant la comprovació preexistent del voral de l’Hort.

## La Bruna exploradora i el pergamí · 0.99.2

- L’aparença exploradora s’aplica a totes les partides, incloses les que tenien desada l’aparença anterior. El progrés es conserva.
- S’ha comprovat a Chrome el pergamí en obrir, mantenir obert i tancar el mapa al Sender, en 3D i en l’alternativa il·lustrada. La compilació ha passat. De les 154 proves, 153 passen. Continua fallant la comprovació preexistent del voral a l’Hort.

## El pont i el viatge pel mapa · 0.99.1

- El desat i les regles de desbloqueig continuen compartint la ruta ordinària. El viatge manual permet consultar el mapa i triar destinació.
- A Chrome s’ha comprovat el repte del pont a mida d’ordinador i de mòbil, el mapa aturat en obrir-lo amb el botó, el viatge automàtic del Sender cap a la Vall en 3D i en mode il·lustrat, i l’Hort retocat. No s’ha provat en un dispositiu Android físic.
- La compilació és correcta. De les 154 proves automatitzades, 153 passen. La comprovació del voral a l’Hort ja fallava amb el mateix resultat a la v0.99.0.

## Les pedres del Trivial i el camí lliure · 0.99.0

Les tres pedres del Sender comparteixen el Trivial. La segona es troba al voral més obert. Les pedres tenen ombra lateral, una encesa amb espurnes i la runa del color corresponent. També s’han retocat el gest del mapa, l’hort, les fitxes de paraules i les ampolles.

Compilació correcta i 154 proves automatitzades superades. A Chrome amb pantalla de 390 × 740 s’han contestat les sis preguntes del Sender i fet el viatge pel mapa a la Vall, en 3D i en mode il·lustrat. També s’han comprovat el desè error del Memory, el reinici de les ampolles i les fitxes en una sola fila. Queda pendent la prova en un Android físic.

## Retocs del Sender, el mapa i les botigues · 0.98.0

Tocs directes al Sender, animació del mapa a l’escena, etiquetes del mapa amb resposta visual, dotze símbols per roda i un disseny de conte per al repte de les paraules. Les cinc façanes noves són les del Bosc de les Paraules, les Coves de la Llum, el Festival, Hoquei i els Estels.

## Mapa obert i revisita de la porta · 0.97.0

Mapa obert amb noms i animació del pergamí. El Sender mostra el repte pendent i els cartells permeten tornar al Bosc dels Nombres o continuar a la Vall. La porta de fusta es manté oberta en revisitar el bosc.

Compilació correcta i 154 proves automatitzades superades. Chrome amb pantalla de 390 × 740 i emulació tàctil: mapa i animació, visita de prova, retorn a la porta, sis rondes del Sender saltades i sortida cap a la Vall, en 3D i en mode il·lustrat. Queda pendent la prova en un Android físic.

## Versió 0.96.0 · Tres pedres al Sender de Mitjanit

El fanalet és al costat del cartell de la porta i la Bruna el recull automàticament quan s’hi acosta. El Sender té tres pedres al voral, sis proves, cuques de llum i un cartell a cada extrem. Sèries de nombres, Trivial i Memory són els jocs de la configuració inicial.

Han passat 153 proves automatitzades. En Chrome amb vista mòbil s’han comprovat la recollida automàtica del fanalet, la resposta a una sèrie, el salt dels reptes restants, les tres parades, el cartell final i l’alba de la Vall. El recorregut s’ha completat en 3D i en mode il·lustrat. Queda pendent provar-lo en Android físic.

## Versió 0.95.0 · El sender de mitjanit i l’alba a la Vall

Hi ha una pantalla nocturna transitable entre la porta i la Vall. El camí travessa un rierol i acaba en un arc d’arrels. S’han retirat els tres fanals afegits a la Vall i l’escena d’encesa. Les proves de la Vall continuen accessibles durant la transició a la llum de dia.

Han passat 151 proves automatitzades. En Chrome amb vista mòbil s’han comprovat l’entrada des de la porta, el moviment tàctil, la sortida, l’alba i el desament a la Vall, tant en 3D com en mode il·lustrat. Queda pendent la prova en Android físic.

## Versió 0.94.1 · Una roca al pont

La partida nova torna a començar amb el pont per construir i una única roca al voral. Quan el pont està fet, les cuques volen cap al cartell i, després, per damunt de la porta. La conversa amb en Roc té lloc abans del capvespre.

Han passat 151 proves automatitzades. En Chrome amb vista mòbil s’ha validat el primer repte del pont, s’han saltat els altres sis, i s’han comprovat la construcció, la conversa amb en Roc de dia, el capvespre, el cartell, el candau i el desament a la Vall. Queda pendent la prova en Android físic.

## Versió 0.94.0 · Inici a la porta del bosc

L’inici normal i la prova d’Administració comparteixen la configuració del pont construït. Les partides existents es reprenen amb el seu progrés. Les pedres del bosc són fora del sender, numerades i amb cuques a la prova pendent.

Han passat 150 proves automatitzades. En Chrome amb vista mòbil s’ha verificat una partida nova, la trobada amb en Roc, les dues pedres amb cuques, el candau i el desament a la Vall, tant en 3D com en mode il·lustrat. Queda pendent la prova en Android físic.

## Versió 0.93.0 · La pedra del pont i els fanals de la Vall

El bosc inicial queda lliure de la targeta inferior. La pedra del pont substitueix la bandereta en les dues versions gràfiques. Les pedres reposen sobre una ombra més marcada. La Vall incorpora tres fanals al voral, amb una flama animada i llum càlida sobre el paisatge.

Han passat 149 proves automatitzades. En Chrome amb format mòbil s’han comprovat la pedra, el diàleg de dia, el capvespre, les quatre rodes, el passeig i l’encesa. En recarregar, el fanal segueix encès. Queda pendent provar-ho en Android físic.

## Versió 0.92.1 · En Roc abans del capvespre

La trobada a l’altra riba passa de dia. El capvespre comença després de la conversa, al tram d’accés al cartell de la porta. El bosc inicial deixa de mostrar el botó de jocs del camí tant a les indicacions com al menú de pausa.

Han passat 147 proves automatitzades. En Chrome amb vista mòbil, s’ha comprovat en 3D i en mode il·lustrat l’absència del menú extra, el diàleg de dia, el capvespre i l’obertura del cartell. Queda pendent la prova en un Android físic.

## Versió 0.92.0 · La porta del bosc

La primera pantalla porta del pont fins a la trobada amb en Roc, el cartell xifrat i el candau. El botó **Salta la prova** completa la partida activa i continua pel recorregut habitual. Serveix a l’aventura, a la recreativa, als jocs del camí i a l’espai de proves.

Les 146 proves automatitzades han passat. En Chrome, amb tacte emulat a 390 × 740, s’ha recorregut la primera pantalla des d’una partida nova, s’han saltat les set proves del pont, el cartell i el candau, s’ha entrat a la Vall i s’ha verificat el progrés després de recarregar. També s’ha comprovat el salt a la Capsa invisible. Queda pendent la comprovació en un Android físic.

## Versió 0.91.2 · El mapa d’aventures

El mapa fa servir un marc il·lustrat amb fanal, una ruta de pedretes i rètols alternats. El paisatge panoràmic es mou amb les parades. Les destinacions obertes es poden tocar directament i les tancades tenen pany. El Bosc de la Llum conserva l’accés i el recompte. La cruïlla dels roures i la clariana de la Gla tenen accés a través de la història i s’han retirat del menú de proves d’Administració.

Han passat 143 proves automatitzades. En Chrome amb tacte emulat s’ha verificat el desplaçament vertical, el bloqueig amb pany, el viatge directe a una destinació oberta i els botons de tornar i confirmar al cartell de sortida. També s’ha revisat el mapa amb una amplada de 320 píxels. En la versió 0.91.2 s’ha comprovat en Chrome amb tacte emulat que el paisatge es mou en tots dos sentits amb els rètols i que es veuen sis parades a la vista de 412 × 800.

## Versió 0.90.1 · Muntanya de l’excursió

El diorama conserva el traçat del sender. En completar les dues brúixoles d’una parada i reprendre el control, els excursionistes són a la parada nova, ja ocupats amb la tasca que hi correspon.

La validació inclou 141 proves automatitzades i una partida en Chrome amb emulació tàctil vertical. S’han completat les quatre primeres brúixoles, comprovat el canvi de les dues parades i entrat per la porta de la façana nova.

## Versió 0.90.0 · En Martí i la Martina

La muntanya mostra els nous excursionistes a les tres parades. Quan s’acaben els reptes de la parada, la celebració es reprodueix al reprendre l’exploració. Els diàlegs i els minijocs pausen els gestos. Les dades de partides, recompenses i reptes es mantenen compatibles.

Han passat 140 proves automatitzades i la compilació. En Chrome amb emulació tàctil de 432 × 824 s’han comprovat el visor, la salutació, el diàleg, les dues brúixoles de la primera parada i la celebració. El visor també ha permès revisar els gestos de les mans i les transicions. Una mostra d’un segon al diorama ha registrat 30 callbacks de dibuix al Chrome automatitzat. Queda pendent la prova en un Android físic.

## Versió 0.89.1 · Cuques de llum

Les quinze aventures regionals comparteixen el vol de les cuques. El grup passa de 8 a 12 i el vol entre pedres passa de 2,8 a 5,6 segons. Les runes activades es recuperen del progrés desat. En completar l’última pedra, les cuques s’enlairen i es dispersen.

Han passat 137 proves automatitzades. En Chrome en vertical amb controls tàctils emulats s’han superat els dos reptes de la primera pedra, comprovat el vol i recuperat la partida a la segona pedra.

## Versió 0.88.0 · Pedres màgiques

La primera pantalla conserva l’escena de la porta i del fanalet. A la Vall el fanalet de mà té llum local i les pedres activades il·luminen trams del camí. La transició cap al Taller introdueix el dia a la resta d’aventures regionals. Les coves conserven l’ambient interior.

Els estils s’apliquen també als trams que ja s’havien descobert. Les quinze regions normals i el parc del Serpent 3D opcional comparteixen la representació de les pedres. El Bosc de la Llum conserva les seves proves especials amb fanalets. Les escenes narratives independents mantenen els seus objectius específics.

La compilació i les 137 proves automatitzades han acabat correctament. En Chrome amb emulació tàctil vertical de 432 × 824 s’han resolt els sis reptes de la Vall, s’han activat les tres pedres i s’ha fet el pas al Taller amb l’alba. S’han comparat els quatre estils amb tocs, s’ha comprovat la preferència i el progrés en recarregar i s’ha redimensionat a 1024 × 660. En una mostra d’un segon al Taller s’han observat 30 callbacks de dibuix al Chrome automatitzat. Falta mesurar-ho en Android físic.

## Versió 0.87.0 · Joguines per a l’habitació

Quinze peces infantils noves, tres articles d’exposició convertits en decoració comprable i el catàleg complet amb 90 articles. La fàbrica, la capsa i la compra tenen controls que es toquen directament sobre els objectes.


La compilació i les 133 proves automàtiques passen. En Chrome s’han comprovat els 90 articles dels quinze catàlegs, compres, col·locació i retirada, recuperació del guardat i els tres minijocs amb tocs emulats. Queda pendent la prova en un Android físic.

## Versió 0.86.1 · Catàleg i minijocs

Trenta-quatre il·lustracions netes amb transparència, filtres per categoria i fitxa de compra a petició. El taulell té l’aparador i l’accés a la recreativa. Una sola presentació per joc amb dificultat adaptativa i controls simplificats.


La compilació i les 132 proves automàtiques passen. A Chrome s’han revisat els quinze catàlegs, el filtre, les compres, la col·locació a l’habitació, el guardat i els vuit minijocs amb la dificultat automàtica. Queda pendent comprovar-ho en un Android físic.

## Versió 0.86.0 · Jocs del camí

El catàleg incorpora vuit jocs nous i 24 combinacions de joc i dificultat. Les missions, la recreativa, el guardat i l’inventari comparteixen la versió anterior. Els minijocs s’obren al menú i a la seva zona d’aventura. Els premis i el seguiment es desen localment a la partida normal.


Passen la compilació i les 131 proves automàtiques. Els generadors s’han revisat amb 2.880 rondes. En Chrome s’han completat els vuit jocs als tres nivells i s’han comprovat les pistes, el reinici, l’arrossegament tàctil del vitrall, que el premi no es repeteix, l’accés des del Taller i la persistència. L’HTML local ha carregat els recursos incrustats i ha conservat una capsa en curs en entrar i sortir de pantalla completa i en canviar d’orientació. La prova en un Android físic queda pendent.

## Versió 0.85.0 · Col·lecció de les botigues

Cinquanta articles nous i vint-i-cinc articles anteriors distribuïts entre quinze botigues. Set llits nous, quatre espais nous a l’habitació i aparadors temàtics. Les compres es registren amb el preu pagat. Les col·locacions es poden canviar sense tornar a pagar i es recuperen en reobrir la partida.

Passen les 128 proves i la compilació. En Chrome s’han comprovat els quinze catàlegs, la càrrega de les imatges, el canvi de llit, la col·locació dels cinquanta articles, les compres, la recàrrega, el lliscament tàctil emulat i la reacció d’un dependent. S’ha obert l’HTML autocontingut amb els recursos incrustats. Queda pendent la prova de rendiment i controls en un Android físic.

## Capvespre i fanals vius

El capvespre s’ha comprovat en 3D i en mode il·lustrat a Chrome, amb la Bruna i el pont visibles i la trobada amb en Roc després del moviment de càmera. S’han revisat les posicions dels 45 fanals sobre els quinze fons i les distàncies als troncs en les zones 3D. S’ha verificat que la flama del fanal encès canvia amb el temps i que el fanal apagat es manté estable. Passen les 126 proves i s’ha obert l’HTML local a la Vall. Queda pendent la prova en un Android físic.

## Candau de quatre rodes

A Chrome amb mida de mòbil s’han provat gestos amunt i avall, la resposta a un símbol incorrecte, la fixació dels encerts i l’obertura automàtica de la porta. La icona de pantalla completa cap a la fila superior en 320, 360 i 390 píxels. L’HTML local entra i surt del mode complet en el joc i al menú de pausa. Passen les 126 proves automàtiques. Queda pendent la prova en un Android físic.

## Claror d’entrada i primer pla del candau

A Chrome en vertical s’ha completat el repte amb el candau redissenyat i s’ha comprovat el primer pla en 3D i en el mode il·lustrat. S’ha revisat que l’entrada de la Vall tingui claror als dos costats del camí, amb el centre encara fosc. Passen les 126 proves i s’ha obert l’HTML autocontingut. Queda pendent la prova en un Android físic.

## El nou final del sender

El Bosc dels Nombres té un cartell xifrat i una porta separats. La Bruna camina de l’un a l’altra abans que aparegui la prova del candau. S’ha refet també el fons il·lustrat. El toc al terra i a les fustes del pont torna a seleccionar un punt de destí. Passen les 126 proves automàtiques, incloses la col·lisió de la porta i la separació dels fanals.

A Chrome amb mida de mòbil s’ha travessat el pont tocant el camí, s’han resolt els dos reptes i s’ha arribat a la Vall en WebGL i en el mode il·lustrat. A l’HTML local s’ha revisat la llum d’entrada del turó i el botó ha entrat i sortit de pantalla completa mantenint la pantalla activa. Queda pendent la prova en un Android físic.

## El camí de la caseta del llac

Passen les 126 proves automàtiques. A Chrome amb mida de mòbil s’han completat la trobada d’en Roc, el cartell, el candau, la transició a la Vall, la trobada de la Gla, les dues rondes d’aglans i la brúixola amb desfer. S’ha comprovat que el mapa i la Gla continuen disponibles després de reobrir la partida. Es van preparar punts de partida a l’altra banda del pont i després del mercat per provar les dues seqüències.

## Nit al pont i llum des dels fanals

Passen la compilació i les 124 proves automàtiques. A Chrome, el repte del pont mostra el nou disseny en vertical i conserva «Valida» visible en horitzontal. S’ha comprovat la seqüència de la lluna, la recollida del fanalet i la sortida, i les tres enceses de la Vall amb la llum que creix des del fanal.

## Catàleg complet

A Chrome s’ha comprovat l’accés des del menú i des de la botigueta, els 25 articles repartits en cinc seccions, el retorn a la mateixa posició després d’obrir una fitxa i la confirmació de compra amb descompte de monedes. Passen les 123 proves automàtiques.

## Fanalet del bosc i pantalla completa

La compilació i les 123 proves automàtiques passen. A Chrome s’ha verificat la foscor gradual a la sortida del pont, la recollida i recuperació del fanalet en reobrir la partida, i l’entrada i la sortida de pantalla completa amb la icona. També s’han tornat a completar les tres parades de la Vall. Queda pendent la prova en un Android físic.

## Fanalet, cartells i controls dels jocs

La compilació i les 122 proves automàtiques passen. Les proves de recorregut confirmen els fanals al voral i les parades accessibles des del camí. A Chrome s’han completat sis reptes de la Vall dels Fanalets i s’ha comprovat la progressió visual de 0 a 3 sectors, també després de recarregar la partida. La ronda 2 del Sudoku de la recreativa s’ha obert a Chrome amb mides emulades de 390 × 740 i 740 × 390. S’ha verificat el centrat, la separació entre files i el funcionament de la pista i el reinici. Queda pendent la prova en un Android físic.

## Metre, història, fanalets, bàscula i ampolles

S’han provat al navegador els cinc jocs en format vertical de 320 × 568 i horitzontal de 640 × 360. S’ha comprovat que el tauler de sis ampolles també hi cap i s’han validat el metre, l’intercanvi de frases, els fanalets, la bàscula i la barreja de colors.

## Cinc reptes renovats

S’han comprovat al navegador la rotació de peces, els quatre pisos de la torre, el selector de mida i la solució del Sudoku, el recorregut amb la brúixola i l’entrada i reinici de notes de la Cova dels Sons. Les fitxes s’han revisat en vertical i en horitzontal.

## Acabats dels jocs en una sola vista

S’han revisat els acabats dels cinc jocs al navegador. Els controls caben a 320 × 568 i 640 × 360. S’ha validat una ronda del tren i una pregunta del Trivial amb els botons renovats.

## Jocs en una sola vista

S’han comprovat els cinc jocs al navegador a 320 × 568, 360 × 640 i 640 × 360. S’han validat els reptes del jardí, el rellotge i el tren, s’ha completat un Trivial de sis preguntes i s’ha resolt un Memory abans de passar al tauler de sis parelles.

## Moneder i sèries a la recreativa

En una vista de navegador de 390 × 750 s’han verificat el pagament inicial, el premi de dues monedes després d’un error, la ronda següent gratuïta i el resultat de zero monedes al quart intent. Passen les 113 proves automàtiques.

## Ranura de la recreativa

S’ha comprovat que la moneda apareix a la ranura en una vista de mòbil, que el repte s’obre després d’acceptar-la i que en reprendre la partida el saldo es conserva.

## Menú del bosc i màquina recreativa

S’han verificat al navegador els accessos del menú i el tiquet de la recreativa. Les comprovacions en format vertical s’han fet en una vista de mòbil. Pendent de provar en un dispositiu tàctil físic.

## Catàleg de fusta

S’han comprovat la paginació, la selecció, la cancel·lació i la compra al navegador, amb una vista de 390 × 750 a més de la d’escriptori. El saldo s’actualitza i es mostra «Ja comprat» a l’article adquirit.

## Tràiler cinematogràfic i aparador

Tràiler cinematogràfic, aparador del catàleg i grup d’infants jugant a pilota al Serpent. Verificació al navegador amb mida mòbil i compilació de l’HTML autocontingut. Pendent comprovar en un mòbil físic.

## Paisatges integrats i botigueta

Els set paisatges aprovats s’han obert al navegador des de l’arrencada habitual de cada pantalla. S’ha provat comprar un pòster en una partida temporal i reprendre una partida a la recreativa. Cal verificar-ho en un mòbil físic.

## Taller de torres, bàscula i brúixola

El taller de torres, la bàscula i la brúixola s’han revisat al navegador en mida vertical. Els tests comproven les sis rondes de cada joc de càlcul o recorregut i la validació del progrés.

## Parc del Serpent i horitzó

Validats la compilació, les 109 proves automàtiques i el recorregut del parc al navegador amb una finestra de 390 × 750. Pendent de provar l’HTML en un Android físic.

## Jocs per pantalla

Les quinze aventures regionals tenen una mecànica principal per a les sis proves. Les recreatives obren la mecànica de l'aventura corresponent fins a la pantalla actual. Passen 96 proves automàtiques; la vall, la seva recreativa i el primer repte d'ampolles s'han provat al navegador. Les sis variants d'ampolles són resolubles i permeten posar colors diferents junts. No s'han jugat tots els nivells ni s'ha comprovat en Android físic. L'hort encara conserva els cistells obligatoris de la Gla.

## Actualització 0.84.0

En Marcel saluda breument quan arriba la Bruna, després la mira, i quan està sol alterna repòs, telescopi i revisió d’un invent. Les postures es barregen gradualment i el sentit de la mirada s’adapta lateralment. Són imatges, no animació 3D ni seguiment real dels ulls. 76 proves automàtiques superades; pendent prova visual i a Android.

## Actualització 0.83.0

La il·lustració d’en Marcel alterna repòs i telescopi i saluda en apropar-se la Bruna; té un lleu desplaçament oscil·lant. La preferència de moviment reduït manté la postura de repòs. Les postures canvien entre imatges: no és una animació 3D contínua ni un personatge que camini entre estacions. 76 proves automàtiques superades; pendent comprovar visualment i a Android.

## Actualització 0.82.0

Nova zona amb en Marcel i sis reptes: cinc opcions múltiples i un codi tàctil que es pot escoltar i veure. S’hi entra per l’esquerra i se surt per dalt. 75 proves automàtiques, inclosa la compatibilitat de partides; no s’ha provat el joc visualment ni en Android. El coet és decoratiu i no s’enlaira.

## Actualització 0.81.0

El tercer repte d’hoquei mostra un circuit de cons i permet triar dos colors, esborrar-los i validar-los. El patró varia amb la partida i conserva índex, progrés i recompenses. 74 proves automàtiques superades; pendent la comprovació visual i tàctil al navegador i Android. Els cons es col·loquen en el panell de la prova, no en l’escenari.

## Actualització 0.80.0

En Benet vesteix colors inspirats en el CP Manlleu; el decorat és una pista d’hoquei patins. Les il·lustracions no són un escut o una equipació oficials; no hi ha un partit jugable. Pendents prova visual i tàctil al joc i Android.

## Actualització 0.79.0

Zona d’hoquei amb entrada inferior i sortida dreta després del festival. En Benet apareix en tres posicions amb moviment de repòs. Inclou sis preguntes d’opció múltiple i recreativa; no hi ha un partit ni col·locació física dels cons. 73 proves automàtiques superades, incloses migració i recompensa única. Falta comprovació visual, tàctil i rendiment en Android.

## Actualització 0.78.0

L’Aina apareix al costat de l’Abril en les posicions de la torre, en la introducció i al final. Dos enunciats s’han contextualitzat sense canviar solucions, recompenses ni partides. S’utilitza la il·lustració existent de l’Aina amb moviment de repòs, no una animació de construcció. 72 proves automàtiques superades; falta comprovació visual i tàctil al navegador i Android. Les altres aventures sol·licitades només estan planificades.

## Actualització 0.77.0

Nova façana comercial menys ornamentada, mida augmentada i separació geomètrica dels cartells finals per a cada zona. Es manté el punt d’interacció i el botó de prova. 72 proves automàtiques superades, inclosa la separació de façana i cartell; no s’ha verificat visualment ni en Android físic.

## Actualització 0.76.0

S’ha substituït l’exterior de caseta per un aparador de botiga compartit a les zones i s’han actualitzat les etiquetes. Es conserven ubicacions, controls, catàleg i recreatives. Pendent comprovació visual i tàctil en navegador i Android físic.

## Actualització 0.75.0

La porta de la casa i la seva etiqueta són interactives quan la Bruna s’hi acosta. Identitat visual pròpia en el model 3D i en el fons il·lustrat. Prova temporal des d’Administració amb el pont reconstruït. 72 proves automàtiques superades, inclosa la ruta fins a la porta; navegador i tacte en Android no comprovats.

## Actualització 0.74.0

El prat del festival s’obre després de les coves. Inclou sis activitats, una garlanda de patrons tàctil, personatges il·lustrats i una primera història compartida, recreativa i prova aïllada d’Administració. Els personatges tenen moviment de repòs, no animacions completes ni missions separades. 71 proves automàtiques superades. Pendent comprovació del joc en navegador i Android físic.

## Actualització 0.73.0

En Martí i la Martina apareixen en tres punts del diorama amb un suau moviment de repòs. Una bota de recanvi és visible durant la cerca i desapareix després de completar-ne els reptes; la corda es prepara mitjançant preguntes i el final és narratiu. No hi ha recollida física ni animació de caminar o escalada. Es mantenen índexs, progrés i recompenses. 69 proves automàtiques superades; pendent la comprovació del joc en navegador i dispositiu físic.

## Actualització 0.72.0

Cinc composicions breus instrumentals en bucle, amb melodia i acompanyament sintètics, disponibles a Administració. El so general i el mode sense música es mantenen. La música baixa de volum durant el repte musical. La selecció es desa sense afectar monedes o partides de prova. 68 proves automàtiques superades amb un context d’àudio simulat; no s’han escoltat ni comprovat en navegador ni dispositiu físic.

## Actualització 0.71.0

El quart repte de les coves permet repartir cuques entre dos fanalets; triar un fanalet i tocar una cuca la hi assigna, i tornar-la a tocar la deixa lliure. El nombre varia segons la variant i es valida qualsevol repartiment equilibrat. Progrés i recompensa anteriors es conserven. 65 proves automàtiques superades. Pendent la prova visual i tàctil en navegador i Android físic.

## Actualització 0.70.0

Als reptes 2 i 3 del jardí es col·loquen dos fanalets per completar una seqüència de tres símbols; les variants de partida canvien els símbols. La recreativa inclou sèries decreixents. S’han superat 64 proves automàtiques; no s’ha provat el control tàctil ni la presentació al navegador en aquest entorn.

## Actualització 0.69.0

Les coves tenen tres laberints segons la variant de la partida; la pista il·lumina una casella sense moure la cuca. Les pistes del mercat donen orientació abans del càlcul. S’ha substituït una pregunta trivial de la recreativa del mercat. El progrés i el sistema de recompenses es mantenen. 62 proves automàtiques superades. Pendent comprovar joc i tacte al navegador i a Android físic.

## Actualització 0.68.0

La cinquena activitat de les coves és un repte de sons amb tres cristalls. El patró varia entre partides i hi ha una pista visual per jugar sense so. Administració permet provar-lo directament en una partida temporal; no reinicia partides existents. Les recreatives de paraules disposen de 18 termes. S’han superat 60 proves automàtiques; no s’ha comprovat visualment ni amb so en un navegador o Android físic.

## Actualització 0.67.0

Cinc activitats de lletres (paraigua, astronauta, papallona, conill i estrella) i una de síl·labes (motxilla). El progrés es manté; per repetir les activitats ja completades, fer servir la prova d’Administració. 58 proves automàtiques superades; pendent provar el tacte en Android físic.

## Actualització 0.66.0

Tres formats per al bosc de paraules, dos reptes nous de monedes i un primer laberint a la segona activitat de les coves. Conserven els índexs i progrés anterior; les activitats ja completades no es reinicien. 57 proves automàtiques superades. No s’han provat les interaccions en un navegador ni en Android físic en aquest entorn.

## Actualització 0.65.0

El bosc de paraules surt per la dreta cap a les coves, que tenen l’entrada a l’esquerra. Els decorats s’han adaptat i s’ha contrastat el traçat amb les imatges. Sis activitats formen paraules a partir d’il·lustracions i fitxes; tocar o arrossegar afegeix la lletra al final i tocar una casella la retira. Hi ha pistes, segell de validació i desament existent. 55 proves automàtiques superades. No s’ha pogut provar la interacció en navegador ni Android físic en aquest entorn.

## Actualització 0.64.0

Sortida dreta de muntanya i entrada esquerra del bosc, amb rutes transitables i mapa coherent. Sis reptes de muntanya més exigents, amb pistes i validació. Les 53 proves automàtiques passen; s’ha contrastat gràficament la línia del recorregut sobre els dos diorames. No s’ha pogut executar el joc al navegador d’aquest entorn ni provar-lo en un dispositiu físic.

## Actualització 0.63.0

Primera versió de tres zones noves: la muntanya, el bosc de les paraules i les coves. Cadascuna té sis reptes, botiga, recreativa i progrés guardat. Es desbloquegen després de la torre. Les il·lustracions són nous diorames generats; el recorregut usa la infraestructura anterior. Encara no incorpora personatges animats nous ni les mecàniques avançades de les coves. 51 proves automàtiques superades. Pendent la verificació de jugabilitat i rendiment en Android físic.


El mapa es pot obrir des de la botigueta i l’habitació. En tancar-lo, es recupera la posició. Compilació i 40 proves automatitzades superades. La comprovació del recorregut complet al navegador queda pendent.

## Rescat d’en Marc · 0.45.0

La introducció apropa la càmera a la branca, i en Marc assenyala la pilota. Després de validar l’últim repte es pot iniciar el rescat. La Bruna mou la branca amb la canya, en Marc atrapa la pilota i fa tres tocs. La recompensa apareix en acabar o en tocar el botó corresponent durant l’escena.

Han passat les 40 proves automatitzades. S’han recorregut els sis reptes fins a la recompensa en Chromium amb tacte emulat, tant amb la seqüència completa com amb moviment reduït. També s’han comprovat el reintent amb el metre, el teclat i l’aïllament de la partida de prova. Queda pendent de provar en un mòbil físic.

## El quadern d’en Marc · 0.44.0

En Marc treballa les mesures en centímetres en un quadern il·lustrat. En dos reptes es pot fer girar el metre o ajustar-lo amb els botons de 10 cm o amb el teclat. El dibuix mostra el tram introduït. El segell valida la mesura i ofereix una pista si cal corregir-la. Administració obre el quadern des de l’inici de la missió en una partida temporal.

Han passat les 39 proves automatitzades. En Chromium amb tacte emulat s’han verificat la lectura de la branca, el gir del metre, el reintent, els botons, l’ús del teclat i els quatre primers reptes. El recorregut sencer fins al final s’ha de repetir al navegador. El desament i la recompensa final es comproven amb les proves automatitzades. Pendent de prova en mòbil físic.

## Habitació buida i mobles col·locables · 0.43.0

L’habitació comença buida. La fusta, el verd i la finestra segueixen l’estil de la caseta del bosc. La Bruna es dibuixa un 50% més gran amb WebGL i amb Canvas 2D. A la botigueta de l’hort es poden comprar quatre mobles: llit, escriptori, calaixera i catifa. A casa, cada moble apareix al seu lloc quan es col·loca des de l’inventari i es pot retirar. L’habitació conserva la decoració desada. Han passat 39 proves automatitzades. En Chromium s’han verificat amb tacte emulat l’habitació buida, la col·locació i retirada dels mobles, el projector i el retorn a la casa en WebGL i Canvas 2D. Queda pendent la prova en un mòbil físic.

## Casa de la Bruna al bosc · 0.42.0

La casa de la Bruna és la caseta de l’altra riba del bosc dels nombres. Es pot visitar després de reparar el pont. Tocar la porta des de lluny fa caminar la Bruna fins a l’entrada. Quan hi és a prop, la porta s’il·lumina i un toc obre l’habitació. En sortir es recupera el mateix punt al bosc.

La càmera de l’habitació és més a prop. **Vista ampla** mostra tota l’estança. Les compres passen a l’inventari. Es col·loquen a casa amb **Decora**. Administració permet provar tot el recorregut en una partida temporal. Han passat les 38 proves automatitzades. Amb tacte emulat en Chromium, en Canvas 2D i en WebGL, s’han verificat el desbloqueig, l’accés per la porta, el retorn al bosc, la col·locació i el desament dels articles. Queda pendent la prova en un mòbil físic.

## Habitació explorable · 0.41.0

L’habitació de la Bruna és una escena a pantalla completa amb porta, llit de caseta, peluix, finestra amb paisatge, mòbil de planetes i catifa brodada. La Bruna entra per la porta. Es pot caminar tocant el terra, amb el joystick o amb el teclat. El camí voreja el mobiliari. En vertical, la càmera segueix la Bruna i **Vista ampla** mostra tota l’habitació. El botó **Decora** obre l’inventari i revela les posicions on es poden penjar articles o posar el projector. Els dos estats de llum es renderitzen des de la mateixa escena 3D i la projecció es mou sobre les superfícies.

La drecera d’Administració obre una habitació moblada per provar-la, aïllada de la partida habitual. Han passat les 38 proves automatitzades. En Chromium amb tacte emulat s’han verificat, des de l’HTML local, l’entrada habitual, la drecera, el moviment amb tocs i joystick, la vista ampla, l’inventari, el canvi de llum i la sortida per la porta, tant en WebGL com en Canvas 2D. Queda pendent la comprovació en un Android físic.

## Expositor i equipacions · 0.40.0

El catàleg de la botigueta mostra els articles sobre un prestatge de fusta, amb pestanyes, cartell de preu i la botiga al fons. Les samarretes tenen insígnies pròpies brodades i els noms dels patrocinadors. El projector Astra incorpora una lent visible, una constel·lació a la carcassa i una base amb comandaments.

S’han verificat 38 proves automatitzades i la compilació de l’HTML autònom. En Chromium, amb tacte emulat, s’han comprovat el catàleg, el lliscament, les compres, l’inventari, el projector i la partida temporal. Queda pendent la prova en un Android físic. Els permisos dels escuts oficials continuen pendents de confirmar.

## Decoració de l’habitació · 0.39.0

La botiga té quinze pòsters, dues samarretes amb penjador i un projector. El carrusel permet lliscar, triar i confirmar compres. L’habitació incorpora tres posicions murals i dos mobles per al projector. L’inventari, les compres, els articles col·locats i el mode de llum es desen en local.

WebGL projecta l’efecte sobre les superfícies de l’habitació. El mode alternatiu Canvas 2D adapta la projecció als mateixos plans de la sala. S’han verificat els recorreguts amb tacte emulat en Chromium, tant en WebGL com en Canvas 2D. Han passat 38 proves automatitzades, incloent-hi la persistència i el rebuig de compres duplicades. Queda pendent la prova en un dispositiu Android físic. L’origen visual i el permís de redistribució pendent del pòster preexistent consten a ART-ORIGEN.md.

## Càmera i pòster · 0.38.0

La càmera de la botigueta mostra més terra i espai a banda i banda en formats verticals. El contorn groc té un halo blanc difuminat. El quadre del catàleg mostra el pòster promocional de KPop Demon Hunters emmarcat.

El recorregut complet, el contorn i l’ampliació del pòster s’han verificat a Chromium amb tacte emulat. Han passat les 36 proves automatitzades.

## Catàleg interactiu i porta · 0.37.0

La proximitat ressalta el contorn complet de l’aparador, la recreativa o la porta. La sortida del local es fa tocant la porta quan la Bruna hi és a prop. El catàleg permet triar i ampliar quatre articles renderitzats individualment. Els preus són de mostra.

S’ha verificat al navegador amb tacte emulat el contorn dels mobles, l’accés als quatre articles, l’ampliació, la recreativa i la porta de sortida. Han passat les 36 proves automàtiques.

## Nou acabat de l’aparador · 0.36.0

La Bruna es dibuixa més gran conservant l’escala de la càmera i del local. Les plaques són part del render del moble i les zones tàctils es dibuixen darrere de la Bruna. L’aparador té llum càlida, teixits, un coixí brodat, una làmpada i una caseta de llum al catàleg.

A Chromium amb tacte emulat s’ha comprovat l’escala del decorat, l’ordre visual de les plaques i la Bruna, el joystick i l’accés als dos mobles. Han passat les 36 proves automàtiques.

## Aparador i recreativa · 0.35.0

La Bruna és un 22 % més gran dins la botigueta. L’aparador mostra tèxtils, quadres i una làmpada. La recreativa té perfils metàl·lics, altaveu i detalls de monitor i manteniment. La sala fa servir el joystick del joc. Els cartells estan ancorats als mobles i s’activen quan la Bruna és a prop.

S’ha verificat en Chromium amb tacte emulat l’ús del joystick, el moviment tocant el terra, la posició dels cartells i l’obertura de prop. Han passat les 36 proves automatitzades. Queda pendent la prova en un mòbil físic.

## Botigueta explorable · 0.34.0

La sala de la botigueta és un escenari a pantalla completa. La Bruna hi camina amb els fotogrames del personatge del joc. La càmera la segueix i el recorregut queda delimitat pel terra davant del taulell i la recreativa. Es pot caminar tocant el terra, amb les fletxes de pantalla o amb el teclat. En tornar del catàleg o del sudoku es recupera la posició dins la sala.

En Chromium amb mida de mòbil s’han verificat el moviment amb teclat, les fletxes de pantalla, el toc al terra i l’accés als dos punts. També s’ha comprovat que en tornar del sudoku es conserva la posició i que la partida de prova queda aïllada. Les 36 proves automàtiques han passat. Pendent de tacte en un mòbil físic.

## Pantalla interior · 0.33.0

La botigueta de l’hort ocupa tota la pantalla i mostra l’entrada animada de la Bruna. El tauler del taulell obre el catàleg de consulta i el botó de la dreta obre la recreativa. El catàleg presenta tres objectes i preus de mostra. La compra i la decoració pertanyen a una fase posterior.

S’ha verificat en Chromium amb tacte emulat el recorregut entre l’entrada, el catàleg, els sudokus i la sortida. Queda pendent la comprovació en mòbil físic.

## Recreativa · 0.32.0

## Primera recreativa a l’hort

La caseta de l’hort obre un interior renderitzat a partir d’una escena 3D de Blender. La recreativa s’activa amb un botó dins l’escena i permet jugar a taulers 3 × 3 i 4 × 4. L’entrada és gratuïta. Els esborranys i els premis es conserven per mida, i Administració permet provar la botigueta en una partida temporal.

S’han comprovat els dos taulers al navegador a 390 × 780 amb tacte emulat, la pista, la represa d’un esborrany, el saldo i el retorn a la partida normal. Les 36 proves automatitzades inclouen el desament i la protecció contra premis repetits. Pendent de tacte físic.

## Segell a totes les aventures · 0.31.0

El pont, els fanalets, el taller de formes, el mercat, la collita i les aventures d’en Marc i l’Abril fan servir el segell «Ja ho tinc!». La validació mostra el resultat i un botó per continuar, tornar al camí o veure la recompensa. La drecera d’Administració obre el primer repte del pont amb progrés temporal.

La compilació i les 35 proves automatitzades han passat. Una prova de la interfície amb DOM simulat ha verificat la selecció, la pista, el doble clic, el premi al pont, l’acció de continuar i els controls de les sis aventures. Queda pendent comprovar la disposició visual i el tacte al navegador d’un mòbil.

## Segell als cistells de la Gla

- Els sis reptes utilitzen el segell. Una resposta equivocada mostra una pista i demana canviar el repartiment abans d’un altre intent. L’encert manté els aglans al cistell i permet triar quan començar el repte següent.
- En Chromium, en una vista de 390 × 720, s’han completat els sis reptes tocant les peces amb el ratolí. S’han comprovat els dos criteris d’activació, el doble clic amb error i amb encert, el saldo i el desenllaç amb la Gla. Compilació i 35 proves automatitzades superades. Pendent repetir-ho amb tacte físic.

## Segell de validació del sudoku · 0.29.0

- Medalló reutilitzable de fusta amb una marca gravada. Té estats d’espera, preparat, reintent i confirmat. El premi només es concedeix en resoldre tot el bancal, i el pas següent té una acció pròpia.
- En Chromium s’ha resolt el 3 × 3 amb una pista, un error, un reintent i un doble clic en encertar. S’ha obert el 4 × 4 manualment, s’ha comprovat el saldo en una nova càrrega i s’ha revisat la disposició del 4 × 4 a 390 × 720. Compilació i 35 proves superades. Pendent la prova tàctil en dispositiu físic.

## Altres ampliacions previstes

- El segell es comparteix entre les activitats.
- La recreativa de l’hort és jugable. Les compres per a la casa i les recreatives de les altres zones continuen pendents.
- El camp d’en Marc ja té reptes de mesures i un final amb tocs de pilota. El quadern amb dibuixos de traç manual, el metre giratori i la nova posada en escena són pendents.

## Del pont a la vall

- La reconstrucció del pont obre la vall. El cofre és una recompensa opcional de 20 monedes que es pot recollir en tornar al bosc.
- En Chromium s’ha obert el mapa amb una partida de prova que tenia el pont reparat i el cofre tancat, s’ha viatjat a la vall i s’ha comprovat la ubicació i el saldo en recarregar. Compilació i 35 proves superades. Queda pendent una prova en un mòbil físic.

## Senyalització al terreny · 0.27.0

- Cartells de fusta d’entrada i sortida i banderetes a cada parada. Les zones regionals dibuixen els senyals al mateix canvas que el paisatge. Els botons d’accés segueixen la mateixa projecció.
- Verificat en Chromium que la bandereta obre el repte de l’Abril i que el cartell i la bandereta conserven la mida mentre canvia la posició de la càmera. Compilació i 34 proves superades. Queda pendent la prova en un mòbil físic.

## Auditoria i administració de proves · 0.26.0

- La base revisada és l’etiqueta `v0.25.0`, amb set pantalles jugables, retrats i animacions de personatges, el bosc amb renderització 3D i alternativa il·lustrada, i diorames regionals amb imatges renderitzades i personatges animats en Canvas.
- El desament local conserva fites, saldo i desbloquejos. Les recompenses es deriven del progrés o s’atorguen en validar les fites. El desament encara no inclou inventari ni decoració.
- Administració permet provar les set pantalles des de l’inici o completades amb una partida aïllada. Tornar restaura les fites, la zona desada i la configuració de la partida habitual. Les coordenades precises del personatge no formen part del desament.
- Els cartells físics del bosc ja existeixen, les regions fan servir indicadors diferents. La unificació i les banderetes estan pendents. El cofre encara és la fita que desbloqueja el jardí.
- La dificultat té suport parcial, amb variants i ajuda al pont. El mercat encara no treballa amb euros i canvi. El catàleg és de consulta. La casa explorable, les botigues amb compres, l’inventari, les missions noves i les coves estan detallats al full de ruta.


- Validat en Chromium: obertura del menú, salt a la placeta amb la missió completada, salt al bosc inicial i retorn a la partida habitual amb la regió, el progrés i el saldo originals. Compilació i 33 proves automatitzades superades. Pendent de prova en un dispositiu tàctil físic.

## Sudoku de verdures · 0.25.0

- Repte opcional disponible després dels sis exercicis de la collita. Es desa cada bancal resolt. Les caselles d’una partida a mitges es conserven mentre la pàgina és oberta.
- S’han resolt els dos bancals al navegador, s’ha provat una pista i s’han comprovat les recompenses. La compilació i les 32 proves automatitzades han passat.

## L’Abril i la seva torre · 0.24.1

- Cabells rossos al model GLB, al retrat, a la placeta i a la celebració.
- La torre del banc es dibuixa al 50 % de la mida anterior, amb el mateix punt de suport. El tauler del repte manté les peces grans.

## En Marc i les preguntes · 0.24.0

- En Marc té els cabells rossos i una alçada visual equivalent a la Bruna. Un cop resolt el rescat, a la clariana condueix la pilota i xuta en una animació cíclica.
- El catàleg del menú consulta els 49 reptes a partir de les dades del joc. Mostra opcions, pistes i variants on escau. L’edició des del menú queda pendent.
- Compilació i 30 proves automatitzades superades. En Chromium s’ha obert el catàleg, desplegat les variants i comprovat en Marc al camp amb una partida de prova. Pendent de prova en dispositiu mòbil físic.

## La torre de blocs · 0.23.0

- Setena pantalla jugable. S’obre quan es recupera la pilota d’en Marc. L’Abril, la seva germana petita, presenta sis reptes en tres parades.
- El banc mostra el progrés de la torre, també en tornar a visitar la placeta. El final inclou la celebració de l’Abril, un segell i 15 monedes, a més de les monedes de cada repte.
- Compilació i 29 proves automatitzades superades. Missió completa provada en Chromium, amb una resposta incorrecta, pista, desenllaç i recuperació de les recompenses en recarregar. Pendent de prova en un mòbil físic.
- El model articulat de l’Abril és editable. A la pantalla es fan servir fotogrames renderitzats amb Blender, igual que al desenllaç.

## La pilota atrapada · 0.22.0

- Sisena pantalla: clariana de futbol amb un camp, porteries de fusta, tres parades i una caseta del camí. S’obre quan s’acaben la collita i els cistells de la Gla.
- Sis reptes amb mesures, comparació d’eines, càlcul i ordenació interactiva del rescat. S’hi guanyen fins a tres monedes per repte, més 15 monedes i un segell en acabar.
- En Marc té un model GLB articulat original i postures de parpelleig, gest i celebració. La clariana i el desenllaç es mostren amb imatges de Blender al navegador. Falta validar la fluïdesa de la versió en mòbils físics.
- Verificat a Chromium amb una partida de prova: viatge des de l’hort, activació de les tres parades, els sis reptes, pistes d’error, recompensa i progrés en recarregar. El model GLB s’inclou com a recurs editable.
- Següent aventura de la fase 1: «La torre de blocs», amb l’Abril, germana d’en Marc.

## Implementat

- Bosc isomètric explorable, amb camins, riu, cabana, en Roc i cofre.
- Clic, toc, fletxes, WASD i joystick per a pantalles tàctils.
- Missió completa amb tres reptes en català, pistes visuals, adaptació per intents, reconstrucció del pont i cofre.
- Nivell, XP, monedes, desament local, pausa i silenci.
- Motor 3D amb models GLB, ombres, clips de personatge i aigua animada. Mode il·lustrat jugable amb els mateixos escenari i regles quan falta WebGL 2.

## Verificació

- `npm run build` completa la comprovació de TypeScript i la compilació de Vite.
- `npm test` comprova respostes i pistes, rutes amb el pont obert i tancat, animació del pont i recompenses idempotents.
- Chrome compartit, mode il·lustrat. Missió provada fins al cofre, amb pista d’error, controls de pausa i silenci, 60 XP, nivell 2 i 20 monedes després de recarregar.
- Interfície revisada a 390 × 760, 760 × 590 i 1363 × 936 píxels en Chrome. Els dos primers casos són vistes de navegador amb amplades de mòbil i tauleta.
- El fitxer independent s’ha carregat al mateix navegador.

## Límits

- El Chrome compartit no crea un context WebGL 2. La renderització del motor 3D, les animacions GLB en temps real i el rendiment en GPU real requereixen una prova en un altre dispositiu. Les captures corresponen al mode il·lustrat.
- La vista il·lustrada té profunditat i oclusions simplificades. Les animacions del personatge i l’aigua tenen menys detall que al motor 3D.
- El progrés correspon a l’adreça i el perfil del navegador. Alguns visors de fitxers o configuracions de privadesa només permeten mantenir la partida mentre el joc és obert.
- L’àudio és procedural. Cal una escolta en un dispositiu real per ajustar la mescla. Les proves d’interacció tàctil física i rendiment sostingut en mòbils també queden pendents.

## Correcció 0.1.1

El fitxer HTML llegeix els GLB incrustats directament des de memòria. Si el motor 3D falla en carregar-se o perd el context, el bosc s’obre en mode il·lustrat amb el progrés de missió conservat. El Chrome compartit ha carregat l’HTML i també ha obert el mode il·lustrat en una prova que força un error del motor 3D i bloqueja les peticions als recursos incrustats. L’obertura real des de Descàrregues a Android queda pendent de comprovar.

## Acabat visual 0.2.0

- Personatges amb parpelleig i reaccions d’en Roc. El motor 3D corregeix l’alçada del pas amb les soles del model. El mode il·lustrat alterna postures renderitzades en vuit orientacions.
- Arbres amb capçades noves, relleu de l’escorça, molsa i flors al marge del camí. Els dos modes comparteixen la composició del bosc i l’escuma a les ribes.
- Ombres de contacte suaus i raigs de llum al mode WebGL, amb dos raigs en pantalles tàctils i quatre en altres dispositius. El joc els activa si mesura 54 FPS i els apaga si baixa de 43 FPS. Amb moviment reduït els manté apagats.
- Encaix de cada fusta amb rebot, so i espurnes. Una llum puntual escalfa el personatge en 3D i un reflex daurat tenyeix la figura en el mode il·lustrat.
- Verificat a Chrome en mode il·lustrat: la missió arriba fins al cofre i la recompensa es manté després de recarregar. La compilació i sis proves automatitzades han passat. L’acabat WebGL i els llindars dels raigs queden pendents de verificació amb GPU real.

## Quadern i segona aventura · 0.3.0

- El quadern s’obre amb el botó de progrés o en arribar a la porta de la cabana. Mostra el repte actiu, els segells, el nivell, els XP i les monedes. El mapa mostra el pont reconstruït quan correspon i permet caminar als llocs disponibles.
- La Gla apareix a l’altra riba. Amb el cofre d’en Roc obert, desbloqueja els tres reptes d’aglans. Els aglans es poden moure amb clic o toc. En ordinador també es poden arrossegar.
- Es guarden els reptes validats. Si es deixa un cistell a mitges, només cal repetir aquell repte. Completar els tres cistells porta la partida a 120 XP, nivell 3 i 35 monedes.
- Compilació i vuit proves automatitzades. A Chrome en mode il·lustrat s’ha carregat un desament de la v0.2, s’han completat els tres reptes, s’ha verificat una correcció d’un aglà de més i s’ha obert el quadern des de la cabana. En recarregar, els dos segells i les recompenses s’han mantingut.
- Els tres capítols següents són visibles al mapa com a futurs. Les proves amb WebGL i en un Android físic continuen pendents.

## Gest dels aglans · 0.3.1

Arrossegament amb dit, llapis o ratolí, amb una peça que segueix el punter, cistell ressaltat, rebot visual i so en deixar-la anar. Es pot canviar un aglà de cistell, retornar-lo a la reserva o cancel·lar el moviment deixant-lo fora. Es manté l’ús amb toc i teclat.

Provat a Chrome amb ratolí: reserva, trasllat entre cistells, retorn, caiguda fora i alternativa de toc. Prova amb esdeveniments tàctils simulats a 390 píxels. Queda pendent la prova en un Android físic.

## Quadern reenquadernat · 0.3.2

Doble pàgina amb llom, paper ratllat i pestanyes de l’enquadernació. En pantalles estretes les dues pàgines es llegeixen en una sola columna. El repte i els segells amb retrats són a la vista de progrés. El mapa es presenta com una làmina enganxada. Verificat en Chrome en mode il·lustrat, també a 390 píxels d’amplada. S’ha comprovat la navegació del mapa a la Gla.

## Personatges darrere dels arbres · 0.3.3

El mode il·lustrat compara la profunditat dels personatges amb la dels arbres, el sotabosc i la cabana. S’ha verificat al navegador que la Bruna queda parcialment amagada per una capçada i es torna a veure quan surt al camí. La Gla s’ha desplaçat lleugerament cap a la clariana. El mode WebGL resol la profunditat amb el seu renderitzador.

## Jardí i taller · 0.4.0

El jardí s’obre després dels cistells, i el taller després del jardí. S’ha comprovat en Chrome, en mode il·lustrat, la ruta del quadern al taller, les pistes, els girs, els sis reptes i els quatre segells després de recarregar. Han passat la compilació i nou proves automatitzades. La prova en un Android físic queda pendent.

## Mercat del bosc · 0.5.0

Tres compres de dificultat progressiva. El mercat es desbloqueja després del taller. Les monedes per resoldre les compres es donen a cada repte i les recompenses acumulades es registren al quadern. Els desaments de la v0.4 s’obren amb el mercat disponible si el taller estava completat. Verificat en Chrome en mode il·lustrat, incloent pagaments amb import inferior i superior, els tres pagaments exactes, el cinquè segell i la recàrrega amb 300 XP i 80 monedes. Han passat deu proves automatitzades i la compilació.

## Mapa d’aventures · 0.6.0

- Quatre pantalles connectades amb entrades i sortides. La vall, el turó i la plaça tenen tres parades cadascun. Una marca distant dona una indicació i la jugadora guia la Bruna amb el terra, les fletxes o el joystick.
- L’atles indica la regió activa, el progrés i els camins tancats. La vall mostra els fanalets resolts i al turó es completen les aspes. El joc desa la regió i recupera l’entrada quan es torna a obrir.
- Verificat a Chrome en mode il·lustrat: pas del bosc a la vall i retorn, els tres reptes de la vall, desament del progrés després de recarregar, 180 XP i 50 monedes, desbloqueig del turó i arribada a la seva pantalla. S’ha revisat la barra superior a 390 × 760 píxels. La compilació i onze proves automatitzades han passat.
- Les regions noves són il·lustrades en Canvas 2D. Queda pendent recórrer el turó i el mercat complets en un dispositiu tàctil real i validar el bosc amb WebGL 2 en aquest lliurament.

## Món més gran · 0.7.0

- La vall, el turó i la plaça comparteixen un paisatge il·lustrat continu, amb tres trams principals, camins laterals i nou punts de repte. La Bruna es mou amb les ordres de la jugadora i la càmera segueix el trajecte. El bosc inicial continua en una escena pròpia.
- El quadern mostra la posició, les parades resoltes i els camins oberts. Les partides anteriors conserven el progrés. El recorregut desa la posició en moviment a intervals, en aturar-se i quan es tanca la pàgina.
- Verificat a Chrome amb una partida de prova: pas a peu de la vall al turó, canvi de posició al quadern i recuperació del turó després de recarregar. Compilació correcta i dotze proves automatitzades. Queda pendent una passada completa en un mòbil físic.

## Pantalles jugables i mapa de viatge · 0.8.0

- Quatre pantalles amb escenari propi. La vall té estanys, un pontet, fanalets i reptes de recompte i sèries. El turó incorpora molins i peces geomètriques. La plaça incorpora parades i compres amb monedes.
- La brúixola permet triar pantalles desbloquejades i veure la Bruna caminar fins al destí. Dins de cada pantalla la jugadora controla la Bruna i s’acosta als reptes.
- Els tres decorats nous provenen de Blender i es mostren amb Canvas 2D i personatges animats. Queden pendents catorze pantalles per arribar a les divuit del full de ruta i les proves en un mòbil físic.
- Verificat a Chrome: viatge automàtic d’anada i tornada entre bosc i vall, moviment manual dins la vall, pista després d’una resposta incorrecta, recompte correcte, +10 XP i recuperació del repte completat en recarregar. Les 13 proves automatitzades comproven també la ruta, els desbloquejos i les posicions dels reptes dels tres diorames. Falta una passada de navegador completa del turó i de la plaça.

## Menú del joc · 0.9.0

Desament manual, confirmació de reinici, so, accés al mapa i al quadern i guia de controls. A Chrome s’han comprovat el desament, la cancel·lació i el reinici en una partida aïllada, el canvi de so, el mapa i la guia. El menú s’ha obert amb una amplada de 360 píxels. Compilació correcta i 14 proves automatitzades.

## Inici i reptes ampliats · 0.10.0

- La Bruna comença al camí amb en Roc i la seva marca separats. A la resta d’escenaris, l’arribada queda a 1,25 unitats del senyal de viatge.
- Hi ha 31 reptes a les quatre pantalles. Set per reconstruir el pont i sis per a cadascuna de les altres quatre aventures. El segon grup de cada diorama reutilitza les seves parades en ordre invers.
- Les partides anteriors conserven punts, monedes i desbloquejos. Els capítols acabats es mantenen acabats. Una partida nova presenta els 31 reptes.
- A Chrome s’ha verificat l’inici il·lustrat, l’accés al diàleg i els set reptes fins a reconstruir el pont. Les quinze proves automatitzades també cobreixen les recompenses i la migració. Queda pendent una passada en navegador pels reptes nous de la vall, el turó i el mercat.

## L’hort dels conills · 0.11.0

Cinquena pantalla jugable amb art original de Blender, tres parades i sis activitats noves. Els reptes fan comptar la collita, comparar caixes, igualar quantitats i repartir pastanagues. Completar el mercat obre l’hort al mapa. El joc conserva el progrés anterior i desa les noves recompenses.

Chrome ha verificat el viatge i els tres primers reptes, incloent la pista, el repartiment interactiu i els 30 XP corresponents. Les 16 proves automatitzades cobreixen, entre altres coses, els sis reptes de l’hort, el segell de 15 monedes, la persistència i els desbloquejos. Queda pendent jugar la segona volta en navegador i provar l’escenari en un mòbil físic.

## Interaccions i cartera · 0.12.0

- El taller permet tocar directament una peça seleccionada per girar-la 45°. La Gla té cistells amb nansa i els aglans continuen admetent arrossegament o toc.
- La Bruna té un cicle de quatre poses il·lustrades i una gambada més marcada al motor 3D.
- Cada repte nou superat dona una moneda a més dels XP. La cartera puja quan hi arriba l’animació. Els desaments anteriors mantenen el saldo i comencen a obtenir les monedes noves a partir del següent repte.
- Els companys, les variants dels problemes, les pistes amb mans i el premi segons l’intent són al full de ruta.

Verificació de la 0.12.0. Les 16 proves automatitzades i la compilació passen. A Chrome, s’ha obert l’HTML independent en mode il·lustrat, girat i encaixat el quadrat del taller, recuperat la moneda després de recarregar i arrossegat un aglà al cistell. Queda pendent la prova amb WebGL 2 i amb pantalla tàctil física.

## Companys d’aventura · 0.13.0

En Roc s’uneix a la Bruna en obrir el cofre del pont. La Gla s’hi afegeix en completar els sis reptes dels cistells. Tots dos recorren el camí de la Bruna i els desaments anteriors recuperen els companys segons les fites assolides.

Les 18 proves automatitzades cobreixen el pas pel pont i la col·locació dels companys en arribar als diorames. A Chrome s’ha comprovat el seguiment al bosc il·lustrat, la llista del quadern i el viatge a la vall. Queda pendent provar l’animació en WebGL 2 i en un mòbil físic.

## Cuques de llum, passes i cartera · 0.14.0

El recompte i la celebració del jardí dibuixen cuques de llum originals. L’etiqueta «cistell marró» coincideix amb el dibuix. Els fotogrames de caminar mostren poses diferents, i els dos motors comparteixen el límit transitable del pont i de la riba. La cartera s’obre des del marcador superior i mostra les monedes agrupades de deu en deu. El premi per intents i els vols múltiples són al full de ruta.

S’han superat 19 proves i la compilació. A Chrome en mode il·lustrat s’han comprovat les cuques, l’obertura de la cartera, la caminada i el pas pel pont. S’ha comprovat que cada orientació té quatre posicions de pas diferents. WebGL 2 i Android físic continuen pendents.

## Monedes per intent · 0.15.0

Cada repte ofereix tres monedes. Cada resposta o comprovació incorrecta en consumeix una del premi del repte. L’encert fa volar les restants cap a la cartera i manté els XP. En esgotar el premi es pot continuar amb ajuda. Al pont la pista mostra mans amb dits ressaltats i la resposta es guia a partir del tercer error.

Han passat les 21 proves i la compilació. A Chrome s’ha comprovat l’HTML, el repte del pont amb tres opcions, la pista després d’un error i l’encert a la segona amb dues monedes al marcador. Queda pendent la comprovació en un mòbil físic.

## Cartells, casetes i variants · 0.16.0

Els cartells indiquen el sentit del recorregut i les proves s’obren per proximitat. La caseta del final permet entrar i veure el saldo. Els problemes del pont varien entre partides i es mantenen en reprendre-les. Queden pendents el catàleg de la botiga, les variants a les altres aventures i la prova en un mòbil físic.

Les 23 proves automatitzades i la compilació han passat. A Chrome s’ha comprovat a la vall la ruta, l’activació automàtica, la sortida de la prova i l’entrada a la caseta.

## Ajustos de l’escenari i la collita · 0.18.0

El cofre és accessible des de la riba d’en Roc abans de creuar. En Roc i la Gla s’han reduït en els motors del bosc i dels diorames, amb els cartells de fusta fixats als extrems del camí. L’hort manté sis reptes i les partides conserven els reptes ja resolts. S’han comprovat les 24 proves automatitzades i la compilació. A Chrome s’ha comprovat el cofre abans de creuar, el cartell d’inici i la resolució del primer problema de l’hort amb pista. Queda pendent la prova en un mòbil físic i en WebGL 2.

## Introducció i mascotes · 0.19.0

S’ha auditat la versió 0.18.0 i s’ha incorporat el document mestre al repositori. La Bruna comença sola, investiga el pont i obté la recompensa a l’altra riba. En Roc apareix a la vall i la Gla a l’hort. Els reptes dels cistells es conserven després de la collita. Els desbloquejos es calculen amb fites persistents. Els desaments antics mantenen els reptes i els saldos. L’auditoria confirma XP i monedes, amb l’energia pendent de disseny.

A Chrome en mode il·lustrat s’han comprovat l’inici, l’arribada a la pista del pont, el recorregut des del pont reparat fins a la recompensa i la presentació i primera activitat d’en Roc. Les proves automatitzades cobreixen l’accés a la collita, els cistells i la compatibilitat del desament. Queden pendents la comprovació física en mòbil, WebGL 2, els cartells com a models 3D i les aventures d’en Marc i l’Abril.

## Cartells del bosc · 0.20.0

El bosc té tres cartells amb veta de fusta, icones pintades i pals clavats al terreny. El motor WebGL els construeix com a malles. En mode il·lustrat, el dibuix comparteix la textura i les coordenades del món. S’ha comprovat a Chrome en mode il·lustrat la ubicació dels cartells i el viatge a la vall. Queden pendents WebGL 2, mòbil físic i les aventures d’en Marc i l’Abril.

## Parades i figures · 0.21.0

Les proves regionals avancen en parelles. El primer encert permet iniciar el segon repte dins del mateix panell. Cada encert desa el progrés i les monedes. El taller demana girar totes les figures. L’error fa caure una moneda quan el moviment complet està habilitat. Han passat 25 proves i la compilació. A Chrome s’han comprovat el gir obligatori, els dos reptes a la primera parada del taller i el premi després d’un error. Queden pendents l’Android físic i la validació WebGL 2.

## Versió 0.47.0 — botigues i recreatives regionals

Les casetes de les zones accessibles comparteixen l’interior i el catàleg. Les recreatives de jardí, taller, mercat, futbol i torre ofereixen dues categories de preguntes amb variants i una moneda per encert; l’hort conserva el sudoku. Els comptadors i premis es desen amb la partida. La casa del bosc continua sent l’accés a l’habitació. Les preguntes són una primera ampliació generada, no un banc il·limitat de contingut escrit.

Han passat 41 proves automatitzades i la compilació. Pendent: prova visual i tàctil a Android, revisió de l’accés a cada caseta i ampliació pedagògica de les preguntes.

## 0.48.0 · Reptes de les recreatives

Les cinc recreatives regionals alternen enunciats i dades segons la zona. El mercat practica preus i canvi en euros didàctics; el camp de futbol incorpora longituds en centímetres; el jardí, seqüències; el taller, figures; i la torre, sumes i repartiments. Les monedes de premi continuen separades dels euros de les activitats. El catàleg d’Administració mostra sis exemples de cada família i el botó de prova de l’última millora obre una partida temporal a la recreativa del jardí. S’informa si no es pot desar una recompensa.

Han passat 42 proves automatitzades i la compilació. S’ha intentat obrir Chromium, però l’entorn n’ha impedit l’arrencada; queden pendents la comprovació visual, tàctil i del recorregut complet al navegador, i la prova a Android físic. Les activitats són un conjunt finit de variants; els tres nivells adaptatius, més varietat de mecàniques i els catàlegs diferenciats continuen pendents.

## 0.49.0 · Segell a les recreatives regionals

Les activitats del jardí, taller, mercat, futbol i torre separen la selecció de la resposta de la validació amb «Ja ho tinc!». Es pot canviar l’opció abans de validar. Un error mostra una pista i permet tornar a triar; l’encert bloqueja la resposta i ofereix continuar a un repte nou. El premi es continua desant una sola vegada. L’accés de prova de l’Administració obre la recreativa del jardí en una partida temporal.

Han passat 43 proves automatitzades i la compilació. El navegador disponible no ha carregat el joc en l’intent de revisió: la comprovació visual i del flux complet, i la prova tàctil en Android físic, continuen pendents. La validació automatitzada comprova els estats del segell i la persistència del premi, no substitueix aquestes proves d’interfície.

## 0.50.0 · Color, respostes i sudokus a l’hort

Les escenes regionals tenen un ajust de saturació i llum. Les opcions simples del pont, dels capítols i de les recreatives es corregeixen en tocar-les i passen al següent repte després d’un missatge breu; els encerts de figures, monedes i cistells també avancen automàticament. Els sudokus es comproven en omplir el tauler i mostren una pista si cal corregir-lo. Algunes activitats compostes, com el metre i l’ordenació del rescat, conserven el control de validació perquè no s’han adaptat encara.

Les sis parades principals de l’hort són ara sudokus de 3 × 3 i 4 × 4 amb variants. El progrés anterior es conserva i les partides ja completades no es reinicien. La calaixera s’ha desplaçat amb la seva capa gràfica, la col·lisió i el punt de suport del projector.

Han passat 44 proves automatitzades i la compilació. Queda pendent comprovar visualment el color, la posició de la calaixera i el flux complet al navegador i en Android físic. La saturació aplicada és un primer ajust, no una revisió artística individual de tots els escenaris.

## 0.51.0 · Llums i proximitat

La porta, l’aparador i la recreativa de la botiga s’il·luminen quan la Bruna s’hi acosta. Les zones de toc cobreixen els objectes; si es toquen de lluny, la Bruna s’hi acosta abans d’obrir-los. Les banderes actives del camí tenen un halo i obren les proves per proximitat. En sortir d’una prova, cal allunyar-se abans que es pugui tornar a obrir automàticament. Les introduccions i el repte del pont tenen una sortida visible.

Han passat 44 proves automatitzades i la compilació. La revisió visual, el toc sobre tota la superfície dels mobles i el comportament d’aproximació i sortida encara requereixen comprovació al navegador i en Android físic; les proves existents no cobreixen aquests recorreguts complets.

## 0.52.0 · Entrada automàtica i cartells de camí

Les botigues de les zones regionals i els cartells d’entrada i sortida activats reaccionen quan la Bruna s’hi acosta i s’il·luminen. El cartell final continua a l’extrem de cada camí. Les botigues s’han mogut lleugerament cap al lateral del camí per separar-ne l’activació de la sortida; en arribar a una zona o tancar la botiga cal allunyar-se abans que es torni a activar el mateix punt. Els camins bloquejats continuen respectant els requisits de progrés. El cartell del bosc també permet el pas automàtic a la vall.

Han passat 45 proves automatitzades, inclosa una comprovació de la separació geomètrica, i la compilació. Encara falta comprovar sobre el joc el tacte, la llum, la proximitat i les transicions completes al navegador i a Android físic.

## 0.53.0 · Validació i pas automàtic

Es recupera el botó «Ja ho tinc!» al pont, capítols, recreatives, cistells i sudokus. Triar una resposta o acabar de col·locar peces no valida per si mateix. Un cop validat i encertat, es mostra el resultat i s’avança automàticament; les respostes incorrectes permeten corregir-les. Aquesta decisió corregeix el canvi de la 0.50.0 que eliminava la validació.

Han passat 45 proves automatitzades i la compilació. Pendent de provar el flux complet de cada activitat al navegador i en un dispositiu Android físic.

## 0.54.0 · Vista propera de l’habitació

La càmera de l’habitació té una vista més propera i segueix la Bruna horitzontalment i verticalment. La il·lustració, les peces 3D, les marques de decoració i la porta comparteixen l’enquadrament. El botó alterna entre «Vista ampla» i «Vista propera». La ruta, les col·lisions, els mobles i les posicions desades es mantenen.

Aquesta és una millora d’enquadrament: les dimensions físiques no s’han ampliat i el decorat principal continua sent una il·lustració amb elements 3D, no una habitació completament modelada en 3D. Caldria reconstruir el decorat i adaptar-hi la decoració per aconseguir més espai físic i una càmera lliure. Han passat 46 proves automatitzades i la compilació; queden pendents les proves visuals, de toc i de càmera al navegador i en Android físic.

## 0.55.0 · Habitació clara i més espais de paret

L’habitació té un nou fons il·lustrat amb parets blanques càlides, fusta clara i tons verd sàlvia. Conserva la porta, la finestra i el terra buit per decorar, i les peces ja comprades o col·locades. Dos punts nous permeten penjar objectes a la paret lateral, en modes WebGL i alternatiu. El mode nocturn enfosqueix el mateix fons perquè el projector segueixi utilitzant la mateixa distribució.

Han passat 47 proves automatitzades i la compilació. S’ha inspeccionat la il·lustració generada, però no s’ha pogut verificar al navegador l’encaix exacte del decorat amb la porta, els mobles, els quadres laterals i la projecció, ni provar el tacte en Android. L’espai físic de moviment segueix sense ampliar-se i el decorat principal continua sent una il·lustració.

## 0.56.0 · Nou cabell de la Bruna

La Bruna té els cabells llisos de color ros castany suau, sense trenes ni cuetes. S’ha modificat el model 3D i s’han tornat a generar les 48 imatges de les vuit direccions, el caminar i el parpelleig. Les posicions, moviments i roba es mantenen.

S’han inspeccionat les imatges renderitzades de davant i darrere; han passat 47 proves automatitzades i la compilació. Queda pendent comprovar les animacions dins del joc i en Android físic.

## 0.57.0 · Etiquetes i cofre a la vall

Els cartells d’inici i final i les banderetes mostren una etiqueta tàctil quan la Bruna és a prop. Per començar o canviar de pantalla cal tocar l’etiqueta; la proximitat continua encenent el senyal però ja no obre la prova ni canvia de pantalla per si sola. Les entrades de les botigues mantenen el seu comportament de proximitat.

El cofre opcional s’ha traslladat del bosc a la vall dels fanalets, amb una etiqueta per obrir-lo. Es conserva el mateix indicador de recompensa, de manera que una partida que ja l’havia recollit no torna a rebre les 20 monedes. El botó de prova d’Administració obre la vall en una partida temporal.

Han passat 47 proves automatitzades i la compilació, incloses la ubicació al camí i la recompensa única. Queda pendent comprovar visualment les etiquetes, el cofre i les transicions en navegador i Android físic.

## 0.58.0 · Botiga amb etiqueta i rierol a la vall

La botiga exterior ja no s’obre en acostar-s’hi: cal tocar l’etiqueta «Entra a la botiga». L’etiqueta només apareix a distància d’interacció. A la vall dels fanalets, un rierol passa per sota del pont; el recorregut existent es conserva.

Han passat 47 proves automatitzades i la compilació; s’ha inspeccionat la imatge renderitzada del pont. Pendent la comprovació funcional de l’etiqueta, el pas pel pont i l’aspecte en el joc i en Android físic.

## 0.59.0 · Pont alineat amb el recorregut

S’ha girat el pont de la vall per seguir la ruta de la Bruna mentre travessa el rierol. La geometria del tauler queda documentada a `art/garden-bridge.json` i una prova comprova que el recorregut hi passa per sobre. L’entrada a la botiga continua requerint prémer l’etiqueta.

Han passat 48 proves automatitzades i la compilació. S’ha inspeccionat la imatge renderitzada. La prova real del moviment i de l’entrada a la botiga no s’ha pogut fer: el navegador no ha pogut connectar amb el servidor local i ha bloquejat l’obertura directa del fitxer. Pendent també la prova tàctil a Android.

## 0.60.0 · Expositor i recreatives

Les samarretes del Barça i del Girona es mostren a la prestatgeria darrere del taulell de l’aparador. El selector de cada recreativa es presenta com una pantalla dins d’un moble, amb saldo, preu, premi i opcions grans. Cada partida nova costa una moneda i dona tres monedes en completar-la; si s’abandona o es recarrega, es pot reprendre sense pagar de nou. En acabar, es torna al selector abans de començar una nova partida. Les partides anteriors i el saldo original es conserven.

Han passat 50 proves automatitzades i la compilació. Les proves inclouen saldo insuficient, represa sense segon cobrament, recompensa única i fallada de desament. S’ha inspeccionat el render de l’expositor; falta provar visualment el selector i els fluxos complets al navegador i en un Android físic.

## 0.61.0 · Cofre pendent de decisió i rierol de la vall

El cofre s’ha retirat de la vall i no s’ha reubicat. **Pendent de parlar amb en Josep:** decidir si es recupera el cofre i, si escau, on i com. Les partides que ja el van obrir conserven l’estat i les monedes guanyades.

El rierol de la vall s’ha ampliat i té ribes arrodonides; s’han afegit suports de fusta als extrems del pont, mantenint-ne l’alineació amb el recorregut. Han passat 50 proves automatitzades i la compilació. S’ha revisat la imatge renderitzada; queden pendents la revisió del recorregut dins del joc i la prova en Android físic.

## 0.62.0 · Monedes visibles a les recreatives

En iniciar una partida nova i després de desar el cobrament, una moneda surt de la cartera i va cap a la ranura; es mostra el saldo. En reprendre una partida ja pagada, s’indica que es reprèn sense mostrar cap cobrament. En completar correctament una partida regional o un sudoku de recreativa, tres monedes van cap a la cartera i es mostra el saldo actual. Les transicions esperen que el missatge sigui visible. Amb moviment reduït, les monedes es mostren estàtiques.

Han passat 50 proves automatitzades i la compilació. Les proves d’economia existents cobreixen saldo, represa i recompensa única; les animacions i la seva disposició en mòbil encara necessiten verificació visual i tàctil dins del joc.

## 16/11/2026 · Laboratori de jocs
Nova pestanya d'Administració amb un exemple per mecànica existent i set prototips jugables independents. No concedeixen premis a la partida real. MP3 de fons retirats del joc per reduir-ne el pes; els efectes i reptes de so es conserven. Revisió visual i Android pendents.

## 17/11/2026 · Millores al laboratori
La bàscula mostra dos plats que s'inclinen segons el pes; les ampolles formen un taller de pocions i el mapa del tresor fa servir els punts cardinals d'una brúixola. Les proves continuen aïllades de la partida. Falta revisar-ne el disseny i l'ús tàctil en un dispositiu físic.

## 17/11/2026 · Nous reptes del laboratori
Bàscula i ampolles redissenyades, amb animació de transvasament. La brúixola proposa trobar una clau i un cofre evitant obstacles; el laberint exigeix trobar dos objectes; les cuques inclouen recompte i comparació; la torre treballa sèries i les històries permeten arrossegar o tocar per ordenar. Les noves versions són al laboratori; els reptes originals de les aventures es conserven. Pendent de revisió visual i tàctil en Android físic.

## 17/11/2026 · Prova de profunditat a la pista de patinatge
El decorat continua essent una imatge il·lustrada. Una farola, un banc i trams de la barana es redibuixen amb màscares i s'ordenen amb els personatges segons el punt de contacte amb el terra. Els retalls s'han inspeccionat amb figures de prova; no s'ha comprovat el moviment en navegador ni en Android físic. No s'han afegit col·lisions noves ni s'ha convertit l'escena en 3D.

## 17/11/2026 · Cuques, torres i tren dels nombres
Les cuques recuperen el dibuix i la clariana originals amb recompte i petits problemes. Les torres barrejades es resolen passant blocs entre columnes. S'ha retirat la línia del transvasament i el text dels espais buits d'ordenació. Nou joc original del tren de blocs per compondre nombres: inspiració educativa en les parts i el tot de Numberblocks, sense personatges ni imatges de la sèrie. Fonts: https://www.blocksuniverse.tv/numberblocks/how-it-works i https://www.ncetm.org.uk/classroom-resources/ey-numberblocks-support-materials/. Cal revisar aspecte, animacions i tacte en dispositiu físic.

## 17/11/2026 · Deducció, fanalets i torre de pistes
El laberint del laboratori s'ha substituït per un jardí de deducció amb tres pedres amagades i nombres que compten els veïns, incloses diagonals. Tres taulers tenen una única solució comprovada. Les cuques originals es reparteixen entre fanalets a parts iguals. La torre es construeix a partir de pistes de posició, sense classificació per colors. El tren conserva el joc i rep una locomotora i vagons il·lustrats amb CSS. Falta revisió visual i tàctil en dispositiu físic.

## 17/11/2026 · Tren i segell de validació
S'ha reorientat la locomotora i renovat el disseny del tren. Els jocs del laboratori comparteixen el mateix segell de validar que les activitats de les aventures. Falta revisió visual i tàctil en mòbil físic.

## 17/11/2026 · Primeres capes regionals i ambient
Les quinze regions il·lustrades tenen una primera capa de profunditat: la pista de patinatge conserva la farola, el banc i trams de barana, i les altres regions un element seleccionat del seu fons. S'hi afegeixen partícules suaus i reflexos en algunes superfícies d'aigua; l'opció de moviment reduït els desactiva. Els retalls són aproximats i les comprovacions automàtiques no validen l'ajust visual: cal provar cada escena en navegador i Android i refinar-los. No s'han afegit col·lisions ni 3D real.

## 17/11/2026 · Hoquei i parc del Serpent
Retirada la màscara aproximada de l'hoquei que tapava la Bruna. Nou decorat del Serpent generat a partir del parc anterior, amb traçat que passa pel costat esquerre i la zona central, vista mòbil més ampla, retalls del balancí i el gronxador, fulles i reflexos suaus. Els retalls i la correspondència camí-decorat necessiten una prova real en moviment; no són col·lisions 3D. Les altres màscares regionals aproximades també continuen pendents de revisió.

## 17/11/2026 · Serpent viu i camí ampliat
Al Serpent s'amplia el marge transitable, amb exclusions aproximades per als elements dibuixats. Un toc directe dins del camí ja no obliga a tornar al centre si el trajecte és transitable. Cons adaptats al marge nou. Herbes animades, fulles, papallones i reflexos sobre el riu; es respecta el moviment reduït. Comprovacions automàtiques superades; resta verificar el resultat visual, els límits i el rendiment en mòbil físic.

## Prototip del parc del Serpent en 3D
La zona exterior es construeix amb geometria de Three.js, amb el model original de la Bruna, personatges del parc amb formes simples i ombres i oclusió per profunditat. Es pot caminar per la plaça i la gespa, creuar el riu pel pont i arribar als punts de repte i a la botiga. El fons il·lustrat és l'alternativa si WebGL no funciona. Proves automàtiques de navegació i compilació superades. Pendent de comprovació visual en navegador i en mòbil físic.

## Renovació visual en curs

Sis il·lustracions de proposta, amb prova temporal de la vall al navegador. L'accés als sis recorreguts descentrats té una prova automàtica; passen 97 proves. Les altres cinc pantalles no s'han integrat. Falta comprovar visualment i jugant les parades, les botigues, els límits dels camins, les capes i el mòbil; cap de les sis es dona per acabada.

## Botiga de la vall: prova en curs

El prototip temporal dibuixa una botiga integrada al paisatge, amb punt d'entrada propi i capes per a la botiga i diversos fanals. S'ha obert l'interior en el navegador i observat un pas pel primer fanal. 98 proves automàtiques superades. Les altres cinc propostes de botiga encara no estan integrades; queden pendents el recorregut complet, totes les oclusions i la prova en mòbil físic.

A la prova de la vall s'han retallat millor els fanals, retirat la capa provisional imprecisa de la botiga i afegit reflexos, flors mòbils i fulles. S'ha recorregut el pont al navegador; cal continuar revisant les vores en un mòbil físic. Les altres cinc renovacions segueixen pendents.

El primer fanal de la vall té el contorn ajustat a la imatge; s'han reforçat els reflexos i el moviment de plantes del prototip. Els senyals de totes les aventures redueixen la mida al llarg del recorregut. S'han executat 100 proves automàtiques i s'ha vist el fanal al navegador. Pendent de prova en Android físic i de la renovació de les altres cinc pantalles.

El prototip de la plaça de les parades es pot obrir des d'Administració. S'ha vist el paisatge al navegador i obert el primer repte; s'ha afegit un accés de prova a la botiga i una capa de l'arbre. No s'ha completat la verificació de la botiga ni de les altres parades, la sortida, l'oclusió i el mòbil. Turó, hort, futbol i placeta continuen pendents. El progrés habitual conserva el paisatge anterior.

A la plaça renovada en prova s'han afegit capes per a les parades, el banc i el cistell, amb col·lisions a les bases. El navegador ha mostrat la Bruna darrere del banc i entrant i sortint de darrere la parada. Les proves de ruta verifiquen que no es travessin les bases. Pendent revisar la resta d'objectes i pantalles i el mòbil físic.

## Avanç: sis paisatges en proves (18 novembre 2026)

Administració ofereix proves temporals de les sis primeres pantalles: vall, turó, plaça, hort, futbol i placeta. En aquesta iteració s'han afegit les proves del turó, l'hort, el futbol i la placeta, amb paisatges i botigues il·lustrades, alguns objectes retallats per donar profunditat, vegetació i fulles animades i ajustos dels recorreguts. La partida normal conserva els escenaris anteriors; les proves no s'han de considerar acabades.

S'han comprovat automàticament les rutes a parades, botiga i sortida. Al navegador s'ha recorregut el turó i s'ha entrat a les botigues del turó i de l'hort; també s'ha comprovat l'inici de la història del futbol i s'ha visualitzat la placeta. Queden pendents una passada completa en moviment de cada pantalla, incloent-hi mòbil, les missions i les sortides, la revisió dels contorns de tots els objectes, l'ajust de les zones caminables al dibuix i la verificació dels efectes i del moviment reduït. No es garanteix encara que tots els elements tapin correctament la Bruna.

## Prova de la història principal

La introducció i el desenllaç reutilitzen els models GLB del projecte i renderitzen en Three.js. El dormitori, el llibre i la riba s'han construït amb geometria i materials en codi. No s'han creat models nous a Blender en aquesta passada. Al navegador s'han comprovat l'obertura, el retorn al mapa jugable, l'opció de saltar i repetir la introducció, el retrobament i el recorregut de la riba fins a iniciar el desenllaç. També s'ha revisat el dormitori a 390 × 750. Queda pendent la prova en Android físic i l'acabat artístic de totes les animacions.

## Tràiler il·lustrat

La introducció utilitza un MP4 amb moviment de càmera sobre vuit il·lustracions i música pròpia. El vídeo i el cartell s'inclouen en l'HTML autocontingut. Els subtítols se sincronitzen amb el vídeo. Al final, la partida nova entra al Bosc dels Nombres. La riba del desenllaç segueix sent jugable en 3D.
Al navegador s'ha reproduït el tràiler fins al final i s'han comprovat la pausa i el salt des del menú. També s'ha revisat el vídeo amb una finestra de 390 × 750 i s'ha verificat que l'HTML incorpora el MP4. Queda pendent la prova en un mòbil físic.

## Reptes i cartes il·lustrades

S’han completat al navegador un pagament, un repartiment de cuques, una sèrie i un repte de cistells. S’han comprovat el gir tocant la peça, el xut de la pilota en validar la mesura i la visualització de les cartes del Memory. Les 113 proves automàtiques passen.

Les imatges del Trivial i del Memory es carreguen des del mateix HTML quan s’obre com a fitxer local. El gràfic d’en Marc mostra el pal i la pilota, els cristalls tenen més espai i el control de gir figura damunt la peça.

## Trivial i assignacions de les pantalles

El Trivial té 27 preguntes amb una il·lustració per pregunta. S’ha comprovat des de l’HTML local que la imatge del dofí correspon a la pregunta, el canvi de jocs es desa i el Trivial es pot completar a la primera parada de patinatge després de moure’l.

## Prova del personatge

S’ha revisat l’HTML local amb mida de mòbil. La Bruna exploradora es mou al Bosc dels Nombres amb WebGL i a la Vall dels Fanalets amb fotogrames il·lustrats. S’ha comprovat la selecció de les dues variants i la represa de la pantalla de prova. Passen les 114 proves automàtiques.

## Cabellera de la Bruna exploradora

La cabellera té un volum continu amb ones integrades. S’han regenerat les vuit orientacions i tots els fotogrames del pas i del parpelleig.

La prova de cabells llargs allarga la cabellera de la Bruna exploradora fins a les espatlles i per sobre de la motxilla. S’han regenerat les vuit orientacions, inclosos el pas i el parpelleig.

La llargada intermèdia de la Bruna exploradora deixa les puntes just per sobre de les espatlles. Els 80 fotogrames reflecteixen la mateixa silueta.

## Validació del Bosc de la Llum

S’ha obert l’HTML autocontingut en Chrome. S’han superat els tres reptes, s’ha provocat un error al primer i s’ha reobert el bosc amb dos fanalets i amb tres fanalets desats. En Roc i la Gla acompanyen la Bruna amb els dos personatges desbloquejats. També s’han provat el joystick i la validació per tacte simulat, el retorn al bosc inicial i la prova temporal d’Administració. Passen 117 proves automàtiques.

Mesura de cadència en Chrome amb SwiftShader, en finestres de 1080 × 790 i 390 × 750. El pilot ha donat aproximadament 29 FPS en els dos formats, amb un percentil 95 de 35 ms. El Bosc dels Nombres ha donat aproximadament 29 FPS al mateix navegador amb la mida gran. Són mostres curtes del navegador amb renderització per programari. Queden pendents el rendiment i la prova d’àudio en Android físic.

## Il·luminació progressiva a la Vall dels Fanalets

La segona pantalla recupera la llum en tres etapes a partir de les sis proves existents. S’han completat les tres parades al navegador, revisat els quatre estats visuals i comprovat la recuperació del progrés en reobrir el joc. La vista general també s’ha revisat amb una mida de pantalla de mòbil al navegador. Passen les 118 proves automàtiques.

## Pantalla completa

S’ha compilat i empaquetat l’HTML autocontingut. Passen les 118 proves automàtiques. A Chrome d’escriptori, amb mides de mòbil i entrada tàctil emulada, s’han comprovat l’activació repetida i la sortida externa del mode complet, el redimensionament del llenç WebGL, el joystick i la conservació del repte del rellotge amb el botó «Valida» accessible. La prova de permisos amb l’emulació de dispositiu mòbil de Chrome ha activat el missatge de reserva. Queda pendent la verificació en un Android físic.

També s’han revisat el catàleg, la botiga i l’habitació en canviar entre mides verticals i horitzontals, i la sortida externa amb el catàleg obert. El document no crea barres de desplaçament.

## Fanals numerats a la Vall

S’han obert els tres fanals tocant-ne el vidre a Chrome i s’han completat els sis reptes. S’han revisat els quatre estats de llum i s’ha comprovat que es recupera en tornar a obrir la partida. Passen les 118 proves automàtiques.

## Monedes i bitllets al mercat

S’ha reproduït a Chrome el repte de la pera i el pa amb tacte emulat. S’han comprovat la selecció i retirada de peces, la suma de 6,00 €, la validació de 9,50 € i el botó «Valida» a 320 × 568. Passen les 118 proves automàtiques.

## Camins de llum

Chrome ha obert les quinze aventures regionals en diferents estats de llum i ha comprovat el Bosc dels Nombres en WebGL i en mode il·lustrat, i el Serpent en WebGL. S’han completat els tres fanals de la Vall i el darrer repte del Mercat, i la llum es conserva en reobrir el joc. Passen les 119 proves automàtiques, inclosa la sincronització de les pauses del pont amb cada encesa. La darrera passada jugada del pont a Chrome ha quedat pendent pel límit d’ús de la revisió automàtica. També queda pendent la prova en un Android físic.

## Onades de llum i fanals de repte

S’ha revisat el degradat corbat en la Vall, el Mercat, la pista de patinatge i el Serpent. També s’ha comprovat com es dibuixa al Bosc dels Nombres i al Serpent en WebGL. Passen les 119 proves automàtiques. Queda pendent la comprovació en un Android físic.

## Les aventures d’en Roc i la Gla

S’han completat els sis reptes a Chrome, amb comprovació dels dos diàlegs de trobada, el pas de pedres, els graons, la reconstrucció del pont elevat i el recorregut d’en Roc fins a la Gla. S’ha comprovat que les sortides porten a la Vall i a l’Hort, que els dos animals segueixen la Bruna després de la recàrrega i que les quinze pantalles regionals anteriors s’obren amb una partida antiga. La prova dels aglans i la vista estreta s’han revisat amb mides de mòbil emulades. Passen les 121 proves automàtiques. Queda pendent provar el rendiment i el tacte en un Android físic.

A Chrome amb una finestra de 430 × 820 s’ha comprovat el moviment fins a la clariana, el pas davant i darrere de l’arbre, i el desament d’un canvi de profunditat i la restauració de la configuració. En una mostra de 30 fotogrames amb la il·lustració carregada, l’interval medià va ser de 154,7 ms a l’original i 159,3 ms a la prova. Aquest entorn automatitzat lent serveix per comparar les dues mostres. Queda pendent mesurar la fluïdesa en un Android físic.


## El carregament del mercat

S’ha implementat la missió completa en 2.5D al mercat amb 3 etapes i 9 comandes progressives de bàscules (3 variants per comanda = 27 reptes validats), carro amb 4 estats visuals i animació de càrrega, animacions d’en Bernat i la Nura, cuques de llum sobre el camí real transitable, pàgina nova del Llibre d’aventures (`llibre-capitol-mercat.jpg`) i compatibilitat amb **La botiga de les parades** i els jocs lliures (**La bàscula** i **Paga amb monedes**).

Verificació tècnica executada: `npm.cmd run build` (`tsc --noEmit && vite build`, 210 mòduls) sense errors i `npm.cmd test` amb 177/178 proves en verd inclosa la nova bateria del mercat (es manté sense canvis la fallada preexistent `orchard 0.13,0.58`). A Chrome en viu sobre GitHub Pages s’han completat les 3 etapes, el canvi dels 4 estats del carro, les animacions d’en Bernat i la Nura, la pista de la Gla i l’obertura de `llibre-capitol-mercat.jpg` amb 0 errors de consola ni HTTP; s’han corregit tot seguit l’enrutament dels botons `test-market` d’Administració i l’alçada mínima de `.balance-scene` a `.market-scale-game`. Pendent tancar la segona comprovació en viu d’aquests dos ajustos i la prova en Android físic.

## 30/12/2026 — Goma de música i col·locació tàctil
Candidat local sobre 9380712: goma visible per esborrar la seqüència pròpia sense tocar l'objectiu; peces manipulables amb apuntador o toc. Posició exacta, substitució/intercanvi i retorn a la reserva on té sentit; deixar fora no altera el repte. Es mantenen validació, progressió i dades de partides. No publicat.

## 31/12/2026 — Game Playtest de la primera meitat
Correccions: el premi opcional no bloqueja els reintents a Formes i girs; fanal de l'hort traslladat al voral; cistells i reserva separats en horitzontal, i passos de formes separats de les instruccions. `npm test` (196/196) i `npm run build` correctes. Prova al navegador en diverses mides de pantalla; pendent validació en Android físic. No es modifica el format de desament ni les dades del jugador.

## 31/12/2026 — Game Playtest de la segona meitat
Ara es poden retirar o intercanviar individualment les peces dels patrons de cons, cintes, coreografia i obstacles (toc i arrossegament). Ordena la història presenta dues columnes de vinyetes més llegibles en vertical, instruccions clares i una nova il·lustració d'esbandir les mans. Cap canvi al format de desament ni a la progressió.

## 31/12/2026 — Centrat del botó de música
El triangle del Play es posiciona al centre del cercle sense crear una fila de graella addicional. El joc musical, l'àudio i el desament no canvien. Compilació correcta, 196/196 proves de codi i cinc mides de pantalla provades amb reproducció.
