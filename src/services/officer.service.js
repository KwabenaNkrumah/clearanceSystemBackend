const {
  getOfficerByUserId,
  getAssignedRequests,
  getReviewById,
  updateReview,
} = require("../queries/officer.query");

const getDashboard = async (userId) => {
  const officer = await getOfficerByUserId(userId);

  if (!officer) {
    throw new Error("Officer not found.");
  }

  const requests = await getAssignedRequests(officer.officer_id);

  return requests;
};

const reviewClearance = async (userId, reviewId, status, remarks) => {
  const officer = await getOfficerByUserId(userId);

  if (!officer) {
    throw new Error("Officer not found.");
  }

  const review = await getReviewById(reviewId, officer.officer_id);

  if (!review) {
    throw new Error("Review not found.");
  }

  //   if (review.status !== "Pending") {
  //     throw new Error("This request has already been reviewed.");
  //   }
  status = status.toUpperCase();
  console.log(status);

  const updatedReview = await updateReview(reviewId, status, remarks);

  return updatedReview;
};

module.exports = {
  getDashboard,
  reviewClearance,
};
