export type Vertex=readonly [number,number]
export type Figure=readonly Vertex[]
export type HillMove={piece:number;turn:number;x:number;y:number}
type Mirror='vertical'|'horizontal'
type Round={kind:'fit'|'build'|'mirror';goal:Figure;pieces:readonly Figure[];hint:string;model?:Figure;axis?:Mirror}
export const hillBoardSize=4

const box=(w:number,h:number):Figure=>[[0,0],[w,0],[w,h],[0,h]]
const notch:Figure=[[0,0],[3,0],[3,1],[2,1],[2,2],[0,2]]
const key:Figure=[[0,0],[2,0],[2,1],[3,1],[3,2],[1,2],[1,3],[0,3]]
const fork:Figure=[[0,0],[1,0],[1,1],[2,1],[2,0],[3,0],[3,3],[0,3]]
const corner:Figure=[[0,0],[2,0],[2,1],[1,1],[1,3],[0,3]]
const point:Figure=[[0,0],[2,0],[3,1],[2,2],[2,3],[0,3],[1,2],[1,1]]
const step:Figure=[[0,0],[2,0],[2,1],[3,1],[3,2],[0,2]]
const triangle:Figure=[[0,0],[2,0],[0,2]]
const shift=(shape:Figure,dx:number,dy:number):Figure=>shape.map(([x,y])=>[x+dx,y+dy])
const origin=(shape:Figure)=>shift(shape,-Math.min(...shape.map(p=>p[0])),-Math.min(...shape.map(p=>p[1])))
export function turnFigure(shape:Figure,turn:number):Figure{
  for(let i=0;i<turn;i++)shape=shape.map(([x,y])=>[-y,x])
  return origin(shape)
}
function fullFigure(shape:Figure){return [Math.max(...shape.map(p=>p[0])),Math.max(...shape.map(p=>p[1]))]}
export function centeredFigure(shape:Figure):Figure{
  const [w,h]=fullFigure(shape)
  return shift(shape,(hillBoardSize-w)/2,(hillBoardSize-h)/2)
}
function reflected(shape:Figure,axis:Mirror):Figure{
  return origin(shape.map(([x,y])=>axis==='vertical'?[-x,y]:[x,-y]))
}

const fit=(goal:Figure,pieces:readonly Figure[],hint:string):Round=>({kind:'fit',goal,pieces,hint})
const build=(goal:Figure,pieces:readonly Figure[],hint:string):Round=>({kind:'build',goal,pieces,hint})
const mirror=(model:Figure,axis:Mirror,pieces:readonly Figure[],hint:string):Round=>({kind:'mirror',model,axis,goal:reflected(model,axis),pieces,hint})
export const hillRounds:readonly Round[]=[
  fit(turnFigure(notch,1),[reflected(notch,'vertical'),notch,box(3,2)],'Mira a quin costat del buit hi ha l’osca.'),
  fit(turnFigure(key,3),[key,reflected(key,'vertical'),corner],'Les dues puntes han de mirar cap al mateix lloc que les de la plantilla.'),
  fit(turnFigure(fork,2),[step,box(3,3),fork],'Busca les dues puntes i fes-les mirar cap al buit.'),
  build(box(2,2),[triangle,triangle,box(1,2)],'Ajunta els costats llargs i inclinats dels dos triangles.'),
  build(box(4,2),[box(2,2),box(2,2),box(1,3)],'Posa un quadrat a cada meitat del rectangle.'),
  build(step,[box(2,2),box(1,1),triangle],'Omple primer el quadrat gran. Després mira quin buit queda.'),
  mirror(corner,'vertical',[corner,turnFigure(reflected(corner,'vertical'),1),box(1,3)],'El braç curt ha d’apuntar cap al mirall, com el del model.'),
  mirror(notch,'horizontal',[turnFigure(reflected(notch,'horizontal'),2),notch,box(3,2)],'Mira l’osca del model i imagina-la a l’altra banda de la línia.'),
  mirror(point,'vertical',[triangle,turnFigure(reflected(point,'vertical'),1),point],'Compara la punta i el tall de dins. Tots dos s’han de reflectir.'),
]

export const boardGoal=(round:Round)=>round.kind==='build'?round.goal:centeredFigure(round.goal)
export function placedFigure(round:Round,move:HillMove):Figure{
  const shape=turnFigure(round.pieces[move.piece],move.turn)
  return round.kind==='build'?shift(shape,move.x,move.y):centeredFigure(shape)
}
export function moveFitsBoard(round:Round,move:HillMove){
  return placedFigure(round,move).every(([x,y])=>x>=0&&y>=0&&x<=hillBoardSize&&y<=hillBoardSize)
}

function inside(shape:Figure,x:number,y:number){
  let found=false
  for(let i=0,j=shape.length-1;i<shape.length;j=i++){
    const [a,b]=shape[j],[c,d]=shape[i]
    if((b>y)!==(d>y)&&x<a+(c-a)*(y-b)/(d-b))found=!found
  }
  return found
}

// Every edge runs along the square lattice or diagonally at 45°. Interior
// samples of its four triangles distinguish gaps from overlaps exactly.
const probes=Array.from({length:256},(_,i)=>[
  i%4===0?.17:i%4===2?.83:.5,
  i%4===1?.17:i%4===3?.83:.5,
].map((fraction,axis)=>(fraction+(axis===0?Math.floor(i/4)%8:Math.floor(i/32)))/2))

export function hillMatches(round:Round,moves:readonly HillMove[]){
  if(moves.length!==(round.kind==='build'?2:1)||new Set(moves.map(p=>p.piece)).size!==moves.length)return false
  const goal=boardGoal(round)
  if(!moves.every(move=>round.pieces[move.piece]&&moveFitsBoard(round,move)))return false
  const actual=moves.map(move=>placedFigure(round,move))
  return probes.every(([x,y])=>actual.filter(shape=>inside(shape,x,y)).length===Number(inside(goal,x,y)))
}
