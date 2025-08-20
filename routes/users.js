var express = require("express");
var router = express.Router();
const userController = require("../myapp/User/controller/user.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post("/create", userController.create);
router.get("/get-all-users", userController.getAllUsers);
router.get("/get-by-user-id/:id", userController.getUserById);
router.put("/update-user/:id", userController.updateUser);
router.delete("/delete-user/:id", userController.deleteUser);
router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/get-profile", protect, userController.getProfile);

module.exports = router;
