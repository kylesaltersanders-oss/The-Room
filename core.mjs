export const OBJECTS=[
 {id:'iphone',name:'iPhone · Position 1',description:'Illustrative object geometry.',anchor:[4.4,-.45,.75]},
 {id:'toilet',name:'Toilet',description:'Illustrative object geometry.',anchor:[4.70,-.27,.48]},
 {id:'sink',name:'Sink & tap',description:'Illustrative object geometry.',anchor:[4.65,-1.02,1.12]},
 {id:'screen',name:'Shower glass',description:'Illustrative object geometry.',anchor:[4.10,-1.54,1.13]},
 {id:'shower',name:'Shower fixtures',description:'Illustrative object geometry.',anchor:[4.67,-1.99,2.13]},
 {id:'caddy',name:'Caddy 1 · Shower',description:'Caddy 1 remains in the shower; no iPhone placement.',anchor:[3.48827,-2.34173,.49551]},
 {id:'caddy2',name:'Caddy 2 · Movable',description:'Normally near the sink; iPhone placement is on its top tray after it moves into position.',anchor:[4.62,-1.42,.58]},
 {id:'stool',name:'Stool',description:'Illustrative object geometry.',anchor:[3.6,-1.894,.44]},
 {id:'basket',name:'Washing basket',description:'Illustrative object geometry.',anchor:[3.10,-3.08,.34]},
 {id:'door',name:'Bathroom door',description:'Illustrative object geometry.',anchor:[3.72,-.71,1.5]},
 {id:'nightstand',name:'Nightstand',description:'Illustrative object geometry.',anchor:[2.87,-.43,.65]},
 {id:'bed',name:'Bed & headboard',description:'Illustrative object geometry.',anchor:[1.65,-1.35,.7]},
 {id:'wardrobe',name:'Wardrobe',description:'Illustrative object geometry.',anchor:[2.05,-2.77,1.65]},
 {id:'ring',name:'Ring camera',description:'Illustrative object geometry.',anchor:[1.5,-.16,1.18]},
 {id:'dolls',name:'Russian dolls',description:'Illustrative object geometry.',anchor:[1.69,-.15,1.25]},
 {id:'usb',name:'USB supply',description:'Illustrative object geometry.',anchor:[1.20,-.03,.36]}
];
export const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const unit=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function meshObject(name){if(name.startsWith('Ring '))return'ring';if(name.startsWith('Russian doll '))return'dolls';if(name.startsWith('USB '))return'usb';if(name.startsWith('washing basket'))return'basket';if(name.startsWith('caddy2 '))return'caddy2';if(name.startsWith('caddy '))return'caddy';if(name.startsWith('iPhone'))return'iphone';if(name.startsWith('toilet')||name.startsWith('flush plate'))return'toilet';if(/^(vanity|basin|tap|mirror)/.test(name))return'sink';if(/^(fixed shower glass|glass edge)/.test(name))return'screen';if(/^(shower drain|shower rail|shower head)/.test(name))return'shower';if(/^(ST stool|stool leg|folded stool)/.test(name))return'stool';if(/^(open ensuite door|door handle|door frame)/.test(name))return'door';if(/^(bedside\.001|drawer detail\.001)/.test(name))return'nightstand';if(/^(bed base|mattress|headboard$|pillow|duvet stripe)/.test(name))return'bed';if(name.startsWith('wardrobe'))return'wardrobe';if(/^C (device|rear mount|visible end|label patch|lens)/.test(name))return'ring';return null}
export function rayTriangle(origin,dir,p,offset){const a=p.slice(offset,offset+3),b=p.slice(offset+3,offset+6),c=p.slice(offset+6,offset+9);const e1=sub(b,a),e2=sub(c,a),h=cross(dir,e2),det=dot(e1,h);if(Math.abs(det)<1e-8)return Infinity;const inv=1/det,s=sub(origin,a),u=inv*dot(s,h);if(u<0||u>1)return Infinity;const q=cross(s,e1),v=inv*dot(dir,q);if(v<0||u+v>1)return Infinity;const t=inv*dot(e2,q);return t>.025?t:Infinity}
