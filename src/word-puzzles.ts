import { asset } from './assets'
/** Les fitxes tenen identitat pròpia: les lletres repetides es poden triar per separat. */
export const adventureWordCount=6
export const wordPuzzles:readonly {word:string;clue:string;hint:string;parts?:readonly string[];picture?:string}[]=[
  {word:'PARAIGUA',clue:'Ens protegeix quan plou.',hint:'Comença per PA i acaba en GUA.'},
  {word:'ASTRONAUTA',clue:'Viatja per l’espai amb un vestit especial.',hint:'Comença com ASTRE i acaba en NAUTA.'},
  {word:'PAPALLONA',clue:'Té ales de colors i abans era una eruga.',hint:'Comença per PAPA i al mig hi ha dues eles.'},
  {word:'CONILL',clue:'Té les orelles llargues i fa saltirons.',hint:'Comença per CO i acaba amb dues eles.'},
  {word:'MOTXILLA',parts:['MOT','XI','LLA'],clue:'Hi portem el que necessitem per anar d’excursió.',hint:'Comença per MOT i acaba en ILLA.'},
  {word:'ESTRELLA',clue:'Brilla al cel quan és de nit.',hint:'Comença per ES i acaba amb dues eles i una A.'},

  {"word": "POMA", "clue": "Fruita rodona, sovint vermella, que cruix quan la mosseguem.", "hint": "Comença per P.", "picture": "illustrat/paraula-01.webp"},
  {"word": "PERA", "clue": "Fruita amb el cul més ample que la part de dalt.", "hint": "Comença per P.", "picture": "illustrat/paraula-02.webp"},
  {"word": "PASTANAGA", "clue": "Verdura allargada de color taronja.", "hint": "Comença per PA i acaba en A.", "picture": "illustrat/paraula-03.webp"},
  {"word": "PLÀTAN", "clue": "Fruita groga amb pell que es pela.", "hint": "Comença per PL i acaba en N.", "picture": "illustrat/paraula-04.webp"},
  {"word": "MADUIXA", "clue": "Fruita vermella amb moltes llavors petites a fora.", "hint": "Comença per MA i acaba en A.", "picture": "illustrat/paraula-05.webp"},
  {"word": "ELEFANT", "clue": "Animal molt gran amb trompa i orelles enormes.", "hint": "Comença per EL i acaba en T.", "picture": "illustrat/paraula-06.webp"},
  {"word": "ESQUIROL", "clue": "Animal del bosc que puja als arbres i té una cua molt peluda.", "hint": "Comença per ES i acaba en L.", "picture": "illustrat/paraula-07.webp"},
  {"word": "ÀNEC", "clue": "Ocell que neda a l’estany i fa qüec-qüec.", "hint": "Comença per À.", "picture": "illustrat/paraula-08.webp"},
  {"word": "GRANOTA", "clue": "Animal verd que salta i viu prop de l’aigua.", "hint": "Comença per GR i acaba en A.", "picture": "illustrat/paraula-09.webp"},
  {"word": "MARIETA", "clue": "Insecte vermell amb puntets negres.", "hint": "Comença per MA i acaba en A.", "picture": "illustrat/paraula-10.webp"},
  {"word": "GUITARRA", "clue": "Instrument de cordes que toquem amb els dits.", "hint": "Comença per GU i acaba en A.", "picture": "illustrat/paraula-11.webp"},
  {"word": "VIOLÍ", "clue": "Instrument de cordes que es toca amb un arc.", "hint": "Comença per VI i acaba en Í.", "picture": "illustrat/paraula-12.webp"},
  {"word": "TROMPETA", "clue": "Instrument de metall que sona quan hi bufem i premem pistons.", "hint": "Comença per TR i acaba en A.", "picture": "illustrat/paraula-13.webp"},
  {"word": "TAMBOR", "clue": "Instrument que fem sonar picant-lo amb baquetes.", "hint": "Comença per TA i acaba en R.", "picture": "illustrat/paraula-14.webp"},
  {"word": "PIANO", "clue": "Instrument amb moltes tecles blanques i negres.", "hint": "Comença per PI i acaba en O.", "picture": "illustrat/paraula-15.webp"},
  {"word": "TREN", "clue": "Vehicle que es mou per damunt d’uns rails.", "hint": "Comença per T.", "picture": "illustrat/paraula-16.webp"},
  {"word": "BICICLETA", "clue": "Vehicle de dues rodes que fa avançar qui pedala.", "hint": "Comença per BI i acaba en A.", "picture": "illustrat/paraula-17.webp"},
  {"word": "VELER", "clue": "Embarcació que navega gràcies al vent i a les veles.", "hint": "Comença per VE i acaba en R.", "picture": "illustrat/paraula-18.webp"},
  {"word": "AVIÓ", "clue": "Vehicle amb ales que transporta persones pel cel.", "hint": "Comença per A.", "picture": "illustrat/paraula-19.webp"},
  {"word": "TRACTOR", "clue": "Vehicle amb rodes grans que ajuda a treballar el camp.", "hint": "Comença per TR i acaba en R.", "picture": "illustrat/paraula-20.webp"},
  {"word": "CASA", "clue": "Edifici amb porta i finestres on podem viure.", "hint": "Comença per C.", "picture": "illustrat/paraula-21.webp"},
  {"word": "CASTELL", "clue": "Edifici amb muralles i torres de reis i reines.", "hint": "Comença per CA i acaba en L.", "picture": "illustrat/paraula-22.webp"},
  {"word": "ARBRE", "clue": "Planta gran amb tronc, branques i fulles.", "hint": "Comença per AR i acaba en E.", "picture": "illustrat/paraula-23.webp"},
  {"word": "FLOR", "clue": "Part de la planta amb pètals de colors.", "hint": "Comença per F.", "picture": "illustrat/paraula-24.webp"},
  {"word": "ARC", "clue": "Corba de colors que de vegades veiem al cel després de ploure.", "hint": "Comença per A.", "picture": "illustrat/paraula-25.webp"},
  {"word": "LLIBRE", "clue": "Té pàgines plenes d’històries per llegir.", "hint": "Comença per LL i acaba en E.", "picture": "illustrat/paraula-26.webp"},
  {"word": "LLAPIS", "clue": "Serveix per escriure i es pot esborrar amb una goma.", "hint": "Comença per LL i acaba en S.", "picture": "illustrat/paraula-27.webp"},
  {"word": "TISORES", "clue": "Eina de dues fulles que fem servir per retallar.", "hint": "Comença per TI i acaba en S.", "picture": "illustrat/paraula-28.webp"},
  {"word": "PINZELL", "clue": "Eina amb pèls a la punta per pintar amb pintura.", "hint": "Comença per PI i acaba en L.", "picture": "illustrat/paraula-29.webp"},
  {"word": "REGLE", "clue": "Ens ajuda a fer ratlles rectes i a mesurar.", "hint": "Comença per RE i acaba en E.", "picture": "illustrat/paraula-30.webp"},
  {"word": "PILOTA", "clue": "Objecte rodó que podem llançar, xutar o fer botar.", "hint": "Comença per PI i acaba en A.", "picture": "illustrat/paraula-31.webp"},
  {"word": "ESTEL", "clue": "Joguina que vola amb el vent lligada a un fil.", "hint": "Comença per ES i acaba en L.", "picture": "illustrat/paraula-32.webp"},
  {"word": "GLOBUS", "clue": "Objecte fi que s’infla amb aire.", "hint": "Comença per GL i acaba en S.", "picture": "illustrat/paraula-33.webp"},
  {"word": "BALDUFA", "clue": "Joguina que gira molt de pressa sobre la punta.", "hint": "Comença per BA i acaba en A.", "picture": "illustrat/paraula-34.webp"},
  {"word": "OSSET", "clue": "Peluix que té forma d’un petit os.", "hint": "Comença per OS i acaba en T.", "picture": "illustrat/paraula-35.webp"},
  {"word": "RELLOTGE", "clue": "Ens indica l’hora que és.", "hint": "Comença per RE i acaba en E.", "picture": "illustrat/paraula-36.webp"},
  {"word": "LLUM", "clue": "L’encenem a la tauleta quan es fa fosc.", "hint": "Comença per L.", "picture": "illustrat/paraula-37.webp"},
  {"word": "CLAU", "clue": "Objecte de metall que obre un pany.", "hint": "Comença per C.", "picture": "illustrat/paraula-38.webp"},
  {"word": "MEL", "clue": "Aliment dolç que fan les abelles.", "hint": "Comença per M.", "picture": "illustrat/paraula-39.webp"},
  {"word": "TETERA", "clue": "Recipient amb broc i nansa per preparar te.", "hint": "Comença per TE i acaba en A.", "picture": "illustrat/paraula-40.webp"},
  {"word": "SOL", "clue": "Ens dona llum i escalfor durant el dia.", "hint": "Comença per S.", "picture": "illustrat/paraula-41.webp"},
  {"word": "LLUNA", "clue": "La veiem al cel de nit; de vegades té forma de mitja rodona.", "hint": "Comença per LL i acaba en A.", "picture": "illustrat/paraula-42.webp"},
  {"word": "NÚVOL", "clue": "Massa blanca o grisa que flota al cel.", "hint": "Comença per NÚ i acaba en L.", "picture": "illustrat/paraula-43.webp"},
  {"word": "MUNTANYA", "clue": "Terreny molt alt amb un cim que pot tenir neu.", "hint": "Comença per MU i acaba en A.", "picture": "illustrat/paraula-44.webp"},
  {"word": "FULLA", "clue": "Part plana d’una planta que pot caure a la tardor.", "hint": "Comença per FU i acaba en A.", "picture": "illustrat/paraula-45.webp"},
  {"word": "CAVALL", "clue": "Animal de quatre potes amb crinera que podem cavalcar.", "hint": "Comença per CA i acaba en L.", "picture": "illustrat/paraula-46.webp"},
  {"word": "TIGRE", "clue": "Felí gran de pelatge taronja amb ratlles negres.", "hint": "Comença per TI i acaba en E.", "picture": "illustrat/paraula-47.webp"},
  {"word": "GIRAFA", "clue": "Animal amb un coll llarguíssim que arriba a les fulles altes.", "hint": "Comença per GI i acaba en A.", "picture": "illustrat/paraula-48.webp"},
  {"word": "TORTUGA", "clue": "Animal que es protegeix amb una closca dura.", "hint": "Comença per TO i acaba en A.", "picture": "illustrat/paraula-49.webp"},
  {"word": "PEIX", "clue": "Animal que viu a l’aigua i té aletes.", "hint": "Comença per P.", "picture": "illustrat/paraula-50.webp"},
]
const baseArcadeOrder=[4,3,0,5,2,1]
// Una volta completa de 56 mots, mantenint les sis primeres rondes antigues.
const arcadeWordOrder=[...baseArcadeOrder,...wordPuzzles.slice(adventureWordCount).map((_,i)=>i+adventureWordCount).sort((a,b)=>wordPuzzles[a].word.length-wordPuzzles[b].word.length||a-b)]
export function arcadeWordIndex(round:number):number {return arcadeWordOrder[((round%arcadeWordOrder.length)+arcadeWordOrder.length)%arcadeWordOrder.length]}
// Cursor independent del progrés real; permutació completa sense repeticions.
export function practiceWordIndex(round:number):number{return (adventureWordCount+((round%wordPuzzles.length)+wordPuzzles.length)%wordPuzzles.length*13)%wordPuzzles.length}
const practiceWordKey='aventures-bruna-paraules-practica-v1'
let practiceRound=0
export function nextPracticeWord():number {
  try {const saved=localStorage.getItem(practiceWordKey);if(saved!==null&&/^\d+$/.test(saved)&&Number.isSafeInteger(Number(saved)))practiceRound=Number(saved)%wordPuzzles.length}catch{}
  const index=practiceWordIndex(practiceRound)
  practiceRound=(practiceRound+1)%wordPuzzles.length
  try{localStorage.setItem(practiceWordKey,String(practiceRound))}catch{}
  return index
}
export function wordLetters(index:number):string[] {
  const puzzle=wordPuzzles[index]
  if(!puzzle)return []
  const letters=puzzle.parts?[...puzzle.parts]:[...puzzle.word]
  // La permutació parells/senars manté totes les fitxes, també les repetides.
  return [...letters.filter((_,i)=>i%2===1).reverse(),...letters.filter((_,i)=>i%2===0).reverse()]
}
export function wordValue(index:number,picks:readonly number[]):string {
  const letters=wordLetters(index)
  if(new Set(picks).size!==picks.length||picks.some(i=>!Number.isInteger(i)||i<0||i>=letters.length))return ''
  const puzzle=wordPuzzles[index]
  const separator=puzzle?.parts&&puzzle.word.includes(' ')?' ':''
  return picks.map(i=>letters[i]).join(separator)
}
export function wordPage(index:number) {
  const puzzle=wordPuzzles[index], letters=wordLetters(index)
  return `<div class="chapter-scene word-game" data-word-index="${index}" style="--word-columns:${letters.length};--word-display-columns:${letters.length>5?Math.ceil(letters.length/2):letters.length}">
    <div class="word-riddle storybook-inset"><div class="word-picture word-picture-${index}" style="background-image:url(${asset(puzzle.picture??'illustrat/paraules-objectes.webp')})${puzzle.picture?';background-size:contain;background-position:center':''}" role="img" aria-label="${puzzle.clue}"></div>
    <p class="word-clue">${puzzle.clue}</p></div><p class="word-instruction">${puzzle.parts?(puzzle.word.includes(' ')?'Ordena les paraules per formar la frase.':'Ordena les síl·labes per formar la paraula.'):'Forma la paraula.'} Toca o arrossega les fitxes.</p>
    <div class="word-slots" role="group" aria-label="Paraula que estàs formant">${letters.map((_,i)=>`<button type="button" class="word-slot" data-action="word-remove" data-value="${i}" aria-label="Casella ${i+1}"></button>`).join('')}</div>
    <div class="word-tiles" role="group" aria-label="Lletres barrejades">${letters.map((letter,i)=>`<button type="button" class="word-tile" data-action="word-pick" data-value="${i}" aria-label="Fitxa ${letter}">${letter}</button>`).join('')}</div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
