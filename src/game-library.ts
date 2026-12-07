import type { NewChapter } from './chapters'
export const existingGames:readonly {id:string;icon:string;name:string;description:string;chapter:NewChapter;index:number}[]=[
 {id:'sudoku',icon:'🥕',name:'Sudoku de verdures',description:'Omple les caselles sense repetir.',chapter:'orchard',index:0},
 {id:'words',icon:'🔤',name:'Ordena les lletres',description:'Forma una paraula amb les lletres.',chapter:'words',index:0},
 {id:'music',icon:'🎵',name:'Memòria musical',description:'Escolta i repeteix una melodia.',chapter:'caves',index:4},
 {id:'pattern',icon:'🏮',name:'Completa el patró',description:'Descobreix quines peces continuen la sèrie.',chapter:'garden',index:1},
 {id:'share',icon:'✨',name:'Reparteix per igual',description:'Distribueix les cuques entre dos fanalets.',chapter:'caves',index:3},
 {id:'money',icon:'🪙',name:'Paga amb monedes',description:'Tria les monedes que fan el preu.',chapter:'market',index:0},
 {id:'shapes',icon:'🔺',name:'Formes i girs',description:'Tria i gira la figura que encaixa.',chapter:'workshop',index:0},
 {id:'measure',icon:'📏',name:'Mesura la distància',description:'Fes servir el metre per mesurar.',chapter:'football',index:1},
 {id:'number-series',icon:'🔢',name:'Sèries de nombres',description:'Troba el nombre que falta.',chapter:'garden',index:4},
 {id:'baskets',icon:'🧺',name:'Els cistells d’aglans',description:'Col·loca i compta els aglans.',chapter:'orchard',index:0},
 {id:'multiple',icon:'💭',name:'Pregunta amb opcions',description:'Llegeix, pensa i tria una resposta.',chapter:'mountain',index:0},
]
export const newGames=[
 {id:'maze',icon:'🔎',name:'El jardí de les pistes',description:'Descobreix on s’amaguen les pedres misterioses.'},
 {id:'count',icon:'🪲',name:'La clariana de les cuques',description:'Reparteix les cuques per encendre els fanalets.'},
 {id:'blocks',icon:'🧱',name:'El taller de torres',description:'Resol les pistes i arrossega cada peça al seu pis.'},
 {id:'rescue-plan',icon:'🧩',name:'Ordena la història',description:'Arrossega les vinyetes a les posicions correctes.'},
 {id:'number-train',icon:'🚂',name:'El tren dels nombres',description:'Combina vagons de blocs per completar el tren.'},
 {id:'clock',icon:'🕒',name:'El rellotge',description:'Mou les agulles fins a l’hora indicada.'},
 {id:'scale',icon:'⚖️',name:'La bàscula',description:'Equilibra la cistella amb un nombre exacte de peces.'},
 {id:'liquid',icon:'🧪',name:'Les ampolles de colors',description:'Passa els líquids fins a separar els colors.'},
 {id:'trivial',icon:'🎲',name:'Trivial',description:'Respon preguntes d’estacions, mesos i animals.'},
 {id:'memory',icon:'🃏',name:'Memory',description:'Gira les cartes del bosc i troba les parelles.'},
 {id:'directions',icon:'🧭',name:'La brúixola aventurera',description:'Guia en Roc de parada en parada amb les passes que tens.'},
] as const
export type NewGameId=typeof newGames[number]['id']
export const isNewGame=(id:string):id is NewGameId=>newGames.some(game=>game.id===id)
