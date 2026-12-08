const pool = require("../config/db");

exports.getProfile = async(req,res)=>{
    try{
        const result = await pool.query(
            `select * from users
            where id=$1`,[req.params.id]
        );
        res.status(200).json({
        message:"profile",
        user:result.rows[0]
        });
    }
    catch(error){
        console.log(error);
    }
    
};

exports.updateProfile = async(req,res)=>{
    try{
        const{name,email}=req.body;
        const id = req.params.id;
        if(!name || !email){
            return res.status(400).json({
                message:"name and email are required"
            })
        }
        const result = await pool.query(
            `update users set name=$1,
            email=$2,
            updated_at=current_timestamp
            where id=$3
            returning id,name,email,role
        `,[name,email,id]
        );
        res.status(200).json({
            message: "Profile updated successfully",
            user: result.rows[0]
        });
    }catch(error){
        console.log(error)
    }
}
exports.getUsers = async(req,res)=>{
    try{
        const result=await pool.query(
            `select id,name,email,role,is_active,created_at
            from users`
        );
        res.status(200).json({
        message:"get all users",
        users:result.rows
        })
    }
    catch(error){

    }
}

exports.deleteProfile = async(req,res)=>{
    try{
         const result = await pool.query(
            "DELETE FROM users WHERE id = $1 RETURNING id",
            [req.params.id]
        );
        res.json({
            message:"user deleted"
        })
    }catch(error){

    }
}