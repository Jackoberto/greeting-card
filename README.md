# Frosted window card

A small Christmas card maker. Write a note, pick a theme and send the link. Whoever opens it wipes the frost off a window to read the card.

**[Make a card](https://jackoberto.github.io/greeting-card/)**

## How it works

1. Fill in a title, a message and your name, and choose a theme.
2. Press **Create link** and send the link to someone.
3. They drag a finger or the mouse across the window. Once enough of the frost is gone, the rest fades away and the lights come on. There is also a button that clears it all at once.

There is no server, account or database. The whole card is stored in the link, after the `#`, as Base64-encoded JSON. Browsers don't send that part of a URL to the web server, so the host never receives the message. It is encoded, not encrypted: anyone with the link can read the card.

## Themes

- Winter night (default)
- Evergreen
- Gingerbread
- Snow day

To add one, edit three places in `index.html`:

1. A `:root[data-theme=yourtheme]` block with the page colors.
2. An entry in `THEMES` in the script, for the frost, snow and garland lights.
3. A radio button in the `#themes` fieldset.

## Running it locally

Everything is in `index.html`, in plain HTML, CSS and JavaScript with no build step. Clone the repo and open the file in a browser. The fonts come from Google Fonts, with system fonts as a fallback.

The site is hosted on GitHub Pages from the `main` branch.

## License

[MIT](LICENSE)
