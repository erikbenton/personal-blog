const express = require("express");
const middleware = require("./utils/middleware");
const path = require("path");
const projectsRouter = require("./controllers/projectsController");
const blogsRouter = require("./controllers/blogs");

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

app.use("/projects", projectsRouter);
app.use("/blogs", blogsRouter);

// Error handling
app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

module.exports = app;