// AdvertiserMiddlaware.js
import Advertiser from "../model/Advertiser.js";

export const checkExistingEmail = (req, res, next) => {
    const { email } = req.body;
    Advertiser.findOne({ email: email })
        .then((user) => {
            if (user) {
                return res.status(409).send("המייל הזה כבר תפוס על ידי מפרסם אחר");
            }
            next();
        })
        .catch((e) => res.status(500).send(e.message));
};