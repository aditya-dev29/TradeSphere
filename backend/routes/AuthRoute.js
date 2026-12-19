const router = require("express").Router();
const { checkUser } = require("../middlewares/AuthMiddleware");

const {
  Signup,
  Login,
  Logout,
  GetCurrentUser
} = require("../controllers/AuthController");

// Signup route
router.post("/signup", Signup);

// Login route
router.post("/login", Login);

router.post("/logout", Logout);

router.get("/me", checkUser, GetCurrentUser);

module.exports = router;