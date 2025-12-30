const logger = require("./consoleLogger");
const NotFound = require("../models/NotFound");

const requestLogger = (request, response, next) => {
  logger.info("Method", request.method);
  logger.info("Path", request.path);

  if (request.body) { logger.info("Body", request.body); }

  logger.info("---");

  next();
}

const responseLogger = (request, response, next) => {
  console.log(response);

  logger.info("---");

  next();
}

const unknownEndpoint = (request, response) => {
  response.status(404).render("notFound", new NotFound(request.path));
}

const errorHandler = (error, request, response, next) => {
  logger.error(error.message);

  next(error);
}

module.exports = {
  requestLogger,
  responseLogger,
  unknownEndpoint,
  errorHandler
};