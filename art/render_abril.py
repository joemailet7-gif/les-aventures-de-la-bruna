"""Model original articulable de l'Abril i postures per a la clariana."""
import bpy
import math
import sys
from pathlib import Path
from mathutils import Vector

sys.path.insert(0,str(Path(__file__).resolve().parent))
from genera_models import clear, ell, tube, mat, pivot, export

clear()
skin=mat('Pell de l’Abril',(.82,.48,.28))
hair=mat('Cabell ros',(.76,.44,.13))
hair_light=mat('Reflex ros daurat',(.97,.68,.28))
cloth=mat('Granota de color mora',(.32,.12,.34))
shirt=mat('Samarreta mel',(.95,.55,.12))
sole=mat('Soles de lli',(.88,.71,.48))
boot=mat('Bambes maragda',(.05,.29,.25))
cheek=mat('Galtes',(.94,.35,.25))
dark=mat('Ulls',(.038,.021,.016))
glint=mat('Reflex',(1,.96,.84))
root=pivot('Abril',(0,0,0))
ell('Samarreta',(0,.01,.65),(.23,.159,.249),shirt,root)
ell('Granota',(0,-.017,.52),(.226,.163,.19),cloth,root)
ell('Butxaca',(0,-.169,.59),(.093,.025,.059),cloth,root)
head=pivot('Cap',(0,0,.80));head.parent=root
ell('Cara',(0,-.012,.22),(.253,.214,.247),skin,head)
ell('Cabell',(0,.036,.31),(.257,.211,.204),hair,head)
for i in range(5):
    strand=ell('Serrell',(-.15+i*.074,-.122,.39),(.083,.072,.094),hair_light if i%2==0 else hair,head)
    strand.rotation_euler.y=-.41
ell('Monyo',(.135,.060,.485),(.136,.116,.109),hair,head)
ell('Cinta del monyo',(.125,.052,.438),(.103,.084,.032),shirt,head)
arms=[];eyes=[]
for s in (-1,1):
    tube('Tirant',[(s*.123,.08,.80),(s*.12,-.103,.78),(s*.10,-.164,.63)],.031,cloth,root)
    ell('Botó',(s*.105,-.172,.654),(.023,.012,.024),shirt,root)
    elbow=pivot('Braç',(s*.175,0,.75));elbow.parent=root;arms.append(elbow)
    ell('Màniga',(s*.05,0,-.066),(.077,.082,.104),shirt,elbow)
    ell('Avantbraç',(s*.082,-.012,-.168),(.053,.061,.10),skin,elbow)
    ell('Mà',(s*.089,-.045,-.236),(.055,.061,.061),skin,elbow)
    leg=pivot('Cama',(s*.107,.016,.422));leg.parent=root
    ell('Camal',(0,0,-.114),(.093,.105,.171),cloth,leg)
    ell('Bamba',(0,-.055,-.332),(.09,.135,.077),boot,leg)
    ell('Sola',(0,-.058,-.376),(.095,.137,.031),sole,leg)
    ell('Orella',(s*.246,-.005,.212),(.053,.044,.064),skin,head)
    eye=pivot('Parpella',(s*.087,-.203,.247));eye.parent=head;eyes.append(eye)
    ell('Ull',(0,0,0),(.036,.026,.047),dark,eye)
    ell('Lluentor',(-.008,-.023,.014),(.012,.009,.012),glint,eye)
    ell('Galta',(s*.133,-.179,.157),(.052,.021,.026),cheek,head)
ell('Nas',(0,-.214,.202),(.038,.029,.035),skin,head)
tube('Somriure',[(-.049,-.202,.126),(0,-.214,.103),(.051,-.202,.127)],.010,dark,head)

if '--model' in sys.argv:
    export('abril')
    sys.exit()

def light(name,pos,power,color,size):
    data=bpy.data.lights.new(name,'AREA'); data.energy=power; data.color=color; data.size=size
    ob=bpy.data.objects.new(name,data); bpy.context.collection.objects.link(ob); ob.location=pos
    ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()

out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(exist_ok=True,parents=True)
camera=bpy.data.objects.new('Càmera',bpy.data.cameras.new('Càmera'))
bpy.context.collection.objects.link(camera)
camera.location=(.78,-8,2.7)
camera.rotation_euler=(Vector((0,0,.70))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO';camera.data.ortho_scale=1.81
scene=bpy.context.scene;scene.camera=camera
light('Llum de tarda',(-3,-4,6),750,(1,.84,.67),4)
light('Rebot blau',(3,1,4),430,(.63,.80,1),3)
scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=False
scene.render.resolution_x=320;scene.render.resolution_y=320
scene.render.film_transparent=True
for i,name in enumerate(['abril','abril-gest']+['abril-festa-%02d'%i for i in range(16)]):
    root.rotation_euler.z=-.17
    if i==1:
        eyes[0].scale.z=eyes[1].scale.z=.12
        arms[1].rotation_euler.x=-.68
    if i>=2:
        t=(i-2)/15
        root.location.z=.12*math.sin(math.pi*t)
        for arm in arms:arm.rotation_euler.x=-1.7*math.sin(math.pi*t*.90)
        head.rotation_euler.y=.13*math.sin(t*math.tau)
    scene.render.filepath=str(out/f'{name}.png')
    bpy.ops.render.render(write_still=True)
