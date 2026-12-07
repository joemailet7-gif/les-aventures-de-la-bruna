import type { AmbientDefinition, AmbientElement, AmbientGroup, AmbientKind, AmbientPoint } from './ambient-25d-config'
import { valleyFlowers, valleyGrass } from './valley-vegetation'

const uv=(x:number,y:number):AmbientPoint=>[x/850,y/850]
function element(id:string,name:string,group:AmbientGroup,kind:AmbientKind,x:number,y:number,depth:number,
  coords:AmbientPoint[]=[],speed=1,strength=1):AmbientElement{
  const [u,v]=uv(x,y)
  return {id,name,group,kind,x:u,y:v,depth:depth/850,scale:1,speed,strength,
    anchor:[u,v],path:coords.map(([a,b])=>uv(a,b))}
}
const lilies=(e:AmbientElement,cutouts:[number,number,number,number][]):AmbientElement=>({...e,
  cutouts:cutouts.map(([x,y,rx,ry])=>[x/850,y/850,rx/850,ry/850])})

// Traces inside the original 850×850 artwork. Separate masks keep the planks,
// water lilies, banks and grasses in front of the currents.
export const valleyAmbient:AmbientDefinition=[
  element('upper-pool','Estanyol de dalt','water','water',355,237,258,
    [[309,245],[325,231],[343,224],[359,215],[378,214],[396,224],[407,244],[392,250],[367,248],[344,260],[318,261]],.7),
  lilies(element('middle-pool','Bassa de ponent','water','water',373,340,391,
    [[268,318],[284,306],[303,294],[320,286],[344,281],[358,286],[392,285],[401,306],[424,312],[427,321],[450,313],[467,322],[478,337],[476,353],[446,366],[419,376],[397,384],[361,394],[331,388],[307,382],[286,367],[268,350]],.8),
    [[340,316,20,10],[360,337,16,8],[338,352,23,13],[390,352,30,12],[408,370,19,10],[414,329,12,9]]),
  lilies(element('east-pool','Bassa de la botiga','water','water',626,261,323,
    [[553,250],[577,243],[611,229],[649,218],[679,210],[702,220],[705,237],[680,242],[654,252],[630,265],[613,283],[596,302],[583,300],[574,290],[559,288],[553,277]],.65),
    [[647,235,25,10],[681,236,17,9],[612,272,21,9]]),
  lilies(element('lower-pool','Aigua sota el pont','water','water',445,517,584,
    [[403,481],[421,477],[447,468],[478,457],[496,455],[504,476],[492,492],[488,516],[511,530],[513,546],[501,562],[479,568],[477,549],[462,540],[449,548],[456,568],[444,581],[412,582],[399,575],[382,559],[380,539],[385,518]],1.25,1.2),
    [[460,472,16,9],[477,514,15,10],[436,535,12,8],[407,552,14,12]]),
  element('lantern-path','Fanal del camí','objects','glass',328,617,652,
    [[318,607],[328,612],[338,605],[338,621],[328,628],[318,622]],.8),
  element('lantern-bridge','Fanal del pont','objects','glass',518,397,420,
    [[509,390],[518,395],[526,390],[526,403],[518,409],[509,402]],1.1),
  element('lantern-pond','Fanal de la bassa','objects','glass',469,541,581,
    [[460,534],[469,539],[478,534],[477,548],[469,555],[460,550]],.76),
  element('chimney','Fum de la xemeneia','objects','smoke',608,106,248,
    [[608,106],[614,88],[628,69],[651,59]],.61,.85),
  element('grass-near','Fulles de la riba','plants','sway',366,529,535,
    [[342,509],[350,494],[359,489],[360,479],[370,478],[384,486],[387,503],[378,527],[356,533]],.75,1.2),
  element('grass-upper','Fulles del marge de dalt','plants','sway',362,224,224,
    [[345,208],[349,190],[352,176],[353,164],[365,168],[381,170],[383,181],[371,192],[375,204],[366,222],[352,225]],.63,1.1),
  element('flowers-right','Flors del revolt','plants','sway',667,593,600,
    [[647,577],[658,567],[669,568],[681,570],[692,579],[694,590],[679,598],[652,597]],.92,.95),
  element('butterfly-west','Papallona rosa','animals','butterfly',251,431,456,
    [[232,428],[275,389],[244,360],[209,401]],.92),
  element('butterfly-east','Papallona blava','animals','butterfly',644,529,559,
    [[630,518],[682,469],[724,506],[670,548]],.76,.92),
  element('pollen','Pol·len al solell','animals','pollen',367,597,635,
    [[313,585],[392,557],[463,593],[413,629]],.72),
  element('sun-pool','Claror sobre l’estanyol','light','light',377,262,270,[],.5,.8),
  element('sun-path','Claror al revolt','light','light',382,655,660,[],.6,1),
  element('sun-east','Claror entre fulles','light','light',643,471,491,[],.54,.8),
  ...valleyFlowers.map(([x,y],i)=>({...element('meadow-flower-'+i,'Flor del parterre '+(i+1),'plants','flower',x*850,y*850,y*850),variant:i})),
  ...valleyGrass.map(([x,y],i)=>({...element('meadow-grass-'+i,'Herba del marge '+(i+1),'plants','grass',x*850,y*850,y*850),variant:i})),
  ...Array.from({length:4},(_,i)=>element('drifting-leaf-'+i,'Fulla al vent '+(i+1),'plants','leaf',153,263+i*102,318+i*102,
    [[153,263+i*102],[390,295+i*102-3],[680,348+i*102]],.7+i*.17)),
  ...Array.from({length:7},(_,i)=>{
    const x=i%2?650:213,y=i%2?281:544
    return element('canopy-leaf-'+i,'Fulla de capçada '+(i+1),'plants','leaf',x,y,y+58,
      [[x,y],[x+16,y+21],[x+33,y+44],[x+41,y+64]],2.9,.67)
  }),
  ...Array.from({length:8},(_,i)=>{
    const x=204+(i%4)*136,y=272+Math.floor(i/4)*246
    return element('wood-glint-'+i,'Espurna del jardí '+(i+1),'animals','glint',x,y,y+14)
  }),
]
