import * as T from 'three'

const material=(color:string,roughness=.73)=>new T.MeshStandardMaterial({color,roughness})
const sphere=new T.SphereGeometry(1,24,16)
type Point=readonly [number,number,number]
const vector=([x,y,z]:Point)=>new T.Vector3(x,y,z)

function oval(parent:T.Object3D,name:string,at:Point,scale:Point,finish:T.Material){
  const mesh=new T.Mesh(sphere,finish)
  mesh.name=name
  mesh.position.copy(vector(at))
  mesh.scale.copy(vector(scale))
  mesh.castShadow=true
  mesh.receiveShadow=true
  parent.add(mesh)
  return mesh
}

function joint(parent:T.Object3D,name:string,at:Point){
  const group=new T.Group()
  group.name=name
  group.position.copy(vector(at))
  parent.add(group)
  return group
}

/** A single sculpted cap carries the soft flow from the side part through the hem. */
function hairCap(){
  const slices=96, rows=32
  const positions:number[]=[],colors:number[]=[],indices:number[]=[]
  const chestnut=new T.Color('#80552f'),gold=new T.Color('#bb854b')
  const tint=new T.Color()
  for(let row=0;row<=rows;row++){
    const t=row/rows
    for(let slice=0;slice<=slices;slice++){
      const azimuth=slice/slices*2*Math.PI
      const flow=t*(.17+.15*Math.sin(azimuth))+.08*Math.sin(t*6+azimuth)*t
      const a=azimuth+flow
      const front=T.MathUtils.smoothstep(Math.cos(a),.35,.95)
      const wave=Math.sin(a*5+.6)*.014
      const hem=.102+front*(.316+.048*Math.sin(a))+wave*(1-front)
      const theta=Math.acos((hem-.30)/.309)*Math.max(.004,t)
      const part=.046*Math.pow(1-t,3)
      const ridge=Math.sin(azimuth*17+t*3.1+1.2*Math.sin(azimuth*3+t*5))
      const ripple=(.005*ridge+.004*Math.sin(a*6-t*4))*Math.sin(theta)
      const tipWave=.010*Math.sin(a*6+.7)*t**5*(1-front)
      // Keep the fringe short and shape the ends just above the shoulders.
      const lower=T.MathUtils.smoothstep(t,.48,1)
      const length=1-T.MathUtils.smoothstep(Math.cos(a),.18,.82)
      const back=T.MathUtils.smoothstep(-Math.cos(a),.05,.95)
      const hemCurl=lower**2*(.014+.012*Math.sin(a*6-.4))
      const x=part+Math.sin(a)*(.294+ripple+tipWave+hemCurl*length)*Math.sin(theta)
      const z=-.016+Math.cos(a)*(.271+ripple+tipWave)*Math.sin(theta)-lower*length*(.019+.042*back)
      const y=.30+Math.cos(theta)*.309-lower*length*(.113+.032*back)
      positions.push(x,y,z)
      const highlight=.38+.18*Math.cos(azimuth-.8)+.095*ridge+.08*Math.sin(t*5-azimuth)
      colors.push(...tint.copy(chestnut).lerp(gold,highlight).toArray())
      if(row<rows&&slice<slices){
        const here=row*(slices+1)+slice,below=here+slices+1
        indices.push(here,below,here+1,here+1,below,below+1)
      }
    }
  }
  // Round the tips inwards so the lower edge has thickness in profile.
  const hemStart=rows*(slices+1)
  for(let i=0;i<=slices;i++){
    const current=hemStart+i
    const [x,y,z]=positions.slice(current*3,current*3+3)
    positions.push(x*.81,y+.033,z*.80-.013)
    colors.push(...chestnut.toArray())
    if(i<slices){
      const inner=current+slices+1
      indices.push(current,inner,current+1,current+1,inner,inner+1)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.56}))
  mesh.name='Cabellera ondulada'
  mesh.castShadow=true
  return mesh
}

function seam(parent:T.Object3D,points:Point[],width:number,finish:T.Material){
  const geometry=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vector)),18,width,6)
  const stitch=new T.Mesh(geometry,finish)
  parent.add(stitch)
  return stitch
}

export function explorerModel(){
  const model=new T.Group()
  const skin=material('#edaa7e'),ear=material('#d68769'),lip=material('#a75248')
  const hair=material('#76502d'),band=material('#9659a4',.53),bandLight=material('#ce8dc2',.61)
  const teal=material('#2d756b'),tealDark=material('#275c58'),tealLight=material('#479589')
  const coral=material('#b95946'),coralLight=material('#d77661'),denim=material('#555371')
  const suede=material('#744a31'),leather=material('#a76a3b'),rubber=material('#473c30')
  const gold=material('#dca654',.42),linen=material('#e4c397'),thread=material('#c58e69')
  const white=material('#f8ead7',.44),iris=material('#7d4e2b',.42),dark=material('#3e271d',.43),shine=material('#fffff5',.34)

  const torso=oval(model,'Cos de la jaqueta',[0,.77,0],[.252,.286,.171],teal)
  torso.rotation.x=-.06
  oval(model,'Vora de la jaqueta',[0,.535,0],[.235,.067,.165],tealDark)
  oval(model,'Cintura',[0,.495,0],[.207,.075,.135],denim)
  seam(model,[[.01,.52,.157],[.018,.68,.174],[.006,.87,.164],[.004,.97,.132]],.008,tealDark)
  for(const y of [.61,.73,.85])oval(model,'Botó de llautó',[.04,y,.174],[.019,.021,.01],gold)
  for(const side of [-1,1]){
    const pocket=oval(model,'Butxaca',[side*.145,.617,.138],[.076,.055,.023],tealLight)
    pocket.rotation.y=side*.38
    seam(model,[[side*.087,.651,.162],[side*.149,.657,.164],[side*.204,.65,.132]],.006,tealDark)
  }
  oval(model,'Motxilla de lona',[0,.788,-.198],[.216,.245,.135],suede)
  oval(model,'Solapa de cuir',[0,.872,-.288],[.21,.13,.066],leather)
  oval(model,'Butxaca de la motxilla',[0,.674,-.32],[.142,.083,.037],leather)
  seam(model,[[-.15,.84,-.323],[-.085,.791,-.343],[.075,.793,-.346],[.15,.844,-.322]],.006,linen)
  for(const side of [-1,1]){
    seam(model,[[side*.151,.59,.144],[side*.179,.81,.126],[side*.17,1.005,.006],[side*.157,.902,-.219]],.022,leather)
    oval(model,'Sivella de motxilla',[side*.162,.755,.145],[.022,.03,.012],gold)
    oval(model,'Sivella exterior',[side*.078,.79,-.335],[.021,.025,.012],gold)
  }
  oval(model,'Coll',[0,1.019,.007],[.113,.133,.08],skin)
  const scarf=oval(model,'Mocador de llana',[0,1.005,.023],[.183,.14,.077],coral)
  scarf.rotation.z=-.15
  seam(model,[[-.155,1.02,.085],[-.07,.958,.148],[.064,.961,.145],[.147,.99,.105]],.013,coralLight)
  const flap=oval(model,'Caient del mocador',[-.059,.912,.172],[.052,.109,.029],coral)
  flap.rotation.z=-.24
  for(let i=0;i<4;i++)seam(model,[[-.086+i*.018,.849,.186],[-.093+i*.018,.817,.187]],.004,coralLight)

  for(const [side,name] of [[-1,'L'],[1,'R']] as const){
    const arm=joint(model,'arm'+name,[side*.224,.941,-.002])
    const shoulder=oval(arm,'Espatlla',[side*.039,-.085,0],[.09,.143,.088],teal)
    shoulder.rotation.z=side*.21
    const elbow=joint(arm,'elbow'+name,[side*.063,-.179,.004])
    const lower=oval(elbow,'Màniga',[side*.023,-.06,0],[.072,.096,.073],teal)
    lower.rotation.z=side*.14
    oval(elbow,'Puny lila',[side*.035,-.129,.003],[.074,.045,.071],band)
    seam(elbow,[[side*.09,-.127,.044],[side*.035,-.134,.074],[-side*.015,-.128,.042]],.006,bandLight)
    oval(elbow,'Mà',[side*.036,-.174,.008],[.058,.073,.052],skin)
    oval(elbow,'Polze',[side*.002,-.166,.044],[.028,.036,.023],skin)

    const leg=joint(model,'leg'+name,[side*.113,.533,0])
    const upper=oval(leg,'Cuixa texana',[0,-.105,0],[.092,.145,.094],denim)
    upper.rotation.z=-side*.055
    const knee=joint(leg,'knee'+name,[0,-.231,0])
    oval(knee,'Cama texana',[0,-.073,.004],[.077,.127,.081],denim)
    const foot=joint(knee,'ankle'+name,[0,-.178,0])
    oval(foot,'Bota',[0,-.021,.031],[.092,.094,.125],suede)
    oval(foot,'Puntera',[0,-.05,.09],[.094,.062,.093],leather)
    oval(foot,'Sola',[0,-.094,.054],[.097,.024,.131],rubber)
    joint(foot,'sole'+name,[0,-.069,.048])
    for(let l=0;l<2;l++)seam(foot,[[-.046,.007-l*.018,.094],[0,.011-l*.02,.11],[.046,.005-l*.018,.094]],.006,linen)
  }

  const head=joint(model,'head',[0,1.063,.008])
  oval(head,'Cara',[0,.266,.027],[.263,.286,.222],skin)
  for(const side of [-1,1]){
    oval(head,'Orella',[side*.247,.236,.014],[.056,.075,.041],skin)
    oval(head,'Dins de l’orella',[side*.263,.236,.044],[.026,.044,.014],ear)
    const pivot=joint(head,side<0?'blinkL':'blinkR',[side*.091,.286,.206])
    pivot.rotation.y=side*.26
    oval(pivot,'Contorn de l’ull',[0,.004,0],[.063,.061,.035],lip)
    oval(pivot,'Blanc de l’ull',[0,0,.009],[.058,.054,.032],white)
    oval(pivot,'Iris',[side*-.007,-.002,.038],[.034,.042,.012],iris)
    oval(pivot,'Pupil·la',[side*-.007,-.003,.047],[.022,.029,.01],dark)
    oval(pivot,'Brillantor',[-.017,.016,.053],[.011,.013,.005],shine)
    oval(pivot,'Reflex petit',[.011,-.016,.054],[.005,.006,.004],shine)
    seam(head,[[side*.039,.359,.234],[side*.089,.371,.233],[side*.141,.361,.209]],.009,hair)
    const freckles=[[.083,.213,.235],[.106,.201,.232],[.124,.221,.231],[.143,.208,.217],[.165,.227,.209]] as const
    for(const [x,y,z] of freckles)oval(head,'Piga',[side*x,y,z],[.0053,.0053,.0034],thread)
  }
  const nose=oval(head,'Nas',[0,.227,.24],[.041,.042,.044],skin)
  nose.rotation.x=-.20
  seam(head,[[-.062,.161,.228],[-.031,.146,.237],[.014,.143,.239],[.063,.161,.228]],.0068,lip)
  seam(head,[[-.033,.139,.224],[0,.134,.227],[.032,.141,.227]],.0035,ear)

  const hairTips=joint(head,'hairTips',[0,0,0])
  hairTips.add(hairCap())
  const headband:Point[]=[]
  for(let i=0;i<=18;i++){
    const a=i*Math.PI/18
    headband.push([-.279*Math.cos(a),.28+.323*Math.sin(a)+.012*Math.sin(i*1.95),.067+.081*Math.sin(a)])
  }
  seam(hairTips,headband,.023,band)
  seam(hairTips,headband.map(([x,y,z])=>[x*.992,y+.009,z+.017] as const),.006,bandLight)
  return model
}
