const homeRouter = require("express").Router();
const projectsJson = require("../data/projects/projects.json");
const Home = require("../models/Home");

homeRouter.get("/", (req, res) => {
  res.render("home", new Home(projectsJson));
});

module.exports = homeRouter;