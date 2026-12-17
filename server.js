// Production entry point for Hostinger (Node.js Web App). Reads PORT from the platform.
const { createServer } = require("http");
const next = require("next");
const port = parseInt(process.env.PORT || "3000", 10);
const app = next({ dev: false, hostname: "0.0.0.0", port });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => console.log(`PaperPipe ready on :${port}`));
});
