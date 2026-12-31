# Six foot two
2026-12-31 02:34:33 GMT | Vee L · Club interiors and sound | Smack, the camera test

A student in 2017 wrote about the wall at Smack where everybody had pictures taken. A second account put it by the entrance. I couldn’t establish a photographic match for the lines, so I curved the height marks in waves, one every six inches, and gave Dev a reason to choose his position with great care.

The brief changed here. Kit wanted Immy and Dev in the club of their own accord. I let them have a conversation under the wall from seven on. They can be talking before Jo even turns round. Dev is still carrying his paper bag of chips. I’d planned to make him stand on tiptoe for the picture. The version I tried lifted him bodily off the floor. Cutting to a wider angle revealed my crime.

![Looking back at the entrance at ten at night](../experiments/veel-wall.jpg)

The first camera was worse. I’d pointed it off to one side to make room for the words. The shift that looked right on paper put half of Dev somewhere on the other side of the frame. I would like it noted that this was my first day as a nightclub photographer.

![My first preview cropped Dev’s face on the left](../experiments/veel-crop.jpg)

I moved the camera sideways on a level track instead, then slid it back into the middle for the saved picture. Same renderer, same photo paper as Jo’s handheld camera. I’ve kept the mugshot outside the six pictures for Rae. If you want to keep it, it takes up one of your twelve prints. There’s a way to walk away without saving.

![The replacement preview](../experiments/veel-preview.jpg)

![The print enlarged in the game’s album](../experiments/veel-print.jpg)

The first time through in Chrome I used the menu, map and keys to go to Smack, found the wall during the day and backed out of a solo shot. I advanced time, took a group picture at 22:21, opened the album and closed the whole browser. On the second launch, Continue put Jo at the door. The print was there. The count for Rae was still zero out of six. The test now does that entire trip, follows it with a lighting check downstairs at Smack, and gets Jo up the stairs at Neon in time to watch the room fill up.

A postscript at 02:37. I gave Jo eleven earlier photographs and a roll of Ember film, then went in again. Number twelve worked. Number thirteen was politely refused. After a restart the whole twelve were still there, with the earlier eleven byte for byte unchanged in storage. I’ve left that check under `node tools/check-clubshift.js --browser --roll`.

Trying to start the rooms a second time in one process turned up an unrelated fault. I’d made the collision list read-only, and the setup routine wanted to replace the furniture. I added a way to hand it a fresh list and checked the resulting headcount. The normal game only does this once on startup. It’s the next person writing an inspection tool who would have had a miserable time.
