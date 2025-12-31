const projectsRouter = require("express").Router();
const mdReader = require("../utils/markdownReader");
const Project = require("../models/Project");
const projectsJson = require("../data/projects/projects.json");

projectsRouter.get("/", (req, res) => {
  const projects = projectsJson.map(p => {
    const markdown = mdReader.readProjectFile(p.fileName);
    return Project.fromJson(p, markdown);
  });

  res.render("portfolio", { projects });
});

projectsRouter.get("/:id", async (req, res) => {
  const { id } = req.params;
  const projectJson = projectsJson.find(p => p.id.toLowerCase() === id.toLowerCase());
  console.log(projectJson);
  const markdown = await mdReader.readProjectFile(projectJson.fileName);
  res.render("project", Project.fromJson(projectJson, markdown));
});

module.exports = projectsRouter;