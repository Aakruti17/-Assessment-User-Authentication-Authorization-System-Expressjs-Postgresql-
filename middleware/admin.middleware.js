const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const authorizeAdmin = async (req, res, next) => {
    console.log("In admin middleware");
    // console.log("params:",req.params.id);
    // const result = await pool.query(
    //     `select role from users where id = $1`,[req.params.id]
    // )
    // console.log("role:",result.rows)
    
    const authHeader = req.headers.authorization;
    const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        console.log("decoded token : ",decoded);
        console.log("decoded id:",decoded.id);
        const result = await pool.query(
        `select role from users where id = $1`,[decoded.id]
        )
        console.log("role:",result.rows[0].role)
        const user=result.rows[0].role;
        if (user !== "admin") {
            return res.status(403).json({
                message: "Admin access required"
            });
        }
        console.log("end admin middleware")
        next();
};

module.exports = authorizeAdmin;