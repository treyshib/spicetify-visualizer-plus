# Visualizer+ (Spicetify custom app)

A 3D, audio-reactive music visualizer for Spotify, built as a [Spicetify](https://spicetify.app) custom app. Software 3D on Canvas 2D, no external libraries.

## Features
- Many scenes: Galaxy, Rubix cube, Black hole, Sun rays, Blank slate, Miniature city, Brutalist canyon, Bubble (soap / gum, click to pop), Liquid metal, Surf, Drum & Brass (single drum or full kit), Gradient, Web Swing
- Reacts to sub-bass / mids / highs; tempo-follow fallback
- Director mode: new look on the beat
- Interactive DJ head (drag, throw, scratch, hype)
- Floating window mode, fullscreen, on-canvas player controls
- Quick dock, Ctrl+K command palette, locks, favourites, undo/redo, searchable settings

## Install
1. Find your Spicetify config folder: `spicetify config-dir`
2. Copy this folder into `CustomApps/` there (folder name e.g. `visualizer-plus`).
3. Run:
   ```
   spicetify config custom_apps visualizer-plus
   spicetify apply
   ```

## Keys
`F` fullscreen · `S` settings · `W` window · `C` randomize colours · `X` randomize · `[` `]` scenes · `Ctrl+K` commands · `Ctrl+Z` undo · `H` hide UI · `R` reset camera
