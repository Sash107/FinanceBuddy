const express=require("express");
const authController=require("../controllers/auth.controller");

const router=express.Router();

router.post("/signup",authController.signupController)
router.post("/login",authController.loginController)
router.post("/logout",authController.logoutController)

module.exports=router;