// multer.js
import multer from "multer";

const fileFilter = (req, file, cb) => {
    if (file.originalname.match(/\.(jpg|png)$/))
        cb(null, true)
    else
        cb(new Error("invalid file"))
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./Image")
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }
})

export const MyFile = multer({
    storage,
    fileFilter
})