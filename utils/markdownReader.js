const fs = require("fs");
const markdownit = require("markdown-it");
const md = markdownit({
  linkify: true
});

const readMarkdownFile = fileName => {
  const markdownText = fs.readFileSync(`./data/${fileName}`, 'utf-8');
  return md.render(markdownText);
};

module.exports = readMarkdownFile;