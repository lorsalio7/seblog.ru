const eleventySass = require("eleventy-sass");
const postcss = require("postcss");
const autoprefixer = require("autoprefixer");
const esbuild = require("esbuild");
const path = require("path");
const fs = require("fs");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const pluginTOC = require("eleventy-plugin-toc");
const { EleventyI18nPlugin } = require("@11ty/eleventy");

module.exports = function (eleventyConfig) {
  eleventyConfig.setLibrary("nunjucks", markdownIt().use(markdownItAnchor));
  eleventyConfig.setServerPassthroughCopyBehavior("passthrough");
  eleventyConfig.addPlugin(pluginTOC);
  eleventyConfig.addPlugin(EleventyI18nPlugin, {
    defaultLanguage: "ru",
    errorMode: "allow-fallback",
  });
  eleventyConfig.addPassthroughCopy("img");
  eleventyConfig.addPassthroughCopy("fonts");
  eleventyConfig.addPassthroughCopy(".htaccess");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.on("eleventy.after", ({ dir }) => {
    const postsSrcDir = path.resolve("posts");
    const postsOutDir = path.resolve(dir.output, "posts");
    const imgExts = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"]);

    function copyPostImages(currentDir) {
      if (!fs.existsSync(currentDir)) return;

      for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
        const fullPath = path.join(currentDir, entry.name);
        if (entry.isDirectory()) {
          copyPostImages(fullPath);
        } else if (imgExts.has(path.extname(entry.name).toLowerCase())) {
          // Ожидаем структуру: posts/<год>/<slug>/<файл> (или глубже внутри <slug>)
          const relFromPosts = path.relative(postsSrcDir, fullPath);
          const parts = relFromPosts.split(path.sep);

          // parts[0] = год (2023/2024/2025), parts[1] = slug поста
          if (parts.length >= 3) {
            const slug = parts[1];
            const restPath = parts.slice(2).join(path.sep);
            const destPath = path.join(postsOutDir, slug, restPath);

            let shouldCopy = true;
            if (fs.existsSync(destPath)) {
              const srcStat = fs.statSync(fullPath);
              const destStat = fs.statSync(destPath);

              if (
                srcStat.size === destStat.size &&
                srcStat.mtimeMs <= destStat.mtimeMs
              ) {
                shouldCopy = false;
              }
            }

            if (shouldCopy) {
              fs.mkdirSync(path.dirname(destPath), { recursive: true });
              fs.copyFileSync(fullPath, destPath);
            }
          }
        }
      }
    }

    copyPostImages(postsSrcDir);
  });

  eleventyConfig.on("eleventy.before", async () => {
    const builds = [];

    // 1. Сборка общего скрипта сайта в _site/js/script.js
    // (Подтягивает все imports из js/parts/)
    if (fs.existsSync("js/script.js")) {
      builds.push(
        esbuild.build({
          entryPoints: ["js/script.js"],
          bundle: true,
          minify: true,
          sourcemap: true,
          outfile: "_site/js/script.js",
        }),
      );
    }

    // 2. Изолированная сборка сервисов из js/app/ в _site/js/app/*.js
    const appDir = "js/app";
    if (fs.existsSync(appDir)) {
      const appFiles = fs
        .readdirSync(appDir)
        .filter((file) => file.endsWith(".js") && !file.startsWith("_"))
        .map((file) => path.join(appDir, file));

      if (appFiles.length > 0) {
        builds.push(
          esbuild.build({
            entryPoints: appFiles,
            bundle: true,
            minify: true,
            sourcemap: true,
            outdir: "_site/js/app", // Сохраняет имя каждого файла без объединения
          }),
        );
      }
    }

    // Запускаем обе сборки параллельно
    await Promise.all(builds);
  });

  eleventyConfig.addWatchTarget("./posts/");

  // Следим за изменениями в папке js, чтобы 11ty перезапускал сборку
  eleventyConfig.addWatchTarget("./js/");

  eleventyConfig.addPlugin(eleventySass, {
    compileOptions: {
      permalink: function (contents, inputPath) {
        let parsed = path.parse(inputPath);

        // Игнорируем partials (файлы, начинающиеся с подчёркивания, например _vars.scss)
        if (parsed.name.startsWith("_")) {
          return false;
        }

        // Получаем путь относительно вашей главной папки 'scss'
        // Например: 'scss/app/calculator.scss' -> 'app/calculator.scss'
        let relativePath = path.relative("scss", inputPath);

        // Заменяем расширение .scss/.sass на .css
        let cssPath = relativePath.replace(/\.(scss|sass)$/, ".css");

        // Возвращаем итоговый путь от корня вывода _site
        return `css/${cssPath}`;
      },
    },
    sass: {
      style: "compressed",
      loadPaths: ["scss"],
    },
    postcss: postcss([autoprefixer()]),
  });

  eleventyConfig.addFilter("isHomePage", function (page) {
    return page.url === "/";
  });

  // Для проверки есть ли дубликат страницы на англ.языке
  eleventyConfig.addFilter(
    "getTranslationCounterpart",
    function (collectionsAll, currentPage) {
      if (!Array.isArray(collectionsAll) || !currentPage || !currentPage.url) {
        return null;
      }

      const currentUrl = currentPage.url;
      const currentSlug = currentPage.fileSlug;
      const isCurrentEn =
        currentPage.lang === "en" || currentUrl.startsWith("/en/");

      for (const item of collectionsAll) {
        if (!item || !item.url || item.url === currentUrl) continue;
        if (!currentSlug || item.fileSlug !== currentSlug) continue;

        const itemLang = item.data && item.data.lang;
        const isItemEn = itemLang === "en" || item.url.startsWith("/en/");

        if (isCurrentEn !== isItemEn) {
          return {
            url: item.url,
            lang: isItemEn ? "en" : "ru",
            title: item.data && item.data.title ? item.data.title : "",
          };
        }
      }

      return null;
    },
  );
  /* Фильтр "ruDate" для русской даты  */
  eleventyConfig.addFilter("ruDate", function (value) {
    return value
      .toLocaleString("ru", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
      .replace(" г.", "")
      .replace(".", "");
  });
  /* Фильтр "enDate" для английской даты */
  eleventyConfig.addFilter("enDate", function (value) {
    return value.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  });
  /* Фильтр "mapDate" для sitemap даты  */
  eleventyConfig.addFilter("mapDate", function (value) {
    return value.toISOString().split("T")[0];
  });
  /* Обрезка контента для малых постов пример: 
  {{ post.content | strip_html | truncateWords(15) }} */
  eleventyConfig.addFilter("truncateWords", function (content, wordsCount) {
    // Разбиваем контент на слова и обрезаем до нужного количества
    const truncated = content.split(" ").slice(0, wordsCount).join(" ");
    // Убираем запятую в конце, если она есть
    return truncated.replace(/,\s*$/, "");
  });

  return {
    dir: {
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
    },
    dataTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk"],
  };
};
