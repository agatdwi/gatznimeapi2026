const express = require("express");
const router = express.Router();
const controller = require("../controllers/gtz.controller");

router.get("/home", controller.home);
router.get("/ongoing", controller.ongoing);
router.get("/popular", controller.popular);
router.get("/complete", controller.complete);
router.get("/schedule", controller.schedule);
router.get("/search", controller.search);
router.get("/detail", controller.detail);
router.get("/episode", controller.episode);


module.exports = router;
