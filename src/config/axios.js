const axios = require("axios");

const axiosInstance = axios.create({
  baseURL: process.env.BASE_URL || "https://nekokun.my.id",
  headers: {
    "user-agent":
      "Mozilla/5.0 (Linux; Android 16; NX729J) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.7499.34 Mobile Safari/537.36",
  },
});

module.exports = axiosInstance;
