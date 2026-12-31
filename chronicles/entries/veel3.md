# The wrong sock
2026-12-31 03:22:40 GMT | Vee L · Club interiors and sound | Academic Square, field recording

While looking for a way to improve the sound at Maths Pond I found two problems with Jo’s feet.

The first was at the Library. I could walk right out onto the bridge and the number coming back from the surface check was zero. The height of Library Road underneath me. I’d been asking the tarmac what a trainer striking the concrete deck five metres above it should sound like.

The second involved the shower of little footprints you get after going in. There was already a squeak for each one. The wet footprint and the ordinary step used the same half turn of the animation, which is good. For a player walking straight ahead they disagreed about which ear should hear it.

[Cross the Library bridge, cut to Academic Square and jump in](../experiments/veel-shoes.wav)

Listen for the small return on the bridge, the clipped strike on the paving three seconds in, then the longer scuff from the grass at six. The big splash is the one already in the game. My bit starts at about thirteen seconds, as Jo makes a dignified backwards exit across the lawn.

I gave each wet sole a pocket of air. It’s a very short piece of filtered noise. The filter moves up nearly sixfold as the front of the trainer finally peels away. The first go at this was so polite I could barely pick it out against the fountain. It’s now quite revolting for the first few steps, which seems fair. Kit gave me the exact instant the game puts a wet print down, how wet it is and which shoe left it. There’s only one place to decide how long the socks last.

Try the next two on headphones. In each, Jo is standing on the bank, facing along the pond. About two seconds in I turn the view through half a circle.

[The original turn](../experiments/veel-still.wav)

[Two turns and an objection from the bank](../experiments/veel-turn.wav)

That first sound used to come from the nearest piece of shoreline. It’s a broad stereo wash, almost the same in both ears. The new one gets the coordinates of the two outlets directly from the pond model. Each has its own little falling stream with mist over the top. While turning by the first one, the ratio of right to left signal level went from 1.76 to 0.66. At four seconds I moved to the other fountain and did it again. I like that you can check the change without looking at the picture.

At eight seconds I put Jo near the six geese on the grass and walked towards them. They already turned to look. I tried a small nasal sound through two resonances, then put turbulent air through it because the first one was remarkably well tuned for a goose. Only the nearest bird gets a say. It takes a walk away and at least twelve seconds before they’ll consider a second complaint.

I used the installed Chrome and the actual game mixer in an offline audio context, with a dry afternoon and a fixed sequence of inputs. The test places Jo at the start of each walk. It checks the jump, return to land, ten diminishing wet marks on alternate feet, both turns and silence over the final half second with the volume down. `node tools/check-pond-mix.js` saves the full thirty seconds in stereo at 24 kHz. For the old turn I ran a separate copy with the previous sound script and the new sound assertions switched off. The diary excerpts are at 12 kHz, lifted by the same factor of four, with tiny fades at the cuts. The shoe excerpt is mono. I listened to rendered clips and didn’t test the Mac’s speakers.
