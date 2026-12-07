import * as T from 'three'
import { makeSerpentTerrain, parkBenches, parkObjects, parkTrees } from './serpent-terrain'
import { parkTree, Sculpture, orb } from './scenery'
import { random } from './terrain'

export function buildSerpentPark(scene:T.Scene){
  const materials=new Map<T.ColorRepresentation,T.MeshStandardMaterial>()
  const material=(color:T.ColorRepresentation)=>{
    let mat=materials.get(color)
    if(!mat){mat=new T.MeshStandardMaterial({color,roughness:.83});materials.set(color,mat)}
    return mat
  }
  function mesh(geometry:T.BufferGeometry,color:T.ColorRepresentation,x:number,y:number,z:number,parent:T.Object3D=scene){
    const part=new T.Mesh(geometry,material(color))
    part.position.set(x,y,z);part.castShadow=true;part.receiveShadow=true
    parent.add(part)
    return part
  }
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,color:T.ColorRepresentation,parent=scene as T.Object3D)=>
    mesh(new T.BoxGeometry(w,h,d),color,x,y,z,parent)
  const sphere=(x:number,y:number,z:number,r:number,color:T.ColorRepresentation,parent=scene as T.Object3D)=>
    mesh(new T.IcosahedronGeometry(r,1),color,x,y,z,parent)
  function pole(a:readonly number[],b:readonly number[],radius:number,color:T.ColorRepresentation){
    const start=new T.Vector3(...a),end=new T.Vector3(...b),direction=end.clone().sub(start)
    const center=start.clone().addScaledVector(direction,.5)
    const part=mesh(new T.CylinderGeometry(radius,radius,direction.length(),8),color,center.x,center.y,center.z)
    part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize())
  }
  const wood='#a96a36', gold='#f3c472'
  const terrain=makeSerpentTerrain(T)
  scene.add(terrain.top,terrain.cliff)
  const water=box(0,-.14,-6.03,18.4,.12,2.34,'#299eb4')
  water.material=new T.MeshStandardMaterial({color:'#32a7bb',roughness:.28})
  const ripples=Array.from({length:22},(_,i)=>{
    const streak=box(0,-.074,-7.07+(i%6)*.39,.42+(i%4)*.18,.006,.031,i%2?'#7bd2d7':'#4cbdc9')
    streak.castShadow=false
    return streak
  })
  for(let i=0;i<12;i++)box(5.8,.019,-7.15+i*.21,1.95,.1,.2,'#ca8e52')
  for(const x of [4.86,6.74]){
    pole([x,.67,-7.24],[x,.67,-4.83],.08,wood)
    for(const z of [-7.18,-6,-4.89])box(x,.34,z,.13,.72,.13,wood)
  }
  const foliage=parkTrees.map(([x,z],i)=>{
    const crown=new T.Group()
    crown.position.set(x,0,z);scene.add(crown)
    crown.add(parkTree(i%5===0?1:0))
    return crown
  })
  // Petits grups de plantes i pedres en punts escollits, fora de la plaça.
  const garden=new Sculpture()
  for(const [x,z] of [[-8,4],[-7.8,-1.7],[-5.8,7.3],[2.8,7.7],[7.9,3.7],[7.6,-3.1],[-2.1,-4.4]]){
    for(let i=0;i<12;i++){
      const a=i*2.4, r=.18+(i%4)*.17, xx=x+Math.cos(a)*r, zz=z+Math.sin(a)*r
      garden.add(orb,['#718c47','#86a653','#9cb05a'][i%3],xx,.045,zz,.13,.05,.09,0,a)
      if(i%3===0)garden.add(orb,['#d9bd6a','#ee9c9a','#d8b5d4'][i%3],xx,.12,zz,.055,.065,.055)
    }
    garden.add(orb,'#9c9b80',x+.46,.10,z-.35,.22,.13,.17,.1,.5)
  }
  scene.add(garden.mesh())
  const beds=new Sculpture()
  for(const [bedIndex,[x,z]] of [[-6.1,5.5],[-7.1,-2.2],[-4.7,-4.1],[3.2,5.7],[7.2,1.7],[7.4,-3.0],[-1.0,-4.35]].entries()){
    for(let j=0;j<11;j++){
      const a=j*2.4,r=.18+(j%4)*.12,xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r
      beds.add(orb,['#4e7b3d','#6a9949','#84aa55'][j%3],xx,.12,zz,.26,.14,.2,0,a)
      if(j%2===0){
        const h=.20+(j%3)*.035
        for(let k=0;k<5;k++){
          const t=k*Math.PI*2/5
          beds.add(orb,['#f1c5ad','#efd99a','#d1b5cf','#e89da8'][bedIndex%4],xx+Math.cos(t)*.055,h,zz+Math.sin(t)*.055,.054,.032,.043,0,t)
        }
        beds.add(orb,'#eac85a',xx,h+.02,zz,.035,.028,.035)
      }
    }
    for(let j=0;j<5;j++){
      const a=j*Math.PI*2/5, xx=x+Math.cos(a)*.65,zz=z+Math.sin(a)*.44
      beds.add(orb,['#9c9e88','#aca991','#8c9682'][j%3],xx,.075,zz,.16,.1,.12,.1,a)
    }
  }
  scene.add(beds.mesh(false))
  // Vegetació baixa, amb la densitat i l'acabat facetat del bosc original.
  const plants=new Sculpture(),rand=random(451)
  const blade=new T.BufferGeometry()
  blade.setAttribute('position',new T.Float32BufferAttribute([-.07,0,0,.07,0,0,.018,.34,.025],3))
  blade.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2))
  blade.setIndex([0,1,2]);blade.computeVertexNormals()
  for(let i=0;i<680;i++){
    const x=(rand()*2-1)*8.75,z=(rand()*2-1)*8.7
    const plaza=Math.sqrt((x/6.9)**2+((z-2)/5)**2)
    if(plaza<1.04||(Math.abs(x)/9.05)**6+(Math.abs(z)/9.05)**6>.9||(z< -4.7&&z> -7.4)||Math.abs(x)<1.5&&z>6.3)continue
    const size=.48+rand()*.8, angle=rand()*Math.PI*2
    for(let j=0;j<3;j++)plants.add(blade,['#567d3f','#708e46','#9da95b','#497747'][(i+j)%4],x,.005,z,size,size,size,0,angle+j*2.1,.07)
    if(i%8===0){
      const h=.12+rand()*.1
      for(let j=0;j<5;j++){
        const a=j*Math.PI*2/5
        plants.add(orb,['#f3d18b','#e6a1a6','#e3d6b5','#bca5c8'][i%4],x+Math.cos(a)*.05,h,z+Math.sin(a)*.05,.045,.025,.035)
      }
      plants.add(orb,'#dcae51',x,h+.018,z,.03,.025,.03)
    }
    if(i%13===0)plants.add(orb,['#8c9380','#a79d87','#77877c'][i%3],x,.07,z,.17,.085,.12,.2,angle,.1)
  }
  const plantMesh=plants.mesh(false)
  ;(plantMesh.material as T.MeshStandardMaterial).side=T.DoubleSide
  scene.add(plantMesh)
  for(const [x,z] of parkBenches){
    for(const dx of [-.67,.67])box(x+dx,.22,z,.13,.47,.47,'#5a4b3c')
    for(const dz of [-.16,.04,.24])box(x,.46,z+dz,1.7,.1,.18,wood)
    for(const y of [.69,.87])box(x,y,z-.24,1.7,.15,.09,'#d89751')
  }
  const {maze,ropes,swing}=parkObjects
  // Les bardisses són volums de fullatge, amb petites flors i un sòcol de pedra.
  const hedge=new Sculpture()
  function hedgeRow(x:number,z:number,alongX:boolean,length:number){
    const count=Math.ceil(length/.24)
    for(let i=0;i<=count;i++){
      const d=-length/2+length*i/count,xx=x+(alongX?d:0),zz=z+(alongX?0:d)
      hedge.add(orb,i%3?'#628e3f':'#799d48',xx,.40,zz,.30,.43,.30,0,i*.8)
      hedge.add(orb,i%2?'#87ad55':'#9bb960',xx,.72,zz,.25,.20,.25,0,i*.9)
      hedge.add(orb,i%2?'#a59f83':'#b5ac8e',xx,.07,zz,.18,.09,.18,0,i*.7)
      if(i%4===1)hedge.add(orb,i%2?'#e9c1a2':'#e4d5a8',xx+.1,.79,zz-.06,.045,.035,.045)
    }
  }
  for(const dx of [-1.7,1.7])hedgeRow(maze.x+dx,maze.z,false,2.25)
  for(const dz of [-1.04,1.04])hedgeRow(maze.x,maze.z+dz,true,3.1)
  hedgeRow(maze.x-.6,maze.z,false,1.35)
  scene.add(hedge.mesh())
  const jewel=mesh(new T.OctahedronGeometry(.46),'#67e4f0',maze.x+.47,.67,maze.z)
  for(const dx of [-1,1])for(const dz of [-1,1])
    pole([ropes.x+dx*1.13,.08,ropes.z+dz*1.13],[ropes.x,2.45,ropes.z],.049,'#a47b47')
  for(const height of [.49,1.02,1.55]){
    const r=1.13*(1-height/2.45)
    for(const side of [-1,1]){
      pole([ropes.x-r,height,ropes.z+side*r],[ropes.x+r,height,ropes.z+side*r],.038,'#45a6c1')
      pole([ropes.x+side*r,height,ropes.z-r],[ropes.x+side*r,height,ropes.z+r],.038,'#45a6c1')
    }
  }
  sphere(ropes.x,2.44,ropes.z,.17,'#ecaf57')
  for(const dx of [-.93,.93]){
    box(swing.x+dx,1,swing.z,.15,2,.15,wood)
    pole([swing.x+dx,1.92,swing.z],[swing.x+dx*.42,.63,swing.z],.026,'#90683a')
  }
  mesh(new T.CylinderGeometry(.52,.44,.17,14),'#4da7d9',swing.x,.56,swing.z)
  const gardenPlants=[[-7.6,-3.65],[-6.7,6.7],[-4.4,6.3],[3.9,5.4],[7.4,1.5],[7.9,-2.6],[.05,-4.36],[2.8,-4.37]]
  const flowers=gardenPlants.map(([x,z],i)=>{
    const group=new T.Group();group.position.set(x,0,z);scene.add(group)
    for(let j=0;j<5;j++){
      const dx=Math.sin(j*2.4)*.33,dz=Math.cos(j*2.4)*.25,y=.27+(j%3)*.12
      box(dx,y/2,dz,.045,y,.045,'#4c913f',group)
      sphere(dx,y,dz,.12,['#ef88a3','#f2ca58','#bc8dd4'][(i+j)%3],group)
    }
    return group
  })
  const butterflies=Array.from({length:4},(_,i)=>{
    const root=new T.Group();scene.add(root)
    const wings=[-1,1].map(side=>{
      const wing=new T.Group();root.add(wing)
      const leaf=sphere(side*.105,0,0,.13,['#f7b973','#e798c1','#b79de6','#ffe192'][i],wing)
      leaf.scale.set(1,.13,.77)
      return wing
    })
    return {root,wings}
  })
  const leaves=Array.from({length:5},()=>{const leaf=sphere(0,0,0,.13,'#c4c661');leaf.scale.set(1,.16,.48);return leaf})
  return (time:number)=>{
    foliage.forEach((tree,i)=>{tree.rotation.z=.058*Math.sin(time*1.37+i);tree.rotation.x=.027*Math.sin(time+i)})
    flowers.forEach((plant,i)=>{plant.rotation.z=.16*Math.sin(time*2+i)})
    ripples.forEach((line,i)=>{line.position.x=((i*3.93+time*(.48+i%3*.12))%18)-9;line.scale.x=.5+.5*Math.sin(time*1.3+i)**2})
    butterflies.forEach(({root,wings},i)=>{
      const phase=time*.53+i*2
      root.position.set(-5+i*3+Math.sin(phase)*1.05,1+Math.sin(phase*1.7)*.29,2+Math.cos(phase)*1.16)
      root.rotation.y=phase
      wings.forEach((wing,j)=>wing.rotation.z=(j?1:-1)*Math.sin(time*17+i)*.86)
    })
    leaves.forEach((leaf,i)=>{
      const phase=(time*.12+i*.21)%1
      leaf.position.set(-6+phase*12,1.18+Math.sin(phase*Math.PI)*.65,3.4+i*.44+Math.sin(phase*11)*.37)
      leaf.rotation.set(time*1.9+i,time*.9,phase*7)
      const size=Math.min(1,phase*13,(1-phase)*13)
      leaf.scale.set(size,size*.16,size*.48)
    })
    jewel.rotation.y=time*.72
  }
}
