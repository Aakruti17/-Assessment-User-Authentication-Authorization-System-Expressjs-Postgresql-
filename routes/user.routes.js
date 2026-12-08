const express = require('express');
const router = express.Router();
const {getProfile,updateProfile,getUsers,deleteProfile} = require("../controller/user.controller")
const authenticate = require("../middleware/auth.middleware");
const authorizeAdmin = require("../middleware/admin.middleware");

router.get("/get/:id",authenticate,getProfile)
router.put("/update/:id",authenticate,updateProfile)

router.get("/getusers",authenticate,authorizeAdmin,getUsers)
router.delete("/delete/:id",authenticate,authorizeAdmin,deleteProfile)
module.exports=router;