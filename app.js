const express = require("express");
const middleware = require("./utils/middleware");
const path = require("path");
const homeRouter = require("./controllers/home");
const projectsRouter = require("./controllers/projects");
const blogsRouter = require("./controllers/blogs");
const contactsRouter = require("./controllers/contacts");
const ejsHelpers = require("./utils/ejsHelpers");

const app = express();

// Static files for hosting
app.use(express.static(path.join(__dirname, "public")));

// Custom middleware
app.use(middleware.requestLogger);

// EJS folder configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.locals.ejs = ejsHelpers; // add helper functions to app for ejs

// Routes/controllers
app.use("/", homeRouter);
app.use("/projects", projectsRouter);
app.use("/blogs", blogsRouter);
app.use("/contact", contactsRouter);

// Error handling
app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

module.exports = app;