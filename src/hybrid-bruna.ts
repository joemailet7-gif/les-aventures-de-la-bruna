import * as T from 'three'
import { Bruna } from './actors'

/** Personatge tridimensional sobre un fons il·lustrat; el Canvas ordena les capes. */
export class HybridBruna {
  private scene=new T.Scene()
  private camera=new T.OrthographicCamera(-1.15,1.15,1.15,-1.15,.1,30)
  private renderer:T.WebGLRenderer
  private hero=new Bruna()
  readonly canvas:HTMLCanvasElement

  constructor(){
    this.renderer=new T.WebGLRenderer({alpha:true,antialias:true,premultipliedAlpha:true})
    this.renderer.setSize(256,256,false)
    this.renderer.setPixelRatio(1)
    this.renderer.setClearColor(0,0)
    this.renderer.outputColorSpace=T.SRGBColorSpace
    this.renderer.toneMapping=T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure=1.22
    this.canvas=this.renderer.domElement
    this.camera.position.set(0,3.9,7);this.camera.lookAt(0,.85,0)
    this.scene.add(new T.HemisphereLight('#fff1cc','#56666b',2.15))
    const sun=new T.DirectionalLight('#ffe0aa',2.1);sun.position.set(-8,13,6);this.scene.add(sun)
    const fill=new T.DirectionalLight('#87c6d7',.65);fill.position.set(8,6,-10);this.scene.add(fill)
    this.scene.add(this.hero.root)
  }
  render(dt:number,moving:boolean,dx:number,dy:number){
    this.hero.update(dt,moving,dx,dy)
    this.renderer.render(this.scene,this.camera)
    return true
  }
  celebrate(){this.hero.celebrate()}
  private release(root:T.Object3D){
    root.traverse(o=>{
      if(!(o instanceof T.Mesh))return
      o.geometry.dispose()
      for(const m of ([] as T.Material[]).concat(o.material))m.dispose()
    })
  }
  dispose(){this.release(this.scene);this.renderer.dispose();this.renderer.forceContextLoss()}
}
