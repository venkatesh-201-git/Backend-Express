const { registerUserService, loginUserService } = require("../Service/Service");

 const registerUser = async (req, res) => {
    let data = req.body;
    let saved = await registerUserService(data);
    res.send(saved);
}

const loginUser = async (req, res) => {

    //Get email and password from request body
   const { email, password } = req.body;

   // Give these to service Layer
   const response = await loginUserService(email, password);

    res.json({
        status: response.status,
        message: response.message,
        user: response.user,
        token: response.token
    });
}

module.exports = { registerUser, loginUser };
