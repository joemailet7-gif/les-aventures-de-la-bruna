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

# Les aventures de la Bruna

## 29/12/2026 · Segon grup de tres reptes · candidat

Candidat de tres reptes addicionals (no publicat): Ordena les lletres, Memòria musical i Completa el patró. Marc del segon mockup i il·lustracions del joc, sense modificar la lògica: totes les fitxes de paraules (incloses les repetides), tres instruments reals i els dos fanalets que falten. Pista al títol, accions secundàries en opcions, botó Comprova i desament/progrés originals. Es conserven els tres pilots publicats i altres pantalles. Proves de Chromium en 320×568, 390×844 i 844×390 i sis partides resoltes al menú de Jocs. No s'ha provat un dispositiu físic.

## 29/12/2026 · Tres reptes il·lustrats · candidat

Candidat de tres pantalles (no publicat): composició del mockup de les espurnes, el mercat i el Sudoku. Marc proporcionat a la pantalla útil, il·lustracions originals, botons de peces/pesos i llavors intactes, comprovació única, pista, menú secundari i recompenses. Es mantenen les altres pantalles i l'estat de les partides. Proves de Chromium en 320×568, 390×844 i 844×390; no s'ha provat un dispositiu físic.

## Portada compacta (29/12/2026, candidat local)

Aventura és el botó principal; Jocs, Catàleg, Habitació i Opcions són quatre fitxes més petites en dues columnes. Administració, retorn al Raconet i Sortir quan hi ha una aventura activa continuen disponibles. L’art original i les pàgines de conte es mantenen. El menú adapta l’alçada a la pantalla útil sense desplaçament en les mides comprovades, amb botons tàctils de mínim 44 px.

## Redisseny Conte il·lustrat i reptes (29/12/2026, candidat local)

Els menús fan servir pàgines de conte, paper amb motllures verdes i tot el dibuix original dels personatges. Els minijocs comparteixen marc càlid, títol, contingut i botó «Comprova la resposta»; cada tauler conserva les seves peces, instruccions i estats. Les proves incompletes no es poden validar. La Bruna que recorre el mapa és més petita (94 px) i a la botiga fa 110 px. El retorn integrat apunta a El Raconet.

## Provar l’escala d’en Marc

A Administració → Pantalles → La clariana del futbol → Reptes pendents, segueix les cuques fins al primer tram d’escala. Arrossega les fustes o toca una fusta i després el seu destí. Les peces fosques són fixes. El botó ↶ reinicia només el repte actual.

## Eliminació del Sender de Mitjanit i de la Clariana dels Retrobaments

S’han retirat de l’aventura les pantalles **El sender de mitjanit** (`night-passage`) i **La clariana dels retrobaments** (`clariana-gla` / `branques` al recorregut principal), de manera que el viatge passa directament de **El bosc dels nombres** a **La vall dels fanalets**, i de **La plaça de les parades** a **L’hort dels conills** (16 pantalles en total). El retrobament amb la Gla torna a produir-se en completar els cistells de l’Hort dels Conills, i les partides antigues desenllaçades en qualsevol de les dues pantalles migren de forma segura conservant monedes, XP i compres.

## Millora 3D i proporcions de la Nerine (patins de rodes)

La Nerine de la pista de patins de rodes s’ha redissenyat en 3D (`art/genera-nerine.mjs`, `public/models/nerine-patinatge.glb`) amb proporcions més naturals i una mida ajustada a la de la Bruna (lleugerament més alta), sense separacions a les cames ni als braços i amb un estil de conte més acurat conservant el cabell rosset amb monyo alt, el maillot vermell-a-negre amb faldilleta i els patins de quatre rodes.

## Redisseny dels botons del menú principal

Els botons del menú principal s’han renovat amb taulons arrodonits de fusta tallada, rivet daurat, reblons als extrems, sanefa botànica gravada a la dreta i medallons circulars il·lustrats amb fulles verdes (brúixola per **Aventura**, peça de trencaclosques per **Jocs**, llibre obert per **Catàleg**, llit per **Habitació**, roda dentada per **Opcions** i fletxa de retorn per **Sortir**), juntament amb el cartell d’inici i la píndola verda i daurada d’**Administració** (`src/menu-icons.ts`, `src/game-menu.ts` i `src/game-menu.css`).

## Vídeo d’introducció amb banda sonora i fosa final

El vídeo d’introducció combinat (`public/media/bruna-introduccio.mp4`, ~20,5 s) incorpora `Introduccio.mp3` com a banda sonora pròpia, prescindeix dels subtítols inferiors i mostra el títol *Les aventures de la Bruna* només a l’escena final davant del llac (`14,2–18,2 s`), acabant amb una fosa gradual a negre i una atenuació progressiva del so de 5 segons (`src/story-trailer.ts` i `src/story.css`).

## Música de fons del menú i de l’aventura

El joc incorpora música de fons en MP3 a un volum suau (20% per defecte a l’aventura i un nivell equivalent al 15% al menú principal) perquè els efectes de so se sentin amb claredat: una melodia per al menú principal (`public/media/musica-menu.mp3`, *Murmuris del bosc*) i quatre melodies que s’alternen contínuament durant l’aventura i els jocs (`public/media/musica-aventura-3.mp3`, `musica-aventura-1.mp3`, `musica-aventura-2.mp3` i `musica-aventura-4.mp3`). La música s’atura automàticament durant el vídeo d’introducció i els reptes musicals, i es pot activar, desactivar o ajustar en volum (del 0% al 100%) des d’**Opcions**, o triar per separat a **Administració → Música**.

## Menú d’inici i partides de jocs

En obrir el joc s’obre el menú principal amb dos accessos curts i destacats: **Aventura** i **Jocs**. Dins d’**Aventura** pots triar entre començar una aventura nova (reproduint el vídeo d’introducció combinat de 16 segons fins a entrar a *El bosc dels nombres*) o continuar la partida desada. L’apartat **Jocs** permet fer partides lliures a tots els tipus de jocs sense alterar el progrés de l’aventura.

## Versió 0.101.0 · El molí i el Sender

L’HTML complet incorpora el Sender de Mitjanit amb el seu horitzó en capes i les cuques guia, i el Turó dels Molins amb el taller de nou reptes, les aspes, el llibre i el cartell de les Parades. La Bruna original és la protagonista del joc complet. Administració permet obrir els trams amb una partida temporal.

## Prova del Turó · Cartell il·lustrat

`Bruna-Prova-Turo-dels-Molins-Cartell-Petit.html` obre el Turó amb el senyal del mockup reduït a l’escala del paisatge. Quan el molí gira, el cartell de fusta marca la sortida cap a les Parades i duu l’espiga del llibre al medalló.

## Prova del Turó · Peces arrossegables

`Bruna-Prova-Turo-dels-Molins-Peces-Arrossegables.html` obre directament el Turó. Arrossega les figures al tauler i toca-les per girar-les. La tercera parada comença amb un exemple que mostra com s’obre el mirall. L’última reparació engega el molí automàticament i el cartell de fusta amb l’espiga marca la sortida.

## Prova del Turó · Taller de figures

`Bruna-Prova-Turo-dels-Molins-Taller-de-Figures.html` obre directament el Turó. El taller té tres reptes d’encaix i gir, tres de construcció amb dues peces i tres de simetria. Toca una peça per triar-la. A la segona parada, toca també un punt de la quadrícula per col·locar-la. Pots girar i retirar peces. Cada tres encerts es repara una aspa.

## Prova del Turó · Aspes màgiques

`Bruna-Prova-Turo-dels-Molins-Aspes-Magiques.html` obre directament el Turó. Les tres taules són als vorals i el símbol de l’espiga marca l’extrem superior del camí. Cada reparació fa un acostament curt al molí. La peça s’encaixa amb una llum càlida i després torna l’enquadrament habitual. Amb moviment reduït, es mostra l’aspa reparada amb la càmera habitual.

## Prova del Turó amb el paisatge original

`Bruna-Prova-Turo-dels-Molins-Paisatge-Original.html` obre el Turó directament i funciona des del fitxer local. Recupera la il·lustració i l’horitzó originals, el moviment lliure pels vorals i la botiga transitable amb el seu catàleg. Les nou partides, les reparacions i el llibre reobren amb el desament de la prova anterior quan el navegador el comparteix. Es genera amb `node art/empaqueta-proves-escenes.mjs .. mill-sample`.

## Prova de càmera i acabats del Turó

`Bruna-Prova-Turo-dels-Molins-Camera-i-Acabats.html` s’obre directament al Turó sense servidor. La càmera segueix la Bruna amb la mateixa projecció de la Vall i la mida del personatge varia gradualment amb la profunditat. Les nou partides, les reparacions i el llibre mantenen el seu funcionament. Generació amb `node art/empaqueta-proves-escenes.mjs .. mill-sample`.

## Prova del Turó dels Molins amb el camí en mitja lluna

`Bruna-Prova-Turo-dels-Molins-Mitja-Lluna.html` s’obre directament al Turó sense servidor. Les tres parades recuperen «Formes i girs», amb tres partides per parada. Cada trio repara una de les aspes del molí i les cuques guien la Bruna fins al punt següent. El capítol del llibre es consulta des del botó superior després d’engegar el molí. La prova desa el repte, la peça i el gir al navegador. Generació amb `node art/empaqueta-proves-escenes.mjs .. mill-sample`.

## Prova local del final del molí

`Bruna-Prova-3-Final-dels-Molins.html` obre directament el Turó i funciona sense servidor. Després de la reparació i les bafarades, la Bruna treu el llibre. La cuca pinta la pàgina del molí i acaba a l’espiga que es pot reconèixer al cartell de sortida. El botó del llibre permet rellegir el capítol. Generació de la prova amb `node art/empaqueta-proves-escenes.mjs .. mill-sample`.

## Proves locals del Sender i del Turó

`Bruna-Prova-1-Sender-Cuques-i-Horitzo.html` actualitza el vol de les cuques i el paral·laxi del Sender. Es pot obrir directament al navegador, també sense Wi-Fi. Els cartells de sortida indiquen la destinació i permeten tornar a l’escena de prova. `node art/empaqueta-proves-escenes.mjs .. sender-sample` genera aquesta prova si el nom encara està lliure. La prova 3 amplia la prova 2 del Turó amb el final i el llibre.

## Prova separada del Turó dels Molins

Executa `npm run dev -- --port 5394` i obre `http://localhost:5394/prova-molins.html`. En un mòbil de la mateixa xarxa, obre el mateix camí `/prova-molins.html` a l’adreça de xarxa que mostra Vite. La prova recorda el pas de la reparació i el gir de la peça amb un desament propi del navegador.

## Prova separada del Sender de Mitjanit

Executa `npm run dev -- --port 5394` i obre `http://localhost:5394/prova-sender.html`. En un mòbil de la mateixa xarxa, fes servir l’adreça de xarxa que mostra Vite amb el mateix camí `/prova-sender.html`. La prova comença al Sender amb una partida temporal i permet comprovar també l’arribada a la Vall. La partida principal es continua obrint des de `index.html`.

## Les cuques del Sender de Mitjanit

Després del pont i la porta, el Sender de Mitjanit es recorre seguint tres cuques. Voletegen mentre la Bruna reposa i al final mostren els primers fanalets apagats. El carretó del primer bosc és al voral dret i té col·lisió.

## El carretó del pont i el cadenat

Toca el carretó per obrir les proves del pont. Cada prova resolta col·loca un tauló a l’escena i el pont s’obre al pas quan queda complet. Al cadenat, busca a les dues files quin símbol va a l’última roda.

## El pont i la porta

En Roc i la Bruna conversen amb bafarades d’un sol torn. Quan s’obre la porta del bosc, el llibre estrena el capítol **El pont i la porta**. La cuca arriba de fora del llibre i la pols de llum revela el dibuix. A la Vall, el full del pont gira i deixa pas a una cara diferent abans de revelar **Les llums de la vall**. Els capítols es poden rellegir des d’**Opcions → El meu llibre d’aventures**.

## El llibre il·lustrat de la Vall

El llibre obert segueix el mockup, amb coberta verda, una sola frase a la pàgina esquerra i la il·lustració de la Vall a tota la pàgina dreta. La mitja lluna del dibuix indica la sortida. L’estrena i la relectura comparteixen el mateix disseny.

## El llibre de la Vall

A la Vall 2.5D, toca la bafarada per avançar. En acabar la missió, el dibuix del llibre revela la mitja lluna que també hi ha al cartell de sortida. Pots saltar l’animació i rellegir el capítol des d’**El meu llibre d’aventures**. L’accés a la prova continua a **Administració → Vall dels Fanalets · Aventura 2.5D**.

## Espurnes seguides · 02/12/2026

A **Les espurnes màgiques**, els tres exercicis d’un mateix fanalet es fan seguits. Cada encert n’augmenta la llum. Pots tocar les espurnes o arrossegar-les entre la reserva i la safata o els cistells.

## La Vall dels Fanalets · Aventura 2.5D

La Vall 2.5D s’obre des del mapa principal. A **Administració → Vall dels Fanalets · Aventura 2.5D** també pots provar la missió en una partida temporal, visitar la Vall original o obrir l’editor.

A **Les espurnes màgiques**, calcula el nombre que falta i toca les espurnes que vols preparar. Pots tornar-les a la reserva tocant-les a la safata. Quan valides una resposta correcta, el grup vola cap al fanalet i es completa l’operació. La Vall comença en penombra. Cada encert encén un fanal i les tres etapes van revelant el revolt, el pont i el tram de la sortida. Les cuques de llum guien la Bruna entre els tres punts. En completar la missió, **Opcions → El meu llibre d’aventures** permet tornar a llegir el capítol il·lustrat.

Al repte de repartir, toca un dels dos **cistells** i després les espurnes que hi vols posar. Quan la reserva és buida, pots validar el repartiment. Toca una espurna del cistell per tornar-la a la reserva.

La versió millorada recupera les set flors que es balancegen, l’herba dels marges, les fulles que cauen i les espurnes del jardí. El control **Vegetació** agrupa les flors, l’herba i les fulles, i **Animals i partícules** inclou les espurnes ambientals.

La versió millorada incorpora aigua amb reflexos, fanals vius, fum, fulles, papallones, pol·len i clarors locals. A **Animacions ambientals · Comparació 2.5D** pots activar o desactivar cada grup abans d’obrir la prova. A l’editor, **Animacions ambientals** permet ajustar els efectes i desar-los amb la resta de l’escena. Consulta la [guia tècnica](GUIA-TECNICA.md).


## Ordre de pantalles i introducció panoràmica · 0.100.7

**Administració → General** mostra les 18 pantalles en ordre i permet obrir-les amb els reptes pendents o completades. En una partida nova, la introducció panoràmica mostra la Bruna llegint i fent el pas dins del llibre.


## Introducció curta i pedres màgiques · 0.100.6

La introducció d’uns vint segons es pot tornar a veure des d’**Opcions → Veure la introducció**. Les pedres mostren la runa i el número quan es completa el repte. Administració conserva els ajustos i l’assignació de jocs.


## En Roc i la Gla més a prop · 0.100.5

En Roc i la Gla deixen menys espai al costat de la Bruna quan s’atura. Als passos estrets també s’acosten més i mantenen espai entre ells.

## Els acompanyants caminen junts · 0.100.4

Quan la Bruna s’atura, en Roc i la Gla fan les últimes passes i es posen un a cada costat si hi ha espai.

## En Roc i la Gla definitius · 0.100.3

En Roc 2 i la Gla 3 (abans «Nova 2») són els models definitius. A Administració pots continuar obrint una partida de prova a la clariana.

## Dues variants de la Gla · 0.100.2

- A **Administració → Pantalles → Personatges → La Gla** pots triar **Versió actual**, **Nova 1** o **Nova 2**. El joc recorda la tria. Fes servir **Prova la clariana de la Gla** per veure-la en una partida temporal.

## En Roc quan s’atura · 0.100.1

- Quan s’atura, en Roc abaixa el cap per ensumar, torna a mirar l’entorn i mou la cua.

## Variants de la Bruna i en Roc · 0.100.0

- A Administració → Pantalles → Personatges pots triar la versió actual o la nova de la Bruna i d’en Roc per separat. La tria es recorda en tornar a obrir el joc.

## El ros clar de la Nerine · 0.99.9

- El model, el retrat i els fotogrames de reserva mostren els cabells de la Nerine en ros clar.

## L’alçada i el cabell de la Nerine · 0.99.8

- La Nerine és un terç més baixa a la pista i torna a dur els cabells rossos.

## La Nerine amb més nitidesa · 0.99.7

- La Nerine té els cabells castanys i es dibuixa des del model 3D a la resolució de la pantalla. Conserva una versió il·lustrada per als dispositius sense WebGL.

## La Nerine més visible · 0.99.6

- La Nerine té el doble de mida a la pista i una silueta lleugerament més ampla.

## La Nerine sobre rodes · 0.99.5

- La pista de la Nerine té paviment de color terracota pintat amb figures. La coreografia encadena lliscament, pirueta, àngel, salt i salutació.
- La pista és accessible des d’Administració → Pantalles → La pista de patins de rodes.

## Les maniobres d’en Magí · 0.99.4

- En Magí manté el cavallet un parell de segons, fa dos bots petits i s’equilibra gairebé aturat abans de reprendre la volta.

## En Magí al circuit de trial · 0.99.3

- Al circuit de trial, el nou Magí pedala, gira i fa un cavallet a la zona de pràctica. El diàleg i la recompensa també mostren el model nou.
- Es pot provar directament des d’Administració → Pantalles → El circuit de trial.

## Visor independent de personatges

Des de la carpeta del projecte, executa `node art/empaqueta-personatges.mjs` per generar l’HTML autocontingut. El visor reuneix 18 personatges i inclou els 7 GLB descarregables, amb una exportació de l’exploradora que conserva la jerarquia del model. El manifest dins de l’HTML identifica els recursos originals i les convencions que cal mantenir per integrar un redisseny.

## La Bruna exploradora i el pergamí · 0.99.2

- La Bruna exploradora és el personatge definitiu de les escenes jugables, del mapa i de les cinemàtiques 3D.
- Quan obre el mapa pel botó, manté el pergamí a les mans durant l’obertura del mapa i fins que torna al camí o inicia un viatge.

## El pont i el viatge pel mapa · 0.99.1

- La prova del pont mostra el pont del Bosc dels Nombres i dibuixa els taulons o les pomes que indica cada enunciat.
- En obrir el mapa amb el botó, la Bruna treu el pergamí de la butxaca i l’obre amb les mans. El cartell de sortida obre el mapa i la Bruna camina automàticament fins a la següent pantalla.
- L’Hort dels Conills conserva els bancals i la botiga. Els conills de la il·lustració i la Gla deixen d’aparèixer al camí.

## Les pedres del Trivial i el camí lliure · 0.99.0

El Trivial és el joc de les tres pedres del Sender de Mitjanit. Cada pedra demana dues preguntes i s’encén en acabar-les. El cartell final obre el mapa perquè puguis veure el viatge de la Bruna fins a la Vall. El Memory té deu errors de marge per cada moneda del premi.

## Retocs del Sender, el mapa i les botigues · 0.98.0

Al Sender, toca la pedra pendent, el nom del repte o un cartell. La Bruna s’hi acosta si és lluny. Al mapa, el pergamí es desplega a l’escena i cada etiqueta respon amb un resplendor daurat. El candau té dotze símbols per roda i Les paraules perdudes comparteix la presentació dels altres reptes.

## Mapa obert i revisita de la porta · 0.97.0

El mapa es pot consultar des de l’inici. Mostra els noms de les pantalles, sense miniatures, i permet visitar-les totes. Les zones pendents s’obren en una partida de prova. Al Sender de Mitjanit, toca el nom del joc perquè la Bruna vagi a la pedra. El cartell d’inici torna a la porta de fusta i el de sortida continua cap a la Vall quan les tres pedres són actives.

## El fanalet i les tres pedres del sender · 0.96.0

La Bruna recull el fanalet de mà quan s’acosta al cartell del bosc. Al Sender de Mitjanit, les cuques guien la Bruna a tres pedres numerades. Supera dos reptes a cada pedra per obrir el camí cap a la Vall i veure com s’hi fa de dia.

## El sender de mitjanit · 0.95.0

Després de la porta, la Bruna i en Roc travessen el Sender de Mitjanit amb el fanalet de mà. A la següent pantalla, la Vall dels Fanalets, la nit es converteix gradualment en dia mentre jugues.

## El pont i la porta del bosc · 0.94.1

La primera pantalla comença a la roca del pont. Completa les set proves per construir-lo, creua’l i coneix en Roc de dia. Quan tots dos s’acosten al cartell i a la porta, cau la nit. Les cuques surten de la roca i guien la Bruna cap al cartell i al candau.

## La porta del bosc com a inici · 0.94.0

Una partida nova s’obre a la mateixa escena que **Prova la porta del bosc**, amb el pont construït. Travessa’l per trobar en Roc i segueix les cuques de llum fins a la pedra 1, al cartell. Després les cuques van cap a la pedra 2, al candau.

## La pedra del pont i els fanals de la Vall · 0.93.0

Toca la pedra del pont per començar. La conversa amb en Roc passa de dia i el capvespre arriba vora la porta. Les quatre rodes del candau comencen en posicions diferents cada vegada que s’obre el repte. En arribar a la Vall, la Bruna aprofita el seu fanalet per encendre el primer fanal del camí.

## En Roc i el capvespre · 0.92.1

La Bruna travessa el pont de dia i parla amb en Roc a l’altra riba. Quan s’acosten al cartell de la porta, el cel s’enfosqueix i hi surten les estrelles. Al bosc inicial, les indicacions segueixen aquesta història.

## La porta del bosc i el botó de saltar · 0.92.0

Una partida nova comença al Bosc dels Nombres. Reconstrueix el pont, troba en Roc i completa el cartell i el candau de la porta. Quan s’obre, la Bruna recull el fanalet i entra a la Vall.

Toca **Salta la prova** per marcar la partida actual com a completada i continuar. El salt conserva els desbloquejos i les recompenses de final de zona. El repte saltat no dona el premi individual en monedes.

## Mapa il·lustrat · 0.91.2

El mapa es desplega de baix a dalt amb menys espai entre parades. La vall il·lustrada es desplaça juntament amb el camí. Llisca’l amb el dit i toca qualsevol destinació oberta per viatjar-hi. Els panys indiquen quins camins encara s’han de desbloquejar. En arribar a un senyal de sortida, la vista prèvia mostra el destí i ofereix **Torna** i **Anar-hi**. La prova és a **Administració → Prova el mapa il·lustrat**.

## La muntanya de l’excursió · 0.90.1

En Martí i la Martina es preparen amb el mapa i la corda, busquen la bota i revisen material al peu del mur d’escalada. Quan es torna al camí després de completar una parada, ja són a la següent. El diàleg els mostra concentrats en el mapa i la corda.

## En Martí i la Martina · 0.90.0

Els dos excursionistes de la muntanya respiren, parpellegen, miren el paisatge, saluden la Bruna i celebren els reptes. En Martí consulta el mapa i la brúixola i assenyala el camí. La Martina s’ajusta la motxilla, mira l’horitzó i anima a continuar. A **Administració → Prova en Martí i la Martina** es poden reproduir els set gestos de cadascú i obrir una partida de prova a la muntanya.

## Cuques de llum a les pedres · 0.89.1

Dotze cuques es concentren al voltant de la pedra pendent. Cada vol entre pedres dura 5,6 segons. Quan la Bruna supera els dos reptes de la parada, la runa queda il·luminada i les cuques volen cap a la següent pedra. **Administració → Prova les cuques de llum** obre una partida temporal a la Vall.

## Pedres màgiques · 0.88.0

Les tres parades de les quinze aventures regionals tenen pedres amb símbols gravats. Cada parella de reptes activa una pedra i dibuixa la guia cap a la següent. L’última guia porta a la sortida. La nit de la Vall dels Fanalets dona pas a la llum del matí quan s’arriba al Taller dels Invents.

El selector és a **Opcions → Estil del camí màgic**. Inclou mostres de les petjades, les pedretes, les fulles i la traça flotant. **Administració → Prova el camí de les pedres** obre una partida temporal amb el primer tram actiu.

## Joguines per a l’habitació

Hi ha una peça nova a cada botiga, entre joguines de fusta, peluixos, llums i decoració. «Joguines» agrupa les peces de joc de l’establiment. El coixí brodat, la làmpada de lli i la caseta de llum també es poden comprar i col·locar.

A «Habitació → Decora», toca la peça per posar-la i torna-la a tocar per retirar-la. La fàbrica, la capsa i la compra comparteixen aquest gest per treure fitxes, peces o productes del tauler.


## Catàleg il·lustrat i controls dels minijocs

Les botigues tenen un aparador de fusta amb cartells de categories. «Tots» mostra l’assortiment de la botiga. La fitxa amb la imatge gran, el preu i la compra s’obre quan toques un article. La garlanda de cuques, el fanalet, les catifes i la resta de la sèrie d’ornaments tenen il·lustracions noves.

Els vuit **Jocs del camí** s’obren directament al repte. «Pista» és al costat de les instruccions. «Torna als jocs», «Valida» i «Reinicia» ocupen el peu de la fitxa. Quan resols la ronda, «Un altre repte» et deixa continuar i la dificultat s’ajusta al teu progrés.


## Vuit jocs del camí

Obre **Jocs del camí** al menú principal per veure el catàleg i les zones on trobaràs cada activitat. A la zona corresponent, també pots entrar-hi des de la targeta de l’aventura. Els jocs del camí són opcionals i els fanals i les missions conserven les proves que ja tenien.

**Administració → Jocs → Prova els vuit minijocs** obre qualsevol dels vuit jocs. El seguiment, al peu del catàleg de proves, resumeix la pràctica de la partida normal. La previsualització no escriu a la partida.


## Quinze botigues i cinquanta decoracions

Al taulell de cada botiga hi ha els seus productes. Al menú principal, «Catàleg» obre el directori de les botigues que ja has desbloquejat. Toca un article per veure’l de prop, consultar-ne el preu o comprar-lo. Pots passar a l’article següent amb les fletxes o lliscant sobre la imatge. A Administració, «Prova les quinze botigues» obre una partida de prova.

A «Habitació → Decora» pots col·locar els articles comprats. Tria un llit nou i l’anterior quedarà disponible a l’inventari per tornar-lo a posar. Pots combinar mobles, llums, catifes i adorns de diferents botigues. El projector i les compres anteriors continuen disponibles.


## El camí de la caseta del llac

La Bruna coneix en Roc després del pont, desxifra el cartell i obre la porta amb el trencaclosques del candau. Després recull el fanalet i la història continua a la Vall dels Fanalets. Més endavant troba la Gla a la clariana, l’ajuda amb els aglans i fa servir la brúixola per trobar el mapa. A Administració es poden provar directament la porta del bosc i la clariana.

El cartell xifrat és al voral i la porta és al final del sender. Entre els dos reptes, la Bruna camina fins a la porta i prova d’obrir-la. L’habitació es visita des de «Habitació» al menú principal. Pots caminar tocant el terra o fent servir el joystick.

La càmera s’acosta al candau quan la Bruna el prova i quan obre la porta. A partir de la Vall dels Fanalets, la llum de l’escenari anterior es difumina des de la vora d’entrada, amb una mica més de claror al camí.

Quan cau la nit, la càmera conserva bona part del bosc a la vista. El fanalet de mà il·lumina més terreny i s’esvaeix gradualment a les vores. Els fanals de prova tenen una flama que es mou dins del vidre quan estan encesos.

Al candau, fes lliscar les quatre rodes. Cada símbol correcte brilla, sona i queda fixat. El quart obre la porta automàticament. Les rodes també es poden moure amb els botons de fletxa o amb el teclat.

## Nit al pont

El fanalet encès espera a l’altra riba. En acabar de travessar el pont, la càmera puja cap a la lluna i les estrelles, torna al camí abans de la recollida i deixa el cartell final il·luminat. Les fustes del pont comparteixen l’estètica de la resta dels reptes. A les aventures, la llum s’estén des de cada fanal cap al sector que li correspon.

## Catàleg de la botiga

El catàleg mostra tots els productes agrupats per categoria. Els botons de categoria porten a la secció corresponent. Toca un producte per obrir la fitxa amb el preu i la compra. «Tots els productes» torna al mateix punt del catàleg.

## El fanalet del Bosc dels Nombres

Després de travessar el pont reconstruït, el bosc s’enfosqueix gradualment. La Bruna recull el fanalet quan obre la porta i el final del camí queda assenyalat amb una llum càlida. La icona de pantalla completa és a la fila superior, al costat del botó de pausa.

## Fanalet, cartells i controls dels jocs

La Bruna porta un fanalet de mà que marca el centre de la seva llum. Els fanals pendents es poden localitzar per la placa numerada i una espurna ocasional. Les zones pendents es veuen més fosques i l’escenari es recupera en tres etapes. Els cartells marquen el centre del camí als dos extrems. Els fanals de les proves queden al voral. El Sudoku i les fitxes que comparteixen el seu peu mantenen «Valida» centrat.

## Metre, història, fanalets, bàscula i ampolles

Mesura la distància, Ordena la història, La festa dels fanalets, La bàscula i Les ampolles de colors tenen fitxes basades en els mockups, amb els controls i el botó de validar dins de la mateixa vista. El repte dels fanalets es troba a Administració → Jocs → Completa el patró.

## Cinc reptes renovats

Formes i girs, el Taller de torres, el Sudoku de verdures, la Brúixola aventurera i la Cova dels Sons tenen fitxes basades en els mockups. A Administració → Jocs es poden provar les dues mides de Sudoku, canviar de figura i escoltar la melodia.

## Acabats dels jocs en una sola vista

Els cinc jocs tenen controls amb relleu i un marc de pergamí. A la validació hi ha un medalló daurat amb cinta verda. El jardí incorpora pedres màgiques il·lustrades, el rellotge un pit-roig i el tren una locomotora a vapor.

## Jocs en una sola vista

A Administració → Jocs, el jardí de les pistes, el rellotge i el tren dels nombres tenen els taulers, els controls i el botó «Valida» dins d’una mateixa vista. Els tres jocs també fan servir aquest disseny a l’aventura i a la recreativa. El Trivial agrupa estacions, mesos i animals en partides de sis preguntes. El Memory proposa taulers de quatre, sis i vuit parelles.

## Moneder i sèries a la recreativa

L’entrada a un joc de la recreativa costa una moneda. En prémer «Jugar» es veu el pagament a la ranura i el descompte al moneder. Cada error de validació fa baixar el premi de tres monedes fins a zero. En resoldre el repte, el resultat mostra quantes monedes s’hi afegeixen. «Continua» obre una altra ronda gratuïta del mateix joc.

## Ranura de la recreativa

Quan prems «Jugar» a la recreativa, la moneda entra a la ranura del moble i el pilot s’encén abans d’obrir el repte. Si reprens una partida, el pilot indica que el tiquet ja està pagat.

## Menú del bosc i màquina recreativa

El menú del joc té un bosc il·lustrat i accessos a Catàleg, Habitació i Opcions. La recreativa mostra els jocs disponibles en fitxes i els obre amb «Jugar» o «Reprendre». El nom del joc encapçala el menú principal.

## Catàleg de fusta

El catàleg de les botigues segueix el mockup de l’usuari amb cartells penjats, prestatges de sis articles i una fitxa de compra en pergamí. Es pot obrir des de qualsevol botiga o des d’Administració → Prova la botigueta.

## Tràiler cinematogràfic i aparador

A **Administració → Pantalles** es poden comparar la introducció actual i el tràiler cinematogràfic de 42 segons. El tràiler és una prova temporal amb cinc il·lustracions originals, música, parallax i un enquadrament vertical propi per al llac. El catàleg nou mostra l’article sobre un aparador il·lustrat i la col·lecció en una tira navegable.

## Paisatges integrats i botigueta

La vall, el turó, la plaça, l’hort, la clariana, la placeta i el parc del Serpent carreguen el paisatge renovat tant en partida normal com a Administració. A les botigues, el catàleg permet triar articles per categoria o des de la seva graella. La recreativa mostra directament els jocs que es poden obrir des de cada botiga.

## Taller de torres, bàscula i brúixola

Les fitxes del taller de torres es poden arrossegar entre pisos i tornar a la reserva. La bàscula combina un nombre exacte de peces i introdueix cistelles de pes desconegut. A la brúixola cal visitar les parades en ordre, llegir el nord en mapes girats i planificar un recorregut amb les passes disponibles.

Al parc del Serpent, la Jana, la Berta i en Jan es passen la pilota al peu del tobogan. Es poden veure a **Administració → Prova el parc del Serpent**. Les pantalles exteriors il·lustrades tenen un horitzó amb muntanyes més visibles i dues serralades superposades.

## Un joc per aventura i recreativa progressiva

Les quinze aventures tenen una mecànica principal a les sis proves, agrupades de dues en dues en tres parades. El bosc inicial conserva els reptes del pont. La vall fa servir les cuques; el taller, les formes; el mercat, la bàscula; l'hort, el sudoku; el futbol, les mesures; la placeta, la torre de pistes; la muntanya, la brúixola; el bosc de paraules, les lletres; les coves, les ampolles; el festival, la memòria musical; l'hoquei, els cons; l'espai, el tren; el patinatge, el rellotge; el trial, l'ordre de passos; i el Serpent, el jardí de pistes.

Les màquines mostren el joc propi de cada pantalla actual o anterior desbloquejada, i conserven les claus de desament de les rondes i els tiquets. Administració ofereix proves temporals directes del rellotge, la memòria musical i la recreativa de la vall. S'han comprovat les cuques, la seva recreativa i les ampolles al navegador; falta una revisió jugant totes les pantalles i una prova en mòbil físic. A més dels sis sudokus, l'hort manté els cistells obligatoris de la Gla per compatibilitat amb el desbloqueig i les partides antigues; aquesta excepció encara no està unificada.

La memòria musical amaga la seqüència i permet tornar-la a escoltar; el rellotge mostra les dotze hores.

El joc de les ampolles permet abocar una capa sobre qualsevol color si hi ha espai. Les sis rondes augmenten progressivament de complexitat amb ampolles de tres o quatre capes i de dos a quatre colors; en rondes posteriors canvia la paleta. Les comprovacions automàtiques verifiquen que totes sis configuracions es poden resoldre.

## Prova del parc del Serpent en 3D

La prova actual del parc és híbrida: fa servir el paisatge il·lustrat del Serpent, els seus retalls de primer pla i efectes ambientals, i dibuixa sobre les capes el model animat 3D de la Bruna. El terreny i els elements de fons no són 3D; les col·lisions continuen seguint els camins de la versió il·lustrada. Si no es pot carregar el model o WebGL, s'utilitza el sprite. La prova experimental anterior en 3D complet continua disponible afegint `?serpent3d=1` a l'adreça del joc servit localment.

La zona caminable s'ha eixamplat, amb cerca de camins al voltant de l'illa central. Les flors, les fulles i els reflexos del riu tenen moviment; hi ha retalls de primer pla per a la botiga, els pals i dos arbres, a més del balancí. Cal revisar en un mòbil real l'encaix de les vores i la fluïdesa.

A **Administració → Pantalles → El parc del Serpent** es pot provar la versió híbrida en una partida temporal. La botiga i les banderes continuen sent interactives.

La prova encara és provisional: el parc il·lustrat és la versió anterior i no un render de la mateixa escena. Si s'obre aquesta alternativa perquè el 3D no està disponible, el joc ho comunica. Pendent de modelatge artístic, comparació visual i verificació dels dos modes.

El tobogan principal té ara un model editable de Blender a `art/models/serpent-tobogan.blend`, generat amb `art/serpent_tobogan.py` i exportat a `public/models/serpent-tobogan.glb`. Els arbres del parc reutilitzen la geometria i la paleta del bosc. La resta del parc, la missió amb transformació i l'alternativa il·lustrada compartida continuen pendents d'acabat.

El terreny de la prova té una vora de diorama, camins integrats i més vegetació baixa. El parc 3D encara no iguala el detall visual del bosc; especialment la botiga, el mobiliari, els personatges i la plaça necessiten una revisió artística.

La botiga té un nou model editable `art/models/serpent-botiga.blend`, generat per `art/serpent_botiga.py`, amb aparadors, teulada i jardineres. El laberint té bardisses volumètriques i els personatges reutilitzen models del joc amb moviment de repòs. Encara queda pendent crear el mode il·lustrat a partir d'aquesta escena i verificar-hi la missió; el parc encara requereix acabat visual i proves en mòbil físic.

## Versió 0.84.0

En Marcel alterna la inspecció d’un invent i l’observació amb el telescopi; saluda quan arriba la Bruna i després la mira. Els canvis de postura es difuminen. Administració obre una prova temporal.


## Versió 0.83.0

En Marcel fa moviments de repòs, mira pel telescopi i saluda quan la Bruna s’hi acosta. Administració obre una prova temporal de la seva pantalla.


## Versió 0.82.0

En Marcel protagonitza una missió espacial després de la pista d’hoquei. Sis reptes inclouen un codi de símbols tàctil; la pantalla té botiga, recreativa i prova temporal a Administració.


## Versió 0.81.0

En una prova d’hoquei la Bruna completa un patró de dos cons de colors tocant-los. El segell valida la resposta i Administració pot obrir la prova en una partida temporal.


## Versió 0.80.0

L’aventura d’en Benet representa hoquei patins i porta una equipació inspirada en el groc i vermell del Club Patí Manlleu.


## Versió 0.79.0

Nova aventura d’en Benet a la pista d’hoquei després del festival. Sis reptes sobre cons, patrons i mesures, botiga i recreativa. Administració ofereix una prova temporal.


## Versió 0.78.0

L’Aina s’uneix a l’Abril a la pantalla de la torre: totes dues apareixen a la introducció, al camí i a la celebració. El progrés i les respostes existents es conserven. Administració pot obrir una prova temporal.


## Versió 0.77.0

La botiga té una façana més moderna i discreta i és una mica més gran. S’ha separat visualment dels cartells de final de camí a totes les zones. Administració permet provar-la des de l’hort.


## Versió 0.76.0

Les botigues de les zones tenen un exterior propi de comerç, diferent de la casa de la Bruna. L’entrada i el contingut de la botiga són els mateixos. Administració permet anar a provar la botiga en una partida temporal.


## Versió 0.75.0

La casa de la Bruna es diferencia de les botigues amb porta rosada, flors i una placa. Quan la Bruna és a prop, es pot tocar la porta o l’etiqueta per entrar a l’habitació. Administració ofereix una prova temporal amb el pont reconstruït.


## Versió 0.74.0

Primer festival dels amics: nova zona amb en Leo i la Clàudia, l’Aina, l’Àlex, la Jana i la Berta; sis reptes, garlanda manipulable, botiga i recreativa. Administració permet provar la zona sense alterar la partida.


## Versió 0.73.0

En Martí i la Martina apareixen a la muntanya amb l’aventura de la bota de recanvi perduda i la corda. Administració obre l’aventura en una partida de prova.


## Versió 0.72.0

Cinc melodies instrumentals originals en bucle, sintetitzades localment. Administració permet triar la música o desactivar-la; la selecció es desa i respecta el silenci general. L’HTML no descarrega pistes externes.


## Versió 0.71.0

A les coves la Bruna pot repartir cuques entre dos fanalets tocant-les i comprovant que hi hagi la mateixa quantitat. La prova directa s’obre des d’Administració.


## Versió 0.70.0

Dos reptes de fanalets permeten completar patrons amb fitxes. La recreativa del jardí també inclou sèries numèriques decreixents. Administració obre el primer repte en una partida de prova.


## Versió 0.69.0

El laberint de les coves té tres dissenys segons la variant de partida i una pista opcional. Al mercat les pistes són progressives i un repte de la recreativa pregunta quants euros falten. Administració obre el laberint en una partida de prova.


## Versió 0.68.0

A les coves hi ha un primer repte musical: escoltar i reproduir una seqüència de cristalls, amb pista visual. Administració el pot obrir directament sense afectar la partida. La recreativa del bosc de les paraules disposa de 18 paraules per família.


## Versió 0.67.0

Al bosc de les paraules, cinc reptes són de lletres i un de síl·labes. L’estrella i el conill es formen lletra a lletra.


## Versió 0.66.0

Al bosc de les paraules hi ha lletres, síl·labes i frases. El mercat introdueix dos reptes de diners que falten i canvi; el segon repte de les coves és un laberint tàctil. Des d’Administració es poden provar les pantalles amb partides aïllades.


## Versió 0.65.0

La sortida dreta del bosc connecta amb l’entrada esquerra de les coves. El bosc té sis reptes nous de formar paraules amb fitxes, imatges i pistes; es poden tocar o arrossegar al quadern i retirar tocant les caselles. Es valida amb el segell.


## Versió 0.64.0

La muntanya ara surt a la dreta i el bosc de les paraules comença a l’esquerra. Els sis reptes de la muntanya s’han renovat; des d’Administració es poden provar sense canviar la partida.


## Versió 0.63.0

Tres zones inicials noves: muntanya, bosc de les paraules i coves de la llum. Es desbloquegen després de la torre i tenen sis reptes cadascuna, botiga i recreativa. Administració permet provar-les en una partida aïllada.


Primera versió jugable d’un videojoc matemàtic en català per a primer de primària. Al **bosc dels nombres**, els cartells de fusta indiquen l’inici, el pont i el camí cap a la vall. En una partida nova, la Bruna comença sola i reconstrueix el pont per obrir el camí cap a la vall. En Roc es presenta a la vall dels fanalets i la Gla, a l’hort dels conills.

El [document mestre](ESPECIFICACIO.md) recull el disseny del joc. El [full de ruta](ROADMAP.md) n’organitza les fases. També recull l’ampliació del [segell, les recreatives i l’aventura d’en Marc](ROADMAP.md#ampliació-de-requisits--segell-recreatives-i-aventura-den-marc).

## Jugar

Amb el fitxer independent `Les-aventures-de-la-Bruna.html`, obre’l en un navegador modern. El joc carrega els models i les tipografies del mateix fitxer. Si el visor del mòbil no executa JavaScript, obre el fitxer amb el navegador o serveix la carpeta compilada des d’un ordinador. El progrés es desa en el navegador quan l’origen permet emmagatzematge local. Per conservar-lo de forma fiable, fes servir sempre la mateixa adreça HTTP i perfil de navegador.

Per desenvolupar, cal Node.js 22.12 o superior. S’ha utilitzat Node.js 24.

```sh
npm ci
npm run dev
```

Obre l’adreça que mostra Vite. Per jugar des d’un mòbil a la mateixa xarxa, utilitza l’adreça de xarxa que mostra Vite. Per compilar i comprovar la versió de producció:

```sh
npm test
npm run build
npm run preview
```

Per tornar a crear la versió independent, executa `npm run build` i després `npm run package`.

A l’hort, la Bruna practica sumes i restes i resol problemes de collita i repartiment. Als bancals del sudoku, el segell «Ja ho tinc!» s’activa quan totes les caselles són plenes. Als cistells de la Gla, el segell comprova el repartiment quan la Bruna l’ha preparat.

Després de la collita i del berenar de la Gla, al mapa s’obre **La clariana del futbol**. En Marc hi demana ajuda per recuperar la pilota.

Després de recuperar la pilota, el mapa obre **La placeta de l’Abril**, on la Bruna construeix una torre peça a peça.

Els reptes de les regions s’agrupen en parelles. Busca el fanalet daurat a cada parada.

Quan hagis reparat el pont, creua a l’altra riba del bosc i acosta’t a **Casa de la Bruna**. Toca la porta per entrar a l’habitació. A dins, toca el terra, fes servir el joystick o mou-te amb les fletxes del teclat. En un telèfon en vertical, la càmera segueix la Bruna. Toca **Vista ampla** per veure tota l’habitació, **Decora** per editar-la o la porta per sortir.

## Controls

Segueix els cartells i acosta la Bruna als senyals de prova. Pots visitar la seva habitació des del menú principal.

Toca la cartera de la part superior per veure les monedes acumulades. Cada repte ofereix fins a tres monedes segons els intents.

- Toca o clica el terra per caminar. Les fletxes i WASD mouen la Bruna. En dispositius tàctils també hi ha un joystick.
- Guia la Bruna fins a en Roc, el cofre o el lloc marcat. Quan hi siguis a prop, toca la marca per interactuar.
- Obre el quadern des del marcador de progrés o visitant la cabana. La brúixola obre el mapa. Tria una destinació desbloquejada i la Bruna hi caminarà sola. Quan hi arribi, recuperes els controls.
- Als cistells, arrossega els aglans amb el dit o el ratolí. Pots moure’ls entre cistells o tornar-los a la reserva. També pots tocar l’aglà i triar un cistell, o tocar-lo dins del cistell per retornar-lo.
- Obre el menú amb el botó superior o amb Esc. Pots continuar jugant, desar la partida, obrir el mapa i el quadern, ajustar el so o consultar els controls. Reiniciar requereix confirmar i conserva l’ajust de so. El desament manual recupera el progrés des de l’entrada de l’escenari.
- Una resposta errònia obre una pista visual. Cada repte completat concedeix 10 XP, reconstruir el pont en concedeix 30 i el cofre conté 20 monedes.

## Codi i art

Consulta [la guia tècnica](GUIA-TECNICA.md) per localitzar els fitxers i revisar l’última modificació.

- `src/world.ts` i `src/illustrated.ts` implementen les dues vistes isomètriques. La vista principal usa Three.js amb WebGL 2 i models GLB. La vista il·lustrada usa renders de Blender i Canvas 2D quan WebGL 2 no està disponible.
- `src/land.ts`, `navigation.ts` i `movement.ts` governen el terreny, les col·lisions i el moviment que comparteixen les dues vistes.
- `src/main.ts`, `math.ts`, `progress.ts`, `audio.ts` i `ui.ts` contenen el flux de missió, les activitats, la persistència, l’àudio i la interfície.
- `art/` conserva el modelatge de Blender, l’exportació del diorama i la generació de les vistes il·lustrades. Els recursos generats estan inclosos a `public/`. L’execució ordinària només necessita Node.js.
- `ESTAT.md` recull les proves i els límits actuals. `DECISIONS.md` i `ROADMAP.md` documenten l’arquitectura, les llicències i les fases següents.

## Regenerar recursos

Models de la Bruna, en Roc, la Gla i la cabana:

```sh
blender -b -t 2 -P art/genera_models.py
```

Escena il·lustrada amb Blender 4.3 i ImageMagick:

```sh
npm exec -- rolldown art/exporta_escena.ts --platform node --file art/.exporta.mjs
node art/.exporta.mjs /tmp/bruna-art
blender -b -t 4 -P art/render_profunditat.py -- /tmp/bruna-art/bosc-primer-pla.glb public/illustrat/bosc-profunditat.png
blender -b -t 8 -P art/render_escena.py -- /tmp/bruna-art /tmp/bruna-render
for frame in /tmp/bruna-render/*.png; do
  magick "$frame" -quality 91 "public/illustrat/$(basename "$frame" .png).webp"
done
rm art/.exporta.mjs
```

Després dels cistells, troba l’entrada de la vall al bosc. A cada regió, camina fins a cadascuna de les tres parades. Quan resolguis tots els reptes d’una aventura, la pantalla següent es desbloqueja al mapa. A la vall, compta les cuques de llum i tria els fanalets que completen els patrons. Al turó, gira cada peça i toca **Ja ho tinc!**.

Un cop acabat el molinet, segueix el camí fins a la plaça de les parades. Toca les monedes per posar-les al platet o retirar-les. Quan el total coincideixi amb el preu de les provisions, toca **Ja ho tinc!**.

Els tres diorames de les pantalles es poden regenerar amb `blender -b -t 8 -P art/render_regio.py -- /tmp/bruna-diorames`. Converteix els PNG a WebP i copia’ls a `public/illustrat/` amb els noms `pantalla-garden.webp`, `pantalla-workshop.webp` i `pantalla-market.webp`.

Després de completar el mercat, obre el mapa i viatja a l’hort dels conills. Toca les pastanagues per marcar-les mentre comptes o per assignar-les a un conill quan les reparteixes. El diorama es pot regenerar afegint `orchard` al final de l’ordre de Blender i convertint el PNG a `pantalla-orchard.webp`.

Per revisar els exercicis, obre **Menú del joc → Administració → Preguntes i respostes**. Hi trobaràs els enunciats i les solucions per aventura.

Després de la collita, acosta’t al cartell **Sudoku de verdures** per obrir el bancal. Tria una verdura i col·loca-la tocant una casella. Pots consultar les solucions al catàleg.

A **Menú del joc → Administració** es pot obrir qualsevol pantalla amb **Des de l’inici** o **Completada**. Les proves es mantenen en memòria i es deixen amb **Torna a la partida de la Bruna**. Recarregar la pàgina també recupera la partida habitual. **Prova l’última millora · Botigueta de l’hort** obre la botigueta directament.

A l’hort dels conills, entra a la caseta del camí. La Bruna entra a la botigueta. Toca el terra o fes servir el joystick o les fletxes del teclat per caminar. Acosta la Bruna a l’aparador o a la recreativa i toca el cartell del moble. El contorn s’il·lumina quan hi ets a prop. Al catàleg, toca un article per veure’n la fitxa i toca la imatge per ampliar-la. Per tornar a l’hort, acosta’t a la porta de l’esquerra i toca-la. Pots triar 3 × 3 o 4 × 4 amb una moneda simbòlica. La recreativa desa els taulers començats i dona una o dues monedes a la cartera quan els completes. Els bancals del camí tenen el seu propi progrés.

Els cartells de fusta marquen l’inici i el final del camí. Toca la bandereta taronja per anar al repte actiu.


## Botiga i habitació

Acosta la Bruna a l’aparador de l’hort i toca el cartell. Obre les seccions de pòsters, samarretes i llums. Llisca per l’expositor o fes servir les fletxes. La compra es confirma amb monedes del joc.

Després de comprar un article, torna al bosc dels nombres i entra per la porta de casa. L’habitació comença amb el terra lliure i les parets nues. La botigueta de l’hort té una secció **Mobles**. A casa, toca **Decora** i tria un moble de l’inventari o toca el lloc on vols posar un article. Pots tocar un altre lloc per moure’l, o triar **Retira**. El projector mostra els tres modes quan l’has col·locat sobre un moble.

A Administració pots provar la botiga amb una partida temporal i 130 monedes. Els recursos visuals i les fonts consten a [ART-ORIGEN.md](ART-ORIGEN.md).

### El quadern d’en Marc

Gira el metre amb el dit o el ratolí, o fes servir els botons **−** i **+** per ajustar el tram de 10 en 10 cm. També pots fer servir les fletxes quan el metre té el focus. Prem **Ja ho tinc!** per comprovar la mesura.

Després d’ordenar el pla de rescat, toca **Rescata la pilota** per veure l’escena a la clariana. En acabar apareix la recompensa. A Administració, **Prova l’última millora · El rescat d’en Marc** obre la missió en una partida temporal.

## Laboratori de jocs i música temporalment retirada
A Administració → Jocs hi ha proves aïllades de les mecàniques existents i set jocs nous: rellotge, bàscula, ampolles, estacions, mesos, animals i brúixola. Les proves no modifiquen la partida desada. S'han retirat els MP3 del paquet; els originals facilitats per l'usuari continuen a Descàrregues. Les preferències de música antigues passen a «sense música» i es conserven els efectes i els sons dels reptes. Falta una revisió visual i tàctil al navegador i a Android físic.

## Renovació de sis pantalles: treball en curs

Hi ha sis propostes gràfiques a `art/esbossos-renovacio/`. La vall té una prova temporal a Administració → Prototip visual · La vall dels fanalets. La resta d'escenes mantenen el fons anterior. Les propostes no estan acabades: cal ajustar les capes i col·lisions, l'amplada del camí i les interaccions, i provar les sis aventures i el mòbil. La prova de la vall no substitueix la partida normal.

### Botiga integrada a la prova de la vall

La prova temporal incorpora la botiga al fons i situa el punt interactiu davant de la porta. La botiga i alguns fanals es tornen a dibuixar segons la profunditat de la Bruna. S'ha comprovat al navegador que es pot arribar a la botiga i entrar-hi, i s'ha observat el pas al costat d'un fanal. Les altres cinc botigues són propostes a `art/esbossos-renovacio/`; encara no estan integrades ni verificades. Resta revisar totes les capes en moviment i en un mòbil físic.

### Vall: retalls i moviment

S'han ajustat les peces de primer pla dels fanals del pont i de la plaça perquè no incloguin el camí que hi ha a sota; s'ha retirat el retall provisional de la botiga, que no tenia un contorn prou precís. La vall de prova incorpora reflexos dins dels estanys, flors que es balancegen, cuques i fulles. Els efectes s'aturen amb moviment reduït. La resta de paisatges continua pendent de renovació i la revisió en mòbil físic no s'ha fet.

### Fanal, ambient i perspectiva dels senyals

El primer fanal de la vall té un contorn resseguit sobre la imatge original. Els reflexos, les flors i les herbes animades del prototip s'han fet més visibles i es respecta el moviment reduït. A les aventures regionals, els cartells i les banderes disminueixen progressivament al llarg del recorregut; l'àrea tàctil manté una amplada mínima. També s'han ajustat els senyals del bosc i de la prova 3D del Serpent. S'ha revisat el fanal al navegador; falta comprovar les animacions i la interacció en un mòbil físic.

### Plaça de les parades: prototip en curs

Administració ofereix una prova temporal de la plaça amb el nou paisatge i la botiga integrada. El camí de prova té un accés addicional cap a la porta i s'hi afegeixen flors i fulles en moviment. El primer repte de la bàscula s'ha obert al navegador. Falta verificar l'entrada de la botiga, la resta de parades, la sortida i el contorn de l'arbre en moviment i en mòbil. Aquesta prova no substitueix l'escena normal. Les renovacions del turó, l'hort, el futbol i la placeta continuen pendents.

### Profunditat de la plaça de prova

El prototip de la plaça separa les dues parades del costat del camí, el cistell, el banc i l'arbre en capes de profunditat. Les bases del banc i de les parades són obstacles; les rutes han d'evitar-les. S'ha observat al navegador la Bruna passant per darrere del banc i amagant-se i sortint de darrere la parada. Cal continuar comprovant el contorn, la botiga, les parades i el mòbil físic, i revisar les altres pantalles abans d'afirmar que tots els objectes tenen profunditat correcta.

## Avanç: sis paisatges en proves (18 novembre 2026)

Administració ofereix proves temporals de les sis primeres pantalles: vall, turó, plaça, hort, futbol i placeta. En aquesta iteració s'han afegit les proves del turó, l'hort, el futbol i la placeta, amb paisatges i botigues il·lustrades, alguns objectes retallats per donar profunditat, vegetació i fulles animades i ajustos dels recorreguts. La partida normal conserva els escenaris anteriors; les proves no s'han de considerar acabades.

S'han comprovat automàticament les rutes a parades, botiga i sortida. Al navegador s'ha recorregut el turó i s'ha entrat a les botigues del turó i de l'hort; també s'ha comprovat l'inici de la història del futbol i s'ha visualitzat la placeta. Queden pendents una passada completa en moviment de cada pantalla, incloent-hi mòbil, les missions i les sortides, la revisió dels contorns de tots els objectes, l'ajust de les zones caminables al dibuix i la verificació dels efectes i del moviment reduït. No es garanteix encara que tots els elements tapin correctament la Bruna.

## Prova del parc del Serpent redissenyat

A Administració → Prova el parc del Serpent es pot recórrer un nou parc il·lustrat, amb el tobogan, l'estany i la botiga integrats. L'entrada és al sud i el camí surt cap al nord-oest. El cartell «Segueix el camí» permet continuar cap al Bosc dels Nombres després de les proves, amb el progrés de la partida conservat. La càmera d’aquesta prova usa l’escala de les altres pantalles il·lustrades.

## Botigues de les aventures

Cada aventura té una botiga amb nom, colors i aparador propis. El plànol compartit manté la navegació, els accessos al catàleg i a la recreativa i el retorn des dels menús. A Administració, «Prova la botigueta» obre la de la Vall dels Fanalets.

## La història de la Bruna

Una partida nova ofereix un tràiler il·lustrat de 46,5 segons amb música i subtítols en català. Es pot saltar o tornar-la a veure a Menú → Veure la introducció. La Bruna coneix en Roc a la Vall dels Fanalets, segueix les pistes del taller i del mercat i troba la Gla a l'hort. La caseta del llac es visita des de la sortida del Serpent un cop completat el recorregut principal. Administració permet provar el retrobament i el desenllaç sense alterar la partida habitual.

## Els reptes il·lustrats

El mercat, els fanalets, les sèries i els cistells tenen una composició adaptada a mòbil. A Formes i girs es toca directament la peça. L’Espai de proves també inclou el Trivial amb il·lustracions per tema i el Memory amb vuit cartes d’animals del bosc.

## Assignació dels jocs

A Administració → Jocs, les pantalles apareixen numerades segons el mapa i els jocs lliures queden al final. Arrossega una targeta o tria la pantalla al desplegable. Mou un joc assignat per intercanviar-lo amb el de la destinació. Si tries un joc lliure, el joc anterior torna a quedar disponible. El Bosc dels Nombres conserva els reptes del pont i l’Hort conserva el sudoku i els cistells.

## Comparació del personatge

A Administració → Pantalles → Tria la Bruna es pot alternar entre la Bruna actual i la Bruna exploradora. «Prova-la a la pantalla actual» reprèn el joc al mateix punt amb l’aspecte triat.

## El Bosc de la Llum

Obre **El Bosc de la Llum** al mapa després de reparar el pont. També hi ha una prova temporal a **Administració → Pantalles → Prova el Bosc de la Llum**. Toca un fanalet pendent per acostar-t’hi i resoldre el repte. **Vista del bosc** alterna entre la panoràmica i el seguiment de la Bruna. Per tornar a la zona anterior, toca **Surt del bosc**.

El nivell necessita WebGL 2. Els tres sectors queden desats a la partida quan hi entres pel mapa.

## Il·luminació progressiva a la Vall

La Vall dels Fanalets, la segona pantalla del mapa, comença fosca i recupera un terç de llum amb cada parada completada. Amb les tres parades resoltes es veu tot el paisatge. «Vista de la vall» mostra tota l’escena i **Administració → Pantalles → Prova la Vall dels Fanalets** obre una partida temporal des del començament.

## Pantalla completa

Des del menú del joc, obre **Opcions → Pantalla completa**. Torna al mateix botó per sortir. Funciona al navegador sense instal·lació i l’espai que es recupera depèn del navegador i del sistema.

## Fanals numerats a la Vall

A la Vall dels Fanalets, els tres fanals numerats són els punts dels reptes. Quan la Bruna s’acosta al següent fanal, pot tocar el fanal o el cartell «Encén el fanal». Cada parella de proves recupera un terç de la llum.

## Monedes i bitllets al mercat

Al Mercat del Bosc, el platet mostra el total i les monedes i bitllets que el formen. Les peces seleccionades tenen un contorn groc i una marca de verificació. Els cèntims mantenen la zona tàctil amb una cara més petita.

## Camins de llum

Les aventures exteriors comencen amb el camí a les fosques. La llum de la Bruna la segueix. Cada parada completada encén un fanal i recupera un tram del paisatge. Al Bosc dels Nombres els tres sectors s’encenen amb els blocs de reptes del pont. En tornar a una pantalla, el joc recupera la llum segons el progrés de la partida.

## Onades de llum i fanals de repte

Quan s’encén un fanal, l’onada de llum s’estén en corba i el terra al seu voltant s’aclareix. El següent fanal té una placa «REPTE» i mostra «Juga al repte» quan la Bruna s’hi acosta.

## Les aventures d’en Roc i la Gla

La cruïlla dels roures és després del pont del Bosc dels Nombres. El bosc de les branques altes és entre el Mercat i l’Hort. A Administració → Pantalles es poden obrir totes dues zones en una partida temporal. Els sis reptes transformen el món i les trobades amb en Roc i la Gla queden desades.


## El carregament del mercat

Després del Turó dels Molins, la plaça de les parades es transforma en una missió narrativa en 2.5D dividida en tres etapes repartides per l’escenari: **La parada de les fruites**, **La parada de les verdures** i **El carro del mercat**.

- **Bàscula progressiva (9 comandes):** conserva la mecànica real d’equilibri de dos plats i introdueix sumes senzilles, càlcul de la quantitat que falta amb pesa fixa (`rightFixed`), restes, combinacions múltiples i descoberta d’un sac misteriós.
- **Transformacions visibles al mercat:** cistells i caixes que s’omplen a les parades i un carro de fusta amb 4 estats progressius (buit, amb fruites, amb verdures i carregat al complet amb animació de càrrega).
- **Personatges i cuques de llum:** en Bernat acompanya l’etapa activa i reacciona en completar cada bloc, la Nura atén la segona parada i les cuques guien pels camins transitables fins a la pista sobre la Gla i la sortida cap a l’hort.
- **Llibre d’aventures i Editor 2.5D:** en acabar la missió s’obre una pàgina il·lustrada nova (`llibre-capitol-mercat.jpg`) amb el recorregut animat i es pot ajustar la vista, les oclusions i els punts de missió des de **Administració → Mercat · Editor 2.5D**.

## Toca o arrossega les peces
La memòria musical té una goma visible al costat de les notes per esborrar només la seqüència que has tocat. Les activitats amb peces i posicions (lletres, fanalets, cons, coreografies, obstacles, cuques, Sudoku, vagons, monedes, pesos, productes del cistell de compra i peces de les cruïlles o del cartell xifrat) permeten arrossegar-les amb el dit o ratolí i conservar el toc habitual. Les posicions buides es poden omplir en qualsevol ordre; una fitxa deixada fora del lloc no es consumeix.
