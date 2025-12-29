const fs = require("fs").promises;
const markdownit = require("markdown-it");
const md = markdownit({
  linkify: true
});

const readMarkdownFile = async fileName => {
  const markdownText = await fs.readFile(`./data/${fileName}`, 'utf-8');
  return md.render(markdownText);
};

const readProjectFile = async fileName => {
  return await readMarkdownFile(`projects/${fileName}`);
}

const readBlogFile = async fileName => {
  return await readMarkdownFile(`blogs/${fileName}`);
}

module.exports = {
  readProjectFile,
  readBlogFile,
  readMarkdownFile
};