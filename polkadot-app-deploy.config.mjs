/**
 * Product manifest for livedotusercount.dot, read by `pad` when deploying to the Polkadot app.
 * `pad` deploys a folder, so copy the page into dist/ first. The page reads Polkadot mainnet
 * wherever it is hosted; the description says so.
 */
export default {
  domain: "livedotusercount.dot",
  displayName: "Live Dot User Count",
  description:
    "How many accounts have registered in the Polkadot app, read live from People Polkadot on mainnet. Read-only, no backend.",
  icon: { path: "icon.png", format: "png" },
  executables: [{ kind: "app", path: "dist", appVersion: [1, 0, 0] }],
};
