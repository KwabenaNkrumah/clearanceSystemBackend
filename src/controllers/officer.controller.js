const officerService = require("../services/officer.service");

const getDashboard = async (req, res) => {
  try {
    const requests = await officerService.getDashboard(req.user.userId);

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const reviewClearance = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    const review = await officerService.reviewClearance(
      req.user.userId,
      req.params.reviewId,
      status,
      remarks,
    );

    res.status(200).json({
      success: true,
      message: "Review updated successfully.",
      data: review,
    });
  } catch (error) {
    console.log(error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
  reviewClearance,
};
