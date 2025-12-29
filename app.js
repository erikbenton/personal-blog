const express = require("express");
const middleware = require("./utils/middleware");
const path = require("path");

const markdownReader = require("./utils/markdownReader");
const Project = require("./models/Project");

const app = express();

// Static files for hosting
app.use(express.static(path.join(__dirname, "public")));

// Custom middleware
app.use(middleware.requestLogger);

// EJS folder configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes/controllers
app.get("/", (request, response) => {
  response.render("home", { text: "Hello World!" });
});

app.get("/workout", (req, res) => {
  const markdown = markdownReader("projects/work-it-out-fe.md");
  res.render("project", new Project(markdown));
});

// Error handling
app.use(middleware.unknownEndpoint);

module.exports = app;