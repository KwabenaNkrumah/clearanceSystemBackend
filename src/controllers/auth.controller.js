const authService = require("../services/auth.service");

async function login(req, res) {
  try {
    const results = await authService.login(req.body);

    return res.status(200).json(results);
  } catch (err) {
    return res.status(400).json({
      success: false,
      mesaage: err.message,
    });
  }
}

module.exports = {
  login,
};
