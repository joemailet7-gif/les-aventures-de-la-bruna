// Foot positions traced on pantalla-serpent-redisseny.png (1254 × 1254).
const pavement=[
  [484,1194],[733,1193],[709,1150],[689,1102],[680,1060],[685,1010],[700,963],
  [727,924],[767,886],[807,852],[845,805],[875,752],[887,702],[886,648],
  [875,598],[855,556],[824,514],[781,480],[735,450],
  [764,440],[830,442],[880,436],[915,424],[934,410],[921,396],[891,389],
  [866,396],[839,405],[783,410],[727,409],[683,401],[656,387],[642,367],
  [640,343],[650,325],[673,304],[684,283],[680,263],[660,244],[625,226],
  [571,207],[505,188],[447,167],[377,133],[347,145],[378,171],[432,203],
  [485,226],[530,246],[549,263],[551,275],[535,298],[508,322],[502,346],
  [505,370],[518,393],[543,417],[578,443],[627,478],[671,515],[706,555],
  [735,604],[752,654],[751,702],[729,755],[694,795],[650,825],[597,855],
  [546,894],[513,932],[489,977],[468,1027],[461,1083],[468,1140],
] as const

function inside(x:number,y:number,polygon:readonly (readonly [number,number])[]){
  let hit=false
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [ax,ay]=polygon[i],[bx,by]=polygon[j]
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)hit=!hit
  }
  return hit
}

export function onSerpentParkPath(x:number,y:number){
  const px=(x/17.5+.5)*1254,py=(y/17.5+.5)*1254
  const benchLeg=px<485&&py>1012&&py<1045
  return !benchLeg&&inside(px,py,pavement)
}

const world=(x:number,y:number)=>[(x/1254-.5)*17.5,(y/1254-.5)*17.5] as const
export const serpentParkEntrance=world(585,1171)
export const serpentParkExit=world(410,169)
export const serpentParkEndSigns={entrance:world(606,1179),exit:world(381,154)}
export const serpentParkDoor=world(903,410)
export const serpentParkSpawn={south:world(571,1090),north:world(488,205)}
export const serpentParkStations=[world(608,921),world(815,632),world(588,365)] as const
export const serpentParkLanterns=[world(518,918),world(729,633),world(656,381)] as const
export const serpentParkFriends=[world(657,735),world(598,757),world(542,756)] as const
