const path = require("path");

const root = path.join(__dirname, "..");

function courseRel(inputPath) {
  return path.relative(root, path.resolve(inputPath)).replace(/\\/g, "/");
}

function permalinkFor(rel) {
  if (rel === "course/index.md") return "/";
  const week = rel.match(/^course\/weeks\/(\d{2})-/);
  if (week) return `/weeks/${week[1]}/`;
  if (rel.startsWith("course/")) {
    return `/${rel.slice("course/".length).replace(/(\/index)?\.md$/, "")}/`;
  }
  return;
}

/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
module.exports = function (eleventyConfig) {
  eleventyConfig.ignores.add("node_modules/**");
  eleventyConfig.ignores.add("site/_site/**");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("AGENTS.md");
  eleventyConfig.ignores.add("LICENSE.md");
  eleventyConfig.ignores.add(".github/**");
  eleventyConfig.ignores.add(".cursor/**");
  eleventyConfig.ignores.add("design/**");
  eleventyConfig.ignores.add("docs/**");
  eleventyConfig.ignores.add("reference/**");
  eleventyConfig.ignores.add("package.json");
  eleventyConfig.ignores.add("package-lock.json");
  eleventyConfig.ignores.add("site/src/index.njk");

  eleventyConfig.addPassthroughCopy({
    "site/assets": "assets",
    "course/processes/figures": "processes/figures",
    "course/handbooks/figures": "handbooks/figures",
  });

  eleventyConfig.addCollection("weeks", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("./course/weeks/!(index).md")
      .sort((a, b) => (a.data.week || 0) - (b.data.week || 0))
  );

  for (const section of ["processes", "handbooks", "topics"]) {
    eleventyConfig.addCollection(section, (collectionApi) =>
      collectionApi
        .getFilteredByGlob(`./course/${section}/!(index).md`)
        .sort((a, b) => (a.data.order || 0) - (b.data.order || 0))
    );
  }

  eleventyConfig.addCollection("course", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("./course/**/*.md")
      .sort((a, b) => a.inputPath.localeCompare(b.inputPath))
  );

  eleventyConfig.addGlobalData("eleventyComputed", {
    permalink: (data) => {
      if (data.permalink) return data.permalink;
      const input = data.page?.inputPath;
      if (!input) return;
      return permalinkFor(courseRel(input));
    },
  });

  eleventyConfig.setLibrary(
    "md",
    require("markdown-it")({
      html: true,
      linkify: true,
      typographer: true,
    }).use(require("./markdown.js"))
  );

  const pathPrefix = "/almost-open/";

  eleventyConfig.addTransform("md-links", function (content) {
    if (!this.page?.outputPath?.endsWith(".html")) return content;
    const urlFilter = eleventyConfig.getFilter("url");
    return content.replace(
      /href="((?:\.\.\/)+|[.\/]*)([^"#]+)\.md(#[^"]*)?"/g,
      (match, prefix, target, hash) => {
        const fromDir = path.dirname(this.page.inputPath);
        const abs = path.resolve(fromDir, prefix + target + ".md");
        const rel = courseRel(abs);
        const permalink = permalinkFor(rel);
        if (!permalink) return match;
        return `href="${urlFilter(permalink)}${hash || ""}"`;
      }
    );
  });

  // Figures are linked relative to the Markdown file, so they also show on GitHub.
  eleventyConfig.addTransform("figure-links", function (content) {
    if (!this.page?.outputPath?.endsWith(".html")) return content;
    const urlFilter = eleventyConfig.getFilter("url");
    return content.replace(/<img src="(figures\/[^"]+)"/g, (match, src) => {
      const rel = courseRel(path.resolve(path.dirname(this.page.inputPath), src));
      return `<img src="${urlFilter(`/${rel.slice("course/".length)}`)}"`;
    });
  });

  return {
    pathPrefix,
    dir: {
      input: ".",
      includes: "site/src/_includes",
      layouts: "site/src/_layouts",
      output: "site/_site",
      data: "site/src/_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
};
