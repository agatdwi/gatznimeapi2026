const service = require("../services/gtz.service");

exports.home = async (req, res) => {
  try {
    const data = await service.home();
    res.json({ status: true, data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

exports.ongoing = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await service.ongoing(page);
    res.json({ status: true, ...data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

exports.popular = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await service.popular(page);
    res.json({ status: true, ...data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

exports.complete = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await service.complete(page);
    res.json({ status: true, ...data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

exports.schedule = async (req, res) => {
  try {
    const data = await service.schedule();
    res.json({ status: true, data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};


exports.search = async (req, res) => {
  try {
    const { q, page } = req.query;
    if (!q) return res.status(400).json({ status: false, message: "Query required" });

    const data = await service.search(q, page);
    res.json({ status: true, ...data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

exports.detail = async (req, res) => {
  try {
    const { url } = req.query;
    if (!url)
      return res.status(400).json({ status: false, message: "URL required" });

    const data = await service.detail(url);
    res.json({ status: true, data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

exports.episode = async (req, res) => {
  try {
    const { url } = req.query;
    if (!url)
      return res.status(400).json({ status: false, message: "URL required" });

    const data = await service.episode(url);
    res.json({ status: true, data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

