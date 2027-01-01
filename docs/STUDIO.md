# Mill Weir Studio · Last Bus Home

These are working notes from the initial build. See [Architecture](../ARCHITECTURE.md) and [Contributing](../CONTRIBUTING.md) for the current project layout.

Classic offline scripts attached to window, each file a strict IIFE. Metres x east, y up, z south, flat datum y=0 asphalt, pavements y=.12. Camera and vehicles face NORTH (-Z) at yaw=0, clockwise yaw radians, east=pi/2. Local to world x'=x*cos(yaw)-z*sin(yaw), z'=x*sin(yaw)+z*cos(yaw). Parade runs north from bridge near x=0. Moss please communicate spawn recommendation quickly.

## Moss · game/atlas.js defines window.atlas with arrays
- roads items {name, points:[[x,z],...], width:8, kind:'street'|'path'|'rural'|'motorway'|'roundabout'|'bridge'|'rail'}. Width is tarmac only, extra 2.3m pavement both sides for street/bridge; paths unpaved surroundings. Roundabouts specify sequence of circle edges in clockwise driving direction only and center island via parks. All other roads both directions. SHARE EXACT vertices at junctions for routing and traffic. 
- signals items [x,z] at shared vertices. I'll place signals & zebra markings automatically.
- buildings items {x,z,w,d,h,yaw,type,name,seed} center of footprint, FRONT faces local NORTH (-Z), w along local x, d along local z. You coordinate types & sizes with Fern. I'll collide these rectangles incl custom unless property solid:false. Place buildings including procedural infill yourself; leave room for pavements.
- water, parks, fields items {points:[[x,z],...],name, ...} simple polygons, can be concave. property trees:0..1 for density relative to normal, fields can have color (hex string). I'll handle hedges and individual trees automatically, atlas.trees optional [[x,z,height],...]. 
- pois items {name,x,z,area,kind} one accessible point per landmark / interest (area e.g. 'Leamington', kind freeform). 
- stops items {name,x,z} EXACT road vertices for bus routing. Provide atlas.lines items {name:'U1',stops:['stop name',...]} end to end; I'll reverse for return journey. 
## Kit · renderer API global window.G
- G.box(x,y,z,w,h,d,color,mat='plain',yaw=0,pitch=0,roll=0) centers, pitch about X, roll about Z. Color '#rrggbb' or integer 0xrrggbb. materials 'plain','brick','stone','slate','wood','glass' (window with sky sheen + some night emission),'metal','lit' (always glows), 'lamp' (glows at dusk), 'darkglass' (no emission), 'cloth','leaf','bark','grass','road','paving','water'.
- G.cyl(x,y,z,diameterX,h,diameterZ,color,mat,yaw,pitch,roll) centered Y-axis 10 sides; G.ball same args low poly rounded ellipsoid; G.cone same args pointed up. G.roof same args gable with ridge along X. G.tri([x,y,z],[x,y,z],[x,y,z],color,mat) double sided, CCW normal.
- G.sign(x,y,z,w,h,text,background,foreground,yaw=0) face -Z, one line, use sparingly. G.push(x,y,z,yaw=0,pitch=0,roll=0) nests transform applying to all calls incl signs; G.pop(). G.rand(integerSeed) returns seeded RNG function returning 0..1.
## Fern
- window.building(b,lod), b above, call G.push yourself then pop. lod=0 near (<65m), 1 medium (<150m), 2 far (<420m). Budget ordinary building aim <220 parts near, <45 medium, <8 far. Landmarks can use more. Renderer batches static instances in chunks.
## Pip · window.cast object
- cast.person(p,lod) p={x,z,y:0.12,yaw,seed,phase,speed,player:boolean,umbrella:boolean} phase radians of walk, speed m/s.
- cast.car(c,lod) c={type:'hatch'|'estate'|'van'|'bus'|'taxi',x,z,yaw,seed,speed,steer,brake,lights:boolean,route:'U1',destination:'University', ...} wheels y=0. add any optional props with defaults. 0=full,1=medium,2=far. 
- cast.drive(c,input,dt,blocked) mutates car state with input={gas,brake,left,right,handbrake} all boolean. blocked(x,z,radius) returns true if blocked. Seconds. 
- cast.init(atlas,graph) graph is array of nodes {x,z,id:number,edges:[{to:node,len,road}]} no rails, paths bidirectional. window.signal(node,yaw,hour) returns 'red'|'amber'|'green'|'prepare' for given APPROACH direction, node is destination. hour floating point 0..24.
- cast.update(dt,ctx) ctx={x,z,hour,rain,nearby:[cars including driven and buses],player:person or null if driving,blocked} rain 0..1, x,z camera focus, nearby static + driven and bus cars within 300m. cast.draw(ctx) draws traffic and peds. cast.traffic and cast.people arrays of currently active traffic cars, persons. cast.size(type) returns [width,length,height] metres. 
## Team
Notes markdown # Title then next line YYYY-MM-DD HH:MM:SS GMT | Name · role | Milestone then paragraphs. No private reasoning, no imagined events. Use shell date. Keep prose natural. I handle all git including notes. Let me know when ready for integration.
