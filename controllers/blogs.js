const blogsRouter = require("express").Router();
const mdReader = require("../utils/markdownReader");
const Blog = require("../models/Blog");

blogsRouter.get("/", (req, res) => {
  res.render("blogs");
});

blogsRouter.get("/:fileName", async (req, res) => {
  const { fileName } = req.params;
  const markdown = await mdReader.readBlogFile(fileName + ".md");
  res.render("blog", new Blog(markdown));
});

module.exports = blogsRouter;