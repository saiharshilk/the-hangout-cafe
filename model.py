import bpy as b,math as m, random as r,os
b.ops.wm.read_factory_settings(use_empty=True)
r.seed(8)
W,Y,R,B,G,D,T,L,A='fff1cf ffb913 e73c22 66b8d6 529748 243f48 c57a40 a7cc64 914525'.split()
materials={}
def finish(c):
 o=b.context.object
 if c not in materials:
  a=b.data.materials.new(c);a.diffuse_color=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1];materials[c]=a
 o.data.materials.append(materials[c]);return o
def box(c,x,z,y,w,d,h,q=.035):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,-z,y))
 o=finish(c);o.scale=w,d,h;b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if q:
  a=o.modifiers.new('soft','BEVEL');a.width=min(q,w*.46,d*.46,h*.46);a.segments=3;a.harden_normals=True
  b.ops.object.modifier_apply(modifier=a.name)
 return o
def ball(c,x,z,y,w,d,h):
 b.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,location=(x,-z,y))
 o=finish(c);o.scale=w,d,h
 for f in o.data.polygons:f.use_smooth=True
 return o
def post(c,x,z,y,w,h):
 b.ops.mesh.primitive_cylinder_add(vertices=24,radius=w,depth=h,location=(x,-z,y));return finish(c)
box(T,0,0,-.26,10,8,.56,.27);box(L,0,0,0,9.98,7.98,.22,.11)
box('ead2ac',-1,1.4,.12,7.7,4.85,.14,.07)
box('87969a',3.73,0,.12,2.15,7.88,.12)
for i in range(7):box(W,4.48,i-3,.185,.08,.5,.015)
box(W,-.7,-.22,1.72,5.6,3.45,3.08,.11)
for y,w,d,h,c in [(.38,5.75,3.56,.36,B),(3.32,6,3.85,.17,B),(3.49,6.13,3.98,.23,R),(3.64,5.98,3.84,.12,'ff7950'),(3.71,5.61,3.48,.07,T)]:box(c,-.7,-.22,y,w,d,h,.07)
for i in range(18):box(A,-3.32+i*.31,-.22,3.75,.045,3.4,.04)
box(W,-.7,1.62,3.39,5.61,.35,.94,.16)
for z in [1.54,-2]:
 for x,w in [(-2.22,2.02),(1.04,1.64),(-.5,1.14)]:
  door=x==-.5
  box(B,x,z,1.45,w,.18,2.23 if door else 1.78)
  box(D,x,z+(.1 if z>0 else -.1),1.51,w-.16,.09,1.46)
  for j in range(3):
   u=x+(j-1)*(w-.22)/3
   box('446570',u,z+(.155 if z>0 else -.155),1.53,(w-.27)/3,.018,1.31)
   if z>0 and not door:
    post(D,u,1.75,2.1,.015,.48);ball(Y,u,1.75,1.91,.13,.13,.11)
  if not door:box(T,x,z, .71,w+.13,.55,.13)
for i in range(19):
 x=-3.31+i*.29;c=[Y,W][i%2]
 box(c,x,1.91,2.65,.297,1,.095).rotation_euler.x=.39
 box(c,x,2.36,2.4,.295,.11,.28,.055);ball(c,x,2.36,2.29,.147,.06,.109)
box(B,2.13,0,1.58,.17,2.35,1.73);box(D,2.23,0,1.58,.07,2.12,1.52)
box(T,2.32,0,.91,.65,2.48,.13);box(Y,2.41,0,2.55,.84,2.63,.15)
box(R,2.54,0,2.91,.19,2.46,.59,.09)
for x,z in [(-4,1),(-4.18,-1.5),(1.87,-2.99),(-3.9,-3),(1.98,3.09)]:
 post(T,x,z,1,.135,1.92)
 for i in range(7):ball(r.choice([G,'80b53e','669f39']),x+r.uniform(-.49,.49),z+r.uniform(-.44,.44),r.uniform(1.75,2.58),.62,.62,.78)
for x,z in [(-3.29,2),(.27,2),(1.83,2),(-4,2.72),(-1.48,1.96)]:
 post('df6236',x,z,.43,.244,.48);post('ff9359',x,z,.64,.29,.12)
 for j in range(8):ball(G if j%2 else L,x+r.uniform(-.21,.21),z+r.uniform(-.18,.18),.86,.1,.11,r.uniform(.19,.45)).rotation_euler.y=r.uniform(-1,1)
for i in range(31):box(T,-4.65+i*.237,-3.88,.53,.2,.11,.92)
for x,z in [(-2.72,3),(.0,-2.96),(-1.96,-2.96)]:
 for u in [-.53,.53]:
  for v in [-.25,.25]:box(A,x+u,z+v,.48,.09,.11,.68)
 for v in [-.55,0,.55]:
  box(T,x,z+v,.8 if not v else .49,1.52,.68 if not v else .25,.105)
  if v:
   for u in [-.5,.5]:box(A,x+u,z+v,.32,.09,.1,.31)
post(W,-2.72,3,1.19,.04,2)
for j in range(12):
 a=j*m.pi/6
 o=ball(R if j%2 else W,-2.72+.48*m.cos(a),3+.48*m.sin(a),2.07,.59,.266,.125);o.rotation_euler=(0,.31,-a)
ball(R,-2.72,3,2.3,.105,.105,.11)
for x in [-4.69,2.48]:post(A,x,-3.54,1.33,.045,2.57)
for i in range(45):
 x=-4.69+i*.163;y=2.13+.48*((i-22)/22)**2
 box(D,x,-3.54,y,.18,.03,.03)
 if i%3==0:ball(Y,x,-3.54,y-.09,.075,.075,.1)
b.ops.object.select_all(action='SELECT');b.ops.object.join()
b.ops.export_scene.gltf(filepath=os.path.abspath('public/cafe.glb'),export_format='GLB')
# Preserve the palette across Blender material exporter versions
import json,struct
path='public/cafe.glb'
raw=open(path,'rb').read()
end=20+int.from_bytes(raw[12:16],'little')
doc=json.loads(raw[20:end])
for mat in doc['materials']:
 mat['pbrMetallicRoughness']['baseColorFactor']=list(materials[mat['name']].diffuse_color)
chunk=json.dumps(doc).encode()
chunk+=b' '*(-len(chunk)%4)
open(path,'wb').write(raw[:8]+struct.pack('<II',len(raw)-end+20+len(chunk),len(chunk))+raw[16:20]+chunk+raw[end:])
