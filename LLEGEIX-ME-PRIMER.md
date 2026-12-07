# Comença aquí · Les aventures de la Bruna

**Versió de partida 0.101.0 · El molí i el Sender.** Còpia del projecte editable preparada el 7 de desembre de 2026.

## Importar i obrir el joc

1. Descomprimeix el ZIP i obre la carpeta que conté `package.json` com a projecte.
2. Instal·la Node.js 24 i npm. La versió usada per a la comprovació és Node 24.12.0 amb npm 11.6.2.
3. Executa aquestes ordres des de la carpeta del projecte. La instal·lació inicial pot necessitar accés al registre d’npm.

```sh
npm ci
npm run dev
```

Obre l’adreça local que mostra Vite. El punt d’entrada és `index.html`. Dins del joc, **Pausa → Administració → General** permet triar una pantalla amb reptes pendents o completada mitjançant una partida temporal. També hi ha `prova-sender.html` i `prova-molins.html` per accedir a aquests trams amb Vite.

## Compilar l’HTML complet

```sh
npm run build
npm run package -- Les-aventures-de-la-Bruna.html
npm test
```

La compilació escriu `dist/`. L’empaquetador genera un únic HTML amb els recursos incrustats, que es pot obrir directament al navegador, també sense connexió. L’edició lliurada 0.101.0 pesa aproximadament 128 MB. Aquesta carpeta de traspàs inclou el codi i els recursos per regenerar-la.

## On tocar cada cosa

| Carpeta o fitxer | Què hi trobaràs |
| --- | --- |
| `src/main.ts`, `src/interstage.ts`, `src/ui.ts` | Flux del joc, ordre i transicions entre pantalles, menús i avís dels reptes |
| `src/progress.ts`, `src/test-screens.ts` | Desament, monedes, desbloqueig i partides de prova |
| `src/lightwood-world.ts`, `src/passage-guide.ts`, `src/sender-preview-horizon.ts` | Sender de Mitjanit, cuques guia i horitzó en capes |
| `src/mill-hill-figures.ts`, `src/mill-hill-puzzle.ts`, `src/mill-hill-scenery.ts` | Figures, controls tàctils, reparació del molí i cartell cap a les Parades |
| `src/adventure-book.ts`, `src/valley-mission.ts`, `src/valley-sparks-ui.ts` | Llibre il·lustrat i missió dels fanalets |
| `src/shop-*`, `src/decor*.ts` | Botigues, catàleg i habitació. |
| `public/` | Imatges, sprites, models i mitjans. Els recursos de les variants arxivades continuen disponibles com a font i l’empaquetador els filtra quan correspon. |
| `art/`, `notices/`, `ART-ORIGEN.md` | Originals editables, eines de generació, procedència i avisos de llicència |
| `referencies-visuals/` | Captures de referència del Sender, el Turó i el taller de figures |

## Estat i criteris per continuar

- El joc és en català. El bosc inicial i el Sender tenen 3D amb alternatives il·lustrades. Les altres zones són principalment escenaris il·lustrats amb capes i sprites.
- La Bruna original és la protagonista de l’edició completa. Mantén les proves aïllades i els recursos arxivats separats del recorregut principal i de l’HTML de producció.
- El Turó té nou reptes en tres parades. Cada trio repara una aspa. Quan el molí arrenca es pot veure el capítol del llibre i avançar cap a la Plaça de les Parades.
- El desament principal és `aventures-bruna-v1` a `localStorage`. Conserva la migració, el progrés, la selecció a mig repte, les monedes i les compres. La partida personal del navegador no forma part del ZIP. Usa una partida temporal per validar canvis.
- Consulta `AGENTS.md`, `README.md`, `ESTAT.md`, `DECISIONS.md`, `GUIA-TECNICA.md` i `ROADMAP.md`. Els documents de traspàs que parlen de la versió 0.84.0 són referència històrica.
- Proves automatitzades conegudes en aquesta versió: 174 de 175. La fallada del voral de l’Hort (`orchard 0.13,0.58`) és anterior a aquest traspàs.

## Text per passar a l’altra IA

> Continua «Les aventures de la Bruna» a partir del codi d’aquest ZIP, versió 0.101.0. Comença per `LLEGEIX-ME-PRIMER.md` i `AGENTS.md`. Instal·la les dependències del fitxer de bloqueig, verifica que l’aplicació compila i revisa la prova coneguda de l’Hort abans d’atribuir-la a un canvi nou. Mantén el català, la Bruna original, els controls tàctils i la compatibilitat del desament. Usa Administració per provar zones amb dades temporals. Et donaré el pròxim canvi quan el projecte estigui obert.

