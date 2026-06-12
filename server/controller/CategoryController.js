// CategoryController.js
import Category from "../model/category.js";

export const getAll = (req, res) => {
    Category.find()
        .then((all) => {
            res.status(200).send(all);
        })
        .catch((e) => {
            res.status(404).send(e.message);
        });
};

export const addCategory = (req, res) => {
    const newCategory = new Category(req.body);
    newCategory.save()
        .then((saved) => {
            res.status(201).send(saved);
        })
        .catch((e) => {
            res.status(400).send(e.message);
        });
};