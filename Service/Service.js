const { default: mongoose } = require("mongoose");
const { userSchema } = require("../Schema/UserSchema");
const jwt = require("jsonwebtoken");

let userModel = mongoose.model("User", userSchema);

const registerUserService = async (userData) => {
  const userDetail = {
    name: userData.name,
    email: userData.email,
    password: userData.password,
    phone: userData.phone
  };

  const newUser = await userModel.create(userDetail);
  return newUser;
};

const loginUserService = async (email, password) => {
  const user = await userModel.findOne({ email });

  if (!user) {
    return { status: "false", message: "User not found" };
  }

  if (user.password !== password) {
    return { status: "false", message: "Invalid password" };
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,     // 🟢 Correct Key
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return { user, token, status: "true", message: "Login successful" };
};

module.exports = { registerUserService, loginUserService };
