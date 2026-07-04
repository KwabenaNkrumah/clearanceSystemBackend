const {
  getOfficerByUserId,
  getAssignedRequests,
  getReviewById,
  updateReview,
  getRequestIdFromReview,
  getReviewsByRequestId,
  updateOverallStatus,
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
  // Find the logged-in officer
  const officer = await getOfficerByUserId(userId);

  if (!officer) {
    throw new Error("Officer not found.");
  }

  // Verify that this review belongs to the officer
  const review = await getReviewById(reviewId, officer.officer_id);

  if (!review) {
    throw new Error("Review not found.");
  }

  // Prevent reviewing the same request twice
  // if (review.status !== "Pending") {
  //   throw new Error("This clearance request has already been reviewed.");
  // }

  // Update the officer's review
  const currentReview = await updateReview(reviewId, status, remarks);

  // Get the clearance request linked to this review
  const request = await getRequestIdFromReview(reviewId);

  // Retrieve all reviews for the clearance request
  const reviews = await getReviewsByRequestId(request.request_id);

  /*
        Business Rules

        1. If ANY officer rejects
           => overall status becomes Rejected

        2. If EVERY officer approves
           => overall status becomes Approved

        3. Otherwise
           => overall status remains Pending
    */

  const hasRejected = reviews.some((review) => review.status === "REJECTED");

  const allApproved = reviews.every((review) => review.status === "APPROVED");

  let overallStatus = "PENDING";

  if (hasRejected) {
    overallStatus = "REJECTED";
  } else if (allApproved) {
    overallStatus = "APPROVED";
  }

  // Update the student's overall clearance status
  await updateOverallStatus(request.request_id, overallStatus);

  return {
    message: "Review updated successfully.",
    overallStatus,
    currentReview,
  };
};

module.exports = {
  getDashboard,
  reviewClearance,
};
