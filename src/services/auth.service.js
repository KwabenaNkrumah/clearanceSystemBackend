const pool = require("../config/db");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwt");
const { findByEmail, findByIndexNumber } = require("../queries/auth.query");

const login = async ({ username, password }) => {
  //Look for a student
  let result;

  if (username.includes("@")) {
    result = await findByEmail(username);
  } else {
    result = await findByIndexNumber(username);
  }
  console.log(result);

  const user = result;
  if (!user) throw new Error("Invalid Credentials");

  //compare password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw new Error("Invalid Credentials");

  //Remove password before returning
  delete user.password;

  //Generate Token
  const token = generateToken(user);

  return {
    success: true,
    token,
    user,
  };
};

module.exports = {
  login,
};
