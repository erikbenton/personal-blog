class Blog {
    constructor(id, title, date, thumbnailImg, overview, tags, markdown) {
    this.id = id;
    this.title = title;
    this.date = date;
    this.thumbnailImg = thumbnailImg;
    this.overview = overview;
    this.tags = tags;
    this.markdown = markdown;
  };

  static fromJson(blogJson, markdown) {
    return new Blog(blogJson.id,
      blogJson.title,
      blogJson.date,
      blogJson.thumbnailImg,
      blogJson.overview,
      blogJson.tags,
      markdown
    );
  };
};

module.exports = Blog;