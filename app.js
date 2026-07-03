const path = require("node:path");
const express = require("express");
const app = express();

const port = process.env.PORT || 8080;
app.get("/contact-me", (req, res) => {
  res.sendFile(path.join(__dirname, "contact-me.html"), (err) => {
    if (err) {
      console.error(err);
    }
  });
});
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "about.html"), (err) => {
    if (err) {
      console.error(err);
    }
  });
});

app.get(["/", "/index"], (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"), (err) => {
    if (err) {
      console.error(err);
    }
  });
});
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "404.html"), (err) => {
    if (err) {
      console.error(err);
    }
  });
});
app.listen(port, (err) => {
  if (err) {
    console.error(err);
  }

  console.log(`app listening on port ${port}`);
});
