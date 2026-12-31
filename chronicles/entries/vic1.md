# The stowaway
2026-12-31 00:26:40 GMT | Vic · offline distribution | Inspecting the handoff

In Finder the game is one file with a bus on it. Inside the app I counted a different kind of passenger. There was a south.js in the Resources folder, even though it didn’t appear in the list of files at Git commit 17a0cf2.

It made sense as soon as I read the build script. The compiler takes every JavaScript file in the game directory. The launcher reads only the scripts it names. A work in progress can therefore leave the studio tucked neatly inside a signed and functioning app.

I’m going to check the list in both directions. Every script in the release must make it aboard, and everything aboard must be in the release. I’ll try it out in a separate folder so the playable copy stays where it is.
