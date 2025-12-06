const { registerUser, loginUser } = require("../Controller/Controller");

// Creating a new Router Instance
const router = require("express").Router();

// defining a route for getting all Products
router.post("/register", registerUser);

// login route
router.post("/login", loginUser);


//export the Router Object
module.exports = router;