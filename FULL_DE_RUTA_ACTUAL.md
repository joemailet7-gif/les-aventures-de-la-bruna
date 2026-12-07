# Full de ruta consolidat · base 0.84.0

Aquest document ordena les peticions de la conversa i els documents existents. Les prioritats són orientatives; Josep decideix què desenvolupar a continuació. «Primera versió» no vol dir art ni funcionalitat acabats. Comprova sempre el codi abans de repetir feina. Els arxius històrics del projecte poden contenir plans, estats i instruccions obsoletes.

## 1. Estabilitat i comprovació de la versió actual

- Provar la versió 0.84.0 realment en un navegador, amb resolucions i tacte de mòbil, i en Android físic: obertura de l'HTML descarregat, càrrega d'imatges/so, moviment, entrada i sortida de la casa i de cada botiga, respostes, premis i persistència. Comprovar especialment el retorn a una partida anterior.
- Revisar a la pantalla d'en Marcel l'alineament i la transició de les postures, si la mirada segueix correctament la Bruna i si no hi ha salts o imatges dobles. La prova actual és lògica, no visual.
- Comprovar botiga i cartells de sortida a totes les pantalles: proporcions, separació, llums i zona tàctil. Les comprovacions geomètriques existents no garanteixen l'encaix amb el fons ni amb pantalles reals.
- Provar al mòbil el sistema d'àudio, les cinc melodies i els efectes, els volums i el silenci. Comprovar rendiment, memòria i mode alternatiu a WebGL.
- Preservar sempre el progrés, les compres i l'economia en canvis d'esquema; testar recàrrega, errors de desament i doble toc. L'actual còpia no inclou la partida real guardada al mòbil de l'usuari.

## 2. Més vida i immersió

- **En Marcel:** millorar la naturalitat dels gestos que ja hi ha. Josep demana que faci coses mentre la Bruna juga: observar al voltant, treure un objecte de la butxaca i mirar-se'l, utilitzar el telescopi i mirar la Bruna mentre camina. La 0.84 mostra algunes postures i encreuament d'imatges; no hi ha animació 3D contínua ni seguiment precís dels ulls. Millorar-ho amb moviments coherents i graduals. Si camina entre estacions, que segueixi un recorregut visual correcte i no travessi objectes.
- Donar moviment, expressions i accions creïbles a la resta de personatges i mascotes, adaptats a la seva història, sense sobrecarregar la pantalla.
- Les zones regionals actuals restringeixen la Bruna al camí i fan servir un fons il·lustrat. Josep pregunta per una experiència més semblant al bosc inicial: més espai explorable, profunditat i interacció. Opcions a valorar amb una prova localitzada: capes i col·lisions en els fons actuals o escenaris 3D reals. No prometre que eliminar la restricció ja resol la profunditat.
- Millorar l'oclusió davant/darrere d'arbres i objectes, els límits d'aigua i ponts i les transicions entre escenes. El pont de la vall ha de travessar una massa d'aigua prou gran i visualment creïble; revisar el resultat real.

## 3. Aventures i personatges

- **Marc:** la història de la pilota, les mesures, el metre i el rescat ja tenen una primera implementació. Revisar art, llegibilitat, interaccions, animacions i rescat complet. Conservar la lògica de rescat segur, amb infants a terra.
- **Abril i Aina:** ja comparteixen la torre amb blocs i diàleg inicial/final. Afegir presència i accions conjuntes més expressives, amb manipulació física si es dissenya, mantenint els sis reptes i el progrés antic.
- **Martí i Martina:** la història de muntanya, la bota de recanvi perduda i la corda ja existeixen en primera versió. Falta que caminin/actuïn de manera més natural i que la recollida i la preparació tinguin interaccions físiques i un desenllaç visible.
- **Leo i Clàudia, Aina, Àlex, Jana i Berta:** el festival existeix com a història compartida, però les històries i interaccions individuals encara són senzilles. En Leo i la Clàudia preparen una exhibició de gimnàstica; millorar coreografia, animacions i participació dels més petits. Respectar els parentius de `CONTEXT_IA.md`.
- **Jana, Berta i Jan:** una pantalla o aventura conjunta encara per idear i situar. Propostes no aprovades: preparar una cercavila o construir alguna cosa plegats. No inventar parentius d'en Jan.
- **Benet:** existeix una primera pantalla d'hoquei patins amb cons desordenats per una ventada, sis reptes i una prova de dos cons en un panell. Desenvolupar manipulació més rica, patinatge, estic, bola i una conclusió visual o petita activitat d'hoquei. No repetir una història de pilota perduda. Roba inspirada en CP Manlleu groc i vermell; verificar les referències abans d'afirmar que és oficial.
- **Marcel:** ja té una primera missió d'espai, telescopi, coet decoratiu, sis reptes i codi de símbols. Completar invents interactius, construcció/activació del coet i desenllaç visual. El coet encara no s'enlaira.
- **Cosina de 9 anys, rossa, patinatge:** nova pantalla amb història i reptes, nom transcrit «Narina» pendent de confirmar. Idea no aprovada: preparar una coreografia amb formes i ritmes.
- **Nen de 6 anys, molt ros, trial amb bicicleta:** nova pantalla amb història i reptes; nom transcrit «magia» pendent de confirmar. Idea no aprovada: circuit d'equilibri i obstacles. Confirmar el nom abans de posar-lo en textos i art.
- Ampliar el món progressivament; el pla antic plantejava unes 15–20 pantalles i múltiples llocs possibles. La llista de 18 llocs del full de ruta històric és orientativa, no una llista ja implementada ni una obligació per sobre de les peticions noves.

## 4. Educació i activitats

- Revisar tot el banc perquè hi ha preguntes massa fàcils i repetitives. Adaptar-les a una nena de 7 anys, amb varietat, progressió i pistes. Investigar currículum i activitats educatives fiables quan es dissenyin nous continguts; crear contingut propi i no copiar llibres sense permís.
- Prioritzar mecàniques manipulables i entretingudes: ordenar lletres per formar una sola paraula (per exemple, ESTRELLA), sudokus de diferents estils a l'hort, comptar monedes i pagar, laberints, patrons, música, formes, mesures, seqüències, repartiments i problemes de diversos passos. Algunes activitats sil·làbiques són benvingudes, però la majoria de llengua ha de treballar lletres.
- Ampliar variants i preguntes de cada màquina perquè corresponguin a la pantalla i es puguin repetir amb dades diferents; evitar repeticions immediates i comprovar les solucions. Millorar selector i aspecte de videojoc.
- Preservar el segell de validar i el feedback; avançar després automàticament quan correspon, sense requerir botó «següent». Mantenir l'opció d'ajuda, retrocés i reintent.
- El catàleg d'Administració existeix per consultar preguntes i solucions. En el pla històric s'esmenten cerca, filtres, nivells, edició i importació/exportació amb validació; estan pendents de revisar contra el codi abans d'implementar.

## 5. Botigues, monedes i habitació

- Les botigues comparteixen de moment els articles per decisió expressa de Josep. Més endavant, donar a cada botiga un assortiment propi. Reforçar la coherència visual del taulell, les estanteries i la recreativa; les samarretes han de ser darrere de l'aparador, no de la màquina.
- Les màquines costen una moneda fictícia per partida i poden donar-ne tres; animar visualment la moneda d'entrada i les guanyades. Evitar cobrament en duplicat en reprendre i evitar premis duplicats. Les xifres antigues de 0, 1 o 2 monedes de documents històrics no tenen prioritat sobre la petició posterior.
- Millorar el catàleg perquè sembli integrat al videojoc, amb expositors físics, previsualitzacions grans, carrusel amb fletxes i lliscament tàctil, preus, estat de compra, confirmació i sortida clara. Ja hi ha base de compres: no tornar a cobrar el mateix article accidentalment.
- Pòsters: mantenir la col·lecció existent i comprovar els drets. Temes demanats: KPop Demon Hunters, Mario, Vaiana, Stitch, Pokémon, Frozen, Del Revés, Encanto, Minecraft, Zootròpolis, Bluey, Miraculous, Hogwarts, Barça femení i Girona. Les alternatives generades no són els pòsters promocionals originals; consultar `ART-ORIGEN.md`. Sense funció de pujar fotos.
- Samarretes del Barça i Girona: hi ha models inicials; millorar la qualitat, forma, plecs, patrocinis i, si es poden utilitzar legalment i es validen, escuts oficials. Les versions actuals no s'han d'atribuir com a equipacions oficials exactes. Millorar la llum/projector perquè sembli un projector de galàxies.
- L'habitació ha de ser moderna, atractiva, prou àmplia i començar buida. L'usuària ha de comprar i col·locar objectes progressivament, moure'ls o retirar-los sense recomprar. Millorar càmera i integració física, i ampliar mobiliari de manera gradual. Idees històriques: finestra màgica, llit o tenda, prestatgeries, records, racó de mascotes, escriptori, cadira, tobogan i llit elevat. Distingir el que existeix del que falta abans de construir-ho.
- Projector: físic, col·locable i activable; enfosquiment/restauració gradual, núvols de colors i estels suaus sobre parets/sostre amb ambient suficient, modes i rendiment Android. Hi ha una primera implementació híbrida; revisar-ne qualitat, interacció, objecte i compatibilitat.
- No permetre que altres persones/personatges entrin físicament a l'interior de la botiga, segons la petició original.

## 6. Gestió del projecte i entrega

- Actualitzar `projecte/README.md`, `ROADMAP.md`, `ESTAT.md`, `DECISIONS.md`, `GUIA-TECNICA.md` i `ART-ORIGEN.md` amb l'estat real quan es canviï el projecte. Les seccions històriques han de conservar-se com a història i no fer-se passar per l'estat actual.
- Mantenir codi i recursos amb control de versions. En cada entrega: compilar, executar proves adequades, revisar visualment si l'entorn ho permet, indicar proves no fetes i generar HTML autocontingut i ZIP.
- En Administració, conservar una prova aïllada de l'última implementació i les pantalles individuals, sense modificar la partida real.
- Investigar i atribuir recursos gràfics i models de tercers; usar només recursos amb llicències adequades, desats localment quan s'integrin. No atribuir com a imatges oficials els recursos inspirats o generats. En especial, el pòster preexistent de Demon Hunters té autorització de redistribució pública pendent d'acreditar.
