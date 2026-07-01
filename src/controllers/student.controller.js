const { getProfile: studentService } = require("../services/student.service");

const getProfile = async (req, res) => {
  try {
    const profile = await studentService(req.user.userId);
    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.message,
    });
  }
};

module.exports = { getProfile };
