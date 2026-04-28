const jwt = require('jsonwebtoken')

const adminJwtMiddleWare = (req, res, next) => {
    try {
        console.log("Request Hit at Admin JWT Middleware")
        const token = req?.headers?.authorization?.split(" ")[1]
        const decode_value = jwt.verify(token, process.env.SECRET_KEY)
        console.log(decode_value)
        req.payload = decode_value.email
        req.role = decode_value.role
        if (decode_value.role !== "admin") {
            res.status(406).json("Invalid User.User should be Admin!")
        }
        else {
            next()
        }


    }
    catch (err) {
        console.log(err)
        res.status(404).json("Invalid Token")
    }

}

module.exports=adminJwtMiddleWare
