"""Generate source-letter masks for Version 2 canvas headings.

Development utility: requires opencv-python and numpy. Review the contact sheets
from v2-heading-pixel-review.cjs after regenerating; never infer masks at runtime.
Original JPG artwork is read only.
"""
import re
import cv2,json,numpy as np
from pathlib import Path
ROOT=Path(__file__).resolve().parent
cases=[]
for source in sorted(ROOT.glob('*-v2-*.js')):
 if source.name=='peso-v2-back.js':continue
 text=source.read_text(encoding='utf-8')
 cases.append({'id':re.search(r"const \w+_ID='([^']+)'",text)[1], 'groups':json.loads(re.search(r'const \w+Groups=(\[.*?\])\.map',text,re.S)[1])})
out={};bad=[]
for case in cases:
 key=case['id']
 if key=='peso-v2-back':continue
 im=cv2.resize(cv2.imread(str(ROOT/'template-artwork'/(key+'.jpg'))),(3508,2480));rows=[]
 for i,g in enumerate(case['groups']):
  if 'headerY' not in g:rows.append(None);continue
  x,y,w,h=g.get('headerX',28+g.get('panel',0)*1172),g['headerY'],g.get('headerW',1116),g.get('headerH',70)
  if key=='ginsey-oslob-v2-back':x,w,h=1231,1050,98
  if key=='alkeia-talamban-v2-front' and i>=5:x,y,w,h=1207,y+4,1070,101
  if key=='welmart-inayawan-v2-front':h=106 if i>=5 else 90
  panel=int((x+w/2)/(3508/3));l=max(int(panel*3508/3)+8,int(x)-200);r=min(int((panel+1)*3508/3)-8,int(x+w)+160);t=max(0,int(y)-40);bt=min(2480,int(y+h)+100 if 'more' in g['name'].lower() else int(y+h)+45)
  if key=='welmart-inayawan-v2-front' and i in (3,4):l=max(l,585 if i==4 else 0);r=min(r,585 if i==3 else 3508)
  roi=im[t:bt,l:r]
  if key.startswith(('kazumi-dauis','home-express-tisa')): white=(roi.max(axis=2)<115).astype(np.uint8)*255
  elif key.startswith('kazumi-talibon') and not (key.endswith('front') and i>=4):white=((roi[:,:,2]>100)&(roi[:,:,1]<100)&(roi[:,:,0]<100)).astype(np.uint8)*255
  else:
   white=(roi.min(axis=2)>160).astype(np.uint8)*255
   if (key=='oneplus-clarin-v2-front' and i==5) or (key=='weldon-ubay-v2-front' and i==6) or (key in ('penny-hinigaran-v2-front','dyson-himamaylan-v2-back') and i==6):white=((roi[:,:,2]>170)&(roi[:,:,1]>150)).astype(np.uint8)*255
  n,labels,stats,_=cv2.connectedComponentsWithStats(white)
  candidates=[]
  for j,(cx,cy,cw,ch,area) in enumerate(stats[1:],1):
   if cx==0 or cy==0 or cx+cw>=r-l or cy+ch>=bt-t:continue
   if cw/ch>3 or area<18 or ch<14 or ch>max(100,h*.95) or cw>w*.85:continue
   center=cy+t+ch/2
   if key.startswith('mandarin-catmon') and cx+l < panel*3508/3+(250 if key.endswith('front') and i==4 else 190):continue
   if key.startswith('weldon-carcar') and cx+l < panel*3508/3+(240 if key.endswith('front') and i>=5 else 160):continue
   if key.startswith('unico-talisay') and cx+l < panel*3508/3+180:continue
   if abs(center-(y+h/2))>h*.65+(80 if 'more' in g['name'].lower() else 12):continue
   candidates.append((j,cx,cy,cw,ch,area,center))
  if not candidates:rows.append(None);bad.append((key,i,'missing'));continue
  # Text rows consist of repeated character-height components. Avoid stray borders.
  clusters=[]
  for item in candidates:
   peers=[z for z in candidates if abs(z[6]-item[6])<max(9,item[4]*.3) and .5<z[4]/item[4]<1.8]
   score=len(peers)*100+sum(z[3] for z in peers)-abs(item[6]-(y+h/2))*2
   clusters.append((score,peers))
  _,chosen=max(clusters,key=lambda a:a[0]);typical=np.median([z[4] for z in chosen])
  if h>120 or 'more' in g['name'].lower():
   centerline=float(np.median([z[6] for z in chosen]))
   chosen=[z for z in candidates if z[4]>.5*typical and z[4]<1.8*typical and abs(z[6]-centerline)<typical*1.6 and sum(abs(q[6]-z[6])<max(9,z[4]*.3) and .5<q[4]/z[4]<1.8 for q in candidates)>=4]
  m=np.zeros_like(white)
  cl=max(0,min(z[1] for z in chosen)-25);cr=min(r-l,max(z[1]+z[3] for z in chosen)+35);ct=max(0,min(z[2] for z in chosen)-10);cb=min(bt-t,max(z[2]+z[4] for z in chosen)+12)
  selected=[z[0] for z in chosen]
  # Include commas, dots and detached accents without absorbing a connected
  # white frame or highlight that happens to pass through the text bounds.
  selected += [j for j,(cx,cy,cw,ch,area) in enumerate(stats[1:],1) if cl<=cx and cx+cw<=cr and ct<=cy and cy+ch<=cb and cw<typical*.8 and ch<typical*.8]
  m=np.isin(labels,selected).astype(np.uint8)*255
  # Slanted and three-line lettering needs explicit windows: component row
  # clustering otherwise misses the raised first line or the leading C.
  windows={('weldon-carcar-v2-front',6):[(1500,1268,2125,1425),(1480,1425,2280,1515)],('sheldon-pinamungajan-v2-front',5):[(1260,1400,2290,1545)]}.get((key,i),[])
  if windows:
   m[:]=0
   for x1,y1,x2,y2 in windows:m[max(0,y1-t):min(bt-t,y2-t),max(0,x1-l):min(r-l,x2-l)]=white[max(0,y1-t):min(bt-t,y2-t),max(0,x1-l):min(r-l,x2-l)]
  if key=='weldon-ubay-v2-front' and i==6:
   m=np.isin(labels,[z[0] for z in candidates if z[6]<1600]).astype(np.uint8)*255
  if (key in ('penny-hinigaran-v2-front','dyson-himamaylan-v2-back') and i==6) or (key=='hanson-cadiz-v2-back' and i==5):
   m=np.isin(labels,[z[0] for z in candidates]).astype(np.uint8)*255
  m=cv2.dilate(m,np.ones((21,21),np.uint8))
  if key=='home-v2-front' and i==5:
   # The dark extrusion under "& MORE" crosses the white/gold banner edge.
   # White-letter detection misses it; restore that strip from clean flanks.
   m[1510-t:1566-t,1595-l:1910-l]=255
  ys,xs=np.where(m);ml,mr,mt,mb=xs.min(),xs.max()+1,ys.min(),ys.max()+1
  spans=[]
  for yy in range(mt,mb):
   xx=np.where(m[yy,ml:mr]>0)[0];edges=np.diff(np.r_[False,m[yy,ml:mr]>0,False].astype(int));starts=np.where(edges==1)[0];ends=np.where(edges==-1)[0]
   spans.append([int(v) for ab in zip(starts,ends) for v in ab])
  rows.append({'x':int(l+ml),'y':int(t+mt),'w':int(mr-ml),'h':int(mb-mt),'rows':spans,'label':[x,y,w,h],'fontSize':int(min(78,max(24,typical/0.74))),'color':('#111' if key.startswith(('kazumi-dauis','home-express-tisa')) else '#bb0016' if key.startswith('kazumi-talibon') and not (key.endswith('front') and i>=4) else '#fff'),'italic':not (key.startswith('amikka-bien-unido') and i<5) and not key.startswith(('felcon-bato','alkeia-balamban','kazumi-dauis','home-express-tisa','kazumi-talibon'))})
  if len(chosen)<4:bad.append((key,i,'few',len(chosen)))
 out[key]=rows
(ROOT/'v2-heading-masks.json').write_text(json.dumps(out,separators=(',',':')))
assert not bad, f'Heading masks need review: {bad}'
print('Headings',sum(map(len,out.values())),'issues',len(bad))
