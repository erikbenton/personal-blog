const express = require("express");
const middleware = require("./utils/middleware");
const markdownReader = require("./utils/markdownReader");
const Project = require("./models/Project");
const path = require("path");

const port = 3000;

const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.use(middleware.requestLogger);
//app.use(middleware.responseLogger);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (request, response) => {
  response.render("home", { text: "Hello World!" });
});

app.get("/workout", (req, res) => {
  const markdown = markdownReader("projects/work-it-out-fe.md");
  res.render("project", new Project(markdown));
});

app.use(middleware.unknownEndpoint);

app.listen(port, () => {
  console.log(`Listening on port: ${port}`);
});