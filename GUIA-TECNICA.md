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

# Guia tècnica

## 29/12/2026 · Segon grup de tres reptes · candidat

Candidat de tres reptes addicionals (no publicat): Ordena les lletres, Memòria musical i Completa el patró. Marc del segon mockup i il·lustracions del joc, sense modificar la lògica: totes les fitxes de paraules (incloses les repetides), tres instruments reals i els dos fanalets que falten. Pista al títol, accions secundàries en opcions, botó Comprova i desament/progrés originals. Es conserven els tres pilots publicats i altres pantalles. Proves de Chromium en 320×568, 390×844 i 844×390 i sis partides resoltes al menú de Jocs. No s'ha provat un dispositiu físic.

## 29/12/2026 · Tres reptes il·lustrats · candidat

Candidat de tres pantalles (no publicat): composició del mockup de les espurnes, el mercat i el Sudoku. Marc proporcionat a la pantalla útil, il·lustracions originals, botons de peces/pesos i llavors intactes, comprovació única, pista, menú secundari i recompenses. Es mantenen les altres pantalles i l'estat de les partides. Proves de Chromium en 320×568, 390×844 i 844×390; no s'ha provat un dispositiu físic.

## 29/12/2026 · Disposició del menú principal

`src/conte-illustrat.css` limita les regles a `.forest-menu`: graella de dues columnes, alçada mínima tàctil 44 px, espai flexible per l’art i adaptació a orientació i zona segura. `src/game-menu.ts` afegeix una extensió ambiental decorativa del mateix recurs, només visible en mòbils alts. Totes les accions i el retorn existent es conserven.

## 29/12/2026 · Conte il·lustrat

`src/conte-illustrat.css` s’importa al final de les capes d’estil. Conté el llibre del menú, el marc compartit i l’aspecte del botó de comprovació; `game-menu.ts` separa la navegació del peu i conserva els `data-action`. `answer-seal.ts` conserva els estats i les restriccions de validació. El Sudoku té finalment títol i regla en el marc persistent, independents del redibuix del tauler. Les proporcions dels sprites es canvien només a CSS; emplaçaments i distàncies d’interacció no es modifiquen.

## 21/12/2026 · La Clariana del Futbol

A football-scene.ts, deliveryFrame calcula recollida, transport i lligam. joint comparteix extrems entre trams i manté el peu fix en aixecar l’escala. footballRescueFrame sincronitza la Gla, la branca i la pilota. Les animacions són transitòries i no concedeixen premis. RegionWorld reconstrueix els trams a partir dels sis encerts existents.


## Escala de la Clariana · 17/12/2026

El recorregut normal de football amb l’assignació històrica measure obre UI.ladder. ladder-ui.ts gestiona peces, tocs, arrossegament i pistes. ladder.ts genera les parelles sense repeticions amb una llavor temporal. chapterMatches reconstrueix el repte a partir de la resposta escala:llavor:graons. Les respostes numèriques continuen servint per a les mesures. No es canvia l’esquema de localStorage. En reprendre es mantenen els encerts, no les fustes a mig col·locar. El dibuix de l’escala depèn del comptador football i la coreografia de footballRescueFrame.

## Ruta principal sense Sender de Mitjanit ni Clariana dels Retrobaments

`src/interstage.ts` defineix les 16 etapes del recorregut `lakeRoute` (`['forest', ...regionIds]`). `src/progress.ts` migra automàticament els desaments antics amb `atNightPassage` cap a `'garden'` i els que tenien `grove: 'branques'` dins `lakeRoute` cap a `'orchard'` (o `'market'`), i bloqueja `canTransform` per a `night-passage` i `clariana-gla`, conservant les entrades a `src/transformation-registry.ts` únicament per al càlcul històric de `stats()`. A `src/main.ts`, `beginThroughGate()` obre `'garden'` directament i `basketCheck()` / `basketStart()` mostren el retrobament amb la Gla en completar els cistells de l’Hort.

## Generació i renderització de la Nerine

`art/models/nerine-patinatge-original.glb` conserva les cinc animacions originals (`lliscament`, `pirueta`, `angel`, `salt`, `salutacio`). `node art/genera-nerine.mjs` reconstrueix `public/models/nerine-patinatge.glb` amb la nova geometria articulada sense escletxes i reescala les translacions animades. `src/nerine-model.ts` i `src/skating-motion.ts` comparteixen la càmera (`lookY = 0.78`, `characterScale = 1.16`) per al renderitzador en viu i `art/render-nerine.ts`.

## Desament del molí i edició autocontinguda

`Progress.mill` desa els nou reptes, les peces a mig encaixar i la pàgina del llibre. El camp `workshop` manté els sis passos de progrés que fa servir el mapa i l’economia. Les partides antigues s’adapten amb `adventureMill`. L’empaquetador omet els fitxers de la Bruna alternativa i els recursos de les proves descartades.

## Prova del Turó amb el motor regional

`mill-sample.ts` obre el Turó amb `RegionWorld`, l’art de `MillHillScenery` i el desament existent de nou reptes. L’art conserva les coordenades de la il·lustració original de 1254 × 1254. La torre i el rotor tenen un eix comú. La prova empaqueta els recursos de la botiga en WebP i conserva les mateixes claus d’imatge que la botiga del joc. Executa `node art/empaqueta-proves-escenes.mjs .. mill-sample` per generar el fitxer.

## Sender de Mitjanit i voral del pont

`PassageGuide` mesura la distància sobre el camí i mou tres cuques quan la Bruna camina. El Sender 3D té una malla de sòl més extensa que els límits de navegació i dues siluetes al cel. La versió il·lustrada comparteix el comportament de les cuques. `walkable` inclou l’empremta del carretó del bosc inicial i el recorregut apunta al seu costat.

## El carretó del pont i el cadenat

`bridge-repair.ts` comparteix les posicions, el progrés i la trajectòria dels taulons entre les versions 3D i il·lustrada. `bridge-cart.ts` defineix el carretó i la càrrega de totes dues versions. L’arc del cadenat és un SVG de traços transparents que gira sobre la pota esquerra.

## Capítols del bosc i de la Vall

`adventure-book.ts` defineix el contingut, el gir físic del full i la lectura. `adventure-book-paint.ts` dibuixa la cuca en una capa que cobreix tot el llibre. La il·lustració es descobreix amb una màscara granular després de l’arribada de la cuca. El bosc en 3D sosté el llibre amb l’articulació del mapa. La versió il·lustrada del bosc i la Vall reutilitzen els atles del llibre.

## El llibre il·lustrat de la Vall

La coberta oberta i el dibuix dret són dos WebP independents. `valleyBookSpread` compon les pàgines amb títols i controls HTML. L’estrena anima la capa dreta i fa acabar la cuca al cartell pintat. El llibre es redimensiona com una unitat.

## El llibre de la Vall

`valley-story.ts` comparteix les intervencions, la doble pàgina i la geometria de la mitja lluna amb el cartell de la Vall. `art/render-bruna-llibre.ts` genera els dos atles WebP amb el gest de la Bruna. El mode de preludi atura l’entrada de joc i deixa visible el gest a l’escenari. La relectura utilitza la doble pàgina ja pintada. El moviment reduït omet l’extracció, el pas de fulls i la boira.

## Espurnes seguides · 02/12/2026

`valley-sparks-ui.ts` accepta tocs i gestos mitjançant Pointer Events, amb retorn a la reserva i canvi de cistell. `ui.ts` conserva el panell entre exercicis, i el progrés desat de l’etapa determina la intensitat del fanalet.

## Prova 2.5D de la Vall dels Fanalets

`scenes-25d.ts` separa les zones transitables, les petjades dels obstacles, les siluetes i les mostres d’escala. El motor ordena actors, ombres i capes pel punt de contacte amb el terra. Les capes retallen una còpia fidel de la il·lustració i en reutilitzen la textura. Per editar, tria Camins o Obstacles, crea un polígon tocant els vèrtexs i tanca’l. Per modificar-lo, selecciona’l i arrossega els vèrtexs. Oclusió permet ajustar la profunditat i activar capes. Perspectiva ajusta els punts i el factor d’escala. Mou la Bruna permet fer una prova en directe.


### Controls de l’editor de la Vall

Amb **+** i **−** pots ampliar la vista fins al 500%. La roda del ratolí amplia cap al cursor mentre edites. **100%** recupera el zoom inicial i conserva el centre de la vista. **Ajusta** també torna a centrar tota la Vall. Activa **Mou la vista** i arrossega amb el ratolí o amb el dit. Amb ratolí també pots arrossegar amb el botó central. Les coordenades del JSON són normalitzades i la càmera és un ajust visual.

Els camins són verds amb línia contínua. Els obstacles són taronges amb línia discontínua. L’oclusió és lila. Les línies de profunditat són blaves amb marques P i les d’escala són grogues amb marques E. Cada guia es pot ocultar des de la llegenda.

Selecciona **Obstacles** i toca un polígon o tria’l a la llista. Arrossega els vèrtexs ressaltats. Amb **Afegeix vèrtex**, toca un costat. Selecciona un vèrtex i prem **Treu vèrtex** per eliminar-lo. **Nou obstacle** permet traçar-lo punt a punt i **Tanca el polígon** el finalitza. L’historial de Desfés i Refés és de la sessió actual i el botó Desa conserva la configuració. En tàctil el zoom es fa amb els botons.

## Ordre de pantalles i introducció panoràmica · 0.100.7

`adventurePreview` genera les partides temporals i completa els objectius narratius necessaris per a l’accés triat. `CompanionTrail` cerca una posició lateral transitable i pot fer una volta curta al voltant de la Bruna. La introducció combina un vídeo 16:9 amb títols Nunito i bandes negres adaptades a la pantalla.


## Introducció curta i pedres màgiques · 0.100.6

`paintMagicStone` dibuixa els estats tant al llenç il·lustrat com a les textures de Three.js. La introducció curta es genera amb `art/exporta-introduccio.mjs` i el reproductor hi superposa els títols. Les còpies locals amb el sufix `(1).ts` queden fora de la compilació.


## Els acompanyants caminen junts · 0.100.4

`CompanionTrail` conserva una posició dins del rastre per a cada acompanyant i comprova el tram a peu abans de col·locar-lo al costat de la Bruna.

## En Roc i la Gla definitius · 0.100.3

`character-variants.ts` defineix els models definitius d’en Roc i la Gla i manté personalitzable l’aspecte de la Bruna.

## Dues variants de la Gla · 0.100.2

- `character-variants.ts` desa la tria amb les de la Bruna i en Roc. `imported-characters.ts` reprodueix els clips dels GLB. `gla-motion.ts` i `gla-sprite.ts` animen els fotogrames transparents en escenes il·lustrades.

## En Roc quan s’atura · 0.100.1

- roc-idle.ts controla el temps d’espera. roc-idle-sprite.ts reprodueix els fotogrames il·lustrats i imported-characters.ts combina l’animació amb el model 3D.

## Variants de la Bruna i en Roc · 0.100.0

- character-variants.ts desa les dues preferències. imported-characters.ts carrega els GLB i aplica els clips al moviment que controla el joc. art/render-personatges-nous.ts genera els fotogrames dels dos personatges i el gest del mapa per al mode il·lustrat.

## L’alçada i el cabell de la Nerine · 0.99.8

- El factor de dibuix a la pista passa de 2 a 4/3 i s’aplica també a l’ombra.

## La Nerine amb més nitidesa · 0.99.7

- src/nerine-model.ts comparteix la posa i la càmera entre el joc i art/render-nerine.ts. El joc renderitza fins a 24 poses per segon a la densitat de píxels del llenç, amb un màxim de 768 píxels per costat.

## La Nerine més visible · 0.99.6

- art/render-nerine.ts genera fotogrames de 160 píxels i amplia l’amplada del model un 15%. src/skating-motion.ts aplica el factor 2 a l’escala de dibuix.

## La Nerine sobre rodes · 0.99.5

- art/render-nerine.ts llegeix els cinc clips del GLB amb AnimationMixer i genera els fotogrames i el retrat. src/skating-motion.ts comparteix el recorregut amb l’exportació i sincronitza la posició amb l’atles al joc.

## Les maniobres d’en Magí · 0.99.4

- El recorregut i la posa es generen amb el mateix rellotge. L’atles del circuit conté 324 fotogrames WebP. El model conserva el contacte amb els pedals i el manillar amb la resolució d’articulacions.

## En Magí al circuit de trial · 0.99.3

- art/render-magi-trial.ts genera els retrats i l’atles amb el model magi-trial.glb. Anima rodes, bieles i manillar i resol les articulacions a partir dels punts de presa del model.
- src/magi-trial.ts comparteix el recorregut i el temps del cicle amb l’exportació i dibuixa els fotogrames al món il·lustrat.

## La Bruna exploradora i el pergamí · 0.99.2

- El controlador del mapa pausa l’escena, inicia readMap i conserva la posa final durant la consulta. En sortir-ne crida endMapReading.
- El model 3D manté la posició del pergamí entre les mans. Les escenes il·lustrades retenen l’últim fotograma de bruna-mapa-explorer.webp.

## El pont i el viatge pel mapa · 0.99.1

- La vista de les primeres proves genera les peces a partir d’Activity.model. En les restes, ratlla les peces utilitzades dins del grup inicial.
- MapGesture reprodueix dotze fotogrames WebP per aparença a les escenes il·lustrades. art/render-bruna-mapa.ts els genera amb el mateix model i gest que les escenes 3D i es pot carregar en una pàgina local de Vite amb la base a l’arrel.
- travelTo utilitza la mateixa animació per als cartells i els viatges triats manualment. Els cartells no passen pel diari interactiu.

## Les pedres del Trivial i el camí lliure · 0.99.0

`night-passage-trials.ts` valida les preguntes del Trivial del Sender i manté els mateixos identificadors desats. `magic-stone.ts` dibuixa l’encesa i les espurnes per als dos renderitzadors. `UI.travel` anima la fitxa del mapa i aplica una fosa abans del canvi d’escena.

## Retocs del Sender, el mapa i les botigues · 0.98.0

`main.ts` i `lightwood-world.ts` mantenen una destinació tàctil per al Sender fins que la Bruna és prou a prop. La UI projecta el pergamí respecte a la Bruna en cada fotograma. `region-world.ts` compon les façanes del full WebP sobre el llenç de fons quan es carrega.

## Mapa obert i revisita de la porta · 0.97.0

`trail-map.ts` dibuixa els noms i la ruta. `test-screens.ts` prepara les visites de prova, i `main.ts` torna a la partida de la Bruna quan es tria una destinació accessible. El Sender comparteix les proves del catàleg i en mostra el nom al HUD. Els dos renderitzadors del bosc enquadren la porta oberta quan la Bruna torna des del Sender.

## Les tres pedres del sender · 0.96.0

`night-passage-trials.ts` connecta els jocs lliures amb les tres parades. La progressió es desa a `transformations['night-passage']`. El motor 3D i el mode il·lustrat comparteixen l’ordre de les proves i el desbloqueig del cartell final.

## Ruta nocturna i alba · 0.95.0

`night-passage` és una etapa del mapa amb desament propi. La primera visita a la Vall passa de nit a dia en 14 segons de joc. El desament conserva l’alba completada. El moviment reduït aplica la llum de dia de seguida. **Administració → Prova el sender de mitjanit** obre la pantalla en una partida temporal.

## La roca del pont i el vol de les cuques · 0.94.1

`bridgeStoneSite` fixa la posició de l’única roca del Bosc dels Nombres. `forest-stones.ts` defineix les tres posicions del grup de cuques i l’altura per damunt de la porta. La prova temporal **Prova la porta del bosc** conserva l’accés directe amb el pont construït.

## Inici i pedres del bosc · 0.94.0

`forestDoorStart()` configura la partida nova i la prova d’Administració. `forestStoneSites` fixa les posicions al voral i `forest-stones.ts` connecta els punts amb el mateix grup de cuques que fan servir les altres pantalles. El comportament s’aplica al bosc 3D i a l’alternativa il·lustrada.

## Fanals de la Vall · 0.93.0

`valley-night.ts` defineix les posicions, la metxa i les zones de llum. `RegionWorld` recorre el camí cap al primer fanal i desa `fanal-vall-ences` quan acaba l’encesa. L’apartat **Administració → Prova la porta del bosc** permet veure el capvespre, el candau i l’entrada a la Vall a la mateixa partida temporal.

## Capvespre del bosc inicial · 0.92.1

El bosc 3D i el mode il·lustrat comparteixen el criteri d’inici a `forest-dusk.ts`. El marcador del cartell apareix quan acaba la transició. La prova temporal de la porta d’Administració permet revisar tota la seqüència des del pont construït.

## Porta i salt de reptes · 0.92.0

Els components mostren «Salta la prova» mentre la partida està activa. L’acció utilitza la mateixa finalització que validar, amb el paràmetre de salt. Les comprovacions d’ordre, disponibilitat i ronda activa es mantenen. El desament registra la progressió real i distingeix les rondes saltades als jocs del camí. **Administració → Prova la porta del bosc** obre una partida temporal amb el pont construït.

## Mapa vertical · 0.91.2

`map-layout.ts` desplega l’ordre de `storyStages` a intervals de 76 píxels i comparteix la corba amb el marcador animat. `trail-map.ts` fa servir `stageAvailable` per escriure botons actius o desactivats. La imatge de la vall es dibuixa al llenç de la ruta, dins de la finestra que es desplaça. El desplaçament tàctil és propi del navegador i l’arrossegament amb ratolí també està disponible.

## Muntanya de l’excursió · 0.90.1

`HikerBehaviour.arrive` tria la tasca inicial segons la parada i coordina el canvi amb `RegionWorld.setPaused`. El mapa, la corda i els punts de mirada comparteixen l’esquelet 2D del visor. La porta il·lustrada continua vinculada al catàleg i a la mateixa botiga de la muntanya.

## Esquelet 2D dels excursionistes · 0.90.0

`hiker-rig.ts` retalla cada WebP en cap, tronc amb motxilla, cames i dues parts per braç. Les coordenades dels ancoratges fan servir el panell original de 768 × 1024. Les corretges i el gest de fer ombra a la cara posen la mà en un punt objectiu i calculen l’angle de l’espatlla i del colze. `hiker-motion.ts` defineix les poses, les transicions, la respiració i el comportament. Per afegir un personatge cal dibuixar-lo amb espai entre braços i tronc, preparar els ancoratges i triar quins gestos comparteix. El visor utilitza el mateix dibuix i les mateixes poses que la muntanya.

## Vol entre pedres · 0.89.1

`stone-fireflies.ts` calcula el vol i l’activació de les runes a partir dels reptes resolts. L’encesa de la runa té la seva pròpia durada, i el vol dura 5,6 segons. El diorama dibuixa les cuques com a imatges en moviment. El parc del Serpent en Three.js fa servir la mateixa animació amb dotze sprites que comparteixen una textura.

## Pedres i guia del camí · 0.88.0

magic-path.ts comparteix la preferència, el mostreig del camí, els quatre pinzells i la seqüència d’encesa. magic-stone.ts dibuixa el relleu de les runes i les partícules sobre el WebP transparent. Si s’activa el moviment reduït, la guia arriba a l’estat final immediatament.

En els diorames il·lustrats, RegionWorld conserva la profunditat segons el punt de contacte amb el sòl. L’opció serpent3d dibuixa la mateixa pedra sobre una textura orientada a la càmera i la guia sobre una malla al terra. La textura de la guia només es torna a dibuixar quan avança el traçat o canvia l’estil.

## Joguines, capes i controls directes

`decor-shop-items.ts` afegeix una peça per establiment. `decor-room.ts` dibuixa els ornaments com capes amb transparència. Les samarretes són plans de paret i el projector és un retall de sobretaula. L’efecte de llum s’aplica a l’escena segons l’estat del projector.

`toyTray` comparteix el botó d’afegir i els controls de retirada de la fàbrica i de la capsa. La compra valida igualment l’import, el pressupost i la llista alhora amb menys productes de mostra al primer nivell.


## Catàleg il·lustrat i jocs del camí

`shop-catalog.ts` agrupa per categoria dins l’establiment. En seleccionar un article, la fitxa comparteix l’aparador al format ample i rep la pantalla al format estret. Les imatges il·lustrades conserven el nom de recurs per reutilitzar els punts de col·locació.

`field-interface.ts` aplica la dificultat en començar o continuar i fa servir un únic joc per pàgina. Després de resoldre’l, «Un altre repte» relleva «Reinicia».


## Els vuit jocs del camí

- `field-games.ts` defineix les zones, els conceptes, les variants deterministes per ronda, les funcions de verificació i l’historial. `field-play.ts` i `field-play-more.ts` contenen les vuit mecàniques de tauler.
- `field-interface.ts` comparteix el catàleg, el medalló de validació, el canvi/reinici de ronda, el retorn i els gestos del vitrall. `field-games.css` manté el peu fora de l’àrea desplaçable.
- `progress.ts` valida l’accés i el comptador abans de desar la ronda i el premi al moneder. La partida conserva l’esquema anterior amb un camp opcional. El resum educatiu llegeix exclusivament l’historial de la partida.


## Col·lecció de les botigues

`decor-shop-items.ts` declara botiga, categoria, fitxa, preu, espai compatible i representació. `decor.ts` hi afegeix els articles anteriors i normalitza la decoració guardada. `progress.ts` valida les compres i la col·locació, amb un producte per espai.

`decor-room.ts` dibuixa les làmines de paret i les catifes sobre plans situats dins l’escena. Els ornaments tenen textures retallades i el renderer ordena la profunditat. Els llits canvien mitjançant una capa registrable amb l’art de l’habitació i una màscara amb volum. Si WebGL no arrenca, l’habitació fa servir les imatges en Canvas. El mòbil de planetes té un model propi. `shop-world.ts` anima els dependents i els aparadors seguint la posició de la Bruna i l’estat de la compra.


`forestSkyLook` modera l’alçada màxima dels dos renderitzadors. El degradat de la llum del fanalet es comparteix entre el Bosc dels Nombres i les zones fosques. `paintPathLantern` dibuixa la flama dins la màscara del vidre. Els fanals 3D de tipus sprite actualitzen només la textura encesa, a 15 fotogrames per segon. Les posicions dels fanals il·lustrats es corregeixen a `region-signs.ts`, i el repte es pot obrir des del voral.

`forestLockPuzzle` controla quatre rodes cícliques amb gestos, botons i teclat. El quart encert envia la combinació al mateix objectiu persistent `candau`. Les partides que ja el tenien completat conserven l’obertura i el progrés.

El primer pla del candau comparteix la corba `gateCloseup` als dos renderitzadors i es desactiva amb moviment reduït. `PathLighting` orienta un degradat cap al costat d’entrada i el retalla amb el contorn del paisatge.

El cartell, la porta i la sortida comparteixen coordenades de `land.ts` als dos renderitzadors. El canvi de repte passa per `approachForestLock`, que reserva els controls durant el passeig i el gest del candau. Els dos efectes metàl·lics es generen a `audio.ts`. Les capes del cel i de la foscor deixen passar els esdeveniments tàctils cap als llenços que gestionen el moviment. `PathLighting` aplica el rastre d’entrada sobre el món i calcula la resta d’enceses a partir del progrés.

## La porta del bosc i la clariana

Les fites de la porta i la clariana són transformacions desades. La porta fa servir la mateixa interacció de sortida al bosc 3D i a l’il·lustrat. `GlaClearing` reutilitza la navegació, els sprites i el seguiment dels companys amb una il·lustració pròpia. La brúixola valida els passos i les fites, i el mapa de la cinemàtica es traça a partir dels camins reals del joc. i punt de partida

## Capvespre al Bosc dels Nombres

`ForestDusk` comparteix el guió temporal, el cel i el trasllat del fanalet entre WebGL i Canvas. `PathLighting` combina el sector ja desat i una màscara que creix des del fanal acabat d’encendre. `fanalet-trobat` es desa amb els esdeveniments de la partida. La llum estàtica apunta al cartell de sortida i la mòbil segueix la flama del fanalet. El control de pantalla completa pertany a la interfície principal i s’actualitza amb `fullscreenchange`.

## Fanalet de mà i fanals de prova al voral

`hand-lantern.ts` aporta el prop 3D vinculat al braç i la variant dibuixada en Canvas. Les dues retornen la posició de la flama a `PathLighting`. L’efecte de sector continua a la màscara compartida. `stationVerge` col·loca el dibuix del fanal i el seu control tàctil al voral. L’accés continua ancorat a la parada del camí i els cartells d’entrada i sortida continuen als extrems. El Serpent il·lustrat i els boscos 3D nous fan servir posicions de voral ajustades a mà.

## Metre, història, fanalets, bàscula i ampolles

Les cinc fitxes comparteixen el marc de pergamí i el segell de validació. El metre, la bàscula i les ampolles fan servir l’espai que queda després de reservar els controls. Ordena la història i el Taller de torres comparteixen la captura del punter per arrossegar peces.

## Cinc reptes renovats

Les noves fitxes reutilitzen els controladors dels reptes, el sistema de pistes i el segell de validació. Reiniciar un Sudoku de recreativa esborra el tauler en curs i conserva el tiquet i els intents.

## Acabats dels jocs en una sola vista

Els motius de les fitxes comparteixen `public/illustrat/jocs-ornaments.png`. Cada il·lustració ocupa un quadrant i l’HTML autocontingut incorpora la làmina com a recurs local.

## Jocs en una sola vista

El jardí, el rellotge, el tren, el Trivial i el Memory comparteixen una estructura que dimensiona el tauler segons l’espai que queda després de reservar els controls. El Trivial i el Memory tenen partides temporals a Administració. Les regles i el desament dels tres jocs de l’aventura continuen gestionats pels controladors existents.

## Moneder i sèries a la recreativa

El preu es calcula a partir de les rondes completades. El desament conserva els errors associats a cada tiquet i els esborra en liquidar la ronda. El resultat mostra el premi efectivament desat, amb el saldo abans i després de l’abonament. Les partides anteriors amb un tiquet vàlid comencen amb zero errors si encara no se n’havien desat.

## Ranura de la recreativa

La ranura del moble anima una moneda després que `beginArcade` hagi desat el tiquet. El saldo visible del moble s’actualitza en acabar l’animació i la confirmació és immediata amb moviment reduït.

## Menú del bosc i màquina recreativa

`arcadeChoices` aporta les fitxes disponibles i l’estat de cada tiquet a partir del progrés existent. La selecció és temporal i es cobra la moneda al botó «Jugar». L’habitació i el catàleg recorden si s’han obert des del menú per tornar-hi.

## Catàleg de fusta

`shop-catalog.ts` deriva la pàgina de l’article seleccionat i presenta sis articles per prestatgeria. `main.ts` fa servir els identificadors i el flux de compra existents. El fons i l’emblema s’incrusten amb l’HTML.

## Tràiler cinematogràfic i aparador

`story-promo.ts` projecta les il·lustracions i les capes de primer terme en un llenç 2D. `art/musica-trailer-cinematic.mjs` sintetitza i exporta la música original. El tràiler de prova es reprodueix en un flux separat de l’MP4 de la introducció.

## Paisatges integrats i botigueta

`region-world.ts` tria els paisatges aprovats segons la regió. `arcade-catalog.ts` associa la fitxa visible de cada joc amb la regió i família que ja utilitza el desament. `shop-catalog.ts` ofereix selecció directa sobre els mateixos identificadors d’inventari.

## Taller de torres, bàscula i brúixola

`scale-game.ts` comparteix la regla de pesos amb el desament. `compass-game.ts` reprodueix les passes en coordenades del mapa i només aplica el gir a la vista. Al taller, la captura del punter manté la fitxa sota el dit o ratolí fins al lliurament.

## Posats del Serpent i serralades

`serpent-children.ts` defineix els temps i els recursos dels gestos. `region-world.ts` activa els gestos de proximitat i els dibuixa amb els personatges de l’escena. `landscape-backdrop.ts` projecta el perfil de les dues serralades segons la proporció de la pantalla.

## Mecàniques per aventura

`adventure-special.ts` associa regions i jocs. `game-special.ts` i `game-lab.ts` accepten una sessió d'aventura amb comprovació de resposta, error i sortida; `progress.ts` valida el resultat abans de donar la recompensa. `arcade-catalog.ts` limita el catàleg a la botiga actual i les anteriors desbloquejades. Els tiquets reutilitzen les claus existents. Els cistells de la Gla es conserven com a excepció pendent.

`liquid-game.ts` defineix les sis configuracions de les ampolles, la capacitat, la paleta, les operacions d'abocar i la validació. Cada moviment passa una capa a qualsevol recipient amb espai; en la recreativa, el número de ronda complet permet variar la paleta després dels sis primers reptes.

## Marcel 0.84.0

`marcel-motion.ts` selecciona els gestos i `region-world.ts` gestiona la proximitat, la salutació, l’orientació i la transició entre imatges. Les imatges es carreguen localment amb fallback a repòs.


## Marcel 0.83.0

`marcel-motion.ts` calcula la postura i la posició segons etapa, temps i distància. `region-world.ts` integra els sprites i té alternativa si encara no han carregat. La prova temporal és a Administració.


## Espai 0.82.0

`regions.ts`, `level-layout.ts` i `progress.ts` integren la zona; `new-adventures.ts` els enunciats; `region-world.ts` pinta en Marcel. El repte 5 utilitza `musicPage` i `musicAnswer`; es prova una partida temporal des d’Administració.


## Cons d’hoquei 0.81.0

`hockey-cones.ts` presenta la seqüència; `chapters.ts` valida, `ui.ts` comparteix els controls de peces i `question-bank.ts` exposa la resposta variant. `main.ts` obre la prova temporal amb el tercer repte actiu.


## Hoquei patins 0.80.0

Les imatges `benet.webp` i `pantalla-hockey.webp` són recursos locals generats per al joc. `ui.ts` i `new-adventures.ts` identifiquen l’esport com a hoquei patins.


## Hoquei 0.79.0

`regions.ts`, `level-layout.ts` i `progress.ts` integren la zona; `new-adventures.ts` conté sis preguntes; `region-world.ts` situa en Benet; `regional-arcade.ts` defineix la recreativa. `testProgress` permet obrir-la temporalment.


## Abril i Aina 0.78.0

`region-world.ts` situa l’Aina al costat de l’Abril; `ui.ts` gestiona introducció i celebració; `tower.ts` manté els mateixos identificadors i respostes. Administració obre la introducció en una partida temporal.


## Botigues 0.77.0

`shopVisualSize` i `levelHouseVisual` a `level-layout.ts` defineixen mida i posició; `region-world.ts` els utilitza per pintar la façana, i `main.ts` situa l’etiqueta d’entrada. `qa/core.test.mjs` comprova la separació amb els cartells.


## Botigues 0.76.0

`region-world.ts` carrega `illustrat/botiga-exterior.webp`; `level-layout.ts` manté els punts d’aproximació i `main.ts` l’accés. El botó d’Administració obre una prova temporal a l’hort i camina cap a la botiga.


## Accés a casa 0.75.0

`main.ts` gestiona la interacció amb `cabin`, `ui.ts` controla visibilitat i acció, i `regions.css` la zona tàctil. `world.ts` personalitza el model 3D; `illustrat/bosc.webp` és el fons alternatiu. La prova d’Administració inicia el bosc temporal amb pont reconstruït.


## Festival 0.74.0

`regions.ts` i `level-layout.ts` defineixen el recorregut; `new-adventures.ts` les preguntes; `festival-ribbons.ts` el patró; `region-world.ts` dibuixa els amics; `progress.ts` desa la fita. La prova aïllada es llança des d’Administració.


## 0.73.0 · Muntanya

`mountain-story.ts` defineix posicions i estat de la bota; `region-world.ts` pinta els amics; `new-adventures.ts` conté els sis reptes; `ui.ts` i `main.ts` gestionen la introducció i el desenllaç. Administració obre una partida temporal a la muntanya.


## 0.72.0 · Música

`music.ts` conté cinc melodies i acords originals; `audio.ts` planifica notes i ajusta el volum; `progress.ts` desa el selector; `game-menu.ts`, `main.ts` i `ui.ts` gestionen Administració. El navegador inicia l’àudio després d’una interacció. Les proves automatitzades usen un context d’àudio simulat.


## 0.71.0 · Repartiment

`cave-share.ts` defineix els comptadors, les variants i la validació; `ui.ts` gestiona la selecció; `chapters.ts` i `main.ts` connecten el repte amb el progrés. El botó de darrera millora obre una partida temporal a l’activitat de les cuques.


## 0.70.0 · Fanalets

`garden-pattern.ts` defineix patrons i validació; `ui.ts` gestiona les dues fitxes, `chapters.ts` valida, i `regional-arcade.ts` genera sèries creixents i decreixents. El botó de darrera millora entra al primer patró amb una partida temporal.


## 0.69.0

`cave-maze.ts` defineix tres taulers i calcula el següent pas amb cerca en amplada; `ui.ts` mostra la pista. `marketHint` rep el nombre d’intents. `regional-arcade.ts` genera el repte de diners que falten. El botó de prova crea una partida temporal a les coves.


## 0.68.0

`cave-music.ts` descriu els tres sons i patrons; `audio.ts` els reprodueix; `chapters.ts`, `main.ts` i `ui.ts` validen i gestionen el joc. `game-menu.ts` i `main.ts` obren una partida temporal a la darrera millora. `regional-arcade.ts` conté el banc de 18 paraules.


## 0.67.0

`word-puzzles.ts` defineix cinc paraules per lletres i una per síl·labes; les fitxes repetides conserven identitat independent.


## 0.66.0 · Activitats educatives

`word-puzzles.ts` admet fitxes de lletres, síl·labes i paraules; `market.ts` defineix la quantitat objectiu i instruccions; `cave-maze.ts` defineix tauler i moviments. `chapter-pages.ts`, `chapters.ts`, `main.ts`, `ui.ts` i `question-bank.ts` connecten els tres formats.

Referències educatives: https://xtec.gencat.cat/ca/curriculum/primaria/concrecions-curriculars/ ; https://projectes.xtec.cat/matcompetents/cercador-activitats/ ; https://xtec.gencat.cat/ca/curriculum/primaria/recursos-i-materials/llengues/comprensio-lectora/ailectura/descodificacio/ ; https://nrich.maths.org/maths-at-home/age-5-7/interactive-games-and-puzzles .


## 0.65.0 · Construcció de paraules

`word-puzzles.ts` conté paraules, pistes, permutació, validació de fitxes i pàgina; `ui.ts` gestiona la selecció i els gestos, i `chapters.ts` valida la paraula formada. Les imatges es troben a `illustrat/paraules-objectes.webp`. `level-layout.ts` i `regions.ts` determinen els nous punts laterals.


## 0.64.0 · Entrades i sortides laterals

`level-layout.ts` defineix els extrems de cada recorregut, els punts d’arribada i `levelHouseVisual`. `regions.ts` manté la continuïtat dels trams del mapa. No inferir l’orientació visual a partir dels noms interns north/south: indiquen entrada posterior/anterior. `new-adventures.ts` conté els reptes de muntanya.


## 0.63.0 · Noves aventures

`src/new-adventures.ts` conté les 18 preguntes. `regions.ts` defineix ordre i rutes; `level-layout.ts`, recorreguts; `regional-arcade.ts`, recreatives; `progress.ts`, persistència; `question-bank.ts`, catàleg. Les imatges `pantalla-mountain`, `pantalla-words` i `pantalla-caves` són diorames locals.


## Consulta ràpida

Aquesta guia correspon a la v0.46.0. Consulta ESTAT.md i ROADMAP.md abans de canvis. El codi permet comprovar el comportament real. Actualitza aquesta guia quan canviïn l'arquitectura o l'estat de les proves.

## Mapa del projecte

- src/main.ts coordina les interaccions, les aventures i el progrés.
- src/ui.ts conté els panells i controls. Els fitxers CSS defineixen la presentació.
- src/progress.ts gestiona l'estructura, migració i desament del progrés. La clau és aventures-bruna-v1. Preserva la compatibilitat amb partides antigues i evita duplicar recompenses.
- src/math.ts i bridge.ts contenen els reptes i la reconstrucció del pont. baskets.ts i acorn-drag.ts gestionen els cistells.
- src/chapters.ts, chapter-pages.ts i regions.ts organitzen les aventures. market.ts, orchard.ts, football.ts, tower.ts i sudoku.ts contenen lògica específica.
- src/answer-seal.ts i answer-seal.css defineixen el segell i els seus estats. La validació i els premis pertanyen al flux de cada activitat.
- src/game-menu.ts, test-screens.ts i question-bank.ts gestionen el menú, les proves de pantalles i el catàleg. Les proves existents fan servir progrés temporal separat.
- src/world.ts i illustrated.ts implementen la vista Three.js i l'alternativa il·lustrada. movement.ts, navigation.ts i land.ts intervenen en el moviment.
- public/ conté models i imatges. art/ conté eines de generació i empaquetament. qa/core.test.mjs conté les proves de lògica i progrés.
- ESPECIFICACIO.md, ROADMAP.md, ESTAT.md i DECISIONS.md recullen disseny, pendents, validacions i decisions. README.md explica controls i ordres.

## Desenvolupament i entrega

Executa npm ci per instal·lar dependències i npm run dev per iniciar el joc. npm test executa les proves i npm run build comprova TypeScript i compila. Després, npm run package genera Les-aventures-de-la-Bruna.html amb els recursos integrats. Modifica els fitxers de src/ i regenera l'HTML al final.

A les properes entregues, prepara l'HTML complet descarregable i afegeix a Administració una drecera a l'última millora, amb progrés de prova separat. Ara la drecera obre la introducció d’en Marc. `src/football.ts` conté els sis reptes, la representació de longituds i el control del metre. El metre fa servir el mateix segell i desament que les altres activitats regionals. `src/football-scene.ts` calcula càmera, moviment de la branca i trajectòria de la pilota. `RegionWorld` dibuixa l’escena a la clariana i el flux de recompensa es controla des de `src/main.ts`.

## Última modificació

- La botigueta i la recreativa uneixen el flux de src/main.ts, la interfície de src/ui.ts i src/arcade.css. L’interior es renderitza amb art/render_botigueta.py. src/shop-world.ts mou la Bruna dins l’escena, limita el recorregut, comprova la proximitat als mobles i segueix el personatge amb la càmera. Les plaques i la porta formen part del render de Blender. La imatge de 1050 × 822 conserva l’origen dels contorns i afegeix 76 píxels a cada extrem vertical. El canvas de src/shop-world.ts ressalta les siluetes i src/shop-catalog.ts gestiona les fitxes amb renders individuals. Les zones tàctils de src/arcade.css comparteixen aquestes coordenades i queden darrere de la Bruna.
- src/sudoku.ts comparteix el tauler amb els bancals del camí. src/progress.ts desa esborranys i rondes per mida i calcula les monedes de la recreativa.
- Els reptes regionals preparen la resposta amb els controls propis de l’activitat. El segell valida i un altre botó obre el següent repte, el camí o la recompensa.
- Consulta ESTAT.md per a les comprovacions i ROADMAP.md per als pendents.

## Manteniment

Identifica els fitxers de dades i interacció afectats. Revisa el desament i les partides antigues quan canviïn les recompenses o el progrés. Executa les comprovacions pertinents i revisa el resultat visual quan sigui possible. Registra a ESTAT.md les proves i limitacions, actualitza ROADMAP.md i les decisions pertinents, i mantén aquesta guia concisa.



## Accés a la casa

La caseta del bosc reutilitza el decorat 3D i il·lustrat. `cabinHandle` a `src/land.ts` ancora el control tàctil de la porta als dos renderitzadors. `cabinDoor` indica el punt accessible del camí. `journey` aplica el desbloqueig del pont i la distància a la porta. En WebGL, `batchModel` agrupa les malles de la caseta per material i atributs compatibles. El bosc queda pausat mentre la Bruna és dins i es reprèn des de la mateixa posició.

## Decoració

El catàleg i les posicions de l’habitació són a `src/decor.ts`. `src/shop-catalog.ts` renderitza el carrusel i l’inventari. El moble del catàleg es genera amb `art/render_expositor.py` i la seva disposició es defineix a `src/decor.css`. `src/decor-room.ts` renderitza la sala en WebGL i en Canvas 2D. `art/render_bedroom.py` genera el decorat buit amb llum de dia i de nit, i una capa transparent per a cada moble. Les capes es mostren quan la partida té el moble col·locat. Només els mobles presents bloquegen el pas. El projector es recolza a terra quan s’utilitza un racó buit i puja al sobre si s’hi incorpora el moble. L’escena i la decoració comparteixen càmera i coordenades. `findGridPath` a `src/navigation.ts` comparteix l’algoritme de ruta entre el bosc i l’habitació. La projecció WebGL calcula el feix a partir de la posició del projector. Està limitada als plans de les parets i al sostre visible. Canvas utilitza aquests plans per col·locar el núvol i les estrelles.

`Save` desa el preu de cada compra i les posicions ocupades juntes a la partida. El total de monedes es dedueix a partir del cost desat, que es conserva si es canvien els preus del catàleg. `art/render_decor.py` crea els models i els renders de mostra. Les referències es documenten a ART-ORIGEN.md.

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

## Prototip de la vall

Administració → Prototip visual · La vall dels fanalets inicia una partida temporal amb `pantalla-garden-renovada.png`. La resta de les propostes són a `art/esbossos-renovacio/` i no estan connectades. Cal definir i verificar els contorns i les col·lisions sobre els fons definitius abans d'activar-los.

La prova de la vall fa servir `pantalla-garden-botiga.png`; `RegionWorld.shopDoor()` defineix l'aproximació a la porta i `shopVisual()` la posició del marcador. Les peces de primer pla són a `regional-foreground.ts`. Les altres cinc imatges amb botiga són esbossos, no fons en ús.

La vall renovada passa `renovatedGarden` a `paintRegionalAmbient`: dibuixa reflexos retallats als estanys i flors mòbils; els contorns dels fanals es defineixen a `regional-foreground.ts`. El dibuix ambiental es desactiva amb moviment reduït.

`routeMarkScale` calcula les escales dels senyals regionals per posició de parada. La màscara del primer fanal de la vall es defineix amb coordenades sobre el fons original de 1254 píxels. Els efectes reforçats són a `regional-ambient.ts` i es desactiven amb moviment reduït.

La plaça renovada usa `pantalla-market-renovada.png`, `previewMarketOnce()` i un ramal de prova a `onLevelPath`. La botiga usa coordenades específiques; `regional-foreground.ts` conté un primer contorn de l'arbre i `regional-ambient.ts` els efectes específics. Cal provar-los en moviment i verificar-ne l'accés abans d'activar-los a la partida normal.

A la plaça renovada `foregroundFor` inclou els contorns de les dues parades, el banc, el cistell i l'arbre. `onLevelPath` bloqueja les bases; `findGridPath` accepta precisió configurable per validar les rutes del prototip. Resta verificar les altres pantalles i la interacció tàctil real.

## Avanç: sis paisatges en proves (18 novembre 2026)

Administració ofereix proves temporals de les sis primeres pantalles: vall, turó, plaça, hort, futbol i placeta. En aquesta iteració s'han afegit les proves del turó, l'hort, el futbol i la placeta, amb paisatges i botigues il·lustrades, alguns objectes retallats per donar profunditat, vegetació i fulles animades i ajustos dels recorreguts. La partida normal conserva els escenaris anteriors; les proves no s'han de considerar acabades.

S'han comprovat automàticament les rutes a parades, botiga i sortida. Al navegador s'ha recorregut el turó i s'ha entrat a les botigues del turó i de l'hort; també s'ha comprovat l'inici de la història del futbol i s'ha visualitzat la placeta. Queden pendents una passada completa en moviment de cada pantalla, incloent-hi mòbil, les missions i les sortides, la revisió dels contorns de tots els objectes, l'ajust de les zones caminables al dibuix i la verificació dels efectes i del moviment reduït. No es garanteix encara que tots els elements tapin correctament la Bruna.

## Escenes de la història

`src/story.ts` declara les fites i el criteri del desenllaç. `src/story-film.ts` construeix els escenaris i anima els plans. El tancament de la cinemàtica cancel·la l'animació i allibera el renderitzador. Hi ha subtítols en català i motius d'àudio sintetitzats. Si WebGL no es pot obrir, els subtítols i el botó per continuar segueixen disponibles.

## Acabats dels reptes

`src/storybook-missions.css` conté les variants del mercat, els fanalets, les sèries i els cistells i els ajustos tipogràfics compartits. `src/game-table.ts` selecciona una il·lustració segons la categoria del Trivial i la cara de cada carta del Memory. L’empaquetat incrusta les imatges PNG individuals dels jocs i les fonts locals.

## Catàleg i assignacions

`game-assignments.ts` centralitza el joc que correspon a cada aventura. `game-assignment-menu.ts` connecta la llista, el desplegable i l’arrossegament. El Trivial registra la resposta i el Memory valida les parelles abans de concedir les recompenses del joc assignat.

## Personatge alternatiu

`src/explorer-bruna.ts` genera el model de l’exploradora amb articulacions per a colzes, genolls i turmells. `src/actors.ts` fa servir el mateix cicle de caminar que el render de `art/render-bruna-exploradora.ts`. Els escenaris il·lustrats llegeixen els WebP a través de `src/bruna-appearance.ts`.

## Contracte d’una zona amb transformacions

**Definició.** Cada objectiu de `src/transformations.ts` declara l’identificador, la posició, el títol, el validador, la pista i, opcionalment, una durada i una línia narrativa. `src/transformation-registry.ts` registra les zones que cal restaurar de la partida. Mantén estables els identificadors publicats.

**Interacció i recompensa.** La zona presenta el primer objectiu pendent. `Save.finishTransformation` exigeix l’objectiu següent i una resposta correcta. Reutilitza el premi de fins a tres monedes i desa l’objectiu i el premi junts. `Save.missTransformation` registra els errors de l’objectiu actual.

**Escena.** `TransformationSequence` converteix els objectius completats en valors de 0 a 1. Una zona nova associa cada valor a una transformació pròpia, com una llum, una floració o una peça de pont. Un estat restaurat comença al valor final i el moviment reduït salta la transició. El pilot comparteix el moviment, els companys, el botó de validar i el desament amb la resta del joc.

**Rendiment.** Els arbres i els parterres reutilitzen geometria instanciada. Les peces de cada fanalet s’agrupen per material. El bosc té una ombra estàtica de lluna, una llum mòbil i un material que aplica tres zones de resplendor. La resolució interna té un topall i s’ajusta quan baixa la cadència.

## Transformació sobre un paisatge il·lustrat

`ValleyLighting` reutilitza `TransformationSequence` per animar una màscara que es calcula sobre el llenç complet. Els límits del 33% i del 67% s’han estimat a partir de l’àrea visible de la il·lustració. El tercer canvi retira tota la màscara i després mostra la recompensa. El personatge, els retalls del primer pla i l’ambient comparteixen la llum i el paisatge pintat manté les seves capes de profunditat.

## Pantalla completa

La UI gestiona la petició de pantalla completa dins del clic del botó d’Opcions. En sortir, fullscreenchange actualitza el botó sense recrear la UI ni reiniciar el món. Els observadors de mida existents redimensionen els llenços i ajusten la projecció de la càmera.

## Fanals numerats a la Vall

El dibuix dels fanals de la Vall és a valley-lantern.ts. RegionWorld el crida a la cua de profunditat, i ValleyLighting conserva un petit halo de lectura al voltant del vidre. El control tàctil del fanal reutilitza l’acció de parada.

## Camins de llum

PathLighting comparteix els tres estats de llum i les transicions entre els mapes exteriors. NightOverlay ho aplica a sobre dels llenços WebGL. Les escenes Canvas dibuixen els fanals dins l’ordre de profunditat i reaprofiten les zones d’interacció de les parades. El nombre de proves desat determina la llum, i la capa desapareix quan tota la pantalla és encesa.

## Onades de llum i fanals de repte

PathLighting dibuixa un degradat de vora corba a partir d’una silueta difuminada en una sola passada. Els halos dels fanals creixen segons la seqüència desada i es retallen amb la silueta de l’escenari. El mateix dibuix del fanal s’utilitza a Canvas i a les textures WebGL.

## Les aventures d’en Roc i la Gla

GroveWorld renderitza en Three.js les dues zones, amb càmera ortogràfica i seguiment, navegació per malla de punts i restriccions d’altura. GroveArt genera el terreny, l’aigua i les construccions. La mateixa funció de recorregut comprova l’altura i l’estat reconstruït. Les recompenses utilitzen TransformationSequence i Save.finishTransformation. Les fites de diàleg, els tres reptes i la destinació es recuperen en carregar la partida. El mode 3D necessita WebGL 2.

## Animacions ambientals de la Vall

A l’editor 2.5D, obre **Animacions ambientals**. Tria un element i ajusta’n posició, escala, profunditat, velocitat i intensitat. **Situa a l’escena** i **Tria l’ancoratge** permeten marcar un punt sobre la il·lustració. Per redibuixar una màscara o un recorregut, toca els punts en ordre i confirma amb **Tanca el traçat**. Pots preparar la vista amb els controls de zoom i desplaçament de l’editor. Desactiva la previsualització per inspeccionar la il·lustració sota les guies. Desa els canvis amb **Desa** o exporta’ls amb **Exporta JSON**.

El motor és a `ambient-25d.ts`. La configuració de la Vall és a `valley-ambient.ts`. Una altra pantalla pot lliurar la seva definició a `Ambient25D` i afegir les comandes de dibuix a la seva cua de profunditat. Les coordenades van de 0 a 1. Els recorreguts i les màscares es defineixen sobre la il·lustració. La posició, l’ancoratge i l’escala els transformen conjuntament.

Els reflexos i l’escuma s’obtenen amb traços animats de Canvas. Les fulles i les flors reutilitzen la il·lustració del joc. Les reserves dels nenúfars es defineixen al codi d’aquesta pantalla. Des del menú es poden silenciar grups per comparar-ne l’efecte. Per editar i desar el seu estat, fes servir els controls de l’editor.

Si treballes amb fitxers HTML locals diferents i el navegador els assigna desaments separats, usa **Exporta JSON** al fitxer anterior i **Importa JSON** al nou. Els JSON de l’editor anterior conserven els seus ajustos i incorporen els efectes ambientals de sèrie.


### Col·locació amb Pointer Events
`src/placement-drag.ts` centralitza el llindar, captura de punter, fantasma, ressaltat del destí, cancel·lació i supressió del clic posterior. Cada joc registra només els orígens/destins compatibles; el registre elimina el gestor anterior del mateix grup en reutilitzar un panell. Manté accés amb toc/teclat. `placeUnique` manté posicions fixes i intercanvia fitxes ja col·locades; les ranures buides no s'han de comprimir abans de validar.
