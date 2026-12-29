# Aim alanının odası: gece atış salonu. 180x114 derecelik panorama çizer.
# python3 araclar/aim/oda.py <çıktı.png> <genişlik> <örnek>
import bpy,sys,math,random
CIK,GEN,ORN=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
# 4. değer: taban (yalnız arka duvarın ortası, yazısız), yazi1 / yazi2 (yalnız tabelanın ışığı, tek satır / iki satır). 5. değer: yazı tipi
MOD=sys.argv[4] if len(sys.argv)>4 else '';FONT=sys.argv[5] if len(sys.argv)>5 else ''
YAZI=MOD.startswith('yazi')
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def mat(ad,renk,p=.6,m=0,isik=0,kur=None):
    M=bpy.data.materials.new(ad);M.use_nodes=True;n=M.node_tree.nodes;l=M.node_tree.links;b=n['Principled BSDF'];b.inputs['Base Color'].default_value=(*renk,1);b.inputs['Roughness'].default_value=p;b.inputs['Metallic'].default_value=m
    if YAZI and ad!='tabela':isik=0
    if isik:b.inputs['Emission Color'].default_value=(*renk,1);b.inputs['Emission Strength'].default_value=isik
    if kur:kur(n,l,b)
    return M
def doku(n,l,b,o1,o2,r1,r2,k1,k2,kab):
    t=n.new('ShaderNodeTexCoord');a=n.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=o1;a.inputs['Detail'].default_value=12;a.inputs['Roughness'].default_value=.65;l.new(t.outputs['Object'],a.inputs['Vector'])
    c=n.new('ShaderNodeTexNoise');c.inputs['Scale'].default_value=o2;c.inputs['Detail'].default_value=8;l.new(t.outputs['Object'],c.inputs['Vector'])
    R=n.new('ShaderNodeValToRGB');R.color_ramp.elements[0].position=.32;R.color_ramp.elements[1].position=.7;R.color_ramp.elements[0].color=(*k1,1);R.color_ramp.elements[1].color=(*k2,1);l.new(a.outputs['Fac'],R.inputs['Fac']);l.new(R.outputs['Color'],b.inputs['Base Color'])
    P=n.new('ShaderNodeMapRange');P.inputs['From Min'].default_value=.42;P.inputs['From Max'].default_value=.62;P.inputs['To Min'].default_value=r1;P.inputs['To Max'].default_value=r2;l.new(a.outputs['Fac'],P.inputs['Value']);l.new(P.outputs['Result'],b.inputs['Roughness'])
    B=n.new('ShaderNodeBump');B.inputs['Strength'].default_value=kab;B.inputs['Distance'].default_value=.02;l.new(c.outputs['Fac'],B.inputs['Height']);l.new(B.outputs['Normal'],b.inputs['Normal'])
zemin=mat('zemin',(.03,.03,.03),kur=lambda n,l,b:doku(n,l,b,.55,30,.05,.42,(.014,.013,.012),(.055,.05,.045),.10))
beton=mat('beton',(.1,.1,.1),kur=lambda n,l,b:doku(n,l,b,.9,22,.55,.85,(.045,.042,.040),(.12,.112,.10),.35))
koyu=mat('koyu',(.012,.012,.013),.42,.2);celik=mat('celik',(.09,.085,.08),.38,.9);sari=mat('sari',(.92,.50,.012),.42)
isik=mat('isik',(1,.46,.035),isik=11);beyaz=mat('beyaz',(1,.80,.50),isik=15);kirmizi=mat('kirmizi',(1,.05,.02),isik=9);kum=mat('kum',(.02,.02,.022),.95)
def kutu(x,y,z,a,b,c,m,pah=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.scale=(a,b,c);bpy.ops.object.transform_apply(location=False,scale=True);o.data.materials.append(m)
    if pah:
        q=o.modifiers.new('p','BEVEL');q.width=min(pah,min(a,b,c)*.4);q.segments=2
    return o
# salon: x sağ, y ileri, z yukarı. Kamera (0,0,1.7), arka duvar y=13
G,U,Y=9.2,13,6.4
kutu(0,8,-.05,24,30,.1,zemin,0)
for i in range(-4,5):                                    # arka duvarın beton panelleri
    for k in range(3):kutu(i*2.3,U+.3,1.1+k*2.2,2.26,.6,2.16,beton,.03)
kutu(0,8,Y+.15,24,30,.3,koyu,0)
for s in(-1,1):
    for j in range(9):
        y=-3+j*2.6
        for k in range(3):kutu(s*(G+.3),y,1.1+k*2.2,.6,2.55,2.16,beton,.03)
    for j in range(7):                                   # kolonlar ve dikey ışıklar
        y=1.6+j*2.6;kutu(s*(G-.18),y,Y/2,.42,.42,Y,celik,.03);kutu(s*(G-.42),y,2.9,.05,.09,4.6,isik,0)
    kutu(s*(G-.35),8,.28,.5,26,.56,koyu,.05);kutu(s*(G-.62),8,.05,.04,26,.05,isik,0)
# arka duvar: hedef bölgesini çevreleyen ışıklı çerçeve ve içinde ses kesici kaburgalar
for z,h in((.75,.09),(5.65,.09)):kutu(0,U-.14,z,13.6,.12,h,isik,0)
for s in(-1,1):kutu(s*6.8,U-.14,3.2,.09,.12,4.99,isik,0)
for i in range(67):kutu(-6.6+i*.2,U-.10,3.2,.09,.22,4.7,kum,.015)
# kabartma işaret: Dost'un oku ve iki karesi
def ok(x,z,b,m):
    P=[(0,0),(.42,0),(1,.5),(.42,1),(0,1),(.58,.5)];v=[((p[0]-.5)*b+x,U-.22,(p[1]-.5)*b*1.35+z) for p in P];v+=[(a,U-.36,c) for a,_,c in v]
    n=6;f=[tuple(range(n-1,-1,-1))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)];M=bpy.data.meshes.new('ok');M.from_pydata(v,[],f);M.update();o=bpy.data.objects.new('ok',M);S.collection.objects.link(o);M.materials.append(m);bpy.context.view_layer.objects.active=o
    o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent();bpy.ops.object.mode_set(mode='OBJECT')
def yuz(n,l,b):   # harfin yüzü bakınca sarı kalsın, çevresini yine güçlü aydınlatsın
    P=n.new('ShaderNodeLightPath');R=n.new('ShaderNodeMapRange');R.inputs['To Min'].default_value=9;R.inputs['To Max'].default_value=1.55;l.new(P.outputs['Is Camera Ray'],R.inputs['Value']);l.new(R.outputs['Result'],b.inputs['Emission Strength'])
    b.inputs['Base Color'].default_value=(.02,.01,0,1)
def tabela(t,z,boy,en):   # harfler: koyu gövde, yanan ön yüz, arkasında duvara vuran ışık
    for ad,on,kal,m in(('g',-.20,.10,mat('govde',(.02,.018,.015),.4,.6)),('y',-.33,.012,mat('tabela',(1,.50,.035),.5,0,9,yuz))):
        c=bpy.data.curves.new(ad,'FONT');c.body=t;c.font=bpy.data.fonts.load(FONT);c.align_x='CENTER';c.size=1;c.extrude=kal;c.space_character=1.04;o=bpy.data.objects.new(ad,c);S.collection.objects.link(o);o.data.materials.append(m);bpy.context.view_layer.update()
        k=min(boy/.70,en/o.dimensions.x);o.scale=(k,k,1);o.rotation_euler=(math.pi/2,0,0);o.location=(0,U+on,z-.35*k)
if MOD=='yazi1':tabela('500+ OYUN',3.2,2.7,12.2)
if MOD=='yazi2':tabela('500+',4.35,2.0,6.4);tabela('OYUN',2.05,2.0,6.4)
# tavan: kirişler, sarkan lambalar, borular
for j in range(9):kutu(0,-2+j*2.4,Y-.22,20,.22,.36,celik,.02)
for x in(-5.2,-1.75,1.75,5.2):kutu(x,8,Y-.52,.10,28,.10,celik,.01)
for x in(-3.4,3.4):
    for j in range(6):
        y=2.2+j*2.7;kutu(x,y,Y-1.02,.36,1.75,.13,koyu,.02);kutu(x,y,Y-1.095,.24,1.62,.02,beyaz,0)
        for t in(-.7,.7):kutu(x,y+t,Y-.75,.015,.015,.5,celik,0)
for x,r in((-7.6,.16),(-7.1,.10),(7.5,.14)):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=28,location=(x,8,Y-.75),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(celik)
# yerdeki atış şeritleri
for x in(-4.4,-1.47,1.47,4.4):kutu(x,7.4,.004,.07,10.2,.008,sari,0)
kutu(0,2.3,.004,8.87,.10,.008,sari,0)
for x in(-8,8):kutu(x,U-.35,5.9,.35,.12,.12,kirmizi,.01)
# gövdesi görünmeyen yumuşak ışıklar
def alan(x,y,z,b,g,r,rot):
    L=bpy.data.lights.new('a','AREA');L.energy=g;L.size=b;L.color=r;o=bpy.data.objects.new('a',L);o.location=(x,y,z);o.rotation_euler=rot;S.collection.objects.link(o);o.visible_camera=False;o.visible_glossy=False
if not YAZI:
    alan(0,8,5.6,7,170,(1,.66,.32),(math.radians(-24),0,0));alan(0,-3,5,7,170,(.35,.55,1),(math.radians(62),0,0))
    for s in(-1,1):alan(s*8.2,5,3,5,70,(1,.50,.08),(0,math.radians(90*s),0))
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.02,.028,.05,1);W.node_tree.nodes['Background'].inputs[1].default_value=0 if YAZI else .25
# hafif sis
C=bpy.data.cameras.new('k');o=bpy.data.objects.new('k',C);o.location=(0,0,1.7);o.rotation_euler=(math.pi/2,0,0);S.collection.objects.link(o);S.camera=o
C.type='PANO';p=C if hasattr(C,'panorama_type') else C.cycles;p.panorama_type='EQUIRECTANGULAR';p.longitude_min,p.longitude_max=-math.pi/2,math.pi/2;p.latitude_min,p.latitude_max=-math.radians(57),math.radians(57)
S.render.engine='CYCLES';c=S.cycles
kart=''                                                  # ekran kartı varsa o çizer
try:
    q=bpy.context.preferences.addons['cycles'].preferences
    for t in('OPTIX','CUDA','HIP'):
        try:q.compute_device_type=t;q.get_devices()
        except Exception:continue
        if any(d.type==t for d in q.devices):
            for d in q.devices:d.use=d.type==t
            c.device='GPU';kart=t;break
except Exception as e:print('ekran karti yok',e)
print('=== cizen:',kart or 'islemci',flush=True)
c.samples=ORN;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=7;c.glossy_bounces=4;c.diffuse_bounces=4;c.sample_clamp_indirect=6
S.render.resolution_x=GEN;S.render.resolution_y=round(GEN*114/180);S.render.resolution_percentage=100;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
# 6. değer: yalnız bir bölge çizilsin: "yarı en,alt,üst" derece. Tam panorama boyunda kalır, yalnız o yer dolu gelir
B6=[float(q) for q in sys.argv[6].split(',')] if len(sys.argv)>6 else [11,-1,16] if MOD=='taban' else None
if B6:
    S.render.use_border=True;S.render.use_crop_to_border=len(sys.argv)>6;S.render.border_min_x,S.render.border_max_x=.5-B6[0]/180,.5+B6[0]/180;S.render.border_min_y,S.render.border_max_y=.5+B6[1]/114,.5+B6[2]/114
S.render.image_settings.file_format='PNG';S.render.image_settings.color_depth='16';S.render.filepath=CIK;S.render.threads_mode='AUTO';bpy.ops.render.render(write_still=True)
