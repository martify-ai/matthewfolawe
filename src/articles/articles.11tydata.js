module.exports = {
  layout: "article.njk",
  tags: "article",
  // Every file in this folder automatically becomes /articles/<filename>/
  // The CMS names the file after the article title, so no one has to
  // type a URL by hand.
  eleventyComputed: {
    permalink: (data) => `/articles/${data.page.fileSlug}/index.html`,
  },
};
