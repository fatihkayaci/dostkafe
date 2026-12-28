import sys;sys.path.insert(0,'/root/w/sf2')
from ort import *
import onnxruntime as ort_
s1=ort_.InferenceSession('/root/w/model/isnet-general-use.onnx',providers=['CPUExecutionProvider']);s2=ort_.InferenceSession('/root/w/model/u2net_human_seg.onnx',providers=['CPUExecutionProvider'])
def run(s,im,n,mu,sd):
    x=cv2.resize(im,(n,n),interpolation=cv2.INTER_AREA)[:,:,::-1].astype('f4');x=x/x.max();x=((x-mu)/sd).transpose(2,0,1)[None].astype('f4')
    o=s.run(None,{s.get_inputs()[0].name:x})[0][0,0];o=(o-o.min())/(o.max()-o.min());return cv2.resize(o,(im.shape[1],im.shape[0]))
def pad(im):h,w=im.shape[:2];p=(h-w)//2;return cv2.copyMakeBorder(im,0,0,p,p,cv2.BORDER_REPLICATE),p,w
def mat(r):
    b=np.clip((r.astype('f4')/255)**.7*255*1.15,0,255).astype('u1')
    q,p,w=pad(b);a=run(s1,q,1024,.5,1.)[:,p:p+w];c=run(s2,q,320,np.array([.485,.456,.406]),np.array([.229,.224,.225]))[:,p:p+w];return a,c
if __name__=='__main__':
    out=[]
    for i in(118,124,130,136,142,146):
        r=rO(i);a,c=mat(r);g=np.full_like(r,(60,160,60));v=lambda m:(r*m[...,None]+g*(1-m[...,None])).astype('u1');out.append(np.vstack([v(a),v(c)]))
    cv2.imwrite('mat.jpg',cv2.resize(np.hstack(out),None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA))
