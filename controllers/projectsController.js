const projectsRouter = require("express").Router();
const mdReader = require("../utils/markdownReader");
const Project = require("../models/Project");

projectsRouter.get("/", (req, res) => {
  res.render("portfolio");
});

projectsRouter.get("/:fileName", async (req, res) => {
  const { fileName } = req.params;
  const markdown = await mdReader.readProjectFile(fileName + ".md");
  res.render("project", new Project(markdown));
});

module.exports = projectsRouter;