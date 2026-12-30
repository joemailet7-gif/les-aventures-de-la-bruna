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

# Decisions del projecte

## 29/12/2026 · Segon grup de tres reptes · candidat

Candidat de tres reptes addicionals (no publicat): Ordena les lletres, Memòria musical i Completa el patró. Marc del segon mockup i il·lustracions del joc, sense modificar la lògica: totes les fitxes de paraules (incloses les repetides), tres instruments reals i els dos fanalets que falten. Pista al títol, accions secundàries en opcions, botó Comprova i desament/progrés originals. Es conserven els tres pilots publicats i altres pantalles. Proves de Chromium en 320×568, 390×844 i 844×390 i sis partides resoltes al menú de Jocs. No s'ha provat un dispositiu físic.

## 29/12/2026 · Tres reptes il·lustrats · candidat

Candidat de tres pantalles (no publicat): composició del mockup de les espurnes, el mercat i el Sudoku. Marc proporcionat a la pantalla útil, il·lustracions originals, botons de peces/pesos i llavors intactes, comprovació única, pista, menú secundari i recompenses. Es mantenen les altres pantalles i l'estat de les partides. Proves de Chromium en 320×568, 390×844 i 844×390; no s'ha provat un dispositiu físic.

## 29/12/2026 · Portada compacta

Es conserva l’art del conte i es redueix l’impacte visual dels botons amb jerarquia Aventura + quatre capítols. No s’amaguen controls ni es força una escala global del joc.

## 29/12/2026 · Un marc de conte per a totes les activitats

S’apliquen les opcions visuals 1 del menú i 2 de les partides, amb una única superfície de pergamí i controls compatibles amb el contingut de cada joc. No es converteixen els taulers en imatges ni s’imposa decoració de verdures als reptes d’altres tipus. El rètol de comprovació és explícit i l’acció continua sent la mateixa que el segell API original.

## 21/12/2026 · La Clariana del Futbol

Cada parell de reptes completa un tram. En Marc el transporta i deixa espai per veure les unions. La Gla fa baixar la pilota. En Marc dona les gràcies vora el roure i s’evita la cursa que travessava l’arbre. Es manté el capítol football.


## L’escala d’en Marc · 17/12/2026

Conservem els dos bancs il·lustrats com a tallers. La Bruna i en Marc es queden a terra i la Gla arriba a la pilota. La missió passa dels complements de deu a la deducció per intercanvi, les peces sobreres i els objectius diferents. Qualsevol combinació que respecti les peces i les sumes és vàlida. Es manté el joc de mesures per a la pràctica, la recreativa i altres assignacions explícites.

## Un gol en equip · 16/12/2026

Conservem el camp il·lustrat i els sis càlculs de longitud en passos de 10 cm. La barra manipulable, el dial i els botons comparteixen valor i validació. La tercera parada torna al roure per poder moure la branca des de terra. La pilota segueix una trajectòria contínua fins a la xarxa. Prioritzem la cinematogràfica sobre un segon joc de xuts.

El comptador football reconstrueix el material i dona accés a la pàgina en arribar a sis. L’esdeveniment marc-arriba evita repetir l’entrada. La relectura recupera la pàgina directament. Si es tanca el joc durant el gol es conserva el capítol.

## Retirada del Sender de Mitjanit i la Clariana dels Retrobaments

A `src/interstage.ts`, `storyStages` a `lakeRoute` exclou `isGrove(stage)` i s’elimina `nightPassage`, deixant un recorregut continu de 16 pantalles (`forest` → `garden` → `workshop` → `market` → `orchard` → … → `serpent`). A `src/main.ts`, `beginThroughGate()` viatja directament a `'garden'`, i en completar els sis cistells de l’Hort dels Conills s’activa `ui.basketReward(...)` juntament amb `reunion` i `gla-company`. A `src/progress.ts`, `decode()` migra desaments antics amb `atNightPassage` cap a `'garden'` i amb `grove === 'branques'` sota `lakeRoute` cap a `'orchard'` (o `'market'`), mentre `src/transformation-registry.ts` conserva `passageZone` i `glaZone` per preservar el recompte històric de `challengeCoins` i `xp`. `src/companions.ts` i `src/story.ts` accepten tant la compleció de l’Hort i els cistells com l’etiqueta històrica. `art/empaqueta.mjs` omet `illustrat/clariana-gla.jpg` per no incloure recursos orfes a l’HTML autocontingut.

## Penombra de la Vall dels Fanalets i lliscament sobre parets diagonals en 2.5D

A `src/valley-lanterns.ts`, `valleyShadeAlpha` passa a iniciar-se a `0.92` amb to nocturn `rgba(4,9,26,${alpha})`, `valleyDaylightFor` a `0.10` i la revelació del fanalet de mà a `0.93` (mantenint `0.09` i `0.97` al final dels 9 passos), destacant més la llum dels fanalets sense perdre visibilitat.

A `src/scenes-25d.ts`, `valley25D.obstacles` simplifica les baranes del pont en dos polígons llisos sense sortints de pilars ni butxaques en V amb la parada `valleyStages[1].approach`, i `sceneStep` prova angles de lliscament (`±15°, ±30°, ±45°, ±60°, ±72°` escalats per `cos`) i passos fraccionats abans de bloquejar el moviment.

## Illa diorama 3D catalana, camí lliure, oclusió i retrat il·lustrat a la pista de patinatge

`public/illustrat/pantalla-skating-rodes.webp` adopta l'estil diorama 3D realista dels escenaris renovats en format d'illa més àmplia i amb fons transparent (`1254 × 1254`), sense neu ni traç de còmic, i `src/landscape-backdrop.ts` deixa d’aplicar la paleta `winter` i `openTrails.skating`. S’habilita moviment lliure en 2D amb `onSkatingParkPath` (`src/skating-park-path.ts`) i `'skating'` dins `freePathLevels` (`src/level-layout.ts`), oclusió ordenada per profunditat davant/darrere de `skatingForeground` i `skatingExtraForeground` (`src/skating-foreground.ts`, `src/region-world.ts`), fites al voral actualitzades a `illustratedLanterns.skating` (`src/region-signs.ts`), animacions ambientals dedicades a `src/regional-ambient.ts`, i el retrat il·lustrat `public/illustrat/nerine-retrat.png` als diàlegs (`src/ui.ts`).

## Redisseny procedural 3D de la Nerine sobre les animacions originals

`art/genera-nerine.mjs` llegeix les cinc animacions del model original desat a `art/models/nerine-patinatge-original.glb`, reescala les pistes de translació de `pelvis`, `nerineRoot` i `browL`/`browR` a la nova estatura (`~1.49` unitats davant d’`~1.67` anteriors) i exporta un `public/models/nerine-patinatge.glb` completament redissenyat amb `LatheGeometry` (perfils d’abaix cap amunt per garantir normals exteriors) i articulacions esfèriques contínues, eliminant les escletxes a les cames i als braços. A `src/nerine-model.ts`, `characterScale` passa a `1.16` amb escala uniforme `(1, 1, 1)`, `choreographySpeed = 1.65` accelera la volta completa a ~12,1 s (a 30 fps) mantenint intacte `skatingSeconds`, i la càmera del retrat (`poster`) ajusta el camp ortogràfic a `0.92` i `lookY = 0.76` (acordant `skatingGround` a `src/skating-motion.ts` a `lookY = 0.78`).

## Model 3D d’en Josep, cartell de l’aglà i capítol il·lustrat del Mercat

`src/bernat-motion.ts` defineix de manera pura les quatre parades del carro (`principi del camí` -> `mig camí` -> `gairebé al final` -> `marketCartPos`), els tres trams transitables del recorregut pel camí de sorra i les funcions `sampleBernatIdle` i `sampleBernatReveal` (vol pausat `loadFlySeconds = 2,15 s`, `loadPhaseSeconds = 3,25 s`, `cargoPop`, empenta lenta `pushSeconds = [6.2, 7.8, 4.4]` i aparcament `parkSeconds = 1,45 s`). `src/bernat-model.ts` construeix el personatge humà 3D articulat d’en Josep (cabell rapat al zero, sense bigoti i barba curta de barbeta gris-blanca) i el carro de fusta amb tres capes de càrrega i escalat elàstic `cargoPop`, un únic renderitzador Three.js compartit alliberat a `RegionWorld.dispose()`, reserva 2D si WebGL falla, i `bernatPortraitUrl()` enllaçat a `public/illustrat/bernat-retrat.png`. S’han eliminat els cartells genèrics d’inici i sortida del Mercat (`src/region-world.ts`, `src/main.ts`) i `src/market-scenery.ts` afegeix estela daurada, halo, tres cuques guia, esclat d’estrelles en aterrar, pols de marxa i mostra `public/illustrat/mercat-cartell-agla.png` («Hort →») un cop completat el carregament; `src/adventure-book.ts` i `src/market-trail-emblem.ts` pinten l’emblema de l’aglà sobre el medalló buit de `public/illustrat/llibre-capitol-mercat.jpg`. Els antics recursos animals (`shop-keeper-teixo.webp`, `shop-keeper-conilla.webp`) deixen d’utilitzar-se al Mercat.

## Medallons SVG i botons de fusta del menú principal

Les icones del menú principal s’han separat a `src/menu-icons.ts` com a SVG en línia d’una sola línia amb identificadors de gradient únics per botó perquè no hi hagi col·lisions ni salts de línia en les proves automatitzades (`qa/core.test.mjs`). `src/game-menu.css` manté totes les opcions del menú amb fusta càlida arrodonida, reblons, sanefa gravada i medalló sobresortint tant en escriptori apaïsat com en mòbil vertical.

## Volum del menú al 15%, introducció sense títol inicial i cua de quatre pistes

A `src/music.ts` i `src/audio.ts`, `musicGain(volume, scene)` aplica `menuMusicScale = 0,75` quan l’escena és `'menu'`, de manera que amb l’ajust per defecte del `20%` (`0,09` a l’aventura) la música del menú sona al nivell del `15%` (`0,0675`) i escala proporcionalment si la jugadora canvia el control de volum a **Opcions**. A `src/story-trailer.ts`, `controls.title` arrenca ocult i només s’activa amb `t >= titleAt && t < fadeOutAt` (`14,2–18,2 s`), i `adventureTracks` rota `musica-aventura-3.mp3`, `musica-aventura-1.mp3`, `musica-aventura-2.mp3` i `musica-aventura-4.mp3`.

## Música de fons del menú i de l’aventura

`ForestAudio` gestiona una pista `<audio>` d’MP3 amb memòria de posició per pista, canvi d’escena (`menu`, `adventure`, `silent`) i alternança automàtica de les dues melodies d’aventura (`musica-aventura-1.mp3` i `musica-aventura-2.mp3`). El volum de la música s’escala sobre un màxim de guany `0,45` amb valor inicial `20%` (guany `0,09`) perquè funcioni com a fons i no tapi els efectes de so; el valor es desa a `Progress.musicVolume` i es conserva en recarregar o reiniciar la partida. El mode per defecte passa a `soundtrack` i les partides antigues amb `music: 'off'` migren automàticament a `soundtrack`, mentre que el silenci explícit de música es desa com a `'silent'`.

## Menú d’inici, vídeo d’introducció i partides de jocs

L’aplicació arrenca al menú principal amb els cartells curts **Aventura** i **Jocs**. Dins d’**Aventura**, la jugadora pot continuar la partida activa o començar-ne una de nova; en aquest cas (amb confirmació si ja hi havia progrés), es reprodueix `public/media/bruna-introduccio.mp4`, generat enllaçant sense pauses `Video 1.mp4` i `Video 2.mp4` (1280×720, ~16,09 s), abans d’entrar a *El bosc dels nombres*. **Jocs** reuneix tots els minijocs del projecte sense modificar la partida principal.

## Integració del Sender i el molí

El Sender fa servir el vol autònom i les tres capes de l’horitzó de la prova aprovada. El Turó adopta la missió de nou reptes amb el sistema de desament de l’aventura. El molí complet de les partides anteriors es pot revisitar i la pàgina corresponent es pot consultar al llibre. La Bruna original és el model de l’edició completa.

## Figures del Turó

Les tres parades comparteixen el mateix motor de peces. Les figures es giren en quarts de volta. En el muntatge, el tauler compara la superfície coberta amb la plantilla i rebutja els buits i els solapaments. La simetria reflecteix la figura sobre l’eix indicat. El desament conserva els encerts i les aspes de les proves anteriors. Si hi havia una figura antiga a mig fer, es torna a obrir el mateix número de repte amb les peces noves.

## Encaix de les aspes del Turó

El terra i la càmera habitual es mantenen durant l’exploració. La reparació controla temporalment l’enquadrament i torna al seguiment de la Bruna cap al final. L’aspa s’encén al punt de fractura mentre el fragment es dibuixa separat i s’acosta a l’eix. Les taules i l’espiga tenen ancoratges propis al voral, separats dels punts transitables d’aproximació.

## Turó dels Molins amb el paisatge original

La prova torna a fer servir `RegionWorld`, el polígon transitable i la navegació del Turó. `MillHillScenery` hi afegeix la torre, les aspes, els bancs, l’ambient viu i les cuques amb l’opció de prova `hill`. Els bancs i la torre es dibuixen per profunditat amb els arbres de primer pla. La càmera manté l’escala d’acord amb la mida de la finestra i el personatge pren l’escala gradual de la Vall. L’interior compartit de la botiga es munta amb `ShopWorld` i el catàleg conserva el seu saldo de prova separat.

## Càmera i acabats del Turó

L’escala de càmera es calcula a partir de la mida de la finestra. El seguiment i la profunditat comparteixen la lògica i els punts de referència de la Vall. La posició del molí i la parada objectiu queden fora d’aquest càlcul. Una il·lustració nítida de bosc cobreix els marges. La capa del rotor utilitza un retall transparent i l’eix conserva el llautó del dibuix del molí.

## Turó amb camí en mitja lluna

La prova reutilitza les sis configuracions originals de «Formes i girs» i incorpora tres variants d’orientació validades amb les mateixes simetries. Cada terna completada determina l’estat d’una aspa. Quan el navegador dona accés a un desament de la prova anterior, es recuperen les parades resoltes, l’encesa i el desbloqueig del llibre. El desament principal no intervé en aquest accés de prova.

## Volades i horitzó del Sender

Cada volada de les cuques fixa un punt al recorregut. La distància entre la Bruna i les cuques limita l’avanç sense desplaçar-les enrere. Les estrelles, la lluna i les dues siluetes del paisatge tenen desplaçaments de càmera propis. El fons il·lustrat i el 3D comparteixen els valors de paral·laxi.

## Final del molí i llibre

La prova del Turó comparteix les pàgines, el gir de full i l’efecte de la cuca amb el llibre existent. La pàgina de la Vall és el full anterior. L’espiga del dibuix i la del cartell de sortida es dibuixen amb la mateixa funció. El desament temporal de la reparació ja iniciada es considera vàlid i només s’hi afegeix el booleà de desbloqueig del capítol quan el llibre s’obre per primera vegada.

## Prova separada de la reparació del molí

El Turó reaprofita el recorregut, les parades, la botiga i les capes d’oclusió. El mecanisme es veu al banc, a la taula i a la roda de taller. La roda té una capa de dibuix independent amb acceleració progressiva. Les aspes pintades formen part de la teulada i la façana de la il·lustració, de manera que la prova utilitza la roda com a alternativa. Un estat seqüencial desa el gir, cada encaix, l’encesa i les bafarades en un espai separat de la partida principal.

## Sender de Mitjanit

S’han mantingut les dades històriques dels reptes del Sender per conservar el progrés i les recompenses. La sortida es pot utilitzar després de recórrer el camí. Les cuques segueixen el recorregut a ritme de passeig i esperen la Bruna quan s’atura. El panell informatiu compartit de baix a l’esquerra s’ha retirat.

## El carretó del pont i el cadenat

El camp existent `solved` determina la quantitat de taulons col·locats. Hi ha un encaix per repte. En reprendre una partida, el pont i el carretó recuperen directament l’estat desat. L’última roda del cadenat es comprova en prémer el botó i les dues files comparteixen un únic símbol.

## Capítols del bosc i de la Vall

El cadenat completat desbloqueja la primera pàgina. El progrés de la Vall continua desbloquejant-ne el capítol. La relectura dedueix els capítols disponibles a partir d’aquestes fites existents. Les converses del bosc reutilitzen les bafarades de la Vall amb la cua cap a l’escena.

## El llibre il·lustrat de la Vall

El text i les accions del llibre són HTML. La coberta il·lustrada inclou el dibuix de la Bruna i en Roc a l’esquerra. La pàgina dreta és una capa independent que es pot revelar a poc a poc. La il·lustració explica l’encesa i fa visible la pista amb el cartell de la lluna.

## El llibre de la Vall

La finalització existent de la Vall desbloqueja la pàgina, també en partides antigues completades. L’estrena s’activa des del final de la missió. El símbol compartit és una mitja lluna que marca el cartell de sortida i apareix dins la il·lustració. Les bafarades se situen entre activitats, amb la primera reacció a l’encesa al final de la primera tanda.

## Espurnes seguides · 02/12/2026

Es recupera el disseny d’«Espurnes xispejants». Es manté obert el panell entre exercicis d’una mateixa etapa. El fanalet del panell mostra la càrrega progressiva i la transició al paisatge es reserva per al final de l’etapa. Tocs i arrossegaments comparteixen la mateixa lògica per moure espurnes.

## Prova 2.5D de la Vall dels Fanalets

La Vall oficial utilitza la configuració 2.5D des del mapa i en restaurar un desament. `valley-mission.ts` defineix els punts d’interacció, els fanalets, les pistes i els exercicis. El motor manté els sis passos de progrés i les sis recompenses de la Vall. Cada etapa hi afegeix un exercici intermedi registrat com a fita de la història. La quantitat total d’enceses es dedueix d’aquestes dades, i la pàgina del llibre es desbloqueja amb la sisena fita de progrés.

El fanalet petit comparteix el dibuix del fanalet de mà. El minijoc en fa servir una il·lustració detallada. Les màscares dels fanals es calculen localment a partir dels píxels de la Vall i s’apliquen també als retalls de primer pla. Les cuques reutilitzen el sistema de vol i segueixen les rutes transitables entre els punts de la missió. El conte inacabat s’introdueix al diàleg de la Vall.

La quantitat preparada a la safata és la resposta que es valida. Les dades inicials del fanalet es mantenen durant la selecció. En una resposta correcta es completa l’operació i s’envia el lot sencer. Els fanals apagats es corregeixen amb màscares ovals difuminades. Les àrees clares s’obren amb gradients radials damunt de la silueta de la Vall i creixen amb el progrés desat de les tres etapes.

L’editor desa la configuració de la Vall en una clau local independent i permet importar-la, exportar-la i recuperar la configuració de sèrie. Les coordenades estan normalitzades. La prova conserva el Canvas, la il·lustració i la càmera de la Vall.


## Ordre de pantalles i introducció panoràmica · 0.100.7

La llista de proves segueix l’ordre del mapa de l’aventura. Totes les proves d’Administració es fan amb una partida temporal. La posició lateral dels companys es calcula amb l’orientació de la càmera.


## Introducció curta i pedres màgiques · 0.100.6

La runa i el número apareixen en completar el repte. Es mantenen visibles quan es torna a l’escena. En moviment reduït s’aplica directament l’estat final.


## Els acompanyants caminen junts · 0.100.4

Els acompanyants avancen seguint les passes de la Bruna i busquen una posició lateral transitable. En passos estrets mantenen una separació segura.

## En Roc i la Gla definitius · 0.100.3

Les preferències antigues de model d’en Roc i la Gla deixen de determinar l’aspecte dels acompanyants. La preferència de la Bruna es continua llegint del mateix ajust local.

## Dues variants de la Gla · 0.100.2

- El selector manté el model actual com a opció inicial. Les dues variants noves comparteixen el controlador d’animació, amb el gest original de cadascuna: celebració a Nova 1 i salutació a Nova 2.

## En Roc quan s’atura · 0.100.1

- El moviment de repòs alterna períodes curts i llargs per evitar que en Roc repeteixi de seguida el mateix gest.

## Variants de la Bruna i en Roc · 0.100.0

- La selecció de personatges es desa com a preferència visual independent del progrés. Els models nous s’activen a les escenes 3D i a les escenes il·lustrades.

## L’alçada i el cabell de la Nerine · 0.99.8

- L’escala del personatge es redueix un terç des del punt de contacte amb el terra i conserva les proporcions.

## La Nerine amb més nitidesa · 0.99.7

- El joc genera la capa de la Nerine a partir del GLB amb antialiàsing. Només la pista activa el renderitzador i el desa mentre consulta una prova.

## La Nerine més visible · 0.99.6

- L’escala en pantalla s’aplica des del punt de suport dels patins. L’amplada del model es modifica en els seus eixos locals per conservar la silueta quan gira. El recorregut es concentra i s’apropa al centre visible de la pista en mòbil.

## La Nerine sobre rodes · 0.99.5

- El decorat manté la composició del recorregut exterior, la barana i la botiga. El paviment il·lustrat és de terracota.
- La coreografia fa servir els clips del GLB i es renderitza dins del decorat il·lustrat. Es reutilitza el sistema de capes de primera línia.

## Les maniobres d’en Magí · 0.99.4

- El recorregut del ciclista es frena gradualment per fer les maniobres en un espai acotat entre els obstacles.

## En Magí al circuit de trial · 0.99.3

- El GLB d’en Magí és la font dels fotogrames del circuit i dels retrats. L’escena continua dibuixant el personatge per profunditat al mateix llenç del circuit.

## La Bruna exploradora i el pergamí · 0.99.2

- Les escenes 3D i il·lustrades fan servir l’aparença exploradora. S’ha retirat el selector de l’administració.
- La posa de lectura queda activa mentre el mapa és obert. Es tanca quan es deixa el mapa, tant per tornar al camí com per viatjar.

## El pont i el viatge pel mapa · 0.99.1

- Els cartells executen directament el viatge animat del mapa. El botó del mapa obre el diari i deixa que el jugador esculli quan vol marxar.
- El pergamí del gest es col·loca a partir de les mans del mateix personatge en 3D. Les escenes il·lustrades fan servir fotogrames d’aquest model amb el pergamí inclòs.
- La Gla s’amaga a l’exterior de l’Hort. Això permet conservar el desat del company i la prova dels cistells.

## Les pedres del Trivial i el camí lliure · 0.99.0

El Sender conserva els identificadors de les dues preguntes per pedra per respectar el progrés desat. A Memory, es compten les parelles equivocades del tauler actual i es redueix el premi en una moneda cada deu errors. Els bancals addicionals de l’hort deixen de tenir un accés al camí. El Sudoku de les pedres, de la recreativa i d’Administració continua disponible.

## Retocs del Sender, el mapa i les botigues · 0.98.0

El candau conserva els símbols vàlids de la història i amplia el recorregut de les quatre rodes. Les botigues de les zones regionals aprofiten la mateixa il·lustració de paisatge per dibuixar les façanes; el catàleg i l’inventari comparteixen les dades existents.

## Mapa obert i revisita de la porta · 0.97.0

El mapa de revisió usa la partida real per a les zones accessibles i una còpia temporal per a les zones pendents. La progressió, les recompenses i les compres de la partida real es conserven quan es visita una zona pendent.

## Fanalet al cartell i jocs lliures · 0.96.0

La recollida del fanalet precedeix el cartell xifrat. El Sender tria tres jocs que quedin lliures a les assignacions actuals. El desament registra sis proves independents de la Vall. Les partides que ja havien arribat a la Vall poden continuar des d’on eren.

## Sender i alba · 0.95.0

El Sender de Mitjanit reutilitza el terreny, el rierol i la vegetació del Bosc de la Llum amb una llum de lluna més tènue, el fanalet de mà i una sortida a la Vall. Quan falta WebGL hi ha un recorregut il·lustrat. Les partides que ja havien arribat a la Vall conserven el destí. En completar el sender es desbloqueja la Vall al mapa.

## Una sola roca a l’inici · 0.94.1

La roca numerada marca exclusivament les proves del pont. El cartell i la porta són els punts físics de les altres proves. Les cuques poden envoltar tots tres punts. Les partides de la 0.94.0 que encara no havien trobat en Roc recuperen les proves del pont. El progrés de les partides que ja havien arribat a en Roc es conserva.

## Inici compartit i numeració de les pedres · 0.94.0

Les partides noves i la prova temporal parteixen del pont construït. El pont preconstruït no concedeix experiència ni monedes. Les pedres 1 i 2 marquen el cartell i el candau. Les partides que ja segueixen la reparació del pont conserven aquesta prova i la seva recompensa.

## Pedres, candau i llums de la Vall · 0.93.0

La pedra del pont reutilitza la il·lustració i el símbol dels marcadors regionals. El candau barreja les posicions inicials cada vegada i garanteix que almenys dues rodes necessitin dos o més moviments en qualsevol sentit. Els fanals i les pedres tenen funcions diferenciades. L’encesa inicial es desa a la història i la llum es dibuixa amb una màscara suau que conserva la nit.

## Seqüència del bosc inicial · 0.92.1

El recorregut de la porta utilitza la trobada desada amb en Roc i la posició de la Bruna per decidir quan comença el capvespre. El cartell es pot obrir quan ha acabat la transició. La ruta anterior sense porta conserva el capvespre al pont.

## Salt individual de reptes · 0.92.0

El salt passa pels mateixos finals que una resolució i conserva l’ordre de les proves, els desbloquejos i el desament. S’omet la validació de l’entrada i el premi individual en monedes. Les rondes de recreativa conserven el cost d’entrada quan ja s’ha pagat. Els jocs del camí registren el salt per separat perquè l’adaptació educativa es basi en partides jugades.

## Vista vertical del mapa · 0.91.2

La versió il·lustrada escurça la distància entre parades i manté els rètols alternats perquè se’n puguin veure més. La geometria del viatge i les corbes comparteixen coordenades. El fons panoràmic forma part del mateix contingut desplaçable. Quan el jugador toca una destinació oberta des del mapa, el viatge s’inicia directament. La sortida per un cartell presenta la confirmació quan el mapa ja està disponible en la història.

## Canvi de parada i mirada · 0.90.1

L’escena actualitza la posició dels excursionistes quan es tanca el repte. El fons manté la pintura del sender amb una vora superior retallada perquè el cel i la serralada siguin els del joc. El mur i la botiga són il·lustracions ordenades amb els personatges segons el punt de contacte amb el terra.

## Animació articulada dels excursionistes · 0.90.0

En Marc fa servir fotogrames de cos sencer per a l’acció amb pilota i en Marcel transicions entre poses. Per als excursionistes s’ha triat un sistema 2D articulat perquè els gestos es puguin combinar sense carregar una imatge sencera per fotograma. Els retalls es preparen quan es carrega el personatge. El comportament alterna esperes i gestos de durada variable, evita repetir el mateix gest consecutivament i dona prioritat al retrobament amb la Bruna i a la celebració.

## Orientació amb cuques de llum · 0.89.1

Un grup de dotze cuques marca la pedra disponible i es desplaça cap a la següent quan la runa s’activa. La posició inicial es dedueix dels reptes resolts. Amb moviment reduït, les cuques apareixen directament a la nova pedra.

## Pedres i guies vinculades al progrés · 0.88.0

Cada pedra correspon al mateix parell de reptes que tenia la parada. L’estat es reconstrueix a partir dels reptes resolts i la preferència es desa a la clau local bruna-estil-cami-magic. La mostra inicial són les petjades i els quatre estils continuen disponibles.

La guia remostra la ruta utilitzada pels controls tàctils i comprova la superfície transitable al llarg de cada segment. Les escenes il·lustrades dibuixen les petjades sobre el terreny abans que els objectes i els personatges. Al Serpent opcional la guia s’aplica sobre una capa al nivell del terreny de Three.js. La Vall usa una sola màscara de nit de baixa resolució amb llum del fanalet, les pedres i el camí.

## Joguines i objectes il·lustrats al catàleg

S’ha afegit un article de joc o decoració infantil per botiga. El mòbil de planetes, el projector i les dues samarretes fan servir capes il·lustrades a l’habitació. L’efecte del projector continua funcionant amb la mateixa configuració desada. Els identificadors de les compres i els espais de col·locació es mantenen.

La fàbrica agrupa quan toques la màquina i desfà un paquet quan el toques. A la capsa, la mateixa tapa serveix per provar les peces. La llista de la compra comença amb sis productes, amb un gest per afegir-los des del prestatge i un per retirar-los del cistell.


## Retoc del catàleg i una sola entrada per minijoc

S’ha pres com a referència el mockup de fusta amb cartells penjats. Els filtres només mostren categories presents a l’establiment i comencen per «Tots». Les fitxes s’obren amb un toc, al costat dels prestatges en pantalles amples i en primer pla en mòbil. Es retira el dependent animat.

Els 34 ornaments i mobles retocats mantenen els identificadors de compra i col·locació. La dificultat dels jocs s’ajusta en iniciar o continuar una ronda, amb els senyals d’ajuda i encert ja registrats.


## Activitats opcionals, seguiment i premis

Els vuit jocs complementen les parades existents. Un catàleg compartit filtra les activitats per zona i respecta els desbloquejos. La fàbrica i en Bot són al Taller dels Invents, en Roc a la Vall, la capsa al Bosc dels Nombres, la llista al Mercat, els vitralls a la placeta i la llibreta i l’enquesta a l’Hort.

La partida desa el comptador de repte de cada joc, fins a 96 registres d’ús i els nivells que ja han donat premi. El premi de primer nivell resolt s’abona al saldo existent i és d’1 a 3 monedes. Amb més de dos intents o més d’una pista el premi baixa una moneda i conserva un mínim d’una. Els euros de la llista només serveixen per calcular el pressupost simulat.

Els suggeriments de nivell es basen en encerts, intents i pistes. La jugadora també pot triar el nivell manualment. L’historial desa el dia, el concepte, la dificultat, el resultat i l’ús d’ajuda a l’emmagatzematge local.


## Catàleg amb botiga d’origen i variants intercanviables

Cada identificador té una sola botiga d’origen. Els vint-i-cinc identificadors anteriors mantenen els preus i la compatibilitat. L’inventari desa els costos originals i la col·locació desa un identificador per espai. Canviar de llit, catifa o calaixera altera la col·locació. El cobrellit i el coixí necessiten un llit col·locat.

Hem escollit una representació híbrida. Les impressions es col·loquen a la paret, els mobles il·lustrats encaixen amb la perspectiva fixa i el mòbil de planetes té volum, ombreig i moviment en 3D. Els preus dels cinquanta articles van de 8 a 32 monedes del joc, amb els llits entre 24 i 32. La ronda normal de recreativa pot donar fins a tres monedes i l’aventura també finança les compres.


El capvespre conserva el camí dins de l’enquadrament. La llum portable s’estén aproximadament una unitat més i s’esvaeix gradualment. La flama dels fanals es mou dins del vidre i queda estàtica amb moviment reduït. Les ubicacions dels fanals de prova tenen en compte el paisatge dibuixat i les vores transitables.

El candau de la porta es resol descobrint els símbols amb llum i so. Cada roda queda fixa quan s’encerta. El quart símbol tanca el repte amb una animació del pany i dona pas a l’obertura de la porta.

## Claror a la vora d’entrada

El rastre de l’escenari anterior comença a la Vall i ocupa una franja suau del paisatge. El costat il·luminat segueix l’entrada de cada zona. El camí rep una mica més de llum i els fanals de prova continuen encenent la resta del recorregut.

## Porta del bosc i continuïtat entre escenaris

L’habitació és accessible des del menú principal. El sender del Bosc dels Nombres uneix el cartell xifrat amb el portal. En superar el cartell, la Bruna camina fins al portal i el dring del candau dona peu al segon repte. Les entrades ombrívoles posteriors a la Vall retenen una llum feble al començament del sender. Els fanals deixen lliure el camí i tenen més separació.

## El fil de la caseta del llac

El marcador `fil-del-llac` inicia el recorregut nou a les partides noves i a les del recorregut modern que encara reparen el pont. Les partides amb el pont ja acabat que seguien el recorregut vigent conserven les seves parades. La porta i el mapa tenen progrés propi i reutilitzen els premis. La clau de casa forma part del desenllaç.

## Origen de la llum

Cada encesa s’estén des de la flama del fanal corresponent fins al sector que li pertoca. Les zones pendents queden més fosques i la Bruna es continua orientant amb el fanalet de mà. Amb moviment reduït, el capvespre i les enceses arriben a l’estat final sense moviment de càmera.

## Navegació del catàleg

La llista inicial mostra la imatge, el nom i el preu o estat de cada producte. La fitxa s’obre en tocar la seva targeta i permet confirmar la compra. Es manté la confirmació i l’inventari existent.

## Travessa del pont i senyals

El Bosc dels Nombres comença de dia. El capvespre comença en deixar el tauler del pont per l’altra riba i el fanalet queda registrat a la partida. Les zones següents mantenen els sectors de llum. Es prioritza la separació entre fanals de prova i les ribes quan el recorregut té un pont.

## Llum i senyalització

Només la llum de mà segueix la Bruna. Els fanals apagats tenen una espurna breu que no modifica la il·luminació del terreny. El moviment reduït conserva la placa numerada i elimina l’espurna. Els rètols ocupen els extrems del camí. Les fites laterals són els fanals: cada repte conserva el seu punt d’accés transitable.

## Metre, història, fanalets, bàscula i ampolles

Es mantenen les mesures, les preguntes i la dificultat dels jocs. En el patró es pot retirar cadascun dels dos fanalets per separat. Les frases es poden arrossegar amb ratolí o pantalla tàctil i es poden intercanviar entre posicions ocupades.

## Cinc reptes renovats

El Sudoku de proves permet alternar entre 3 × 3 i 4 × 4, reiniciar i obrir un altre tauler. Les proves de figures comencen amb una peça seleccionada i girada. L’aventura i la recreativa conserven la tria de peça, els reptes, els premis i el progrés.

## Acabats dels jocs en una sola vista

S’ha creat una làmina transparent compartida amb quatre il·lustracions per polir les fitxes seguint els mockups. Els controls continuen sent elements interactius del joc i adapten la mida a la pantalla.

## Jocs en una sola vista

Els tres mockups guien la composició del jardí, el rellotge i el tren. El fons i els paisatges són il·lustracions existents del joc. Les ajudes del rellotge s’obren sobre el tauler per mantenir els controls a la mateixa vista. Les preguntes d’estacions, mesos i animals comparteixen una fitxa i una puntuació al Trivial. El Memory està disponible a l’espai de proves.

## Moneder i sèries a la recreativa

El cost és d’una moneda abans de completar la primera ronda d’un joc. El Sudoku comparteix l’entrada entre els taulers de 3 × 3 i de 4 × 4 quan ja s’ha completat un tauler. Els intents i les rondes posteriors són gratuïts. Hi ha tres monedes de premi per ronda i se’n resta una per cada validació incorrecta, fins a zero. Els tiquets i els errors es conserven en sortir de la partida.

## Menú del bosc i màquina recreativa

El menú segueix el mockup amb cartells de fusta i trasllada el desament, el so, les instruccions i el reinici a Opcions. «Sortir» tanca el menú i reprèn el joc. Les fitxes de la recreativa mantenen el nom de cada joc i el saldo real.

## Catàleg de fusta

El mockup guia la composició i l’art. Les categories, el saldo, la selecció, el preu i els controls es dibuixen amb dades de la partida. En vertical les categories, els prestatges i la fitxa es col·loquen en columna.

## Tràiler cinematogràfic i aparador

El nou tràiler és una previsualització a Administració. La versió activa de la introducció és l’MP4 anterior. La pilota del Serpent i els gestos comparteixen el mateix cicle perquè els tres infants reaccionin al seu torn.

## Paisatges integrats i botigueta

Els paisatges aprovats passen al recorregut habitual i es retiren les dreceres de prototip redundants. Els jocs es trien pel seu nom i, quan es reprenen, es conserva el tiquet que ja estava pagat. El catàleg conserva la confirmació abans de gastar monedes.

## Taller de torres, bàscula i brúixola

A la brúixola, els intents de travessar una roca no gasten passes. Es pot desfer la ruta pas a pas i recuperar també l’estat de les parades. A la bàscula cada peça de la safata té un pes diferent i es pot treure individualment.

## Gestos dels infants al Serpent

Cada infant té tres posats a escala de quatre anys. Tenen una cadència pròpia i reaccionen a l’entrada de la Bruna a la seva zona. Els posats comparteixen l’ancoratge als peus i s’aplica el mateix ordre de profunditat que a la resta de personatges.

## Mecànica per aventura

S'han reutilitzat els jocs existents i els sis passos de progrés de cada regió. Les partides antigues conserven els índexs, les recompenses i els tiquets; les proves restants utilitzen la nova mecànica. No s'ha eliminat ni regalat el progrés anterior dels cistells, que continua sent necessari per desbloquejar el futbol.

## 0.84.0 · Gestos d’en Marcel

Cinc imatges locals i una transició d’opacitat representen gestos sense necessitat d’un model 3D. La salutació només s’activa en apropar-se; la postura de mirada es pot invertir segons la posició de la Bruna. Es respecta moviment reduït.


## 0.83.0 · Moviment d’en Marcel

Tres sprites representen repòs, salutació i ús del telescopi, amb moviment suau i resposta a la proximitat. Manté els punts d’estació i no modifica el progrés. La configuració de moviment reduït evita els canvis automàtics.


## 0.82.0 · Missió d’en Marcel

L’aventura se situa després de l’hoquei i aprofita els sistemes existents de recompenses i codi sonor; el símbol visual permet jugar sense so. El coet i en Marcel són il·lustracions, no objectes 3D animats.


## 0.81.0 · Cons manipulables

Reutilitzem el mecanisme tàctil i el patró de dos colors per al repte 3 d’hoquei. Preservem l’índex de progrés i el desament; no es torna a premiar un repte ja completat.


## 0.80.0 · Hoquei patins del Manlleu

L’aventura representa hoquei patins, amb samarreta groga i vermella inspirada en els colors del CP Manlleu. No es reprodueix un escut oficial ni es declara una equipació exacta de temporada. Les preguntes i el progrés anteriors es conserven.


## 0.79.0 · La pista d’en Benet

La ventada desordena els cons: no es tracta de cap pilota perduda. L’aventura usa l’estructura existent i manté partides anteriors; la pantalla entra per baix i surt per la dreta. La imatge d’en Benet és una il·lustració, no un model animat d’hoquei.


## 0.78.0 · Torre compartida

L’Aina, germana d’en Martí, participa amb l’Abril, germana d’en Marc. Reutilitzem el seu personatge del festival i les activitats de la torre, sense alterar els identificadors de progrés. Els noms transcrits de la cosina patinadora i del nen de trial s’han de confirmar.


## 0.77.0 · Botiga i cartells

L’exterior és compartit, més discret i de 3,55 unitats. Les coordenades visuals varien segons la zona per evitar superposició amb el cartell de sortida; els punts d’aproximació i les rutes no canvien.


## 0.76.0 · Exterior comercial

Un únic exterior de botiga il·lustrat identifica els comerços i manté el mateix dibuix en totes les zones; la casa de la Bruna és independent. Es conserven el recorregut, la proximitat, la interacció i el catàleg.


## 0.75.0 · Casa de la Bruna

La casa conserva la posició i les col·lisions; el mode 3D incorpora una porta rosada, placa i jardineres, i l’alternativa il·lustrada usa una versió adaptada del bosc. L’acció s’activa en acostar-se i tocar, sense entrada automàtica. El pont continua sent necessari per travessar físicament el riu des de la posició inicial.


## 0.74.0 · Festival dels amics

Les aventures comencen en un escenari compartit, amb sis reptes i una activitat de patrons. Els personatges són il·lustracions en capes i no models 3D. Es conserva l’estructura de desament i es manté la compatibilitat amb partides anteriors.


## 0.73.0 · L’excursió dels amics

En Martí i la Martina són amics de l’escola. El relat treballa motxilla, cerca d’una bota de recanvi i preparació de la corda en les tres parades existents. Les il·lustracions són sprites, no models 3D ni animacions de caminar. Es conserva la partida anterior.


## 0.72.0 · Música local

Cinc melodies originals de vuit compassos amb arpegi i baix sintetitzats amb Web Audio. La música té un bus propi i no necessita descàrregues; el silenci general i l’opció sense música són independents. El camp opcional de música conserva compatibilitat amb partides anteriors.


## 0.71.0 · Repartiment manipulable

Les cuques es marquen tocant un fanalet i després una cuca, amb comptadors. Els nombres parells 6, 8 i 10 depenen de la variant existent. El repte manté el mateix índex i les recompenses anteriors.


## 0.70.0 · Patrons manipulables

El jardí reutilitza els índexs de repte existents i conserva les recompenses i partides. Les variants alteren els símbols però mantenen la mateixa regla; una pista descriu com trobar el patró sense mostrar la resposta.


## 0.69.0 · Pistes graduals

El laberint deriva el disseny de la variant ja desada, sense canviar el format de partida. La pista calcula el següent pas vàlid i no mou el jugador. El mercat mostra una indicació general al primer error i una ajuda més concreta als següents.


## 0.68.0 · Música inclusiva

El patró musical usa tres sons generats amb Web Audio, a volum moderat, i una pista visual permanent. La preferència de silenci es respecta. S’ha mantingut l’índex de l’activitat i el model de recompenses existent.


## 0.67.0 · Paraules i lletres

Es prioritza la construcció lletra a lletra amb una activitat de síl·labes. Es conserva l’índex de cada repte per no alterar partides anteriors.


## 0.66.0 · Activitats diverses

S’han conservat els nombres i índexs dels reptes per mantenir les partides; Administració permet tornar-los a provar. El laberint bloqueja moviments a través de roques i només activa la validació al fanalet. Les monedes són fictícies. Les activitats s’han dissenyat amb idees pròpies inspirades en els materials educatius de referència.


## 0.65.0 · Paraules amb fitxes

Les fitxes utilitzen índexs independents per distingir lletres repetides. Es col·loquen consecutivament tocant-les o deixant-les al quadern. Tocar una casella retira aquella fitxa. La paraula es valida com a text i els resultats conserven el format de progrés anterior.


## 0.64.0 · Connexions laterals

Les rutes locals no depenen de l’orientació nord-sud: l’índex inicial i final marquen l’accés a l’escena anterior i posterior. La sortida de muntanya connecta amb l’entrada del bosc; les coordenades d’ambdós decorats i el mapa s’han ajustat. Es manté el format i el progrés desat.


## 0.63.0 · Ampliació gradual

Es reutilitza la navegació, les botigues i el desament de les zones anteriors per preservar les partides. Les tres escenes són diorames il·lustrats, no geometria 3D nova. Les aventures i coves són una primera fase; els personatges nous i la il·luminació interactiva queden pendents.


## Direcció artística

El món té la forma d’una illa en miniatura, amb formes arrodonides, fusta i teules de color pruna. El camí clar guia la mirada cap a en Roc, el pont i la cabana. La llum càlida i els tons turquesa del riu separen les dues ribes.

La Bruna, en Roc i la cabana són GLB originals modelats amb Blender. El terreny, les plantes, el pont i el cofre es generen amb geometries combinades, superfícies deformades i materials pintats amb color de vèrtex. Les animacions de la Bruna utilitzen clips de Three.js sobre grups articulats. Les il·lustracions es renderitzen des dels mateixos recursos en Blender.

## Joc i dades

Els dos motors comparteixen el moviment, el càlcul de rutes, les interaccions i la missió. La càmera és ortogràfica, amb orientació fixa i seguiment amortit. El camí automàtic fa servir el centre del pont quan canvia de riba.

El nivell 2 arriba als 60 XP. El desament conserva el nombre de reptes resolts i l’obertura del cofre, i calcula les recompenses a partir d’aquests fets. Les activitats incorporen una representació numèrica comprovable. Després de dos intents erronis en un repte, el repte següent pot reduir les quantitats. L’ajuda depèn dels intents i el joc dona temps il·limitat per respondre.

## Autoria i llicències

| Recurs | Procedència i condicions |
| --- | --- |
| Personatges, cabana, paisatge, vegetació, pont, cofre, renders, icones i efectes d’àudio | Recursos originals creats per a aquesta entrega, inclosos per utilitzar-los i modificar-los al projecte. |
| Three.js | MIT. Avís inclòs a `notices/Three.js-MIT.txt`. |
| Fraunces i Nunito | SIL Open Font License 1.1. Avisos inclosos a `notices/`. |
| Vite, TypeScript i Blender | Eines de construcció i modelatge. Les dependències JavaScript tenen versions fixades a `package-lock.json`. |

L’àudio es sintetitza amb Web Audio. El joc s’executa amb els recursos inclosos i desa la partida al navegador.

## Càrrega del fitxer independent

El fitxer independent descodifica els models GLB incrustats i els passa directament a Three.js. Si el motor 3D no pot iniciar-se o perd el context, el mode il·lustrat recupera l’estat desat de la missió.

## Efectes visuals 0.2.0

L’encaix de fustes i el pols de llum comparteixen càlcul entre els motors. La vista il·lustrada afegeix fotogrames originals dels models i ombres de contacte en Canvas 2D. Els raigs són plans transparents additius del motor WebGL i s’activen amb un llindar de fluïdesa amb histèresi. Les noves il·lustracions provenen dels mateixos recursos del projecte.

## Quadern i cistells 0.3.0

La cabana obre el quadern quan la Bruna arriba a la porta. El botó del marcador també dona accés al mateix quadern des de qualsevol punt. El desament conserva la clau de la versió anterior i afegeix el recompte de reptes de la Gla, amb zero per defecte. Les recompenses es calculen a partir dels reptes validats. La Gla és un recurs original de Blender amb un GLB i un render propi.

## Arrossegament 0.3.1

Els aglans fan servir Pointer Events amb captura del punter per compartir el gest entre dispositius. El joc només modifica el recompte quan l’aglà cau sobre un destí vàlid. El gest i el toc utilitzen el mateix moviment de peça.

## Quadern de camp 0.3.2

El quadern és una doble pàgina amb CSS i retrats originals reutilitzats del joc. A mòbil les pàgines s’apilen. La maquetació utilitza el progrés i les accions de navegació existents.

## Profunditat del bosc il·lustrat 0.3.3

El mapa PNG de profunditat es genera amb Blender i la mateixa projecció ortogràfica que el fons. El Canvas el consulta només dins de cada figura i n’amaga la part que queda darrere del primer pla. La profunditat de la figura és una aproximació a partir de la posició dels peus i l’alçada projectada.

## Jardí i taller 0.4.0

Les dues activitats s’obren en arribar als punts indicats del bosc i es poden reprendre des del quadern. Cada repte correcte es desa de seguida. Els desaments antics comencen amb zero reptes nous i conserven els capítols previs. La plantilla del quadrat accepta orientacions equivalents per simetria.

## Mercat 0.5.0

Cada repte proporciona les seves monedes i valida qualsevol combinació que sumi el preu exacte. Les monedes acumulades al quadern són recompenses de progrés. La partida antiga conserva les aventures completades i comença el mercat amb zero compres.

## Regions i navegació 0.6.0

El bosc conserva els seus motors WebGL i il·lustrat. Les tres regions addicionals són escenaris originals dibuixats en Canvas 2D, amb decoració pròpia i amb la Bruna renderitzada en Blender. Cada pantalla té una ruta i tres punts d’interacció. Els objectes resolts queden marcats i els enllaços entre pantalles requereixen proximitat i una acció de la jugadora.

L’atles consulta el mateix progrés que les sortides. Es desa la regió activa i es conserva la clau de la v0.5. En reprendre una partida es comença a l’entrada de la regió amb els reptes resolts i les recompenses recuperats. El bosc es conserva en memòria i deixa de dibuixar mentre la jugadora explora una altra regió.

## Terreny continu i atles · 0.7.0

El recorregut de la vall, el turó i la plaça comparteix un sistema de coordenades. Els límits depenen del progrés i es creuen amb el moviment normal. El renderitzador només conserva les franges de paisatge properes a la càmera. El bosc inicial continua sent una escena pròpia amb l’enllaç a la vall.

L’atles dibuixa el mateix traçat que fa servir el moviment i projecta la posició de la Bruna damunt la pàgina. El desament afegeix les coordenades del recorregut. Una partida anterior amb una regió desada es recupera a l’entrada d’aquella regió.

## Diorames i viatges · 0.8.0

La vall, el turó i la plaça són pantalles separades amb art original renderitzat en Blender. Canvas hi anima la Bruna i els efectes. El decorat és pre-renderitzat, amb una càmera de seguiment de projecció fixa i una ruta pròpia per pantalla. El bosc inicial pot renderitzar-se amb Three.js quan el navegador té WebGL 2.

El mapa reutilitza el traçat de la v0.7 com a trajecte entre pantalles. La jugadora escull una destinació oberta i la Bruna hi camina automàticament. En arribar, tornen els controls. La partida conserva els reptes resolts de versions anteriors i reprèn la pantalla des de l’entrada.

## Menú i desament · 0.9.0

El desament manual i l’automàtic comparteixen la mateixa partida local. Es recupera el progrés i l’entrada de l’escenari desat. El reinici confirma l’acció, conserva l’ajust de so i recrea l’escenari inicial després d’escriure el desament nou. Si l’escriptura falla, la partida es manté activa.

## Reptes ampliats · 0.10.0

La migració del desament a la versió 2 manté les aventures que ja estaven completades i els seus desbloquejos. El recompte de passos passa al total nou per conservar l’estat de finalització. El camp `legacyCredit` descompta els XP vinculats als passos nous que la partida anterior no havia jugat.

## L’hort dels conills · 0.11.0

La nova regió reutilitza el moviment, el mapa i el sistema de recompenses. El decorat, els bancals, els conills i els contenidors estan modelats en Blender i es distribueixen amb el seu render WebP. Les interaccions de les pastanagues són botons tàctils que es poden activar amb teclat. El camp `orchard` amplia el desament existent i comença a zero en les partides anteriors.


## Interaccions i cartera · 0.12.0

El gir del taller utilitza un botó que conté la peça. La previsualització anima girs successius de 45° i la validació conserva les equivalències per simetria. L’àrea d’arrossegament dels aglans inclou tot el cistell de vímet.

Els quatre fotogrames de pas són renders originals del model de la Bruna amb l’alçada referenciada a la sola més baixa. El bosc il·lustrat i la resta de diorames comparteixen la seqüència. El mode WebGL fa servir el seu propi clip amb el mateix principi de suport dels peus.

El desament guarda les monedes de repte al mateix temps que el repte superat. La cartera suma aquest camp als premis previs. Les partides anteriors conserven el saldo i les fites sense atorgar monedes de repte retroactivament.


## Companys d’aventura · 0.13.0

Els companys es deriven de dues fites ja desades, l’obertura del cofre i els sis cistells completats. La Bruna deixa un rastre curt de posicions vàlides i els companys el recorren a distàncies diferents. Això els permet seguir els girs i el pont sense trobar dreceres pel riu. Cada diorama els col·loca al camí en arribar-hi. El bosc 3D fa servir els models originals i la resta d’escenaris els seus renders direccionals amb animació de saltet.


## Caminar, pont i cartera · 0.14.0

La importació GLB deixa les articulacions de Blender en mode quaternió. Es roten en aquest mode en regenerar les poses de pas. El pont comparteix el rectangle del tauler amb la navegació i l’alçada dels peus, amb marge per als laterals. La riba només admet posicions per sobre de l’aigua. El nou botó de la cartera obre una vista del saldo calculat a partir de la mateixa partida.


## Monedes per intent · 0.15.0

La partida desa el nombre d’errors del repte actiu de cada aventura. Completar-lo actualitza la fita i les monedes en la mateixa escriptura. Els desaments anteriors conserven el saldo i parteixen de zero errors quan no consta cap intent. Els XP i les bonificacions de cofre i final de missió segueixen el càlcul existent. L’animació de les monedes respecta la preferència de moviment reduït.


## Cartells, casetes i variants · 0.16.0

Els tocs es projecten al recorregut i s’encadenen els punts intermedis. El moviment manual intenta conservar la direcció longitudinal quan topa amb la vora. La prova es rearma en sortir del seu radi ampliat. El valor de variant pertany al desament. En reiniciar es tria un valor diferent i els desaments antics fan servir la sèrie original.


## Ajustos de l’escenari i la collita · 0.18.0

La posició del cofre i la d’aproximació es comparteixen entre els dos motors del bosc. En Roc i la Gla fan servir factors d’escala compartits amb les col·lisions i les ombres. Els senyals continuen projectats sobre punts del recorregut i s’estilitzen amb fusta i un pal. L’hort conserva els índexs de progrés i inclou tres respostes per problema, amb suport visual numèric i amb peces manipulables per als repartiments.


## Introducció i mascotes · 0.19.0

L’especificació nova situa el cofre just a l’altra riba del pont. S’aprofita la reconstrucció i la navegació existents. El cofre obre la segona zona. En Roc s’incorpora quan el jardí està complet i la Gla quan s’han completat la collita i els cistells. El format de desament conserva tots els comptadors i recompenses acumulats i les mascotes es deriven de les fites actuals. Els cistells antics ja resolts continuen resolts.


## Cartells del bosc · 0.20.0

Els dos modes comparteixen punts d’ancoratge, mides i la textura dels taulons. El mode il·lustrat projecta cada tauló amb la perspectiva de l’escenari i l’ordena amb els personatges. Les zones interactives accessibles conserven els noms i el focus de teclat sobre els cartells del pont i de sortida.


## Parades i figures · 0.21.0

Es conserven l’ordre dels problemes i els índexs de desament. Cada parella consecutiva comparteix parada. Les validacions de figures mantenen la simetria de les peces. L’animació de caiguda dura menys d’un segon i es desactiva amb moviment reduït.

## El camp i el rescat d’en Marc

La clariana s’integra al circuit dels diorames amb tres parades de dos reptes. El desament existent incorpora la fita del futbol amb valor inicial zero. El model d’en Marc és un GLB articulat original i els fotogrames de gest, rescat i celebració s’obtenen amb `art/render_marc.py`. El joc presenta aquests fotogrames en Canvas i WebP. Amb l’opció de moviment reduït, el desenllaç mostra el fotograma final.

## La placeta i la torre

La microaventura de l’Abril continua el recorregut del futbol amb una pantalla curta pròpia. La mateixa fita desada governa la construcció al banc i les peces de la prova. La celebració disposa d’un fotograma fix per a qui activa menys moviment al navegador. Tots els blocs tenen noms de color i les proves de forma i amplada també es llegeixen pel contorn o les dimensions.

El catàleg consulta les mateixes dades que validen les respostes del joc. Quan hi ha variants, es presenta primer la versió de la partida activa. El moviment d’en Marc al camp combina fotogrames de Blender i una trajectòria de la pilota en Canvas.

Els dos taulers del sudoku comparteixen les solucions amb el catàleg i tenen una fita pròpia al desament. Es poden completar com a activitat opcional després de la collita.

## Administració i revisió de producte · 0.26.0

Els salts creen un estat de progrés temporal en memòria. Se simulen les fites de les zones anteriors perquè les mecàniques i la navegació funcionin amb les mateixes regles. La partida habitual conserva el seu desament. Administració s’obre al menú i allotja el catàleg educatiu. És una eina local de desenvolupament, sense comptes ni autenticació, que es pot retirar de l’accés infantil abans de publicar.

El cofre es reconsiderarà amb la progressió de la campanya. L’ordre és desacoblar-lo del desbloqueig, migrar les partides i situar la recompensa especial quan el tram final estigui definit. Els cartells de fusta identificaran límits de zona i les banderetes, proves.

## Senyals del camí · 0.27.0

Les regions projecten els cartells i les banderetes amb la mateixa càmera i escala que el paisatge. La zona interactiva comparteix l’ancoratge projectat, i el retall es fa als límits de la pantalla. El color i el símbol de les banderetes identifiquen l’estat del repte.

## Desbloqueig de la vall · 0.28.0

El final dels reptes del pont marca la fita persistent del bosc. El pas físic resta condicionat a la fi de l’animació de reconstrucció. El desament conserva els mateixos camps i dedueix l’accés a la vall dels reptes resolts. La marca del cofre conserva el seu significat original i manté la recompensa de 20 monedes en una sola recollida.

## Ordre de l’ampliació sobre la 0.28.0

El primer pilot del segell és el sudoku de l’hort perquè ja separa la col·locació de la comprovació. L’hort és també el pilot de la recreativa. L’entrada simbòlica és gratuïta i els premis de pràctica tindran un registre propi. El quadern d’en Marc mantindrà les mesures com a dades i l’art com a recurs separat, amb el dibuix lligat al valor que marca el metre.

## Segell màgic al sudoku · 0.29.0

El segell comparteix una plantilla i estils propis. La pista continua disponible amb el bancal incomplet. En validar un bancal ple, el joc manté el segell al mateix lloc amb «Ben fet!» i separa l’acció d’obrir el bancal següent. El premi utilitza la fita de sudoku que ja es desa.

## Validació dels cistells · 0.30.0

Els cistells comparteixen el segell del sudoku. Un intent erroni bloqueja el segell fins que es modifica el repartiment. La fita es desa en encertar, mentre el pas a la prova següent o la visita al berenar es produeixen amb una acció explícita.


## Validació de reptes i prova de l’últim canvi

El segell reutilitza el mateix component visual a totes les activitats. Les respostes es preparen amb els controls de cada aventura. El progrés i els premis es desen en validar l’encert, i la jugadora continua des del resultat quan ho decideix. La drecera d’Administració reutilitza el desament temporal existent.


## Primera recreativa

L’interior es renderitza amb Blender i s’explora tocant la màquina. Es reutilitza el tauler del sudoku i es varia mitjançant simetries que preserven la solució única. La ronda completada funciona alhora com a registre del premi. La recomposició del saldo evita haver de desar-lo a part. La partida temporal d’Administració usa les mateixes regles.


## Pantalla interior de la botigueta

L’interior ocupa tota la pantalla i manté la Bruna visible després de l’entrada. Les interaccions s’activen tocant el tauler del taulell o la recreativa. El catàleg de l’hort és de consulta amb preus de mostra.


## Moviment a la botigueta

L’interior de l’hort fa servir el decorat isomètric i els fotogrames direccionals de la Bruna de les altres zones il·lustrades. El moviment es limita al terra lliure. En pantalles estretes, la càmera es desplaça amb el personatge i els accessos es mantenen a l’abast.


## Cartells ancorats i controls interiors

Els cartells del catàleg i la recreativa comparteixen la transformació del decorat. Cal acostar-se al moble i tocar el seu cartell. La botigueta reutilitza el joystick tàctil del joc.


## Profunditat visual a la botigueta

Les plaques estan integrades al render. Els botons transparents en mantenen la superfície interactiva i es ressalten quan la Bruna s’hi acosta. El personatge es dibuixa davant dels mobles dins de la zona per caminar. La seva mida es controla al CSS i és independent de la càmera.


## Catàleg i porta interactius

El contorn de proximitat segueix el perfil del moble en les coordenades del decorat. Es dibuixa sota la Bruna. La porta de l’esquerra comparteix la comprovació de distància dels altres accessos. El catàleg mostra els mateixos articles que l’aparador amb renders independents, selecció i ampliació.


## Enquadrament de la botiga i origen del pòster

El render ampliat conserva les coordenades dels mobles, les plaques i la porta. La càmera abasta més espai vertical i mostra una franja més ampla en un telèfon. El pòster s’aplica al paper del marc i surt de la mateixa escena que la imatge ampliable del catàleg. Font del pòster promocional. [Netflix Animation](https://www.netflixanimation.com/history).


## Inventari i projecció

La compra i el seu cost es desen junts com a propietat de la partida. Mourem un article traient-lo del lloc anterior i desant la nova posició en la mateixa operació. Els marcs es poden reutilitzar amb qualsevol pòster comprat. La projecció s’ancora a superfícies i el nivell de llum canvia progressivament. El mode de moviment reduït atura l’animació de l’efecte.


## Catàleg sobre prestatges i referències de les equipacions

El fons del catàleg és un moble renderitzat en Blender. Els articles i els controls s’hi dibuixen a sobre perquè es puguin navegar amb tacte o teclat. Les lletres dels patrocinadors van sobre la malla de la samarreta i segueixen la curvatura del teixit. Les insígnies pròpies substitueixen els escuts oficials mentre el permís d’ús queda pendent.

## Habitació a pantalla completa

El decorat es prerenderitza amb il·luminació diürna i nocturna per conservar la qualitat i reduir la càrrega gràfica al mòbil. El personatge, la decoració, la projecció i les zones tàctils segueixen les mateixes coordenades isomètriques en temps real. El recorregut reutilitza la cerca de camí del bosc amb límits i obstacles propis de l’habitació. L’inventari apareix quan es toca **Decora**.

## Accés a casa des del bosc

La caseta existent a l’altra riba aprofita el pont com a primera fita per arribar a casa. L’entrada habitual és la porta de l’edifici. Els articles de la botiga passen a l’inventari i només es tornen visibles a l’habitació quan es col·loquen.

## Escena base i mobiliari

La sala i els mobles es renderitzen amb la mateixa càmera. Cada moble té un lloc on es pot col·locar i la seva capa s’activa a partir de la decoració desada. Els mobles presents defineixen els obstacles. El projector pot anar a terra als dos racons existents, i passa al moble quan se n’hi col·loca un. Això conserva les partides amb un projector ja col·locat.

## Mesures d’en Marc

El quadern separa l’aquarel·la del diagrama que es calcula amb les dades de la partida. El metre utilitza un control de rang nadiu i el segell compartit. Les tres parades conserven els mateixos sis índexs de progrés.

## Rescat a la clariana

El rescat reprodueix l’acció dins de la mateixa pantalla regional. Les posicions dels personatges durant l’escena són de càmera. En continuar es recupera la posició de joc. El segell valida l’últim repte i desa el premi abans de la seqüència. Passar directament a la recompensa té el mateix resultat de desament.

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

## Renovació dels primers paisatges (en curs)

Les il·lustracions alternatives es mantenen separades i la vall només s'activa en una partida temporal de prova. Això evita substituir pantalles abans de validar recorreguts i profunditat. Els tocs sobre el camí poden triar un punt lateral dins de la zona transitable existent.

La botiga del prototip de la vall forma part del paisatge: la seva porta interactiva té coordenades específiques i el sprite antic no es dibuixa en aquesta prova. Els fanals i la botiga tenen peces de profunditat pròpies; cal continuar comprovant-ne les vores en moviment.

Els fanals de la vall fan servir contorns més ajustats. El retall provisional de la botiga s'ha retirat fins a disposar d'un contorn fiable. Els efectes específics de la vall només s'activen en el prototip i respecten el moviment reduït.

Els senyals es redueixen segons l'ordre d'entrada, parades i sortida. Les zones de toc es calculen amb la mateixa escala visual i mantenen una amplada mínima de 44 píxels a les pantalles regionals.

La plaça renovada es manté com a prova temporal mentre es verifica la coincidència del camí, la botiga i el primer pla. Les modificacions de la zona caminable només s'activen en aquest prototip.

Les bases de les parades i del banc de la plaça són obstacles a la prova; les peces de primer pla es tornen a dibuixar segons la profunditat. El càlcul de rutes de la prova utilitza una precisió més fina perquè no travessi les cantonades dels obstacles.

## Avanç: sis paisatges en proves (18 novembre 2026)

Administració ofereix proves temporals de les sis primeres pantalles: vall, turó, plaça, hort, futbol i placeta. En aquesta iteració s'han afegit les proves del turó, l'hort, el futbol i la placeta, amb paisatges i botigues il·lustrades, alguns objectes retallats per donar profunditat, vegetació i fulles animades i ajustos dels recorreguts. La partida normal conserva els escenaris anteriors; les proves no s'han de considerar acabades.

S'han comprovat automàticament les rutes a parades, botiga i sortida. Al navegador s'ha recorregut el turó i s'ha entrat a les botigues del turó i de l'hort; també s'ha comprovat l'inici de la història del futbol i s'ha visualitzat la placeta. Queden pendents una passada completa en moviment de cada pantalla, incloent-hi mòbil, les missions i les sortides, la revisió dels contorns de tots els objectes, l'ajust de les zones caminables al dibuix i la verificació dels efectes i del moviment reduït. No es garanteix encara que tots els elements tapin correctament la Bruna.

## Història, progrés i casa

Les fites narratives són opcionals en el desament i independents dels índexs de reptes i del saldo. Una partida antiga recupera els companys d'acord amb els reptes completats. El desenllaç exigeix completar el pont, les etapes regionals i els cistells. L'habitació personalitzable continua sent la caseta del Bosc dels Nombres i segueix accessible després del pont. El dormitori de vigília i la caseta dels animals són escenes a part.

## Tipografia dels reptes

Nunito Variable dona una forma arrodonida als controls i a les instruccions. Fraunces es manté a les capçaleres de conte. Els imports del mercat es presenten en euros i el valor de 5 € es representa amb un bitllet.

## Desament de l’assignació de jocs

La configuració dels jocs es desa al navegador independentment de la partida. Quan es mou un joc, es conserva el progrés ja resolt de cada pantalla. Les parades pendents i la recreativa llegeixen la mateixa assignació.

## Aspecte de la Bruna

La Bruna actual és el valor inicial. La tria es desa per separat al navegador i canvia el personatge jugable al mateix punt. Les peces cinematogràfiques prerenderitzades conserven les seves imatges.

## El Bosc de la Llum i el progrés per transformacions

El bosc nocturn és una branca opcional del mapa que s’obre amb el pont reparat. Cada objectiu valida una resposta abans de desar el seu identificador estable i la recompensa en la mateixa operació. La prova d’Administració utilitza una partida temporal. Les banderetes de les altres zones mantenen el seu funcionament.

La Bruna porta l’única llum puntual de l’escena. Els tres sectors usen una il·luminació càlida sobre els materials i una onada que s’estén mentre s’encenen. Les ombres de la lluna es calculen una vegada. El moviment reduït aplica directament l’estat final.

## Pilot il·lustrat de la Vall dels Fanalets

La llum de la Vall es dedueix dels reptes desats a la partida. Dos, quatre i sis reptes corresponen a una, dues i tres parades. Les partides que ja han superat una parada recuperen el sector encès quan es carreguen, amb la mateixa economia i els mateixos reptes.

## Pantalla completa

El botó d’Opcions activa la Fullscreen API sobre el document i s’actualitza amb l’esdeveniment fullscreenchange. La càmera i els llenços reutilitzen els observadors de mida existents. La pantalla completa és un estat del navegador i no s’escriu a la partida.

## Fanals numerats a la Vall

Els fanals de la Vall es dibuixen amb la mateixa ordenació per profunditat que els personatges. El fanal pendent manté el vidre fosc amb un número visible i un contorn daurat. La llum del sector i l’estat del fanal es calculen a partir del progrés existent.

## Camins de llum

Cada aventura conserva les seves proves, desaments i recorregut. El revelat segueix la direcció entre entrada i sortida. En les escenes il·lustrades, la llum aplica una màscara a la forma del paisatge. En les escenes WebGL, una capa transparent projectada manté els models i les oclusions originals.

## Onades de llum i fanals de repte

La frontera de llum es corba segons l’orientació de cada camí. El degradat s’expandeix amb cada repte i s’hi afegeix un halo ovalat centrat a la base de cada fanal encès. La darrera encesa torna els colors originals a tot el paisatge.

## Les aventures d’en Roc i la Gla

Les partides noves passen per la cruïlla després del pont i pel bosc de les branques altes entre el Mercat i l’Hort. Les antigues conserven les destinacions i els companys que ja havien desbloquejat. El mapa també els permet visitar les zones noves. La collita i els cistells de l’Hort continuen disponibles.

## Animació ambiental de la Vall 2.5D

La prova manté el dibuix original i ordena els efectes al mateix Canvas que els personatges i les màscares d’oclusió. Les zones d’aigua es retallen amb polígons i reserves per als nenúfars. La brisa deforma petits retalls de la il·lustració amb una vora difuminada. Els fanals conserven la carcassa i el moviment es concentra al vidre. El fum, les papallones, el pol·len i les clarors es generen al Canvas a partir de les definicions de pantalla.

Els ajustos ambientals són un camp opcional del JSON de l’escena. Els fitxers anteriors continuen carregant els ajustos originals de camins, obstacles, oclusió i escala. Els filtres del menú d’administració es desen a part per fer comparacions. Els efectes fora de la vista s’ometen i es respecta la preferència de moviment reduït.

## Prova separada del Sender de Mitjanit

L’entrada `prova-sender.html` reutilitza la partida temporal d’Administració i omet la càrrega inicial del Bosc. El vol autònom, el límit sud de càmera i les dues capes de paral·laxi s’activen només en aquest accés. Les carenes són capes transparents de pantalla i el cel amb la lluna conserva la posició. El recorregut, les col·lisions i els punts de sortida utilitzen les dades originals.



## Missió narrativa del Mercat (El carregament del mercat)

- **Base reutilitzable (`src/mission-system.ts`):** s’extreu una estructura lleugera per a missions multi-etapa (càlcul d’etapa activa, rangs de passos i tipus de diàleg amb interlocutor) compartible sense refer el que ja funciona a la Vall o al Turó.
- **Bàscula real progressiva sense trencar els jocs lliures:** es conserva intacte `src/scale-game.ts` (`Jocs → La bàscula`) i `src/market.ts` (`Paga amb monedes`), i s’implementa `src/market-mission.ts` + `src/market-scale-ui.ts` mantenint sempre la mecànica d’equilibrar plats amb exactament $N$ peses diferents, afegint peses fixes (`rightFixed`), restes visuals i un sac misteriós.
- **Compatibilitat de desaments:** `progress.marketMission` (`solved` 0–9 i `cartStage` 0–3) se sincronitza contínuament amb `progress.market` (`0–6`) i migra partides antigues automàticament sense perdre monedes ni desbloquejos de la botiga.
- **Carro composat per capes transparents i Editor 2.5D multi-escena:** es combinen quatre sprites amb canal alfa real (carro buit + capes de fruites, verdures i càrrega final) i s’amplia `src/scene-editor.ts` amb selector d’escenari (`valley` / `market`) i edició de marcadors de missió.

### 30/12/2026 — Posició exacta en arrossegar
Els gestos no substitueixen el toc: una peça arrossegada només canvia d'estat quan arriba a una casella compatible. Una paraula pot tenir buits intermedis fins que s'omplen totes les caselles. El botó de la música només reinicia les notes d'entrada i resta visible sense desplegar opcions. No s'han alterat les melodies, les regles ni l'esquema de desament.
