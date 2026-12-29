# Aim hedefi: içi yanan, parçalı kabuklu küre. python3 araclar/aim/kure.py <çıktı.png>
import bpy,sys,math,bmesh
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def mat(ad,renk,p,m,e,ek=None):
    M=bpy.data.materials.new(ad);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*renk,1);b.inputs['Roughness'].default_value=p;b.inputs['Metallic'].default_value=m;b.inputs['Emission Color'].default_value=(*(ek or renk),1);b.inputs['Emission Strength'].default_value=e;return M
# oyuncuya bakan yüz -y: parlak kırmızı küre, içinde yanan halka ve göz, çevresinde koyu yuva
def dilim(y0,y1,m,r=1.0,n=40):   # y ekseni çevresinde dönel parça; y -1 (ön) ile 1 (arka) arası, açı olarak
    V=[];F=[];K=128
    for i in range(n+1):
        a=y0+(y1-y0)*i/n
        for k in range(K):t=k/K*2*math.pi;V.append((r*math.sin(a)*math.cos(t),-r*math.cos(a),r*math.sin(a)*math.sin(t)))
    for i in range(n):
        for k in range(K):F.append((i*K+k,i*K+(k+1)%K,(i+1)*K+(k+1)%K,(i+1)*K+k))
    M=bpy.data.meshes.new('d');M.from_pydata(V,[],F);M.update();o=bpy.data.objects.new('d',M);S.collection.objects.link(o);M.materials.append(m)
    for q in M.polygons:q.use_smooth=True
    return o
kir=mat('kabuk',(.70,.035,.010),.30,.1,.10,(1,.07,.01));koy=mat('yuva',(.02,.008,.006),.5,.2,0);yan=mat('yan',(1,.55,.16),.5,0,5,(1,.46,.10));goz=mat('goz',(1,.80,.45),.4,0,7,(1,.66,.25))
R=math.radians
dilim(.001,R(9),goz,1.0);dilim(R(9),R(13),koy,.96);dilim(R(13),R(27),kir,1.0);dilim(R(27),R(29.5),koy,.95);dilim(R(29.5),R(36),yan,.985);dilim(R(36),R(38.5),koy,.95);dilim(R(38.5),R(64),kir);dilim(R(64),R(66),koy,.97);dilim(R(66),R(150),kir)
def alan(l,e,b,r):
    from mathutils import Vector
    L=bpy.data.lights.new('a','AREA');L.energy=e;L.size=b;L.color=r;a=bpy.data.objects.new('a',L);a.location=l;a.rotation_euler=(-Vector(l)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(a)
alan((-3,-3.2,4.2),330,1.1,(1,.90,.78));alan((4,2.2,1.5),700,2,(1,.62,.15));alan((-4,2.5,-1),380,2,(1,.40,.08));alan((0,-2,-5),70,3,(1,.55,.12))
C=bpy.data.cameras.new('c');C.type='ORTHO';C.ortho_scale=2.2;c=bpy.data.objects.new('c',C);c.location=(0,-6,0);c.rotation_euler=(math.pi/2,0,0);S.collection.objects.link(c);S.camera=c
S.render.engine='CYCLES';S.cycles.samples=160;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=440;S.view_settings.view_transform='Standard';S.view_settings.exposure=-.1
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=sys.argv[1];bpy.ops.render.render(write_still=True)
