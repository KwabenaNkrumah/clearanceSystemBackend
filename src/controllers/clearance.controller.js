const {
  applyForClearance: clearanceService,
} = require("../services/clearance.service");

const applyForClearance = async (req, res) => {
  try {
    console.log("User: ", req.user);
    const result = await clearanceService(req.user.userId);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  applyForClearance,
};
