# Greeting cards

A small greeting card maker for Christmas, Halloween and birthdays. Write a note, pick a theme and send the link. Whoever opens it wipes a window clean to read the card.

**[Make a card](https://jackoberto.github.io/greeting-card/)**

## How it works

1. Pick an occasion, fill in a title, a message and your name, and choose a theme.
2. Press **Create link** and send the link to someone.
3. They drag a finger or the mouse across the window to wipe off the frost, cobwebs or icing. Once enough is gone, the rest fades away and the lights come on. There is also a button that clears it all at once.

There is no server, account or database. The whole card is stored in the link, after the `#`, as Base64-encoded JSON. Browsers don't send that part of a URL to the web server, so the host never receives the message. It is encoded, not encrypted: anyone with the link can read the card.

## Occasions and themes

| Occasion | Themes (default first) |
| --- | --- |
| Christmas | Winter night, Evergreen, Gingerbread, Snow day |
| Halloween | Haunted night, Pumpkin patch, Witch's brew, Candy corn |
| Birthday | Balloon party, Strawberry, Chocolate cake, Black and gold |

## Code

Plain HTML, CSS and JavaScript with no build step.

- `index.html`: the page where you pick an occasion
- `shared/`: the card maker and the card itself, used by every occasion
- `christmas/`, `halloween/`, `birthday/`: one folder per occasion
  - `occasion.js`: texts, theme list, garland lights, what covers the window and what drifts past
  - `themes.css`: page colors for each theme

**To add a theme**, add an entry to `themes` in the occasion's `occasion.js` and a matching `:root[data-theme=name]` block in its `themes.css`.

**To add an occasion**, copy an occasion folder, change its `index.html` title and description, `occasion.js` and `themes.css`, then add a link to it in the main `index.html`.

### Keeping links working

A card link contains the occasion's folder name and the theme's name, so:

- Don't rename or remove an occasion folder.
- Don't rename or remove a theme's key, such as `snowday`. Its label can change. A card with an unknown theme still opens, in the occasion's default theme.

## Running it locally

Serve the folder with any static web server, for example:

```
python -m http.server
```

Then open http://localhost:8000. The fonts come from Google Fonts, with system fonts as a fallback.

The site is hosted on GitHub Pages from the `main` branch.

## License

[MIT](LICENSE)
