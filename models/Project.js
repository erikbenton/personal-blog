class Project {

  constructor(id, title, year, type, thumbnailImg, overview, tags, markdown) {
    this.id = id;
    this.title = title;
    this.year = year;
    this.type = type;
    this.thumbnailImg = thumbnailImg;
    this.overview = overview;
    this.tags = tags;
    this.markdown = markdown;
  };

  static fromJson(projectJson, markdown) {
    return new Project(projectJson.id,
      projectJson.title,
      projectJson.year,
      projectJson.type,
      projectJson.thumbnailImg,
      projectJson.overview,
      projectJson.tags,
      markdown);
  };
};

module.exports = Project;