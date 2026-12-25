// Photo-informed schematic additions; dimensions are estimates, not measurements.
const white=[.86,.86,.82,1], timber=[.58,.42,.23,1], stone=[.91,.87,.78,1], gold=[.94,.66,.27,1], mirror=[.54,.67,.69,1];
function box(name,lo,hi,color,extra={}){
 const [x,y,z]=lo,[X,Y,Z]=hi;
 const corners=[[x,y,z],[X,y,z],[X,Y,z],[x,Y,z],[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]];
 const faces=[[[0,3,2,1],[0,0,-1]],[[4,5,6,7],[0,0,1]],[[0,1,5,4],[0,-1,0]],[[3,7,6,2],[0,1,0]],[[0,4,7,3],[-1,0,0]],[[1,2,6,5],[1,0,0]]];
 const p=[],n=[];for(const [f,normal] of faces)for(const i of [f[0],f[1],f[2],f[0],f[2],f[3]]){p.push(...corners[i]);n.push(...normal)}
 return {name,category:'fixture',color,p,n,...extra};
}
export const ledgePhone=[4.77,-.18,1.2575];
export const caddy2Anchor=position=>position===2?[4.17,-.68,.58]:[4.62,-1.42,.58];
export function installFixtures(data,phonePositions){
 data.meshes=data.meshes.filter(m=>m.name!=='mirror');
 const meshes=data.meshes;
 meshes.push(box('ledge stone shelf',[4.72,-1.53,1.14],[4.9,-.045,1.18],stone),
 box('ledge gold backing',[4.882,-1.52,1.18],[4.9,-.055,1.405],gold),
 box('ledge warm light strip',[4.74,-1.52,1.395],[4.79,-.055,1.409],[1,.85,.46,1]),
 box('ledge window-side return',[4.72,-.06,1.18],[4.9,-.04,1.41],stone),
 box('ledge shower-side return',[4.72,-1.54,1.18],[4.9,-1.52,1.41],stone),
 box('ledge gold trim',[4.716,-1.53,1.115],[4.735,-.045,1.14],gold),
 box('mirror cupboard body',[4.77,-1.52,1.41],[4.9,-.05,2.24],white));
 for(let i=0;i<3;i++){const y=-1.52+i*.49;meshes.push(box('mirror cupboard door '+i,[4.745,y+.004,1.415],[4.773,y+.486,2.23],mirror))}
 // Preserve the existing phone model shape. Position 4 uses a photo-based upright orientation.
 const body=box('iPhone ledge body',[4.767,-.215,1.18],[4.78,-.145,1.335],[.045,.047,.05,1]);
 const screen=box('iPhone ledge screen',[4.765,-.211,1.185],[4.768,-.149,1.33],[.025,.027,.03,1]);
 const support=box('iPhone ledge white support',[4.78,-.203,1.18],[4.825,-.153,1.285],white);
 phonePositions['4']={placement:{version:4,placement:'The Ledge',phone_centre_world_metres:ledgePhone,note:'Approximate photo-based placement'},meshes:[body,screen,support]};
 const [cx,cy]=caddy2Anchor(2);
 const caddyPhone=[cx+.04,cy,.7705];
 phonePositions['2']={placement:{version:2,placement:'Caddy 2',phone_centre_world_metres:caddyPhone,note:'Approximate photograph-based placement on top tray, Caddy 2 moved into its existing photo-based phone position'},meshes:[
 box('iPhone caddy body',[cx+.033,cy-.035,.693],[cx+.047,cy+.035,.848],[.045,.047,.05,1]),
 box('iPhone caddy screen',[cx+.031,cy-.031,.697],[cx+.034,cy+.031,.844],[.025,.027,.03,1]),
 box('iPhone caddy white support',[cx+.047,cy-.027,.693],[cx+.10,cy+.027,.795],white)
 ]};
 // Two selectable caddy 2 locations; the default is near the sink; the second is its existing moved phone placement.
 for(const pos of [1,2]){
 const [cx,cy]=caddy2Anchor(pos),x=cx-.15,y=cy-.0975,X=cx+.15,Y=cy+.0975;
 const add=(name,lo,hi,color)=>meshes.push(box('caddy2 '+name,lo,hi,color,{caddy2Position:pos}));
 for(const xx of [x,X-.018])for(const yy of [y,Y-.018])add('white frame leg',[xx,yy,.025],[xx+.018,yy+.018,.80],white);
 for(const yy of [y,Y-.018])add('white top rail',[x,yy,.782],[X,yy+.018,.80],white);
 for(const z of [.135,.405,.675]){
 add('timber tray base',[x+.018,y+.018,z],[X-.018,Y-.018,z+.018],timber);
 for(const xx of [x+.018,X-.033])add('timber tray rim',[xx,y+.018,z+.018],[xx+.015,Y-.018,z+.09],timber);
 for(const yy of [y+.018,Y-.033])add('timber tray rim',[x+.033,yy,z+.018],[X-.033,yy+.015,z+.09],timber);
 }
 }
 data.presets.push({id:'ledge',title:'The Ledge · Mirrored cupboard',pos:[3.35,-.42,1.62],target:[4.77,-.69,1.42],fov:55},{id:'caddy2',title:'Caddy 2 · Three-tier shelf',pos:[3.52,-1.12,1.10],target:caddy2Anchor(1),fov:52});
}
