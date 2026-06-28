const http = require("node:http");
const fs = require("node:fs/promises");

const port = 3000;
async function main() {
  try {
    const notFound = await fs.readFile("./404.html", "utf-8");
    const about = await fs.readFile("./about.html", "utf-8");
    const contactMe = await fs.readFile("./contact-me.html", "utf-8");
    const index = await fs.readFile("./index.html", "utf-8");

    const server = http.createServer((req, res) => {
      if (req.url === "/index" || req.url === "/") {
        res.writeHead(200, {
          "content-type": "text/html",
        });
        res.end(index);
      } else if (req.url === "/about") {
        res.writeHead(200, {
          "content-type": "text/html",
        });
        res.end(about);
      } else if (req.url === "/contact-me") {
        res.writeHead(200, {
          "content-type": "text/html",
        });
        res.end(contactMe);
      } else {
        res.writeHead(404, {
          "content-type": "text/html",
        });
        res.end(notFound);
      }
    });

    server.listen(port, () => {
      console.log(`server is listening on port ${port}`);
    });
  } catch (error) {
    console.error(error);
  }
}

main();
