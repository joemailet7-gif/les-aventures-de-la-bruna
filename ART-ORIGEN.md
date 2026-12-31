# Origen dels recursos de la botiga i de l’habitació

## 22/12/2026 · Conill 3D de l’Hort (sense roba)

`public/models/conill-hort.glb` utilitza el model `conill.glb` lliurat per l’usuari (2.34 MB, node arrel `Conill`, 4 textures incrustades i sis clips: `rutina_cau_a_cau`, `sortir`, `correr`, `salt`, `entrar`, `repos`). El codi (`src/rabbit-model.ts` i `src/rabbit-motion.ts`) neutralitza les transformacions cuites al node arrel `Conill` i integra el recorregut entre caus a `src/orchard-scenery.ts`.

## 21/12/2026 · La Clariana del Futbol

Recursos locals generats amb ImageGen. A public/illustrat/pantalla-football-renovada.png s’han retirat les tres taules del camí. tram-escala.png és una peça transparent amb dos graons que es reutilitza a terra, en braços d’en Marc i al roure.


## Escala de la Clariana · 17/12/2026

Reutilitzem pantalla-football-renovada.png, marc-assenyala.webp, els sprites de la Gla i llibre-marc.jpg. Fustes i encaixos propis en CSS, escala del paisatge dibuixada amb Canvas 2D i efecte sonor plank existent. Sense recursos externs nous.

## Clariana del futbol · 16/12/2026

public/illustrat/llibre-marc.jpg és una il·lustració original generada amb ImageGen per a «Un gol en equip». El vestit esportiu blau segueix el quadern de mesures. A la clariana es reutilitzen els fotogrames d’en Marc amb samarreta vermella, el camp i la pilota. Les canyes, el cordill, les papallones i l’herba es dibuixen al llenç.

## Pista de patinatge catalana 3D i retrat il·lustrat de la Nerine

`public/illustrat/pantalla-skating-rodes.webp` (`1254 × 1254`, amb transparència neta) s’ha generat amb l'estil diorama 3D realista dels escenaris renovats (`pantalla-market-renovada.png`, `pantalla-garden-botiga.png`), sense neu i amb flors, arbres mediterranis, faroles i pista exterior de terracota catalana. `public/illustrat/nerine-retrat.png` (`254 × 512`, amb fons transparent) s’ha generat amb l'estil il·lustrat de conte de `menu-bosc.webp` i `benet-retrat.png` per als diàlegs i premis de la Nerine.

## Redisseny 3D de la Nerine sobre rodes

`public/models/nerine-patinatge.glb` es genera de manera procedural i reproduïble amb `art/genera-nerine.mjs` a partir de la geometria i materials propis del projecte (dins l’estil infantil de conte de la Bruna), conservant les cinc animacions originals de `art/models/nerine-patinatge-original.glb`. `public/illustrat/nerine-rodes-retrat.webp` i `public/illustrat/nerine-rodes-coreografia.webp` s’han tornat a renderitzar localment amb Three.js des del nou GLB.

## En Josep, cartell de l’aglà i capítol il·lustrat del Mercat

El personatge humà 3D d’en Josep (amb cabell curt rapat al zero, sense bigoti i amb barba curta de barbeta gris-blanca) i el carro de fusta 3D amb les tres capes progressives de càrrega (`src/bernat-model.ts`) són geometries i materials procedurals propis del projecte construïts amb Three.js. `public/illustrat/bernat-retrat.png` (512×512) s’ha generat amb el generador d’imatges integrat combinant les tres fotografies de referència amb l’estil de la introducció (`art/trailer/dormitori.png`). `public/illustrat/mercat-cartell-agla.png` (528×511 transparent) parteix de `turo-cartell-espiga.png` amb un aglà daurat al medalló i el rètol «Hort →» pintat en Canvas. `public/illustrat/llibre-capitol-mercat.jpg` (768×1152) és una làmina vertical generada amb l’estil de `vall-llibre-llums.webp` i `llibre-capitol-molins.jpg` amb la Bruna, en Roc, en Josep, el carro ple i un medalló verd buit al voral on `src/market-trail-emblem.ts` dibuixa l’aglà daurat. Els sprites de càrrega volant (`mercat-carrega-fruita.png`, `mercat-carrega-verdures.png`, `mercat-carrega-final.png`) es mantenen per a l’efecte d’arribada al carro i la reserva 2D.

## Cartell il·lustrat del Turó

`public/illustrat/turo-cartell-espiga.png` és una il·lustració d’ImageGen derivada del cartell dels Molins del mockup. El recurs transparent inclou el pal, la fusta tallada i el medalló amb espiga. Canvas hi dibuixa la destinació i la fletxa.

## Retoc local del paisatge original del Turó

`art/esbossos-renovacio/pantalla-workshop-recuperada.png` conserva `pantalla-workshop-renovada.png` com a base i hi incorpora tres retocs locals d’ImageGen. Es va demanar retirar el molí gran i els dos bancs antics, mantenint el punt de vista, la franja del camí, la vegetació i la botiga. Se n’han aplicat només les tres regions i se n’ha exportat `public/illustrat/pantalla-workshop-recuperada.webp`. La torre i les aspes reutilitzen els recursos de la prova anterior. Els WebP de la botiga i l’aparador són codificacions optimitzades dels originals del joc.

## Acabats del Turó

`public/illustrat/turo-molins-bosc-nitid.jpg`, `public/illustrat/turo-molins-banc.png` i `public/illustrat/turo-molins-aspa.png` s’han creat amb ImageGen a partir del Turó com a referència de llum, perspectiva i materials. S’ha demanat un prat de roures nítid, un banc de fuster amb eines i una sola aspa frontal de fusta i lli. Els dos retalls mantenen l’alfa per integrar-se al paisatge i l’aspa es fa servir tant per al dany com per a la reparació i el gir.

## El Turó en mitja lluna

`public/illustrat/turo-dels-molins-mitja-lluna.jpg` és un paisatge original generat amb ImageGen i codificat en JPEG. El prompt demanava un molí rodó de pedra amb teulada de terracota i un coixinet de llautó centrat a la façana, sense aspes, amb un camí de sorra en mitja lluna al seu voltant i bosc als marges. La capa de les quatre aspes és original del projecte i es dibuixa amb Canvas a partir de l’eix del paisatge. La pàgina il·lustrada del llibre manté el recurs del capítol anterior.

## Capítol del molí

`public/illustrat/llibre-capitol-molins.jpg` és una il·lustració original generada amb l’eina ImageGen integrada i codificada en JPEG per a la prova. Es va demanar una pàgina vertical de conte amb un molí rodó de teulada de terracota i aspes en moviment, un sac de farina, una closca d’aglà i un medalló verd buit al camí. L’espiga s’hi dibuixa durant l’animació a partir del mateix emblema que utilitza el cartell de sortida.

## Sender de Mitjanit

Les capes de muntanya són siluetes procedurals del cel nocturn. La malla de terra s’estén més enllà de l’àrea jugable. Els fanalets apagats i les cuques reutilitzen les formes i les textures del projecte.

## El carretó del pont i el cadenat

Carretó de fusta creat amb les geometries i els materials del bosc, amb una versió dibuixada per a Canvas. Arc del cadenat dibuixat amb traços SVG i degradats metàl·lics. Tots dos recursos són originals del projecte.

## El pont i la porta

`llibre-capitol-bosc.webp` és una il·lustració original del pont reconstruït, la porta oberta, la Bruna i en Roc. S’ha creat amb el generador d’imatges integrat a partir de la pàgina aprovada de la Vall com a referència de personatges i d’estil. El capítol reutilitza la coberta il·lustrada i el pas de full de la prova aprovada.

## El llibre il·lustrat de la Vall

`vall-llibre-obert.webp` i `vall-llibre-llums.webp` provenen del mockup aprovat, adaptat amb el generador d’imatges integrat. S’han optimitzat com a WebP. La coberta conserva la transparència i les dues imatges es mantenen lliures de text incrustat.

## El llibre de la Vall

`bruna-llibre-nova.webp` i `bruna-llibre-explorer.webp` es renderitzen amb els models i l’animació d’obrir el mapa del projecte, amb una coberta pròpia per al llibre. La pàgina reutilitza `vall-pagina-conte.webp`; la marca del cartell és una mitja lluna vectorial pròpia compartida amb l’escenari.

## El misteri dels fanalets apagats

Imatges creades amb el generador d’imatges integrat a partir de referències del projecte i optimitzades en WebP. El fanalet és un retall transparent. La pàgina representa la Bruna i en Roc al pont de la Vall.

`vall-safata-espurnes.webp` és el retall transparent de la safata, generat a partir del mockup escollit i optimitzat en WebP.

> Use case: illustration-story. Create ONE empty shallow golden wooden tray matching the lower curved wooden tray of the reference app mockup. This is a reusable transparent game sprite for a children's fairy-tale app, not an entire UI. Show the empty tray straight-on from slightly above, low shallow interior, honey-colored wood grain, golden rim, two symmetrical small loop handles and a low near lip. Strongly horizontal proportions around 4.5:1 width to height, reaching nearly both horizontal edges of canvas with a little padding, smooth polished illustrated storybook realism, soft shadow confined right beneath tray, fully isolated on transparent background. No plants, other elements, stars, sparks, illustration background, letters, labels, badges, words, UI or numbers. The tray will receive small clickable game pieces over the empty interior.

`vall-fanalet-magic.webp`

> Use case: illustration-story. Transparent cutout of the magical handheld lantern from the shown Catalan children's adventure game. Use screenshot ONLY for design reference, isolate and repaint the one lantern as polished storybook game art. Keep the same shape: large arched bronze top handle, broad low tapered Bronze cap with pointed center, wide amber glass chamber narrowing toward bottom with dark copper side ribs and two front slim mullions, round-corner rectangular thick brass base. Amber glass translucency and a small pale yellow flame, sculpted aged brass with engraved subtle leaf flourishes and luminous reflective edge highlights. Warm painterly semi-realistic fantasy rendering, front straight-on, full object centered with modest padding. No ground or vegetation, no halo outside object, no text, alpha background. Square.

`vall-pagina-conte.webp`

> Use case: illustration-story. A polished full bleed children's book landscape illustration for Les aventures de la Bruna. Reference roles: first illustration is the actual valley geography and art style (ponds with water lilies, bridge, lanterns at paths); second image is Bruna character design only; third is fox Roc character design only. In this chapter Bruna, seven-year-old adventurer with warm blonde hair and small backpack, is at the wooden footbridge with her small red fox friend Roc. Show them in mid-ground at the lower central third facing and observing a glowing trail of iron-and-brass lanterns, with Bruna holding her small brass lantern as fireflies emerge from flowering reeds and float toward the rising path. Friendly warm daylight, teal blue ponds, fine detailed plants, soft painterly textures and luminous warm accents, intimate adventure, landscape composition 3:2 with all important subjects comfortably inset in the central area. No lettering, no page border, no UI, no other characters.


## Ordre de pantalles i introducció panoràmica · 0.100.7

El pla nou `art/trailer/bruna-entra-al-llibre.webp` s’ha generat a partir de les referències de la introducció original. Mostra la Bruna entrant dins del llibre obert, amb el bosc i el pont emergint de les pàgines. S’ha intercalat entre el pla original del llibre màgic i el pont.


## Introducció curta i pedres màgiques · 0.100.6

`bruna-introduccio.mp4` combina els plans originals de la lectura, el son i el llibre amb els plans del pont, els fanalets i el llac del segon muntatge. La música prové del tema que ja s’havia compost per al tràiler.


## Dues variants de la Gla · 0.100.2

- `gla-nova-1.glb` i `gla-nova-2.glb` són els fitxers `gla.glb` i `gla (1).glb` lliurats per l’usuari. `art/render-gla.ts` genera els retrats i els atles WebP a partir dels clips inclosos en els dos models.

## En Roc quan s’atura · 0.100.1

- Els atles roc-espera-current.webp i roc-espera-new.webp s’han renderitzat des dels GLB del joc amb art/render-roc-espera.ts.

## Variants de la Bruna i en Roc · 0.100.0

- bruna-exploradora-nova.glb i roc-nou.glb són els models lliurats per l’usuari. Els clips incrustats s’han verificat amb els fitxers de referència adjunts. Els nous fotogrames WebP s’han renderitzat localment.

## El ros clar de la Nerine · 0.99.9

- El model, el retrat i els fotogrames de reserva mostren els cabells de la Nerine en ros clar.

## L’alçada i el cabell de la Nerine · 0.99.8

- S’ha ajustat el color dels dos materials del cabell a un ros suau a partir del GLB original lliurat per l’usuari. S’han tornat a exportar el retrat i els fotogrames de reserva.

## La Nerine amb més nitidesa · 0.99.7

- S’han ajustat a castany els dos materials del cabell de nerine-patinatge.glb. La geometria i els clips originals del model es conserven.

## La Nerine sobre rodes · 0.99.5

- nerine-patinatge.glb prové de l’usuari. Les animacions incrustades coincideixen en nom i durada amb el JSON de referència. Els WebP de la Nerine s’han renderitzat amb Three.js.
- pantalla-skating-rodes.webp adapta la superfície a partir del decorat propi. El paviment es va generar amb ImageGen a partir de la referència del circuit antic, conservant-ne el recorregut i l’ambient d’hivern.

## En Magí al circuit de trial · 0.99.3

- magi-trial.glb és el recurs lliurat per l’usuari. Els tres WebP magi-trial provenen del mateix model i s’han renderitzat localment amb Three.js.

## El pont i el viatge pel mapa · 0.99.1

- pantalla-orchard-sense-animals.webp reutilitza la il·lustració original del projecte. Es van retocar amb ImageGen només les zones dels dos conills i compositar-les sobre l’original per mantenir la posició del camí, els bancals i la botiga.
- bruna-mapa-classic.webp i bruna-mapa-explorer.webp són fotogrames exportats amb Three.js de les dues aparences pròpies del joc. El pont del repte reutilitza bosc-pont.webp.

## Les pedres del Trivial i el camí lliure · 0.99.0

`public/illustrat/pantalla-orchard-cami-lliure.webp` és una edició del paisatge propi de l’hort, generada amb l’eina d’imatge integrada i convertida a WebP amb transparència. El prompt demanava conservar l’illa, el recorregut i la botiga i retirar la caixa de collita de dalt i el bancal inferior esquerre, recuperant el camí de sorra i el voral amb flors.

## Retocs del Sender, el mapa i les botigues · 0.98.0

`public/illustrat/botigues-del-cami.webp` és un full original creat amb el generador d’imatges integrat. El prompt demanava cinc façanes isomètriques de conte en una graella transparent de 3 × 2: llibreria amb molsa, botiga de cristalls, botiga de festival amb tendal, botiga d’hoquei i observatori amb telescopi. Cada façana té la porta al davant, llum càlida i detalls de fusta, flors o objectes del tema, sense lletres, personatges ni fons.

## Paisatge i corona del mapa · 0.91.2

`mapa-vall-panoramic.webp`, `mapa-vall-illustrada.webp` i `mapa-corona.webp` són recursos originals generats per al joc i comprimits en WebP. El mapa reutilitza els retalls de les aventures com a miniatures.

## Mur d’escalada, botiga i diàleg de muntanya · 0.90.1

Els retalls originals generats per al joc són `botiga-muntanya-illustrada.webp`, `mur-escalada-muntanya.webp` i `excursio-mapa-i-corda.webp`. `pantalla-mountain-excursio.webp` és un derivat del diorama existent que elimina el cel dibuixat de la part superior.

## Il·lustracions d’en Martí i la Martina · 0.90.0

`public/illustrat/marti-excursio.webp` i `public/illustrat/martina-excursio.webp` són il·lustracions de fantasia originals generades per al joc. La roba, la motxilla i els trets generals s’inspiren en les referències facilitades per l’usuari. El joc inclou les il·lustracions amb transparència i el mapa i la brúixola dibuixats al Canvas.

## Cuques guia · 0.89.0

Les cuques de llum es dibuixen al joc a partir d’un motiu original amb ales i abdomen lluminós. La pedra conserva la il·lustració de la versió anterior.

## Pedra màgica dels camins

public/illustrat/pedra-magica.webp és una il·lustració original generada per al projecte. S’ha convertit a WebP amb transparència. La base inclou pissarra treballada, solcs tallats, molsa, falgueres i flors. Els tres gravats de joc, les quatre guies, les ombres i les animacions es dibuixen en temps real. El recurs de la pedra no incorpora imatges de tercers.

## Joguines per a l’habitació

Vint-i-una il·lustracions noves a `public/illustrat/shop-*.webp`. Inclouen quinze articles nous, tres articles antics d’exposició, el projector i dues samarretes. El mòbil de planetes fa servir el retall creat en la revisió anterior. [Atles i indicacions de les joguines](art/JOGUINES-HABITACIO.md).


## Il·lustracions noves del catàleg

S’han recreat 34 objectes de la col·lecció amb il·lustracions originals en quatre atles amb transparència. Els retalls substitueixen els WebP del catàleg, l’aparador i els espais il·lustrats de l’habitació. [Llista dels objectes, indicacions d’art i retall](art/CATALEG-ILLUSTRAT.md).


## Els jocs del camí

Els vuit fons i les vint peces noves, a `public/illustrat/field-*.webp`, són il·lustracions originals generades per a aquest projecte i preparades com a WebP. La Bruna, en Roc, les fitxes dels animals i els objectes de botiga que surten a les pistes reutilitzen recursos del joc. Les cares dels vitralls i els efectes de llum es dibuixen mentre es juga.

La [fitxa dels minijocs](art/JOCS-DEL-CAMI.md) detalla els nivells, la procedència i les instruccions que van produir l’art.


## Col·lecció de les quinze botigues

Els cinquanta articles incorporen art d’aquesta col·lecció. Les il·lustracions originals dels llits i els dependents són imatges generades per al projecte. Els adorns il·lustrats i el GLB del mòbil de planetes s’han creat amb Blender i es poden regenerar des d’`art/render-colleccio.py`. Els pòsters temàtics reutilitzen art propi del joc i la làmina de l’alfabet té una composició original. Aquesta ampliació no afegeix recursos de tercers ni dependències de pagament.

Consulta les instruccions i la procedència concreta a [art/COLLECCIO-BOTIGUES.md](art/COLLECCIO-BOTIGUES.md).


El candau de bronze i els gravats són del projecte i es dibuixen amb CSS i les icones del joc. Les notes de confirmació es generen al navegador.

El Bosc dels Nombres il·lustrat i el seu mapa de profunditat s’han regenerat amb Blender a partir del terreny, els materials i la vegetació del joc, amb el sender nou i sense la caseta. El so del candau és original i es genera al navegador.

## La clariana de la Gla

`public/illustrat/clariana-gla.jpg` és una il·lustració original generada amb l’eina integrada d’imatges. La composició parteix d’un sender ample il·luminat i una soca buida situada al voral. Els personatges, els aglans i el mapa es dibuixen per separat durant la partida.

## Metre, història, fanalets, bàscula i ampolles

`public/illustrat/activitats-ornaments.png` és una làmina transparent original generada amb l’eina integrada d’imatges a partir dels mockups de l’usuari. Inclou en Marc, el sabó i les tovalloles, una cuca de llum i una ampolla de poció.

## Cinc reptes renovats

`public/illustrat/reptes-ornaments.png` és una làmina transparent original generada amb l’eina integrada d’imatges prenent els mockups de l’usuari com a referència. Conté una esquirola amb una figura, una pila de blocs de fusta, una caixa de verdures i un grup de cristalls.

## Acabats dels jocs en una sola vista

`public/illustrat/jocs-ornaments.png` és una làmina transparent original generada amb l’eina integrada d’imatges a partir de l’estètica dels tres mockups de l’usuari. Conté les pedres amb el símbol lluminós, el pit-roig, la locomotora de vapor i el ram amb fulles i flors.

## Art del menú i de la recreativa

Els mockups aportats per l’usuari han servit de referència a l’eina integrada d’imatges per a `public/illustrat/menu-bosc.webp`, `public/illustrat/arcade-botiga.webp` i `public/illustrat/arcade-paisatge.webp`. Els textos i controls es dibuixen a partir del joc.

> Make an original painted 3D-like key art still that is the BACKGROUND for this user-supplied original children's adventure game menu mockup. 16:9 widescreen. Use the attached design as reference for the gorgeous framing, bridge, scale, and warm forest cottage atmosphere. Keep three expressive faces and open glowing storybook, all in the left central region from x approximately 12% to 62%, positioned in lower 65% of the frame with their heads around 50% height. Center-left young explorer Bruna age seven, honey-blond shoulder-length hair, lilac headband, teal and lilac outdoors outfit and red-coral scarf, bright eyes. On her left cheerful orange fox Roc with cream muzzle, on her right tiny russet squirrel Gla, sitting together behind a glowing old open book. Warm scenic forest cottages, stone bridge and stream, wildflowers, sunlight shafts, deep colors, magical welcoming commercial game composition. The upper left and center above the heads are deeper shaded forest canopy to support an HTML logo. Right 31% clear scenic tree silhouette and velvety green shade with subdued contrast for a vertical column of HTML buttons. IMPORTANT draw artwork only. No title, no captions or text, no menu, no signage, no buttons, no chalk writing, no branding. Reference images are composition and character identity only.

> Create a polished original wide 16:9 storybook 3D-style game environment illustration for the BACKGROUND BEHIND a working wooden arcade cabinet interface. Use the user-supplied game mockup for light, palette, library details and mood. In a cozy fantasy cottage shop, shelves of colorful books and glowing star jars, ivy coming down and an arched window looking to a bright green hillside and distant fanciful castle at the left edge, warmly lit books, soft hints of crystals and a curled sleeping fox at the far-right edge. There is open softly lit, subtly recessed dark timber wall across the middle 70% of the image. IT WILL BE COVERED BY THE ARCADE UI. Keep interesting props and framing at the left and right edges and along the wooden floor at the bottom. No visible machines, no cabinets at the center, no signage, no buttons, no screen, no text, no lettering. Professionally art-directed painterly render, cozy wood grain and warm gold, green, and maroon shades.

> Create an original wide panoramic clean illustration for the SCREEN BACKDROP of the attached original fantasy arcade mockup. Entire 16:9 frame is landscape art only: a luminous cyan blue sky, soft round clouds, far terraced green hills, a red-roof whimsical castle tiny on upper right, left and bottom edges framed by rounded deep emerald leaves and red-capped mushrooms, subtle mist, with the main middle and lower areas quiet and smooth blue-green. Tactile rounded storybook 3D painted aesthetic, cute whimsical original game artwork, soft hues and very little contrast in the center for legible cards placed on top by code. No interface, no cards, device or frame, no numbers, no text, no characters.

## Catàleg de fusta basat en el mockup

El mockup aportat per l’usuari s’ha fet servir com a referència amb l’eina integrada d’imatges per generar `public/illustrat/catalog-botiga.webp` i `public/illustrat/catalog-emblema.webp`. Els textos, preus i fotos d’articles són elements del joc.

> Create an original 16:9 background illustration for a real functional fantasy shop inventory UI. The input is a user-supplied mockup as a reference for camera, furniture, color and atmosphere. Keep the warm polished 3D storybook wood, forest cottage, little violet flowers, ivy, bright lantern at left and sunlit arched window with distant hills at right. Straight-on view, centered. The middle 77% of the frame is an antique warm medium-dark chestnut wood cabinet back made of vertical planks, framed with chunky timber posts at 10% and 90% and rounded crossbeam near top, large empty plank wall from x13% to 87%. Rug and sunlit wooden floor visible only along bottom 11%. A few books and rolled paper tucked against outside edges. Do not add any control graphics or floating signs or counters or shelves inside the central wall, which will have operational HTML overlays. No coins, no lettering, no characters, no buttons, no posters, no parchment, no interface. Handcrafted rounded details, softly lit, rich textures. Entire image opaque with a coherent beautiful composition.

> Create an isolated original wide horizontal transparent silhouette asset around 3:1 for the top header of the referenced user-designed children's fantasy game catalog. Shape: single light caramel carved wooden plaque, charming uneven rounded scalloped edges, small ivy leaf flourish on the two ends and tiny engraved mountain sillhouette low at far right. Leftmost 30% only: cheerful young girl Bruna with light honey-blond hair and a pale lilac wavy headband, teal coat and red scarf, head and shoulders peeking up and across the board, expressive and rounded handcrafted storybook 3D render. Rest of the wood plaque must be blank, light, clear and flat enough to typeset the game name across the right 65%. No lettering, numbers, marks, no stand, no border or backdrop, completely transparent around the plaque. Match the warm palette and tactile style of the user mockup, beautiful polished art, soft highlights. The plaque should fill the canvas horizontally with only a very small transparent safety margin.

## Tràiler cinematogràfic i aparador

El tràiler alternatiu utilitza cinc il·lustracions cinematogràfiques noves, una variant vertical del llac i dues capes de vegetació amb transparència. El nou catàleg utilitza un aparador il·lustrat amb les imatges dels articles del joc. Les referències i els textos de generació es recullen a `art/TRAILER-CINEMATIC.md`.

## Marcel 0.84.0

Les postures de mirar un invent i observar la Bruna s’han generat a partir del personatge existent, com a recursos WebP locals.


## Marcel 0.83.0

Les postures de salutació i telescopi són imatges generades per al joc a partir del personatge existent. Es desen en WebP local transparent.


## Espai 0.82.0

Diorama i retrat d’en Marcel generats per al joc a partir d’imatges de referència internes, convertits a WebP i integrats localment.


## Hoquei patins 0.80.0

Il·lustracions generades per al joc amb colors inspirats en el CP Manlleu, sense escut ni patrocinadors oficials. Referències consultades: [fotografia del Manlleu](https://www.elter.net/esports/50898-el-manlleu-celebra-cap-setmana-exits-amb-victories-clau-al-futbol-hoquei) i [norma de la pista, estic i patins del CSD](https://www.csd.gob.es/es/csd/instalaciones/politicas-publicas-de-ordenacion/normativa-tecnica-de-instalaciones-deportivas/normas-nide/nide-1-10). No s’hi incorporen fotografies d’aquestes fonts.


## Hoquei 0.79.0

Diorama de pista i il·lustració d’en Benet generats per al joc a partir de les referències visuals internes; recursos WebP locals.


## Botiga 0.77.0

Façana comercial moderna generada a partir de l’exterior 0.76.0; WebP local transparent.


## Botiga 0.76.0

Exterior comercial il·lustrat generat per al joc a partir de la referència de l’antiga caseta. S’emmagatzema localment com a WebP amb transparència.


## Casa de la Bruna 0.75.0

El fons il·lustrat del bosc ha estat adaptat amb generació d’imatges sobre el recurs anterior: porta rosa, fanal i flors. La casa 3D conserva el model anterior i afegeix placa, flors i material de la porta.


## Festival 0.74.0

Diorama i personatges del festival generats per al projecte i inclosos localment com a imatges WebP. Els personatges són sprites estàtics amb moviment suau de repòs.


## 0.73.0

Els sprites d’en Martí, la Martina i la bota s’han creat amb OpenAI ImageGen per a aquest projecte; els amics s’han generat prenent com a referència l’estil dels personatges del joc.


## 0.65.0

Els diorames del bosc i de les coves s’han editat amb OpenAI ImageGen a partir dels recursos previs. Les sis il·lustracions del joc de paraules també s’han creat amb OpenAI ImageGen per a aquest projecte.


## 0.64.0

Els diorames de la muntanya i el bosc de les paraules s’han editat amb OpenAI ImageGen a partir dels recursos propis de la versió 0.63.0 per obrir passos laterals.


## 0.63.0

Els tres diorames de muntanya, paraules i coves s’han generat amb OpenAI ImageGen a partir del diorama del jardí ja existent en el projecte.


## Pòsters

El joc inclou el pòster de la gira de HUNTR/X que ja estava integrat a la versió 0.38.0. L’autoria de l’art promocional correspon als seus titulars. L’origen i el fitxer de treball són els que ja constaven al projecte. La disponibilitat pública de la imatge no aporta un permís general de redistribució. L’autorització de redistribució pública d’aquest element queda pendent de confirmar. [Netflix Animation](https://www.netflixanimation.com/history)

Per als catorze temes nous, s’han creat il·lustracions pròpies amb generació d’imatge a partir de descripcions. El nom de l’obra o del club al joc identifica la referència. Les il·lustracions són versions independents amb composició pròpia i la fitxa les identifica com a inspirades en el tema. No s’ha pogut establir un permís aplicable per reempaquetar les imatges promocionals originals dins l’HTML distribuïble.

| Referència | Il·lustració incorporada |
| --- | --- |
| Super Mario Bros. | Jardins saltadors |
| Vaiana / Moana | Rumb a les illes |
| Stitch | Visitant de la lluna |
| Pokémon | Criatures de la tempesta |
| Frozen | Germanes de gebre |
| Del Revés / Inside Out | El teatre de les emocions |
| Encanto | La casa de les papallones |
| Minecraft | Muntanyes de blocs |
| Zootròpolis / Zootopia | Detectius a la ciutat |
| Bluey | Estels al parc |
| Miraculous | Herois sobre les teulades |
| Harry Potter / Hogwarts | El castell dels fanalets |
| Barça femení | Campiones sota els focus, amb dues jugadores fictícies evocant l’Aitana i l’Alexia |
| Girona FC | La grada blanc-i-vermella |

Referències de contingut i ús consultades. [Disney Movies](https://movies.disney.com/) · [Nintendo](https://www.nintendo.co.jp/networkservice_guideline/en/index.html) · [Minecraft](https://help.minecraft.net/hc/en-us/articles/4408934440589-Content-Creation-and-Broadcasting-Terms-of-Use-and-Guidelines)

Altres referències visuals. [Pokémon Press](https://press.pokemon.com/en/Pikachu-Character-Art) · [Bluey](https://www.bluey.tv/media-hub/about-bluey/) · [Miraculous](https://www.miraculousladybug.com/games/) · [Hogwarts](https://www.harrypotter.com/fact-file/locations/hogwarts) · [Barça femení](https://www.fcbarcelona.cat/ca/noticies/4452080/aicha-i-serrajordi-dues-realitats)

## Samarretes i projector

Les samarretes són interpretacions pròpies modelades a Blender. La del Barça pren com a referència les franges blaugrana 2026/27 i la del Girona, les franges vermelles i blanques amb coll i mànigues en blau. Els models tenen teixit amb relleu, costures, coll, vores i penjador. Els models porten els noms Spotify i Etihad Airways amb lletres pròpies integrades al teixit. Les insígnies FCB i GFC són dissenys brodats del joc. Les fotos oficials s’han fet servir com a referència visual. Resta pendent confirmar el permís per redistribuir els escuts oficials. [Barça Official Store](https://store.fcbarcelona.com/products/fc-barcelona-home-fullshirt-26-27-laligawinners) · [Girona FC](https://www.gironafc.cat/noticies/el-girona-fc-i-puma-presenten-la-primera-equipacio-de-la-temporada-202627) · [Botiga del Girona](https://botiga.gironafc.cat/products/samarreta-home-primera-equipacio-2026-27)

La forma amb lent superior, carcassa arrodonida i base i el moviment de la nebulosa s’inspiren en projectors comercials. El projector Astra té una carcassa de blau nit amb una constel·lació incrustada, una lent convexa amb anella metàl·lica i una base amb botons. La malla, el material, les estrelles i l’efecte de projecció són propis del joc. [BlissLights Sky Lite Evolve](https://blisslights.com/products/sky-lite-evolve)

El moble de l’expositor és un render propi de Blender amb fusta, metall i vellut. Les imatges finals són a `public/illustrat/` i els tres models GLB a `public/models/`. L’HTML de joc inclou tots aquests recursos i funciona sense consultar les fonts anteriors.

## Habitació de la Bruna

El llit de caseta, la calaixera, l’escriptori, la catifa i l’escena base de l’habitació són art original del joc creat a Blender amb `art/render_bedroom.py`. L’escena genera dos renders d’il·luminació de l’habitació buida i quatre capes transparents de mobiliari, incloses a l’HTML.

## Quadern d’en Marc

Quatre dibuixos d’aquarel·la generats per al joc i retallats d’una làmina original. Es desen a `public/illustrat/marc-quadern-*.webp`. Les xifres, la línia de terra, els trams i les graduacions del metre els dibuixa el joc a partir de les dades dels reptes.

## El rescat d’en Marc

Les dues poses noves d’en Marc s’han renderitzat amb el model del joc en Blender. Per regenerar-les, executa `blender -b -P art/render_marc.py -- /tmp/bruna-marc --scene-only`, retalla els PNG a 206 × 206 píxels des de (46, 101) i converteix-los en WebP. La branca i la canya es dibuixen al llenç i la pilota reutilitza el recurs del joc.

## 0.55.0 · Habitació moderna

`public/illustrat/bedroom-modern.webp`: imatge generada amb OpenAI a partir del fons anterior del projecte, adaptada a 1350 × 1350 per integrar-la al joc. L’original anterior es conserva com `bedroom-day.webp`. Cal verificar visualment l’alineament amb els objectes.

## 0.56.0 · Cabells de la Bruna

Model original del projecte actualitzat a `art/genera_models.py` i exportat a `public/models/bruna.glb`; les 48 imatges de `public/illustrat/bruna-*` s’han generat amb Blender a partir del mateix model.

## 0.58.0 · Rierol de la vall

Decorat de la vall re-renderitzat a partir de `art/render_regio.py`, amb un rierol sota el pont; recurs local `public/illustrat/pantalla-garden.webp`.

## 0.59.0 · Orientació del pont

La geometria pròpia del pont s’ha tornat a renderitzar amb `art/render_regio.py` i `art/garden-bridge.json`, substituint `public/illustrat/pantalla-garden.webp`.

## 0.60.0 · Samarretes a l’expositor

`public/illustrat/botigueta-hort.webp` s’ha tornat a renderitzar amb `art/render_botigueta.py`; reutilitza els models de samarreta del projecte.

## 0.61.0 · Ribes i pont de la vall

El decorat propi `public/illustrat/pantalla-garden.webp` s’ha tornat a renderitzar amb `art/render_regio.py`.

## Parc del Serpent renovat (16/11/2026)
Nou fons il·lustrat generat amb l'eina d'imatges d'OpenAI a partir de l'antic parc i del personatge Jan com a referències visuals. La botiga forma part del fons; el camí, l'entrada de la botiga i els personatges s'han recol·locat. Les figures continuen sent imatges amb moviment subtil, no animació articulada. Cal revisar la pantalla en navegador i Android físic.

## Circuit de trial renovat (16/11/2026)
Nou fons generat amb l'eina d'imatges d'OpenAI, prenent com a referències l'antic circuit, en Magí i el nou parc del Serpent. La botiga està integrada a la imatge; el recorregut i la seva entrada s'han ajustat. En Magí conserva una postura sobre la bicicleta i un moviment subtil, sense animació de pedaleig articulada. Pendent de revisió visual en navegador i Android físic.

## Pista de patinatge renovada (16/11/2026)
Fons generat amb l'eina d'imatges d'OpenAI a partir de la pista anterior, la Nerine i el circuit renovat com a referències. La botiga forma part del decorat, i el recorregut i els accessos s'han adaptat. La Nerine té una postura estàtica sobre el gel; no té animació de patinatge articulada. Cal comprovar visualment el joc i les interaccions en navegador i Android físic.

## Música incorporada (16/11/2026)
Quatre fitxers MP3 facilitats per Josep substitueixen les melodies sintetitzades de fons. La selecció predeterminada reprodueix les quatre peces consecutivament; Administració permet triar una peça o desactivar la música. La selecció antiga migra a la llista i es conserva el silenci. Els reptes musicals silencien temporalment la música. Cal provar reproducció i volum en navegador i Android físic. Els fitxers s'inclouen a l'HTML; verificar els drets abans de distribuir el joc.

## Parc del Serpent ampli · 17/11/2026
Fons nou creat amb generació d'imatges d'OpenAI a partir del decorat del Serpent existent, amb una plaça i un recorregut ampliats. Fitxer `public/illustrat/pantalla-serpent-ampli.png`.

## Propostes de renovació

Els esbossos dels sis paisatges s'han generat amb l'eina integrada de generació d'imatges a partir dels fons existents i la imatge del Serpent com a referències. Són propostes per integrar i revisar, no atribucions a tercers. Cada proposta demanava conservar el traçat original, l'entrada, la sortida i els elements temàtics, amb l'estil colorista isomètric del Serpent. El fons de la vall s'ha editat posteriorment per obtenir transparència real al voltant de l'illa.

Les propostes de botigues integrades es van generar a partir dels esbossos propis de cada paisatge amb l'eina integrada de generació d'imatges, mantenint el traçat i afegint una botiga de fusta al costat del camí. Únicament la proposta de la vall s'ha connectat a una prova temporal; les altres esperen revisió i integració.

## Prototips dels quatre paisatges (18 novembre 2026)

Els fons `pantalla-orchard-renovada.png` i `pantalla-football-renovada.png` provenen de les propostes presents a `art/esbossos-renovacio/`. Els fons `pantalla-workshop-renovada.png` i `pantalla-tower-renovada.png` són modificacions generades amb l'eina d'imatges a partir de propostes del projecte, afegint un camí de sorra fins a la botiga. Són recursos de prova i requereixen revisió artística i funcional abans d'incorporar-los a l'aventura normal.

## Il·lustració del Serpent redissenyat

`public/illustrat/pantalla-serpent-redisseny.png` s'ha generat amb l'eina d'imatges integrada. La placeta de l'Abril serveix de referència de composició i estil; el tobogan, l'estany i la botiga formen una composició nova. Una segona passada ha obert el camí cap a la vora nord-oest del terreny. El contorn caminable i les capes dels objectes s'han traçat sobre la il·lustració resultant.

## Aparadors de les quinze botigues

L’atles `public/illustrat/botigues-aparadors.png` s’ha generat amb l’eina integrada d’imatges. Cada cel·la correspon a una aventura, en l’ordre de `regionIds`. L’atles es combina amb el diorama interior i amb colors, emblemes i marcs propis des de `src/shop-themes.ts`.

> Create a single 5 column by 3 row texture atlas (exactly 15 equal-sized rectangular tiles, straight perfectly regular grid with cells edge-to-edge, no margins or gutters, in landscape 1536x1024). It will be used as interchangeable built-in themed shop display alcoves in a cozy handcrafted 3D children's adventure game. Each tile is a complete tightly composed frontal wood-recessed display vignette, colorful tactile toys, finely crafted wooden trim, warm contact shadows and detailed objects, each distinct palette, objects large and readable. No people, no words, no labels, no text, no letters or logos, no blank cells, no objects crossing the tile boundaries. IN ORDER from left to right: Row 1 (1) violet and brass lantern display, firefly lamps and a moon ornament (2) ochre wood windmills and little wooden gears and tools (3) terracotta market fruit crates, jars of honey and a woven basket (4) carrot orange and sage rabbit garden with carrot baskets, a rabbit figurine and pots (5) emerald and chalk sports shelf with football, boots and scarf. Row 2 (6) coral lilac playful brick building blocks and model towers (7) pine green mountaineering shelf with boots, a compass and a rolled rope (8) burgundy quaint bookseller with storybooks, an inkwell and carved oak (9) indigo cabinet of blue amethyst and turquoise crystals on dark stone (10) gold and coral musical festival miniature with tambourine, bunting and a little drum. Row 3 (11) royal blue and red hockey shelf with two crossed hockey sticks, puck and gloves (12) navy and violet observatory shelf with telescope, little planet globe and stars (13) ice blue and ivory winter skating shelf with white ice skates and snowflake ornaments (14) cherry and olive bike workshop with tiny red trials bike, helmet and wrench (15) jade and honey serpent park shelf with a friendly green carved snake wrapping round a tiny red slide and an emerald gem. All 15 distinct full-bleed carefully aligned tiles, precisely five columns and three rows.

## Bruna del dormitori

Les fotos aportades s'han fet servir com a referència visual per al color dels cabells, la diadema lila i la roba de la Bruna en Three.js. L'HTML no inclou les fotos. Es reutilitzen els models Bruna, Roc, Gla i cabana presents al projecte, exportats originalment amb el flux de Blender.

## Imatges del tràiler

S'han generat amb l'eina integrada d'imatges dues làmines de quatre plans a partir de l'argument i de descripcions de la Bruna, en Roc i la Gla. Els originals editables es troben a `art/trailer/dormitori.png` i `art/trailer/bosc.png`. Les fotografies personals no es distribueixen amb el joc.

> Produce one landscape 1536x1024 production contact sheet with FOUR distinct beautiful widescreen cinematic animation story frames in an EXACT 2 columns by 2 rows grid, touching at straight midlines x=50%,y=50%, zero divider, no gutters, no frames, no text. Each tile is an individual full-bleed composition, title-safe, centered key action for optional portrait crop. High end hand-painted illustrated children's adventure like a European storybook, warm natural textures, charming expressive stylized faces, richly detailed and deep focus, warm amber bedside light against midnight lilac blue, gorgeous color script, anatomically natural. Across all frames the same fictional 7-year-old girl has straight honey-blond shoulder-length hair, hazel eyes, a lilac wavy headband, and soft lavender pajamas, same bed and green-bound storybook. Top left: wide establishing shot at night, cozy cottage bedroom, child tucked in bed upright against pillow, holding open book, amber lamp and cool moonlit window, wool quilt, face unmistakably visible. Top right: over the girl's shoulder looking down at the richly illustrated open book pages, hand about to turn the page, intricate watercolor pictures of a green forest and winding river under a stone and wood footbridge. Bottom left: tender close-up of the girl asleep on the pillow in profile, closed eyes, warm bedside light and storybook still open on quilt, lamp glowing in the background. Bottom right: extreme close view of open pages forming a luminous paper-cut forest, tiny layered trees and river emerging from book, fireflies and golden dust, enchanting portal in the center, a fluid transition from the real bedroom to forest. No lettering, no speech bubbles, no titles, no borders.

> One landscape 1536x1024 production contact sheet, FOUR individual widescreen cinematic animation story frames in an EXACT 2 columns by 2 rows grid, touching at straight midlines x=50%,y=50%, no dividers, no gutters, no borders, no text, no titles. Each tile a separate full bleed composition with key action near center for cropping. Consistent high end painterly illustrated children's adventure game trailer, luminous rich woodland, handcrafted European storybook, warm layered natural lighting, earthy emerald with violet evening highlights, emotive atmosphere. Same stylized fictional 7-year-old girl in every scene: honey blond shoulder-length hair, hazel eyes, lilac wavy headband, teal coat, coral scarf and small brown backpack. Same small lovable bright orange fox with cream throat and big soft tail, and small russet squirrel with very large curled tail. Top left: sweeping magical green forest with dawn rays falling through canopy, girl seen three-quarter back centrally facing a small broken footbridge over a turquoise river, wide cinematic landscape. Top right: low close medium shot of girl crouched and making friends with the orange fox on a trail at blue hour, warm lanterns and glowing fireflies, playful expressive fox looking toward girl. Bottom left: tender reunion of orange fox and russet squirrel, both facing each other in the center at a garden beside an acorn basket, the young girl kneeling in background softly smiling, white blossoms and copper foliage. Bottom right: girl with the two tiny animals from behind on a path overlooking a tranquil lake with a tiny welcoming timber cottage with warm windows among trees on the far shore, peach light at golden hour, atmospheric composition with a little calm breathing space for game title. Original art, no lettering or graphic overlays.

> Make a tightly targeted edit to the supplied four-panel storyboard image. Preserve its precise 2x2 layout, same resolution and exact central crop boundaries. Do not change the two bottom panels at all. Do not change the girl's appearance, positions, clothing or any objects other than the specific animals requested. Top left panel: remove both animals, the orange fox and the squirrel, and paint in matching empty grasses and ferns where they sat. The girl is alone facing the old broken bridge and forest. Top right panel: remove only the squirrel on the left, replacing it with matching woodland plants and rock. Preserve the orange fox on the right with the girl, because this is the first meeting. Bottom left reunion and bottom right lakeside remain completely unchanged. No text, no borders, no additional elements.

El muntatge es reprodueix amb `art/exporta-trailer.mjs`, que compon i sintetitza la música i exporta el vídeo amb FFmpeg.

## En Joan, la Jana i la Berta al Serpent

Tres làmines noves generades a partir de descripcions de les referències familiars. Els originals amb transparència són a `art/serpent-infants/`. Cada làmina té tres posats d'un infant, retallats i alineats pels peus als PNG de `public/illustrat/serpent-*-?.png`. Les fotografies no formen part dels recursos del joc.

## Mercat, Trivial i Memory

Les il·lustracions originals del mercat, el Trivial i els vuit animals del Memory es desen com a PNG individuals. `marc-quadern-pal.png` és un retall il·lustrat nou d’en Marc agafant el pal amb les dues mans.

## Il·lustracions del Trivial

Les 27 il·lustracions originals del Trivial es van generar en tres graelles temàtiques i es van retallar en JPEG individuals. Cada pregunta indica el fitxer que li correspon. Les escenes dels mesos fan servir calendaris sense dates.

## Bruna exploradora

El model original de prova s’ha construït amb Three.js prenent com a referència les il·lustracions existents del menú i de la introducció. Els 80 WebP s’han renderitzat des d’aquest model en repòs, amb parpelleig i en vuit fases del pas, en cadascuna de les vuit direccions.

La cabellera de l’exploradora s’ha remodelat amb una malla contínua, un perfil lleugerament ondulat i colors per vèrtex que segueixen la direcció del cabell.

La variant de cabells llargs conserva la malla ondulada i amplia el perfil per darrere de les espatlles. Els fotogrames es generen amb el mateix model que es fa servir al bosc 3D.

## Paisatge del Bosc de la Llum

El sòl, el pont, el rierol, l’arc d’arrels i els fanalets són geometria original del projecte. Els arbres reutilitzen les siluetes i els materials del bosc 3D amb variacions de proporció, orientació i color. El cel nocturn, l’aigua i la il·luminació progressiva es generen amb materials de Three.js.

## Les aventures d’en Roc i la Gla

La Bruna, en Roc i la Gla reutilitzen els models GLB originals del projecte. Els roures, els terrenys estratificats, la cistella, les peces del rierol i les construccions de fusta s’han creat amb geometria original en Three.js. Els clips dels animals s’han programat sobre els nodes dels GLB originals mitjançant AnimationMixer. Les captures provenen de partides obertes al navegador.

### 30/12/2026 — Verdures pintades del Sudoku
- `public/illustrat/sudoku-{pastanaga,tomaquet,enciam,alberginia}.webp`: il·lustracions originals generades amb OpenAI ImageGen, una làmina transparent 2×2, retallada en quatre sprites RGBA de 288×288 mantenint proporcions i transparència. Estil gouache/aquarel·la botànica, per al tauler, el selector i el bancal acabat. No són fotos d’una font externa ni emojis. Es mantenen intactes els recursos de verdures de la resta del joc.

## 31/12/2026 — Vinyeta d'esbandir les mans
`logic-b-story-0-2-rinse.webp`: il·lustració original generada a partir de la vinyeta existent, amb el mateix paisatge, roba i aixeta. Les mans s'esbandeixen i l'escuma es desfà sota l'aigua, per distingir-la clarament de la vinyeta inicial de mullar les mans. Arxiu original preservat.
