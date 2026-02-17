const cheerio = require("cheerio");
const axiosInstance = require("../config/axios");
const { articleParser, articleParser3 } = require("../utils/parser");

class NekokunService {
  validateUrlPage(url) {
    if (url.includes("/anime")) return "detail";
    if (url.match(/episode-\d/)) return "episode";
    return null;
  }

  async home() {
    const { data } = await axiosInstance.get("/");
    const $ = cheerio.load(data);

    return {
      latest: articleParser($, ".listupd.normal div article .bsx"),
      popular: articleParser($, ".popularslider div article .bsx"),
    };
  }

  async ongoing(page = 1) {
    const { data } = await axiosInstance.get("/anime/", {
      params: { page, status: "ongoing", order: "update" },
    });
    return articleParser3(cheerio.load(data));
  }

  async popular(page = 1) {
    const { data } = await axiosInstance.get("/anime/", {
      params: { page, status: "", order: "popular" },
    });
    return articleParser3(cheerio.load(data));
  }

  async complete(page = 1) {
    const { data } = await axiosInstance.get("/anime/", {
      params: { page, status: "complete", order: "update" },
    });
    return articleParser3(cheerio.load(data));
  }

  async schedule() {
  const { data } = await axiosInstance.get("/schedule");
  const $ = cheerio.load(data);

  return {
    list: $(".postbody .schedulepage")
      .map((_, el) => ({
        day: $(el).find(".releases").text().toLowerCase(),
        list: $(el)
          .find(".listupd .bs .bsx")
          .map((_, item) => ({
            title: $(item).find(".tt").text().trim(),
            time: $(item).find(".cndwn").text().split(" ")[1],
            cover: $(item).find("img").attr("src"),
            url: $(item).find("a").attr("href"),
          }))
          .get(),
      }))
      .get(),
  };
}
 
  async search(query, page = 1) {
  const { data } = await axiosInstance.get(`/page/${page}`, {
    params: { s: query },
  });

  const $ = cheerio.load(data);

  const list = $(".bixbox .listupd article.bs")
    .map((_, el) => {
      const a = $(el).find("a").first();
      return {
        title: a.find("h2").text().trim(),
        url: a.attr("href"),
        cover: a.find("img").attr("src"),
        type: a.find(".typez").text().trim() || null,
        status: a.find(".status").text().trim() || null,
        episode: a.find(".epx").text().trim(),
      };
    })
    .get();

  // Pagination fix
  const nextHref = $(".pagination .next").attr("href");

  let nextPage = null;
  if (nextHref) {
    const match = nextHref.match(/page\/(\d+)/);
    nextPage = match ? parseInt(match[1]) : null;
  }

  return {
    list,
    hasNextPage: !!nextPage,
    nextPage,
  };
}

  async episode(url) {
    if (this.validateUrlPage(url) !== "episode")
      throw new Error("Invalid episode url");

    const { data } = await axiosInstance.get(url);
    const $ = cheerio.load(data);

    return {
      title: $("div.headlist .det a").text(),
      embed: $("select.mirror option")
        .map((_, e) => {
          if (!$(e).attr("data-index")) return null;
          const decoded = Buffer.from(
            $(e).attr("value"),
            "base64"
          ).toString();
          return {
            name: $(e).text().trim(),
            url: decoded.match(/src="(.*?)"/i)?.[1] || null,
          };
        })
        .get(),
      download: $(".soraurlx")
        .map((_, e) => ({
          reso: $(e).find("strong").text(),
          list: $(e)
            .find("a")
            .map((_, x) => ({
              service: $(x).text(),
              url: $(x).attr("href"),
            }))
            .get(),
        }))
        .get(),
    };
  }

  async detail(url) {
    if (this.validateUrlPage(url) !== "detail")
      throw new Error("Invalid detail url");

    const { data } = await axiosInstance.get(url);
    const $ = cheerio.load(data);
    const result = {};

    $(".spe span").each((_, el) => {
      const key = $(el)
        .find("b")
        .first()
        .text()
        .replace(/:\s*$/, "")
        .trim()
        .toLowerCase()
        .replace(/[^\w]+/g, "_");

      if (!key) return;

      const value = $(el).text().replace($(el).find("b").text(), "").trim();
      result[key] = value;
    });

    return {
      title: $(".entry-title").text(),
      alternativeTitle: $(".alter").text(),
      cover: $(".thumb img").attr("src"),
      synopsis: $(".synp .entry-content").text().trim(),
      rating: $('meta[itemprop="ratingValue"]').attr("content") || null,
      trailer: $(".trailerbutton").attr("href") || "",
      ...result,
      genres: $(".genxed a")
        .map((_, e) => $(e).text())
        .get(),
      episodes: $(".eplister ul li a")
        .map((_, e) => ({
          episode: $(e).find(".epl-num").text(),
          date: $(e).find(".epl-date").text(),
          url: $(e).attr("href"),
        }))
        .get(),
    };
  }
}

module.exports = new NekokunService();
