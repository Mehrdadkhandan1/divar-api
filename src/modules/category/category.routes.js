const { Router } = require("express");
const categoryController = require("./category.controller");
const upload = require("../../../middlewares/upload");


const router = Router();
router.post("/", upload.single("icon"), categoryController.create);
router.get("/", categoryController.find);
router.delete("/:id", categoryController.remove);
module.exports = {
  CategoryRouter: router,
};
