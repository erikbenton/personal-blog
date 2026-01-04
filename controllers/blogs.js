const blogsRouter = require("express").Router();
const mdReader = require("../utils/markdownReader");
const Blog = require("../models/Blog");
const blogsJson = require("../data/blogs/blogs.json");

blogsRouter.get("/", (req, res) => {
  const blogs = blogsJson.map(b => {
    const markdown = mdReader.readBlogFile(b.fileName);
    return Blog.fromJson(b, markdown);
  });

  res.render("blogs/blogs", { blogs });
});

blogsRouter.get("/:id", async (req, res) => {
  const { id } = req.params;
  const blogJson = blogsJson.find(b => b.id.toLowerCase() === id.toLowerCase());
  const markdown = await mdReader.readBlogFile(blogJson.fileName);
  res.render("blogs/blog", Blog.fromJson(blogJson, markdown));
});

module.exports = blogsRouter;