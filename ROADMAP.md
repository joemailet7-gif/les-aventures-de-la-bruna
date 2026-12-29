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

# Full de ruta

## 29/12/2026 · Segon grup de tres reptes · candidat

Candidat de tres reptes addicionals (no publicat): Ordena les lletres, Memòria musical i Completa el patró. Marc del segon mockup i il·lustracions del joc, sense modificar la lògica: totes les fitxes de paraules (incloses les repetides), tres instruments reals i els dos fanalets que falten. Pista al títol, accions secundàries en opcions, botó Comprova i desament/progrés originals. Es conserven els tres pilots publicats i altres pantalles. Proves de Chromium en 320×568, 390×844 i 844×390 i sis partides resoltes al menú de Jocs. No s'ha provat un dispositiu físic.

## 29/12/2026 · Tres reptes il·lustrats · candidat

Candidat de tres pantalles (no publicat): composició del mockup de les espurnes, el mercat i el Sudoku. Marc proporcionat a la pantalla útil, il·lustracions originals, botons de peces/pesos i llavors intactes, comprovació única, pista, menú secundari i recompenses. Es mantenen les altres pantalles i l'estat de les partides. Proves de Chromium en 320×568, 390×844 i 844×390; no s'ha provat un dispositiu físic.

## 29/12/2026 · Portada compacta

Candidat preparat per validar l’estètica i el menú sense desplaçament al mòbil físic; després, publicar amb autorització.

## 29/12/2026 · Estil compartit de conte

Candidat local preparat: menús i marc comú dels minijocs, confirmació explícita, ajust de la mida de la Bruna per al viatge i retorn al portal Raconet. Pendent autorització de publicació i comprovació amb el dispositiu Android real.

## 21/12/2026 · La Clariana del Futbol

Tres trams de fusta, transport, nusos i rescat al roure. Pendent de revisar en Android físic.


## Clariana del futbol · 17/12/2026

Integrades les sis variants de l’escala i la pujada de la Gla. Pendent validar en un Android físic la comoditat de moure sis fustes i la claredat de la partida d’intercanvi.

## Clariana del futbol · 16/12/2026

Rescat i llibre implementats. Pendent revisar en Android físic la precisió del metre, les oclusions i la fluïdesa del gol.

## Ruta directa sense Sender de Mitjanit ni Clariana dels Retrobaments

Eliminades **El sender de mitjanit** i **La clariana dels retrobaments** del recorregut principal (16 pantalles). La sortida del Bosc dels Nombres enllaça directament amb la Vall dels Fanalets i la Plaça de les Parades enllaça directament amb l’Hort dels Conills, on es recupera el retrobament amb la Gla als cistells. Pendent de verificació visual en navegador i en Android físic.

## Redisseny 3D de la Nerine

Completat el redisseny 3D de la Nerine (`public/models/nerine-patinatge.glb`) i la regeneració dels seus WebP amb proporcions equilibrades respecte la Bruna i articulacions contínues. Pendent de verificació en Android físic.

## Aventures incorporades al recorregut principal

La versió 0.101.0 integra les proves aprovades del Sender de Mitjanit i del Turó dels Molins. El cartell il·lustrat del Turó indica la destinació següent, la Plaça de les Parades.

## Turó dels Molins

La prova del paisatge original conserva la missió de nou partides al recorregut del Turó. La integració a l’aventura principal queda per a després de validar la prova.

## Sender de Mitjanit

El Sender funciona com a tram d’exploració entre el bosc inicial i la Vall dels Fanalets. Les cuques guien el recorregut i el cartell de sortida obre l’entrada normal a la Vall.

## El carretó del pont i el cadenat

L’obertura del bosc incorpora la reparació visible del pont, les bafarades inicials i una deducció visual a la quarta roda del cadenat.

## Els primers capítols del llibre

El pont i la porta formen el primer capítol. La Vall conserva el seu capítol i comparteix l’animació del llibre, amb la seqüència aprovada de gir de full i revelació amb pols de llum.

## El llibre il·lustrat de la Vall

El disseny del mockup s’aplica a l’estrena i la relectura del capítol de la Vall.

## El llibre de la Vall

Primera estrena animada d’una pàgina del conte, desplegada a la Vall oficial. L’adaptació d’aquest recurs a altres zones queda pendent de validar l’experiència amb la Bruna.

## Espurnes seguides · 02/12/2026

Pendent de contrastar l’arrossegament i la llegibilitat en un Android físic.

## La Vall dels Fanalets · Aventura 2.5D

La Vall oficial estrena la missió de tres etapes i la primera pàgina del llibre. El tauler de missions queda pendent de l’avaluació de la primera aventura abans d’aplicar l’estructura a altres pantalles.

Validar a la Vall les màscares dels estanys, la brisa, els efectes de llum i el cost de cada grup en dispositius reals. El motor ambiental admet una definició pròpia per pantalla.


## Ordre de pantalles i introducció panoràmica · 0.100.7

S’ha recuperat l’accés per provar cada pantalla publicada, inclosos el Sender de Mitjanit i la Clariana dels Retrobaments.


## Introducció curta i pedres màgiques · 0.100.6

S’han retirat d’Administració les dreceres de proves antigues. La introducció i l’encesa de les pedres s’han actualitzat.


## En Roc i la Gla definitius · 0.100.3

S’ha tancat la comparació de variants d’en Roc i la Gla amb l’elecció d’en Roc 2 i la Gla 3.

## Dues variants de la Gla · 0.100.2

- S’han incorporat les dues variants de la Gla al selector de personatges i al retrobament. Es manté l’accés al model actual mentre es comparen les variants.

## En Roc quan s’atura · 0.100.1

- Afegits gestos d’espera d’en Roc en 3D i en mode il·lustrat.

## Variants de la Bruna i en Roc · 0.100.0

- Integrats els models alternatius de la Bruna i d’en Roc amb els seus selectors independents.

## L’alçada i el cabell de la Nerine · 0.99.8

- Ajustada l’alçada i recuperat el ros de la Nerine.

## La Nerine amb més nitidesa · 0.99.7

- La Nerine conserva la mida i la coreografia. S’han millorat el color dels cabells i la nitidesa a la pista.

## La Nerine més visible · 0.99.6

- S’ha millorat la visibilitat de la Nerine durant la coreografia.

## La Nerine sobre rodes · 0.99.5

- La Nerine ja patina sobre rodes. La fase de patinatge conserva els sis reptes i les recompenses, amb els textos adaptats.

## Les maniobres d’en Magí · 0.99.4

- El circuit de trial alterna pedaleig, cavallet, bots i equilibri en un mateix recorregut.

## En Magí al circuit de trial · 0.99.3

- Fet: integrar el nou model d’en Magí i donar moviment a la bicicleta i al ciclista al circuit il·lustrat.

## La Bruna exploradora i el pergamí · 0.99.2

- Fet: consolidar la Bruna exploradora i mantenir el pergamí a les mans quan s’obre el mapa.

## El pont i el viatge pel mapa · 0.99.1

- Fet: dibuix del repte del pont adaptat a l’enunciat, gest de lectura a les dues aparences de la Bruna i viatge automàtic pels cartells.
- Fet: retoc local de l’Hort dels Conills i retirada de la Gla del camí de l’hort.

## Les pedres del Trivial i el camí lliure · 0.99.0

Les arribades pel mapa tenen una fosa gradual. A l’hort dels conills, el camí queda lliure i les tres pedres mantenen els reptes. El taller de pocions i les paraules aprofiten millor l’espai a la pantalla.

## Retocs del Sender, el mapa i les botigues · 0.98.0

El Sender ja accepta tocs directes als senyals i a la pedra activa en totes dues versions. La presentació de les paraules s’ha unificat i cinc botigues s’han integrat als paisatges.

## Mapa obert i revisita de la porta · 0.97.0

El mapa queda obert a totes les destinacions publicades durant la revisió. Quan es decideixi l’ordre definitiu, es podrà tornar a limitar l’accés sense refer les partides.

## Proves del sender nocturn · 0.96.0

El Sender de Mitjanit comparteix la progressió de dues proves per pedra. En acabar, el cartell final obre la Vall i l’alba.

## Del bosc nocturn a la Vall · 0.95.0

La porta dona pas al Sender de Mitjanit, la segona pantalla de la història. La Vall dels Fanalets és la tercera i hi arriba l’alba.

## Primera pantalla · 0.94.1

L’ordre és roca i proves del pont, construcció, conversa de dia amb en Roc, capvespre, cartell, candau i Vall dels Fanalets.

## Inici de l’aventura · 0.94.0

La versió de la porta del bosc és l’arrencada de les partides noves. Les dues proves de la porta s’identifiquen amb pedres numerades i cuques de llum.

## Entrada a la Vall · 0.93.0

La Bruna es dirigeix al primer fanal després de creuar la porta i l’encén amb una metxa. Els altres fanals acompanyen l’activació de les dues primeres pedres.

## Capvespre a la porta · 0.92.1

La seqüència inicial separa el pont, la conversa amb en Roc i l’arribada a la porta.

## Primera pantalla i accés als reptes · 0.92.0

El pont, el cartell i el candau formen la primera pantalla. La porta obre el pas a la Vall. Cada partida es pot saltar per continuar l’aventura.

## Mapa il·lustrat i desplaçable · 0.91.2

Les parades ocupen trams d’alçada regular de 76 píxels i el mapa se centra a la posició de la Bruna. La ruta manté l’ordre de la història, incorpora les pantalles noves segons aquest ordre i comparteix el dibuix entre consulta, confirmació i viatge.

## Decorat i gestos de la muntanya · 0.90.1

La muntanya incorpora el mur d’escalada amb corda, la façana il·lustrada de la botiga i el cel comú del joc. Les activitats dels excursionistes segueixen les tres parades del recorregut.

## Excursionistes animats · 0.90.0

En Martí i la Martina tenen un esquelet 2D, gestos propis i un visor d’animacions. En Marcel és un bon candidat per reutilitzar l’espera, la mirada i la salutació. En Marc pot conservar la seqüència pròpia per xutar la pilota i adoptar les articulacions per als gestos tranquils.

## Cuques de llum · 0.89.1

Les cuques passen a guiar la Bruna entre les pedres en grups de dotze. El vol dura el doble que a la primera versió de les cuques. Els estils de marques a terra queden arxivats a la versió 0.88.0.

## Pedres màgiques i arribada del matí · 0.88.0

- Incorporades tres pedres per aventura regional, guies progressives i quatre estils que es poden comparar des d’Opcions.
- Conservats els recorreguts, les escenes del primer bosc i els reptes de les aventures.
- Pendent de la tria de la Bruna després de provar els quatre estils. Pendent la comprovació en un Android físic.

## Joguines i controls directes · 0.87.0

La col·lecció arriba a 90 productes repartits entre les quinze botigues. Tots tenen representació il·lustrada i es poden col·locar a l’habitació. S’han revisat els controls de tres jocs manipulables.


## Catàleg il·lustrat · 0.86.1

S’han renovat 34 articles de la col·lecció, el catàleg de fusta i els controls dels vuit jocs del camí. La revisió en dispositiu físic continua pendent.


## Jocs del camí · 0.86.0

Els vuit jocs opcionals s’integren amb tres nivells, partides variables i seguiment local. La següent passada és provar-los en un Android físic i observar on calen pistes més curtes o representacions més clares amb jugadores de cicle inicial.


## Quinze botigues temàtiques

Implementats els cinquanta articles addicionals, les fitxes amb navegació tàctil, els aparadors i el sistema de variants de mobiliari. Pendent fer una passada de rendiment i profunditat en Android físic.


El final del Bosc dels Nombres enllaça el cartell i el portal amb un tram a peu i un primer pla del candau. Els escenaris ombrívols de la Vall dels Fanalets en endavant conserven llum difuminada al costat d’entrada.

El repte de la porta fa servir quatre rodes de símbols que reaccionen a cada encert. La pantalla completa és a la mateixa fila que els controls d’exploració.

S’ha retocat el capvespre i la llum del fanalet de mà. Els fanals de prova il·lustrats s’han revisat sobre els quinze paisatges i els fanals encesos mostren una flama.

## El camí de la caseta del llac

Revisar el repte de brúixola amb joc tàctil real i ajustar la durada segons les partides. La ruta principal conserva les aventures entre la porta, la clariana i la caseta.

## Fanalet i controls

Revisar la seqüència de la nit al pont, el nou repte, les ones de llum i la pantalla completa en un Android físic.

## Metre, història, fanalets, bàscula i ampolles

Comprovar en un dispositiu Android físic l’arrossegament de les frases, el dial del metre i els taulers petits amb sis ampolles.

## Cinc reptes renovats

Provar els cinc reptes renovats en un Android físic, especialment l’arrossegament de peces, els botons de rotació i el so de la Cova dels Sons.

## Jocs en una sola vista

Comprovar en un dispositiu tàctil físic els taulers compactes del jardí, el rellotge, el tren, el Trivial i el Memory.

## Moneder i sèries a la recreativa

Comprovar en un Android físic la moneda que entra a la ranura i el premi que passa al moneder.

## Menú del bosc i màquina recreativa

Comprovar els cartells del menú i els controls de la recreativa en un mòbil físic.

## Catàleg de fusta

Provar el catàleg adaptat del mockup en un dispositiu tàctil físic.

## Tràiler cinematogràfic i aparador

Recollir feedback de la comparació dels dos tràilers a Administració abans de canviar la introducció de les partides.

## Paisatges integrats i botigueta

Revisar en dispositiu tàctil el catàleg i l’entrada a les botigues dels paisatges ja integrats.

## Taller de torres, bàscula i brúixola

Provar en un Android físic l’arrossegament de la torre i la lectura de les parades de la brúixola amb tacte real.

## Verificació del Serpent

Queda pendent provar els gestos i l’horitzó del Serpent en un mòbil físic amb l’HTML autocontingut.

## Jocs per aventura

Revisar jugant totes les aventures i les seves recreatives, especialment en mòbil. La vall, la recreativa de la vall i una prova del metre s'han comprovat al navegador. L'hort conserva el berenar de la Gla com a missió addicional amb els cistells; cal decidir-ne l'adaptació abans d'afirmar que tota l'experiència de l'hort és exclusivament sudoku.

## Seguiment 0.84.0

En Marcel té cinc postures, reacció de proximitat i transicions suaus. Pendent provar visualment l’alineament de les imatges i el tacte en navegador i Android; també falta animació contínua de caminar i construcció física del coet.


## Seguiment 0.83.0

En Marcel té tres postures i reacció a la proximitat. Pendent animació contínua entre postures, desplaçament caminant entre estacions, construcció física del coet i prova visual i tàctil a Android.


## Seguiment 0.82.0

Primera aventura espacial d’en Marcel amb telescopi, coet i codi de llançament. Pendent una construcció física del coet, animacions, més varietat i proves visuals i tàctils a Android. Continuen pendents les aventures de la Jana, Berta i Jan, la cosina patinadora i el nen del trial.


## Seguiment 0.81.0

Primera activitat tàctil de cons a la pista: dues peces per completar un patró. Pendents manipulació física en l’escenari, joc d’hoquei, animacions, més varietat i verificació visual i tàctil en Android. Les altres aventures continuen pendents.


## Seguiment 0.80.0

Ajust visual d’en Benet i la pista a l’hoquei patins i als colors del CP Manlleu. Pendent verificar gràfics i tacte en navegador i Android; falta una mecànica física de patinar i de joc amb l’estic.


## Seguiment 0.79.0

Primera aventura d’en Benet: una ventada ha desordenat els cons i la Bruna ajuda a preparar el circuit. Pendent fer manipulables els cons i l’hoquei, animacions i comprovació real en navegador i Android. Continuen pendents les aventures de la Jana, Berta i Jan, en Marcel, la cosina patinadora i el nen del trial.


## Seguiment 0.78.0 i noves aventures

L’Abril i l’Aina comparteixen la torre. Pendents: més interaccions físiques entre les dues i proves visuals i tàctils. Noves idees a dissenyar, encara no implementades:

- Jana, Berta i Jan: preparar una cercavila o una construcció cooperativa (activitat i ubicació per decidir).
- Benet (9 anys): aventura d’hoquei; preparar un circuit amb peces o senyals canviats abans d’un partit, sense pilota perduda.
- Marcel (cosí de 7 anys): reparar i programar una petita nau o observatori amb constel·lacions i invents.
- Cosina de 9 anys, nom pendent de confirmar («Narina»): patinatge; crear una coreografia amb un recorregut de figures i ritmes.
- Nen de 6 anys, nom pendent de confirmar («magia»): trial amb bicicleta; preparar un circuit segur amb obstacles i equilibris.

Les direccions d’entrada i sortida han d’encaixar entre pantalles consecutives i variar de zona a zona.


## Seguiment 0.77.0

Façana moderna compartida, una mica més gran i desplaçada per separar-la del cartell de sortida. Pendent comprovar visualment les proporcions, l’entorn i el tacte a totes les zones i en Android físic; articles diferents per botiga encara per decidir.


## Seguiment 0.76.0

Nou exterior de botiga compartit per totes les zones; pendents comprovació visual i tàctil en navegador i Android físic, i assortiment propi per a cada botiga quan es decideixi.


## Seguiment 0.75.0

Casa diferenciada i accés tàctil corregit; pendent verificar-ne la presentació i l’entrada en navegadors i Android físic. En mapes futurs, les entrades han de correspondre a la sortida anterior (dalt/baix, esquerra/dreta), variant-ne les direccions.


## Seguiment 0.74.0

Primera història compartida del festival: els sis amics ajuden a preparar una exhibició. Pendents aventures pròpies més extenses per als germans petits, animacions i interaccions físiques de gimnàstica, més variants dels reptes i validació visual i tàctil real.


## Seguiment 0.73.0

Primera aventura de la muntanya amb dos amics visibles, introducció, bota, tres etapes i desenllaç. Pendents animacions completes de caminar i interaccions físiques amb la bota i la corda, ampliació de la història i comprovació visual i tàctil.


## Seguiment 0.72.0

Cinc melodies instrumentals sintetitzades amb selecció a Administració i una opció sense música. Cal escoltar-les en navegadors i Android físic, verificar-ne l’equilibri amb els efectes i valorar arranjaments enregistrats més elaborats.


## Seguiment 0.71.0

Primer repartiment manipulable a les coves, amb sis, vuit o deu cuques segons la variant de la partida. Pendent ampliar varietat i històries, validació visual al navegador i prova tàctil en Android.


## Seguiment 0.70.0

Dos reptes manipulables de patrons del jardí i sèries creixents i decreixents a la recreativa. Pendent ampliar el banc i els tipus d’activitat, les aventures i una comprovació de tacte en Android.


## Seguiment 0.69.0

Tres variants de laberint amb pista d’un pas i pistes del mercat graduades. Pendent afegir més tipus d’activitat, recorreguts repetibles, música, històries i una comprovació de tacte en un dispositiu físic.


## Seguiment 0.68.0

Primera activitat musical de quatre sons, amb cinc patrons i ajuda visual. El botó de prova directa obre la música de les coves. Les recreatives de paraules disposen de 18 paraules. Pendents més activitats musicals i modes, més preguntes i varietat, validació en navegador i Android, i les aventures i escenaris restants.


## Seguiment 0.67.0

La majoria dels reptes de paraules tornen a treballar lletres, segons la preferència de la família. Es manté un repte de síl·labes; resten pendents més paraules i varietat gradual.


## Seguiment 0.66.0

Primera tanda del pla educatiu: lletres, síl·labes i frases; un repte de diners que falten i un de canvi; un laberint de caselles. Pendents: més varietat i variants, seqüenciació per nivell, pistes graduades, música, aventures integrades i proves reals en navegadors i Android.


## Seguiment de la versió 0.65.0

Les connexions muntanya → bosc → coves són laterals. Cal ampliar l’orientació variada a les pantalles restants i revisar la dificultat de les preguntes. El primer joc de lletres té sis paraules il·lustrades; cal provar les interaccions tàctils en Android i ampliar el contingut i la varietat.


## Seguiment de la versió 0.64.0

Primer canvi de direcció entre la muntanya i el bosc de les paraules. Cal ampliar les connexions variades a altres escenes i redissenyar els reptes de la resta de zones. Continuen pendents els personatges i la història interactiva de l’excursió. Cal validar-ho amb navegador i en Android físic.


## Seguiment de la versió 0.63.0

La muntanya, el bosc de les paraules i les coves tenen una primera versió jugable, amb sis activitats i recreatives pròpies. Pendents: personatges i narrativa interactiva d’en Martí i la Martina, proves d’orientació, trames d’Aina, Leo, Clàudia, Àlex, Jana i Berta, i coves amb motxilla, cuques, il·luminació dinàmica, túnels i sala secreta. Cal ampliar i variar els reptes i provar tot el recorregut en un Android físic.


El [document mestre](ESPECIFICACIO.md) recull la revisió de producte sobre la versió funcional 0.25.0.

| Fase | Estat i lliuraments verificables |
| --- | --- |
| A · Consolidació | Set pantalles jugables. Partides, desbloquejos, XP i monedes locals. La 0.26 incorpora salts de prova aïllats. La 0.27 fixa els cartells i les banderetes al terreny. Queda la validació en un dispositiu tàctil físic. |
| B · Introducció i mascotes | La Bruna comença sola. Reparar el pont obre el jardí i el cofre de l’altra riba és opcional. En Roc i la Gla s’afegeixen en moments diferents i el seguiment es desa. Queden pendents la ubicació definitiva de la recompensa especial i el poliment d’animacions, reaccions i col·lisions. |
| C · Aventures | En Marc i l’Abril ja són jugables amb l’aspecte i les proporcions revisats. Lliuraments pendents: muntanya d’en Martí i la Martina, berenar de l’Aina, festival d’en Leo i la Clàudia, circuit de l’Àlex i cintes de la Jana i la Berta. |
| D · Educació | L’hort renovat i els dos sudokus són jugables. El mercat permet pagaments exactes amb monedes del repte. Queden euros i cèntims amb canvi i pressupost, el Bosc de les Paraules Perdudes, l’adaptació més enllà del pont i la revisió de les recompenses per errors. El catàleg adult és consultable. Queden cerca, filtres, explicacions, repeticions, dificultat, edició i importació/exportació amb validació. |
| E · Casa i botigues | Compra i previsualització a la botigueta de l’hort, saldo virtual, inventari, casa isomètrica al bosc i col·locació d’articles amb desament. Pendent estendre els catàlegs diferenciats a les altres zones. |
| F · Casa interactiva | Afegir finestra màgica, llit o tenda, prestatge de records, racó de mascotes, catifa del mapa, llum de dia i nit, projector d’estrelles interactiu i llit elevat amb escales i tobogan jugable. |
| G · Les Coves del Llúm | Dissenyar la motxilla i les cuques que acompanyen la Bruna, il·luminació dinàmica, cristalls, pistes, túnels i sala secreta. Validar orientació i rendiment en mòbil. |

## Ampliació de requisits · Segell, recreatives i aventura d’en Marc

Aquesta ampliació complementa el document mestre. Conserva les aventures i els personatges, les mascotes, la casa personalitzable, les botigues, el catàleg educatiu i les pantalles futures. La base d’avaluació és la versió 0.28.0.

| Àmbit | Implementat a la 0.28.0 | Pendent |
| --- | --- | --- |
| Validació | El segell «Ja ho tinc!» és als dos bancals del sudoku i als sis reptes dels cistells de la Gla, amb pista, reintent i pas separat. | Validar el tacte en dispositius físics. El desplegament a les aventures existents consta a la v0.31.0. |
| Botiguetes i recreatives | La caseta mostra el saldo i permet tornar al camí. L’hort té dos sudokus opcionals amb pistes i premi únic, amb patrons de caselles inicials fixos i variants. | Interior explorable, zona de compra i màquina física amb partides noves, economia i desament d’activitats extres. Les compres i la casa continuen a les fases E i F. |
| En Marc | La clariana és jugable. En Marc presenta la missió, hi ha sis reptes de mesures i seqüenciació, i el desenllaç existent mostra el rescat i els tocs de pilota. Les mesures es mostren amb un esquema simple i principalment es responen amb opcions. | Revisar la posada en escena de la pilota, crear un quadern d’il·lustracions manuals, incorporar el metre giratori i lligar les mesures al mecanisme del rescat. |

### Lliurament 1 · Segell màgic de validació

- Crear un component reutilitzable. Explorar un medalló, un segell, una pedra màgica o una peça de fusta amb una marca de validació clara, vores il·lustrades, relleu, ombra i reflexos. Provar «Ja ho tinc!» amb la marca. Es pot triar «Comprovem-ho!» o «Fet!» si s’entén millor. La icona i el text breu han d’ajudar a entendre el gest amb poca lectura.
- El segell es manté visible i discret abans de completar la resposta. Quan està preparat, fa una lluentor o un moviment suau. En prémer-lo, respon amb pressió i llum. En encertar, mostra una marca, una estrella, unes partícules o una empremta al quadern. En cas d’error, mostra una pista o una indicació amable com «Quasi! Torna-ho a mirar.». Es pot tornar a provar sense alarmes ni creus vermelles.
- Validar i continuar són accions diferents. La fletxa o el botó de continuar apareix com a acció pròpia. Una doble pulsació del segell no pot validar dues vegades ni fer avançar de pregunta o de pantalla.
- Començar amb el sudoku de l’hort, que ja té una validació explícita. Després, desplegar el component en operacions amb selecció, activitats d’arrossegar i d’ordenar, lògica, mesures, paraules i partides de recreativa. Les variants d’aspecte conserven el mateix senyal i comportament.
- **Acceptació.** Verificar els estats abans i després de respondre, l’encert, la pista i el reintent, el doble toc i el pas explícit al repte següent. El control és fàcil de tocar, es pot usar amb ratolí i teclat i queda fora de les il·lustracions i les zones de manipulació en mòbil, tauleta i ordinador.

### Lliurament 2 · Primera màquina jugable a l’hort

Disponible a la v0.32.0 amb accés tàctil al moble dins un interior renderitzat. Queda pendent validar el tacte en un dispositiu físic.

- Crear un racó explorable amb un moble recreatiu 3D a l’interior de la botigueta. La màquina té volum, pantalla emmarcada, palanca, rodeta o botons grans, ranura i decoració de verdures i conills. L’accés és per proximitat o toc. En activar-la, la càmera pot acostar-s’hi, la pantalla s’il·lumina i sona un efecte suau.
- El flux és entrar, identificar la màquina, activar-la, confirmar si es vol jugar, veure una moneda simbòlica sortir de la butxaca o motxilla i entrar a la ranura, triar o iniciar un bancal nou, resoldre’l amb pistes i segell, veure la celebració i les monedes volant a la cartera. La moneda d’entrada no es descompta. Qualsevol canvi a aquesta regla s’ha de documentar abans d’aplicar-lo.
- Fer visibles i diferents la zona per practicar i la de compra d’objectes per a casa. El primer lliurament es pot verificar amb l’accés a l’interior, la màquina i el retorn al camí. El catàleg de compra entra quan estigui disponible el circuit de la fase E.
- Des del resultat es pot jugar un altre bancal, tornar a la botiga, consultar la cartera o continuar l’aventura. Es pot sortir sense completar una partida i tornar a practicar en visites posteriors sense repetir la missió de la Gla.
- **Acceptació.** Fer el recorregut complet al navegador, amb almenys dos taulers diferents de Sudoku de verdures de solució única. Provar l’entrada gratuïta, una pista, la finalització, la recompensa visible i desada, la sortida i el retorn a l’aventura amb el mateix progrés. Obrir, tancar, recarregar o repetir l’enviament de la mateixa partida no concedeix monedes.

### Lliurament 3 · Generació, dificultat i economia

- Compartir el flux entre màquines. Detectar el moble i la zona, obrir una família declarada per les activitats de la zona, generar o triar un repte, comprovar la solució, registrar la partida, desar-ne la recompensa i tornar a la botigueta. Cada sessió és breu. Evitar repeticions immediates, variar dades, opcions, quantitats, mesures, paraules i caselles inicials segons la família.
- Sudoku de verdures de 3 × 3 i 4 × 4, amb dificultat progressiva i pistes. Generar primer el tauler complet, retirar caselles mantenint una única solució, i comprovar cada tauler abans de presentar-lo. Conservar les regles de fila i columna i els blocs de 2 × 2 a 4 × 4.
- En matemàtiques, verificar resultat, unitat, interval i coherència de les dades. Deixar els resultats negatius i decimals per als nivells que els treballen. En llengua, usar vocabulari català revisat, amb comprovació d’accents, dígrafs, lletres repetides i solucions alternatives.
- Tres nivells interns, inicial, intermedi i avançat, amb ajust progressiu. Permetre que l’adult els seleccioni des de l’Administració quan s’hi incorpori aquesta opció. L’etiqueta del nivell és opcional a la vista infantil.
- Afegir monedes moderades a la cartera existent només en superar un repte, amb un premi una mica superior si la dificultat ho justifica. Els errors donen pistes i no descompten monedes. Registrar la partida completada i el seu premi en una sola escriptura, amb identitat pròpia i comprovació de la repetició de la mateixa solució ja premiada. Les missions principals mantenen els seus registres. No hi ha anuncis, diners reals ni límits arbitraris de pràctica. Ajustar, si cal, el saldo que es pot guanyar i els preus futurs sense tallar la pràctica.
- **Acceptació.** Comprovar lots de reptes dels tres nivells, resolució i varietat. Provar recàrregues, pulsacions repetides, abandonament i partides antigues. Verificar que es conserven saldo, missions, mascotes i progrés educatiu, així com compres, inventari i decoració quan existeixin.

### Lliurament 4 · Una recreativa per botigueta

| Zona o família | Partides de la màquina i aspecte |
| --- | --- |
| Bosc i altres zones matemàtiques | Moble de fusta per repetir mecàniques contextualitzades de longituds, sumes, restes, dos passos i repartiments segons l’aventura. |
| Jardí i zones de patrons | Fanalets i detalls lluminosos per a seqüències, patrons de colors, orientació i lògica de la zona. |
| Taller i zones de geometria | Reptes de figures, classificació i patrons basats en les manipulacions treballades a la pantalla. |
| Mercat | Caixa registradora fantàstica per a reptes amb euros segons les activitats disponibles al mercat. Els euros didàctics són independents de les monedes virtuals de premi. |
| Hort | Moble amb verdures i conills per a nous sudokus de verdures amb la mateixa identitat visual. |
| Bosc de les Paraules i altres zones de llengua | Lletres, paraules i síl·labes per formar o completar, i frases curtes per reconstruir quan la zona les treballi. Predomina la mecànica principal de l’aventura. |

- Les pantalles noves declaren les seves famílies pel contingut educatiu. Si una zona en treballa més d’una, es pot mostrar un selector breu amb les famílies de la zona. El moble conserva l’aire de recreativa clàssica en fantasia acollidora, amb decoració pròpia de cada lloc.
- **Acceptació.** Visitar cada botigueta desbloquejada i verificar l’accés, el tipus d’activitat, el desament, els premis i la sortida. Les partides corresponen sempre a una activitat pròpia de la pantalla.

### Lliurament 5 · En Marc, el quadern i el metre giratori

1. **Proposta artística i escena.** Preparar la composició del quadern i de l’instrument abans de produir l’art definitiu. Al camp, fer visible la pilota física atrapada entre les branques amb prou contrast, i en Marc al costat, assenyalant-la o mirant-la mentre explica què ha passat. Un moviment suau de càmera mostra l’arbre i torna als personatges. L’escenari mostra eines que es reconeixen després als dibuixos.
2. **Full dibuixat a mà.** La Bruna obre el quadern i es desplega paper amb textura i vores suaus, anotacions de llapis, fletxes, ombrejat i color de llapis o aquarel·la. Els traços han de semblar manuals, amb contorns irregulars i detalls expressius. Dibuixar una criatura de cos sencer amb cara, roba i sabates, una cadira amb potes, seient i respatller, l’arbre del camp amb la pilota i una o més escales amb esglaons. Quan calgui, afegir corda, eina de rescat, barra telescòpica, caixa o cinta mètrica amb el mateix estil. L’art final ha de mantenir la qualitat d’una il·lustració de conte. Emoticones, icones genèriques, formes simples i captures 3D queden fora de l’art final.
3. **Mesures visibles.** Fer que els dibuixos, les xifres grans i els trams siguin els protagonistes. Fer servir una línia de terra comuna quan ajudi a comparar, fletxes verticals, colors diferents i un buit per al tram que falta. Identificar la dimensió que es mesura, com l’altura del seient i l’altura de la pilota des del terra. Distingir l’altura corporal de l’abast de la mà.
4. **Metre giratori.** Crear un instrument circular de fusta, metall o fantasia amb divisions en centímetres, agulla, indicador d’arrossegament i finestreta amb el valor. Girar amb el dit o el ratolí, amb marques precises i un clic suau. Afegir controls de més i menys accessibles per a ajustos fins, sense exigir cap volta completa. En moure el metre, el tram dibuixat creix o decreix en temps real. El segell valida el resultat quan la jugadora ho decideix.
5. **Problemes amb variants.** Treballar el tram que falta, l’elecció d’una escala per a un ús segur, la combinació de peces, la lectura d’una escala de mesura i els problemes de dos passos. Començar amb centímetres i dades senzilles. Introduir després equivalències com 0,50 m = 50 cm. Exemple de dos passos: 120 cm d’altura de la criatura i 50 cm d’altura del seient sumen 170 cm. Fins als 220 cm d’altura de la pilota falten 50 cm. Dibuixar els dos trams i mostrar com el tram buit s’omple amb el metre. Aquesta suma representa longituds. El rescat es fa amb una eina, un mecanisme o un adult, amb els infants a terra.
6. **Desenllaç visible.** Tancar el quadern i tornar suaument al camp. La solució prepara o desplega l’eina, el mecanisme o l’ajuda adulta. Mostrar la pilota desenganxant-se i baixant. En Marc l’atrapa i acaba fent tocs, xutant o corrent amb ella, amb una celebració compartida amb la Bruna.
7. **Base reutilitzable.** Separar il·lustracions, etiquetes, fletxes, valors i solucions, instrument, pistes, validació i desenllaç. Permetre reutilitzar el format per a les rutes i les mesures de l’aventura de muntanya.

**Acceptació.** Fer la missió completa al navegador. Comprovar que la pilota es veu entre les branques, que els personatges la identifiquen i que el quadern obre i tanca amb context. Revisar que els dibuixos són recognoscibles i que es llegeixen a pantalla petita sense retalls ni superposicions. Verificar exemples, variants, pistes, unitats i ajust amb ratolí, tacte i controls de precisió, incloent-hi el canvi del tram en directe. Comprovar el rescat segur i que en Marc torna a jugar a futbol.

### Validació i dependències

El primer lliurament necessita només un minijoc actual i es pot revisar sense esperar les botigues. La primera recreativa depèn d’un interior i del desament separat de la partida extra. Les màquines següents depenen de la generació verificada de la seva família. El treball artístic d’en Marc es pot preparar de manera independent i comparteix el segell.

En cada entrega jugable, comprovar al navegador l’aspecte, els controls i el flux complet. Provar les mides de pantalla, la llegibilitat, el moviment reduït, el desament i les recompenses quan pertoqui. Registrar quines proves s’han executat i quines queden pendents, inclosa la prova en dispositiu tàctil físic si no s’ha pogut fer. Un prototip en validació s’identifica com a tal.

Els lliuraments i mapes que segueixen són històrics. Les decisions d’aquesta revisió tenen prioritat.

## 0.46.0 · Mapa als interiors

El botó de mapa és disponible a la botiga i a l’habitació. En tancar-lo, es recupera la posició de la Bruna. Pendent comprovar el recorregut complet al navegador.

## 0.45.0 · El rescat d’en Marc

La càmera s’acosta a la pilota quan en Marc l’assenyala. Després dels sis reptes, la Bruna allarga la canya des de terra, la branca es mou i la pilota cau a les mans d’en Marc. El rescat es representa a la clariana amb subtítols i un accés directe a la recompensa. El mode de moviment reduït mostra la captura amb un pla fix.

## 0.44.0 · El quadern d’en Marc

Quadern de mesures en centímetres amb quatre il·lustracions d’aquarel·la. Dos reptes incorporen un metre giratori amb ajust tàctil, ratolí, teclat i botons. El tram dibuixat canvia amb la mesura i el segell valida la resposta. Es conserven les tres parades i el desenllaç de la pilota. La revisió de la càmera exterior i l’animació del mecanisme de rescat segueixen pendents.

## 0.43.0 · Habitació buida i mobles col·locables

Interior amb fusta, parets amb motllures verdes i una finestra amb vista al bosc. L’habitació comença buida. A la botiga hi ha llit, calaixera, escriptori i catifa. Apareixen després de comprar-los i col·locar-los. La Bruna es dibuixa un 50% més gran.

## 0.42.0 · Casa de la Bruna al bosc

La caseta de l’altra riba és la casa de la Bruna. Quan el pont està reparat, la porta permet entrar a l’habitació i la sortida retorna al mateix punt del bosc. La prova d’Administració comença a l’exterior i té dos articles a l’inventari per poder practicar la col·locació.

## 0.41.0 · L’habitació explorable

Nova escena de Blender amb llum diürna i nocturna, recorregut lliure entre els mobles, accés per la porta i eines de decoració sota demanda. Administració permet provar-la amb l’Astra i els marcs ja col·locats. La finestra interactiva, la zona de mascotes i la resta de la fase F continuen al full de ruta.

## 0.40.0 · Expositor, samarretes i projector Astra

El catàleg s’integra visualment a la botiga amb un expositor renderitzat, pestanyes de fusta i preus al calaix. Les samarretes tenen el patrocinador i insígnies brodades pròpies. El projector Astra comparteix el mateix model a l’expositor i a l’habitació.

## 0.39.0 · Decoració de l’habitació

El carrusel de pòsters i la secció de samarretes permeten comprar i reutilitzar els articles. La Bruna pot penjar-los, moure’ls o retirar-los. El projector es pot col·locar en dos mobles i projecta tres efectes sobre el sostre visible i les parets. Les referències i les limitacions d’ús estan documentades a ART-ORIGEN.md.

## 0.38.0 · Càmera i pòster

La botiga es veu des de més lluny en vertical, amb més espai per caminar. El contorn groc té un halo blanc. El pòster de KPop Demon Hunters es veu emmarcat a l’aparador i es pot ampliar al catàleg.

## 0.37.0 · Catàleg interactiu i porta de sortida

El catàleg permet seleccionar i ampliar els quatre articles. L’aparador i la recreativa es perfilen sencers quan la Bruna hi és a prop. Una porta interactiva a l’esquerra torna a l’hort. Queden pendents els mobles grans del catàleg i les compres, com ara el llit, l’armari, les prestatgeries, la cadira, l’escriptori o el tobogan.

## 0.36.0 · Nou acabat de l’aparador

L’aparador incorpora una caseta de llum, un coixí brodat i materials i il·luminació renovats. Les plaques formen part del decorat i la Bruna, més gran, es dibuixa per davant.

## 0.35.0 · Aparador i recreativa

L’interior incorpora una Bruna més gran, un aparador amb decoració d’habitació i una recreativa amb més detall. Els cartells són fixos i s’activen de prop. La botigueta comparteix el joystick del joc.

## 0.34.0 · Botigueta explorable

L’interior de l’hort és un escenari a pantalla completa amb moviment, càmera de seguiment i interacció en arribar al catàleg o a la recreativa.

## 0.33.0 · Entrada i catàleg de la botigueta de l’hort

La Bruna entra amb una animació a una pantalla pròpia. Hi ha un tauler de consulta al taulell i la recreativa a la dreta. El catàleg presenta tres articles amb preus de mostra. Les compres, la casa i els interiors de les altres botiguetes continuen pendents.

## 0.32.0 · Recreativa de verdures

La botigueta de l’hort obre una recreativa gratuïta amb taulers 3 × 3 i 4 × 4, pistes i el segell. Es conserven els taulers començats i es cobra una moneda per 3 × 3 o dues per 4 × 4. Administració obre la botigueta amb progrés temporal.

## 0.31.0 · Segell a totes les aventures

El segell valida els reptes del pont i les sis aventures regionals. El resultat queda visible fins que es prem el botó de continuar. Administració permet obrir el primer repte del pont en una partida temporal.

## 0.30.0 · Segell als cistells de la Gla

Els sis repartiments incorporen el segell. En un cistell es pot deixar part de la reserva. Quan la prova demana repartir tots els aglans, el segell s’activa amb la reserva buida. Després d’un error cal moure un aglà per tornar-lo a activar. Cada encert es desa i continua amb un botó propi.

## 0.29.0 · Primer segell màgic

Els dos bancals del sudoku comparteixen el segell «Ja ho tinc!». Quan el bancal és ple, el segell s’activa. Un error marca la casella i permet revisar-la. L’encert estampa «Ben fet!» i registra el premi. Cal triar el bancal següent per continuar. Queda pendent validar-ho amb tacte físic i estendre-ho a la resta de proves.

## 0.28.0 · El pont obre la vall

Els reptes del pont obren la vall en acabar la reconstrucció. El mapa i el quadern mostren la nova etapa i el cofre es pot recollir per separat. El desament conserva el progrés posterior i la recompensa del cofre. La ubicació del premi especial es decidirà quan es defineixi el tram final.

## 0.27.0 · Cartells i banderetes al terreny

Els cartells de fusta marquen l’inici i el final de les zones. Una bandereta distingeix cada parada. A les zones regionals, la taronja marca el repte actiu, les neutres indiquen les parades futures i les verdes amb marca, les completades. Els senyals comparteixen la projecció del paisatge i es retallen als límits de la vista.

## 0.26.0 · Administració de proves

Salt directe a qualsevol de les set pantalles, des de l’inici o amb l’aventura completada. Les proves tenen un progrés temporal i separat. El catàleg es consulta dins d’Administració.

## 0.5.0 · Mercat del bosc

Tres compres amb pagament exacte i cinquè segell del quadern.

## 0.4.0 · Fanalets i molinet

Tres patrons al jardí i tres encaixos de formes al taller, amb segells i desament al quadern.

## 0.3.3 · Profunditat del bosc

Els arbres i la cabana poden tapar parcialment els personatges en el mode il·lustrat.

## 0.3.2 · Quadern de camp

Enquadernació amb doble pàgina, paper ratllat, retrats i mapa enganxat.

## 0.3.1 · Aglans arrossegables

Gest tàctil amb ressalt del destí, animació d’entrada i so.

## 0.3.0 · El quadern i la Gla

Quadern de progrés, mapa de missions i tres reptes manipulables d’aglans a l’altra riba.

## 0.2.0 · Acabat del bosc

Parpelleig i cicle de pas, variants d’arbres i sotabosc, escuma i reflexos, ombres de contacte, raigs adaptatius i animacions de recompensa. Verificar els raigs i la fluïdesa en un navegador amb WebGL 2 real.

## 0.1.1 · Càrrega del fitxer independent

Lectura directa dels models incrustats i recuperació automàtica amb el mode il·lustrat. Queda pendent provar l’obertura des de Descàrregues en un Android físic.

## 0.1 · El bosc dels nombres

Una zona explorable i una missió amb tres reptes, reconstrucció del pont, cofre i desament. Provar la versió WebGL 2 en ordinador i dispositius reals abans de donar l’acabat gràfic per tancat.

## 0.6.0 · Un mapa més enllà del bosc

El bosc, la vall dels fanalets, el turó dels molins i la plaça de les parades formen una ruta. Els tres reptes de cada regió ocupen llocs diferents del seu escenari. Els camins s’obren a mesura que es resolen i es poden tornar a recórrer.

## Següent etapa

Obrir un primer camí amb bifurcació. Afegir-hi dues aventures curtes amb accions dins del paisatge, com col·locar fustes per longitud o ordenar petjades, i donar a les regions noves recursos 3D coherents amb el bosc.

## 0.7.0 · Terreny continu

Ampliació del recorregut físic entre la vall, el turó i la plaça, amb càmera de seguiment, petites rutes laterals i posició de la Bruna al mapa. La següent ampliació pot incorporar el bosc inicial al mateix terreny.

## Campanya de 18 pantalles

Cada localització tindrà un diorama explorable amb una aventura pròpia. La Bruna fa el viatge automàtic pel mapa entre les pantalles que ha desbloquejat. Les quatre primeres són jugables a la v0.8.0. Les altres catorze són el pla de producció.

| Pantalla | Aventura | Matemàtiques |
| --- | --- | --- |
| 1. El bosc dels nombres | Reconstruir el pont amb en Roc i repartir aglans amb la Gla | Sumes, restes i repartiment |
| 2. La vall dels fanalets | Comptar les cuques i completar els fanalets | Recompte fins a 10 i sèries |
| 3. El turó dels molins | Preparar les peces del taller | Formes i girs |
| 4. La plaça de les parades | Comprar les provisions | Monedes i suma |
| 5. L’hort dels conills | Preparar les comandes i repartir la collita | Sumes, restes, agrupacions i repartiment |
| 6. La riera de les petjades | Posar pedres al pas de la riera | Ordenar números |
| 7. La clariana dels bolets | Recollir bolets per grups | Sumar fins a 20 |
| 8. El prat de les abelles | Repartir pol·len entre flors | Repartiment i igualtat |
| 9. El camí de les fustes | Triar les taules d’una passera | Mesura i longitud |
| 10. La gruta dels cristalls | Combinar cristalls per encendre la gruta | Desenes i unitats |
| 11. La cabana de les cartes | Portar el correu a cada porta | Seqüències numèriques |
| 12. La cala de les petxines | Completar mosaics amb petxines | Patrons i simetria |
| 13. L’estany de les granotes | Fer saltar les granotes cap als nenúfars | Sumar i restar amb salts |
| 14. El port de les barquetes | Carregar cada barca | Comparar quantitats |
| 15. L’estació del rellotge | Preparar les sortides del tren | Hores en punt i mitges hores |
| 16. El refugi de la neu | Preparar racions per a l’excursió | Agrupar i sumar |
| 17. El jardí de les constel·lacions | Connectar els estels | Comptar i ordenar |
| 18. La festa del poble | Preparar la festa amb els personatges | Problemes quotidians de repàs |

## 0.9.0 · Menú del joc

Menú de pausa amb desament manual, reinici amb confirmació, dreceres al mapa i al quadern, so i guia de controls.

## 0.10.0 · Inici més clar i 31 reptes

Posició inicial separada de les marques de l’escenari i ampliació de sumes, restes, recompte, sèries, formes i compres.

## 0.11.0 · La collita dels conills

Cinquena pantalla completada amb sis reptes de collita. La sisena pantalla prevista és la riera de les petjades, amb una passera per practicar l’ordre dels nombres.

## 0.12.0 · Passes, cistells, formes i cartera

Quatre posicions de pas en vuit orientacions a les pantalles il·lustrades, i una passa més marcada al bosc 3D. Els cistells de la Gla tenen vímet i nansa, amb els aglans visibles a dins. Al taller, es gira la peça tocant-la directament, amb una fletxa corba i una pista breu. Cada repte superat dona una moneda que vola cap a la cartera. Es mantenen els XP i els premis dels cofres i les missions.

## 0.13.0 · En Roc i la Gla s’afegeixen a l’aventura

En Roc s’uneix a la Bruna quan obre el cofre del pont. La Gla s’hi afegeix quan s’han completat tots els cistells. Tots dos la segueixen pels escenaris i apareixen al quadern de progrés.

## 0.14.0 · Cuques de llum, passes i cartera

Les cuques del recompte tenen ales, antenes i abdomen lluminós. El cistell de vímet és el «cistell marró». S’han corregit els fotogrames de les cames de la Bruna i els límits dels costats del pont i de l’aigua. La cartera es pot tocar per veure el saldo en piles de deu i monedes individuals.

## 0.15.0 · Monedes per intent i pistes amb les mans

Els reptes donen 3, 2, 1 o 0 monedes segons els errors. Una moneda s’esvaeix per cada error i les guanyades volen cap a la cartera una per una. Els intents es desen. El pont mostra mans amb dits ressaltats i ofereix una resolució guiada després del tercer error.

## 0.16.0 · Cartells, casetes i problemes que varien

Les pantalles tenen cartells d’inici, final i repte. Les proves dels diorames s’obren en arribar al cercle. Al bosc, els reptes d’en Roc i la Gla es presenten quan la Bruna arriba al personatge. Els tocs segueixen els revolts. Les fletxes i el joystick permeten avançar seguint la vora. Les cinc zones tenen una caseta a prop del final del recorregut. El pont té sis variants de problemes i conserva la de la partida en reprendre-la.

## 0.18.0 · El cofre, els companys i l’hort

El cofre d’en Roc és a l’entrada del pont, a la seva riba i al costat del pas. En Roc i la Gla són més petits. Els senyals d’inici i final tenen forma de tauló de fusta amb un pal. L’hort té sis problemes amb tres respostes, que treballen el pas per la desena, les restes de dos passos, l’equilibri de caixes i el repartiment.

## 0.19.0 · El pont i les primeres trobades

La Bruna comença sola. El cofre el troba després del pont i en obrir-lo es desbloqueja la vall. En Roc es presenta a la vall i l’acompanya quan acaba els fanalets. Els cistells de la Gla passen a l’hort i es poden completar després de la collita. Es mantenen les fites dels desaments anteriors.

## 0.20.0 · Cartells del bosc

Els cartells d’inici, del pont i de sortida estan ancorats al terreny. El cartell «Cap a la vall» obre el viatge després del cofre. La resta de zones conserva la seva senyalització actual.

## 0.21.0 · Dos reptes per parada

La vall, el taller, el mercat i l’hort agrupen els sis reptes de dos en dos en tres parades consecutives. El fanalet daurat assenyala la parada activa. Totes les peces del taller comencen amb una orientació diferent de la plantilla. Una moneda que es perd cau amb un gir.

## 0.22.0 · La pilota atrapada

La clariana del futbol és la sisena pantalla jugable. Es desbloqueja quan s’han completat la collita i els cistells de la Gla. En Marc presenta sis reptes de mesura, comparació, càlcul i seqüenciació en tres parades. El rescat acaba amb una animació i un segell propi al quadern. Part de les preguntes varien quan es reinicia la partida. El següent pas de la fase 1 és «La torre de blocs», amb l’Abril, la germana petita d’en Marc.

## 0.23.0 · La torre de blocs

La placeta de l’Abril és la setena pantalla jugable. S’obre després del rescat de la pilota d’en Marc. L’Abril, germana petita d’en Marc, proposa sis reptes d’amplada, patrons, mesures, repartiment i geometria en tres parades. Cada encert afegeix una peça a la torre. Acabar-la dona un segell al quadern. La fase següent prioritza el sudoku de verdures al bancal i el poliment de les mascotes.

## 0.24.0 · En Marc torna a jugar

En Marc és ros i té la mateixa alçada visible que la Bruna. Quan la pilota es recupera, va al camp i continua jugant també quan es reprèn la partida. El menú **Preguntes i respostes** recull 49 reptes, amb solucions, pistes i variants quan n’hi ha.

## 0.24.1 · L’Abril i la seva torre

L’Abril és rossa i la torre del banc es veu a la meitat d’amplada i d’alçada en totes les fases de construcció.

## 0.25.0 · Sudoku de verdures

Després de la collita, un bancal de l’hort dels conills obre dos sudokus opcionals, de 3 × 3 i 4 × 4. Tenen pistes i una única solució per variant. Cada bancal completat dona 3 monedes i 10 XP una sola vegada. Les solucions són al catàleg de preguntes. La versió inclou també l’Abril rossa i la torre del banc a mitja mida.

## Millores pendents de l’experiència de joc

- **Edició de preguntes.** Definir com modificar enunciats i respostes des del catàleg, validar les respostes i desar els canvis.

- **Variants a les altres aventures.** Estendre la variació entre partides als cistells, la vall, el taller, el mercat i l’hort.
- **Tres opcions de resposta.** A cada pregunta amb respostes per triar, oferir exactament tres opcions diferents i una sola solució correcta.
- **Botiga de les casetes.** Implementar el circuit de compra i casa de la fase E. Ajustar els preus amb el saldo real de les missions.
- **Mapa a mà.** Fer visible i fàcil d’identificar el botó del mapa a totes les pantalles, de manera que s’hi pugui entrar durant l’exploració des de qualsevol lloc.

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

- Renovació de les sis primeres regions: integrar els fons de `art/esbossos-renovacio/` només després d'ajustar recorreguts, capes, botigues i efectes; fer proves reals a cada parada i a mida mòbil.

- Ajustar les altres cinc botigues integrades als dibuixos, connectar-ne les portes amb els camins i comprovar les oclusions i les interaccions de cadascuna.

- Comprovar els efectes i els nous senyals en un mòbil físic i continuar la renovació de les cinc pantalles pendents.

- Completar la verificació de la plaça renovada i ajustar-ne el camí i el contorn de l'arbre; integrar i revisar el turó, l'hort, el futbol i la placeta.

- Revisar les capes i les col·lisions de la resta de pantalles i completar la renovació pendent del turó, l'hort, el futbol i la placeta.

## Avanç: sis paisatges en proves (18 novembre 2026)

Administració ofereix proves temporals de les sis primeres pantalles: vall, turó, plaça, hort, futbol i placeta. En aquesta iteració s'han afegit les proves del turó, l'hort, el futbol i la placeta, amb paisatges i botigues il·lustrades, alguns objectes retallats per donar profunditat, vegetació i fulles animades i ajustos dels recorreguts. La partida normal conserva els escenaris anteriors; les proves no s'han de considerar acabades.

S'han comprovat automàticament les rutes a parades, botiga i sortida. Al navegador s'ha recorregut el turó i s'ha entrat a les botigues del turó i de l'hort; també s'ha comprovat l'inici de la història del futbol i s'ha visualitzat la placeta. Queden pendents una passada completa en moviment de cada pantalla, incloent-hi mòbil, les missions i les sortides, la revisió dels contorns de tots els objectes, l'ajust de les zones caminables al dibuix i la verificació dels efectes i del moviment reduït. No es garanteix encara que tots els elements tapin correctament la Bruna.

## Història principal

La primera implementació jugable inclou l'obertura, les pistes, el retrobament i una riba 3D per arribar a la caseta. Abans de donar per tancat l'acabat cinematogràfic, cal revisar els plans i l'actuació, sobretot la postura i el contacte de les mans amb el llibre, la lectura al mòbil i la transició del llibre al bosc. Si s'afegeixen aventures principals, cal incloure-les al recorregut que precedeix la caseta.

## Prova de la Bruna exploradora

L’aspecte alternatiu és a Administració per comparar-lo amb la Bruna actual. Queda pendent revisar la sensació de moviment i l’escala en un telèfon físic.

## Migració de punts de repte a transformacions

1. Validar el pilot del Bosc de la Llum en Android físic. Revisar la llegibilitat nocturna, l’encesa, el tacte i els temps de fotograma.
2. Provar l’Hort amb tres parcel·les que es recuperin de manera visible. Mantenir el sudoku i els cistells amb les regles i el progrés actuals.
3. Aplicar el mateix contracte al taller o al mercat quan la prova de l’Hort sigui satisfactòria. Definir un canvi visible per parada i comprovar que es conservi en tornar-hi.
4. Introduir una correspondència explícita entre els índexs antics i els objectius de cada zona quan pertoqui. Conservar el guany de monedes i els punts acumulats.

## Primera migració d’una pantalla existent

La Vall dels Fanalets és la primera zona il·lustrada que aprofita la progressió per transformacions. La següent pantalla es decidirà després de revisar els tres estats d’encesa a la Vall.

## Pantalla completa

Verificar amb l’HTML descarregat en un Android físic l’entrada i sortida a Chrome, la rotació i el retorn després de canviar d’aplicació. Comprovar les zones segures en un mòbil amb retall de càmera.

## Camins de llum

Comprovar la lectura del camí a les zones més fosques en un Android físic, en vertical i en horitzontal, i l’animació de la darrera encesa en un dispositiu de gamma baixa.

## Les aventures d’en Roc i la Gla

Comprovar en un Android físic el tacte i el rendiment de les dues aventures, sobretot en pujar l’escala i travessar el pont elevat. Revisar les animacions de les potes i els gestos dels companys a les pantalles il·lustrades.


## Redisseny narratiu del Mercat · El carregament del mercat

- Missió de tres etapes integrades al mercat (`fruites`, `verdures`, `carro`) amb la mecànica real de la bàscula de dos plats ampliada amb variants progressives.
- Integració completa 2.5D (`market25D`, oclusions per profunditat, llums i partícules ambientals, animació d’en Bernat i la Nura, i carro progressiu en quatre estats).
- Pàgina nova del conte (`El carregament del mercat`) amb animació d’obertura i pista narrativa cap a l’hort per preparar el retrobament amb la Gla.
- Pendent: validar el tacte, les oclusions i el rendiment en un dispositiu Android físic.
