"""Genera el mapa de profunditat alineat amb illustrat/bosc.webp."""
import bpy
import struct
import sys
import zlib
from pathlib import Path
from mathutils import Vector

source, output = map(Path, sys.argv[sys.argv.index('--')+1:])
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(source))

width, height = 1000, 720
target = Vector((0, 0, .03))
toward_camera = Vector((13.5, -19, 15.5)).normalized()
right = Vector((19, 13.5, 0)).normalized()
up = toward_camera.cross(right)
scale = 25 / width
scene = bpy.context.scene
depsgraph = bpy.context.evaluated_depsgraph_get()
rows = bytearray()
for y in range(height):
    rows.append(0)
    start = target + up * ((height/2-y-.5)*scale) + toward_camera * 40
    for x in range(width):
        origin = start + right * ((x+.5-width/2)*scale)
        hit, point, *_ = scene.ray_cast(depsgraph, origin, -toward_camera, distance=60)
        depth = (point-target).dot(toward_camera) if hit else -16
        rows.append(max(0, min(255, round((depth+16)*8))))

def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind+data))

header=struct.pack('>IIBBBBB',width,height,8,0,0,0,0)
output.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',header)+chunk(b'IDAT',zlib.compress(rows,9))+chunk(b'IEND',b''))
print(f'Mapa de profunditat {width} × {height}: {output}')
