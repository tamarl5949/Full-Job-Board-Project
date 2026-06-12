// jsonwebtoken.js
import jwt from 'jsonwebtoken'

export const createToken = ( email , password ) => {
    const payload = { email , password }
    return jwt.sign(payload, process.env.SECRET)
}

export const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.SECRET)
        return { decoded: decoded, sucsses: true }
    }
    catch (e) {
        return { sucsses: false }
    }
}
export const middlewareJwt = (req, res, next) => {
    const token = req.headers.authorization.split(' ')[1]
    const y = verifyToken(token)
    if (y.sucsses == true)
        next()
    else
        res.status(505).send("אין גישה לפונקציה זו למשתמש לא מחובר ")
}