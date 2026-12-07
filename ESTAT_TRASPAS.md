# Estat i verificació del traspàs

Data de preparació: 16/11/2026. Base: versió 0.84.0, commit `593859aeb24884331c392ceabe14fc65d872ffbf`.

## Què s'ha comprovat

- `npm test` al projecte base i al projecte exportat: **76 proves superades** (amb les dependències ja disponibles en l’entorn). Inclouen lògica d'activitats, partides antigues, premis i algunes comprovacions geomètriques. No és una prova visual ni una garantia de tots els fluxos.
- `npm run build`: completat correctament amb el Node disponible en aquest entorn. Vite informa d'un paquet JavaScript gran; això és un avís de mida, no una fallada de compilació.
- `npm run package` després de compilar: HTML generat. El SHA-256 del fitxer generat coincideix exactament amb l'HTML 0.84.0 inclòs:

  `39ab79f2225414bc4fdc5590ebf2daa8a6181a4690a6cb530f8563458c1e2282`

- `git bundle verify` valida l'historial inclòs i mostra la mateixa revisió HEAD. S'ha clonat en una carpeta temporal i s'ha comprovat que HEAD és `593859a`. El codi exportat a `projecte/` prové d'aquesta revisió; no conté dependències instal·lades ni fitxers temporals no seguits per Git.
- S'ha llegit el full de ruta anterior guardat a la biblioteca, versió 35, i inclòs íntegrament com a document històric. Té 32.017 bytes. Les decisions i instruccions posteriors s'han consolidat a `FULL_DE_RUTA_PRIORITZAT.md`.

## Limitacions

- No s'ha fet una revisió visual ni funcional completa de la 0.84.0 en navegador ni en Android físic en preparar el traspàs. En versions recents es va intentar accedir a un navegador, però l'entorn no va permetre provar el joc. No afirmar que els gestos, les proporcions, els cartells o els controls tàctils es veuen perfectament.
- La documentació històrica recull algunes proves de versions més antigues; això no implica que s'hagin repetit sobre la 0.84.0.
- `npm ci` descarrega les dependències i necessita accés al registre de npm. El paquet inclou `package-lock.json` però no `node_modules/`; aquesta instal·lació neta no s'ha executat en un entorn extern durant el traspàs. `npm test` i `npm run build` s'han executat amb les dependències disponibles al projecte base.
- Els models GLB, imatges, fonts i scripts presents al projecte s'inclouen. Això no garanteix que existeixin tots els fitxers editables originals dels models o imatges; abans de modificar un recurs comprova quines fonts hi ha realment a `projecte/art/` i `projecte/public/`.
- El progrés personal i la configuració del navegador no s'inclouen. L'HTML nou no garanteix l'accés al localStorage d'un altre navegador, dispositiu o origen.
- Hi ha recursos de tercers i marques representades o evocades. Revisar `projecte/ART-ORIGEN.md` i les llicències de `projecte/notices/` abans de distribuir públicament; el permís del pòster preexistent de Demon Hunters figura com a pendent de confirmar.
- Els personatges de les aventures il·lustrades i els fons regionals no són escenes íntegrament 3D. En Marcel canvia de postures mitjançant imatges; no té animació esquelètica contínua. Cal provar-ne l'alineament i les transicions.

## Verificació recomanada per al següent equip

1. Instal·lar les dependències amb `npm ci` en un entorn net; executar `npm test`, `npm run build` i `npm run package`.
2. Obrir el joc tant per Vite com des de l'HTML generat, en navegador amb WebGL2 i sense. No suposar que els dos camins mostren la mateixa arquitectura.
3. Des d'Administració, provar les pantalles amb una partida temporal, en especial en Marcel, la botiga i l'habitació. Tornar a la partida habitual i verificar que no ha canviat.
4. Comprovar en un mòbil físic l'obertura des de Descàrregues, zones tàctils, rendiment, so, guardar i recarregar. Documentar model, navegador i resultats.
5. Abans de publicar, revisar drets dels recursos i substituir o obtenir permisos pels elements que ho requereixin.
