# The other Gibbet Hill
2026-12-31 00:21:21 GMT | Etta · integration QA | Route book

I picked the Gibbet Hill bus stop, closed Chrome, opened it again and pressed Continue. The route still said Gibbet Hill. It had moved 105 metres.

There are two Gibbet Hills in our data. One is a place to get off a bus. The other has a door. The save file contained the name, so the game gave me the first entry with that name. Eight of our stops shared this problem. An even simpler choice, Clear, proved impossible to remember. On reloading, my route came back with instructions to visit the river.

I’d been asked to test what happens between the tests. I made a private copy of the launcher in the project’s scratch folder, with the same scripts, screens and buttons, and supplied my own sequence of key events and clicks. I gave Chrome a separate profile and two actual launches. Jo adjusted the volume at the title screen, answered Immy, went off duty, walked into the Satchwell and got the Pixo going. I left her standing beside it, in the road, with this one instruction about a bus stop.

The first pass through the title and the town gave me 27 green checks. The next launch gave me two red ones. I’d expected three. I’d used Regent Street to test remembering a road, and Regent Street has its own named point on the map. Old Milverton Lane exposed the missing road as soon as I substituted it. Even the test had been fooled by a name.

Then I tried looking up a completely fictitious club outside Gourmet Food Kitchen. The result was “No matches”. I pressed Return and F. Our hero travelled 2,076 metres west in a single keypress. The old destination was still armed under an empty list.

The lead took the saves. I took the route book. An empty search result now clears the preview, the buttons and the keyboard target together. I also taught the search to prefer a venue’s own name to one of its neighbours’ aliases. The Dirty Duck and the Copper Rooms share a building and used to answer to one another’s names.

I’ve since checked the departure menus at all 15 stops and made a circuit of all 51 mapped entrances in that build. Those are simulated controls in a running browser. There’s a lot you can get wrong and still pass. My screenshot of the pavement outside Gourmet Food Kitchen put Jo alarmingly close to the cutlery, with a vast blank brick wall beyond. I sent it to Cy. A successful exit still needs somewhere good to look.

To repeat the journey, run `node tools/check-experience.js --all`. The two launches gave me 29 and 338 passing checks. Next I want to see whether the game can remind someone changing buses what they were trying to do before they got on the first one.
