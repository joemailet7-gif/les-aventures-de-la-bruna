"""Model original i fotogrames de la pilota atrapada."""
import bpy
import math
import sys
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from genera_models import clear, ell, tube, mat, pivot, export

clear()
skin=mat('Pell d’en Marc',(.76,.39,.21))
cheek=mat('Galtes',(.90,.32,.20))
hair=mat('Rínxols rossos',(.76,.44,.13))
strand=mat('Reflex daurat',(.97,.68,.28))
red=mat('Samarreta teula',(.61,.091,.061))
cream=mat('Ribets de lli',(.96,.79,.57))
shorts=mat('Pantalons curts',(.034,.13,.19))
boot=mat('Bambes blaves',(.043,.24,.30))
eye=mat('Ulls foscos',(.046,.022,.014))
white=mat('Reflex',(1,.98,.88))
root=pivot('marc',(0,0,0))
ell('Samarreta',(0,0,.84),(.29,.194,.31),red,root)
ell('Coll de la samarreta',(0,0,1.085),(.173,.139,.047),cream,root)
ell('Pantalons',(0,.015,.60),(.275,.175,.14),shorts,root)
for z in [.82,.90]:
    tube('Ratlla de la samarreta',[(-.233,-.106,z),(-.121,-.173,z),(0,-.192,z),(.121,-.173,z),(.233,-.106,z)],.019,cream,root)
head=pivot('head',(0,0,1.10));head.parent=root
ell('Cara',(0,-.018,.252),(.293,.241,.303),skin,head)
ell('Cabell',(0,.047,.359),(.306,.230,.254),hair,head)
for i in range(7):
    x=(i-3)*.077
    curl=ell('Rínxol',(x,-.13+abs(x)*.17,.46+.069*math.sin(i*.60)),(.083,.092,.105),strand if i%3==0 else hair,head)
    curl.rotation_euler.y=-.46
ell('Nas',(0,-.253,.223),(.046,.039,.044),skin,head)
tube('Somriure',[(-.065,-.233,.155),(0,-.250,.128),(.074,-.231,.158)],.013,hair,head)
arms=[];legs=[];eyes=[]
for sign in [-1,1]:
    ell('Orella',(sign*.286,0,.245),(.064,.046,.076),skin,head)
    ell('Galta',(sign*.155,-.213,.191),(.057,.018,.029),cheek,head)
    blink=pivot('Parpella',(sign*.104,-.232,.279));blink.parent=head
    eyes.append(blink)
    ell('Ull',(0,0,0),(.043,.029,.054),eye,blink)
    ell('Lluentor',(-.008,-.023,.014),(.015,.01,.016),white,blink)
    tube('Cella',[(sign*.062,-.233,.358),(sign*.108,-.240,.371),(sign*.149,-.228,.355)],.012,hair,head)
    arm=pivot('Braç',(sign*.249,0,.992));arm.parent=root;arms.append(arm)
    ell('Màniga',(sign*.060,0,-.095),(.101,.104,.14),red,arm)
    ell('Avantbraç',(sign*.056,-.022,-.232),(.068,.072,.12),skin,arm)
    ell('Mà',(sign*.053,-.043,-.334),(.072,.073,.083),skin,arm)
    leg=pivot('Cama',(sign*.139,0,.58));leg.parent=root;legs.append(leg)
    ell('Camal',(0,0,-.078),(.123,.137,.15),shorts,leg)
    ell('Panxell',(0,-.002,-.245),(.075,.088,.12),skin,leg)
    ell('Mitjó',(0,-.008,-.346),(.082,.092,.072),cream,leg)
    ell('Bamba',(0,-.077,-.458),(.11,.164,.097),boot,leg)
    ell('Sola',(0,-.085,-.516),(.115,.166,.044),cream,leg)
ball=pivot('Pilota',(0,0,0))
ell('Cuir de la pilota',(0,0,0),(.146,.146,.146),cream,ball)
for ring in range(2):
    for i in range(5):
        a=(i+ring*.5)*math.tau/5
        z=.081 if ring else -.081
        direction=Vector((.121*math.cos(a),.121*math.sin(a),z)).normalized()
        panel=ell('Costura',tuple(direction*.140),(.041,.041,.009),shorts,ball)
        panel.rotation_euler=direction.to_track_quat('Z','Y').to_euler()
pole=tube('Canya de rescat',[(0,0,0),(0,0,1.45),(.03,0,2.95)],.023,mat('Canya',(.50,.29,.094)))

def light(name,pos,power,color,size):
    data=bpy.data.lights.new(name,'AREA');data.energy=power;data.color=color;data.size=size
    ob=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(ob)
    ob.location=pos;ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()

def pose(t):
    root.location=(0,0,0)
    root.rotation_euler.z=-.14
    head.rotation_euler.x=.15 if t<.47 else -.1
    for i,arm in enumerate(arms):
        arm.rotation_euler.x=.16
        arm.rotation_euler.y= -.12 if i==0 else .12
    for leg in legs:leg.rotation_euler.x=0
    for blink in eyes:blink.scale.z=.13 if .16<t<.24 else 1
    pole.location=(0,0,-5)
    ball.location=(0,0,-5)
    if t<0:return
    if t<.36:
        h=math.sin(t/.36*math.pi*.8)
        arms[1].rotation_euler.x=-1.4
        pole.location=(.34,-.32,-.42+h*.56)
        pole.rotation_euler.y=.25
        ball.location=(.93,-.25,2.74-.035*h)
    elif t<.91:
        u=(t-.36)/.55
        arms[0].rotation_euler.x=arms[1].rotation_euler.x=-1.29*u
        ball.location=(.93*(1-u),-.25-.29*u,2.74-1.78*u*u)
    elif t<1.34:
        arms[0].rotation_euler.x=arms[1].rotation_euler.x=-1.29
        ball.location=(0,-.52,.96)
    elif t<3.10:
        u=(t-1.34)/1.76
        tap=(u*3)%1
        feet=.14+1.02*4*tap*(1-tap)
        ball.location=(.10*math.sin(u*math.pi*4),-.49,feet if u>.13 else .96-6.1*u)
        legs[1 if int(3*u)%2 else 0].rotation_euler.x=-.74*max(0,1-tap*4)**2
        arms[0].rotation_euler.y=-.48;arms[1].rotation_euler.y=.48
    else:
        ball.location=(.58,-.41,.15)
        t=(t-3.10)/.5
        root.location.z=math.sin(math.pi*min(t,1))*.18
        for arm in arms:arm.rotation_euler.x=-2.4
        head.rotation_euler.x=-.14
    ball.rotation_euler.x=t*2.6

out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(parents=True,exist_ok=True)
if '--model' in sys.argv:
    for ob in [*ball.children,ball,pole]:bpy.data.objects.remove(ob,do_unlink=True)
    root.scale=(1,1,1.035)
    export('marc')
else:
    camera=bpy.data.objects.new('Càmera',bpy.data.cameras.new('Càmera'))
    bpy.context.collection.objects.link(camera)
    camera.location=(1,-9,3.25)
    camera.rotation_euler=(Vector((.11,0,1.41))-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.data.type='ORTHO';camera.data.ortho_scale=3.16
    scene=bpy.context.scene;scene.camera=camera
    light('Llum de tarda',(-3,-4,6),750,(1,.84,.67),4)
    light('Rebot blau',(3,1,4),430,(.63,.80,1),3)
    scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=False
    scene.render.resolution_x=320;scene.render.resolution_y=320;scene.render.resolution_percentage=100
    scene.render.film_transparent=True
    def render(name):
        scene.render.filepath=str(out/f'{name}.png')
        bpy.ops.render.render(write_still=True)

    if '--scene-only' in sys.argv:
        pose(-1)
        head.rotation_euler.x=-.26
        head.rotation_euler.z=.22
        arms[0].rotation_euler.y=1.96
        arms[0].rotation_euler.x=-.27
        render('marc-assenyala')
        pose(-1)
        head.rotation_euler.x=-.27
        for arm in arms:
            arm.rotation_euler.x=-1.33
        arms[0].rotation_euler.y=.35
        arms[1].rotation_euler.y=-.35
        render('marc-atrapa')
        sys.exit(0)

    for i,t in enumerate([-1,-.5]+[k/15 for k in range(56)]):
        pose(t)
        if i==1:head.rotation_euler.x=.31
        if i==1:
            arms[1].rotation_euler.x=-.53
            eyes[0].scale.z=eyes[1].scale.z=.14
        render(f'marc-{i:02}')

    for i in range(12):
        pose(-1)
        phase=i/12
        root.rotation_euler.z=.28
        head.rotation_euler.x=.20
        if i<8:
            stride=math.sin(i*math.pi/2)*.48*min(1,i/2)
            for j,leg in enumerate(legs):
                leg.rotation_euler.x=(-1)**j*stride
                arms[j].rotation_euler.x=(-1)**(j+1)*stride*.72
        else:
            # Draw back, strike with the instep, then follow through.
            legs[1].rotation_euler.x=(.58,-1.02,-.76,-.27)[i-8]
            arms[0].rotation_euler.y=-.35
            arms[1].rotation_euler.y=.31
        root.location.z=.036*math.sin(phase*math.tau*3)**2
        render(f'marc-juga-{i:02}')
