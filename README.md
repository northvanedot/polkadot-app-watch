# Live Dot User Count

**Live:** https://northvanedot.github.io/polkadot-app-watch/

One number: how many accounts have registered in the Polkadot app.

It is read live in your browser from public People Polkadot nodes. There is no server, no
tracking and nothing to sign.

## How the number is read

The count of entries in `Resources.Consumers` on People Polkadot, read at one finalized
block. Registering in the app creates one entry per account.

It counts accounts, not people. The chain does not record which phone platform an account
came from.

If the nodes cannot be reached the page says "unreadable". It never shows zero in place of a
failed read.

## Run it

Open `index.html` in a browser, or serve the folder with any static server.

`polkadot-app-deploy.config.mjs` is the manifest for deploying the page to the Polkadot app as
`livedotusercount.dot`. `make-icon.mjs` draws `icon.png` with no dependencies.

## Not affiliated

This page only reads public chain data. It is not part of the Polkadot app, PCF or Parity.
