const articleParser = ($, selector) => {
  return $(selector)
    .map((_, el) => ({
      title: $(el).find(".tt h2").text().trim(),
      type: $(el).find(".typez").text().trim(),
      episode:
        parseInt($(el).find(".bt .epx").text().split(" ")[1]) ||
        $(el).find(".bt .epx").text(),
      url: $(el).find("a").attr("href"),
      cover: $(el).find("img").attr("src"),
    }))
    .get();
};

const articleParser3 = ($) => {
  const next = $(".hpage").has(".fa-angle-right");
  return {
    list: articleParser($, ".listupd article .bsx"),
    hasNextPage: next.length === 1,
    nextPage: next.attr("href")?.match(/page=(.*?)&/)?.[1] || null,
  };
};

module.exports = { articleParser, articleParser3 };
