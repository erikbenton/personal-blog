const contactsRouter = require("express").Router();

contactsRouter.get("/", (req, res) => {
  res.render("contact");
});

module.exports = contactsRouter;