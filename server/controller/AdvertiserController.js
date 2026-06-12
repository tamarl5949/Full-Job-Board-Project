// AdvertiserController.js
import { createToken } from "../function/jsonwebtoken.js";
import Advertiser from "../model/Advertiser.js";

export const getAll = (req, res) => {
    Advertiser.find()
        .then((all) => { res.status(200).send(all) })
        .catch((e) => { res.status(404).send(e.message) })
};

export const register = (req, res) => {
    const a = new Advertiser(req.body)
    a.save()
        .then((all) => { res.status(200).send(all) })
        .catch((e) => { res.status(404).send(e.message) })
}

export const login = (req, res) => {
    Advertiser.find({ email: req.params.email, password: req.params.password })
        .then((user) => {
            if (user) {
                const y = createToken(req.params.email, req.params.password)
                res.status(200).send({ email: user.email, jwt: y })
            }
            else
                res.status(200).send("משתמש לא קיים")
        })
        .catch((e) => { res.status(404).send(e.message) });
};