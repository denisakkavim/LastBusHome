# Interior contract

Scripts run after venues and cast, before world.js. Register at script evaluation with window.rooms.add(spec). One spec per room. Geometry and triggers in metres in a local frame at the street threshold, local x across, y up, z into the interior. Local -Z faces OUT towards street. World door origin x,z and yaw (0 north, π/2 east). Convert local u,v to world X=x+u*cos(yaw)-v*sin(yaw), Z=z+u*sin(yaw)+v*cos(yaw). G.sign faces -Z.

    rooms.add({
      name:"The Students' Union", x:10,z:20,yaw:0,
      w:18,d:24,door:2.3, seamless:false,
      draw(lod){ /* floor, shell incl walls, ceiling, static furniture, cast */ },
      animate(t){ /* optional G.* additions in local frame, t seconds */ },
      blocks:[[x,z,width,depth,yaw]], // local furniture solids, yaw optional
      floor:(x,z)=>.12, // optional top level under feet
      lights:[[x,y,z,power]], // local warm pools up to 12, try power 1.5
      spots:[{x:2,z:4,title:'A receipt',text:'...'}], // F, within 2.6m
      zones:[{x:4,z:8,r:5,sound:'club',name:'The Copper Rooms'}], // optional
      sound:'pub', // or 'quiet','club','hall','cafe'
      aliases:['The Copper Rooms','The Dirty Duck'] // optional map searches
    })

I handle all G.push transforms, interaction, sound and player. Default floor top y=.12, draw the actual geometry. Room spans x=-w/2..w/2 and z=0..d. Engine automatically collides with perimeter except central threshold, add local blocks as needed. Leave path z=0..3 near x=0 clear. When seamless false, choose a door point just outside the existing facade reachable on foot. Render a physical exit door in your own front wall, label EXIT clearly. Enter via E or walking forward into threshold. Room is rendered separately from street. Target <4k near static instances, animation <400, lod 0.

Nellie only for seamless true: you replace lot(s) before world.js, set solid:false on new lot, add POI The Benjamin Satchwell kind pub 2m out. Wrap window.building for your exterior, all LODs. Real opening at front centre. Your spec.draw should render the interior ONLY and I will register it with world.feature. Do not draw it twice. Collision bounds match the entire building. No initial portal on this building. I handle all walls collision.
