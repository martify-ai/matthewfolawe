module.exports = function (eleventyConfig) {
  // Existing hand-built pages (index.html, story.html, etc.) pass through completely
  // untouched — no templating engine is applied to .html files, so nothing about
  // them can break during this migration.
  eleventyConfig.setTemplateFormats(["html", "njk", "md"]);

  // Static assets (images, favicons) copy through as-is.
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Decap CMS admin panel copies through as-is.
  eleventyConfig.addPassthroughCopy({ "public/admin": "admin" });

  // Human-readable date filter for article templates.
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  // Excerpt filter: first N characters of plain text, used on the article index.
  eleventyConfig.addFilter("excerpt", (content, length = 160) => {
    const text = String(content).replace(/(<([^>]+)>)/gi, "");
    return text.length > length ? text.slice(0, length).trim() + "…" : text;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    // .html files are pure passthrough — no Liquid/Nunjucks processing applied to them.
    htmlTemplateEngine: false,
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
  };
};
