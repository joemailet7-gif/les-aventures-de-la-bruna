"""Render de comprovació del model editable, sense modificar-lo."""
import bpy
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(root/'art'/'models'/'serpent-tobogan.blend'))
scene=bpy.context.scene
scene.render.engine='CYCLES'; scene.cycles.samples=24
scene.render.resolution_x=900; scene.render.resolution_y=700; scene.render.resolution_percentage=100
scene.world.color=(.23,.23,.23)
bpy.ops.object.camera_add(location=(3,-9,9)); camera=bpy.context.object
target=Vector((-4.35,1.4,1.2)); camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'; camera.data.ortho_scale=6.8; scene.camera=camera
for pos,power,size in [((-7,-4,10),1250,6),((3,5,7),850,6)]:
    bpy.ops.object.light_add(type='AREA',location=pos); light=bpy.context.object
    light.data.energy=power; light.data.shape='DISK'; light.data.size=size
    light.rotation_euler=(target-light.location).to_track_quat('-Z','Y').to_euler()
scene.render.image_settings.file_format='PNG'
scene.render.filepath=str(root/'art'/'models'/'serpent-tobogan-prova.png')
bpy.ops.render.render(write_still=True)
