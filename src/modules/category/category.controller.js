const autoBind = require("auto-bind");
const categoryService = require("./category.service");
const { CategoryMessage } = require("./category.message");
const path = require("path");

class CategoryController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = categoryService;
  }

  async create(req, res, next) {
    try {
      const { name, slug, parent } = req.body;
      const icon = req.file
        ? path.relative(process.cwd(), req.file.path)
        : null;

      await this.#service.create({ name, slug, parent, icon });
      res.status(201).json({ message: CategoryMessage.Created });
    } catch (err) {
      next(err);
    }
  }

  async find(req, res, next) {
    try {
      const categories = await this.#service.find();
      return res.json(categories);
    } catch (error) {
      next(error);
    }
  }
  async remove(req, res, next) {
    try {
      const { id } = req.params;
      await this.#service.remove(id);
      return res.json({
        message: CategoryMessage.Deleted,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CategoryController();
