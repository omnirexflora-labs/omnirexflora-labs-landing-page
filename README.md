# omnirexfloralabs.com

The website of **OmniRexflora Labs**, which makes open-source infrastructure for AI agents. Its main work is [OmniCoreAgent](https://github.com/omnirexflora-labs/omnicoreagent), a Python runtime with the building blocks for any kind of agent.

## How it's made

- One page in plain HTML and CSS, with a few lines of JavaScript. There is nothing to install and no build step.
- `public/` is the whole site. `public/404.html` is the page for addresses that don't exist.
- The agent picker is CSS only, so it works without JavaScript and with animations turned off.
- Type: Special Gothic Expanded One for headlines, Special Gothic for text, Fragment Mono for code. The font files are in `public/fonts/` with their licenses, so the page loads no fonts from other sites.
- Colour: off-white `#f2f1ee`, black `#181818`, blue `#2546c4` for what's added to an agent, and red `#c92a12` only for a crash.

## See it on your computer

```bash
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000.
