const {
  findStudentByUserId,
  findExistingRequest,
  createClearanceRequest,
  getReviewOfficers,
  createReview,
  getRequestReviews,
} = require("../queries/clearance.query");

const applyForClearance = async (userId) => {
  const student = await findStudentByUserId(userId);

  if (!student) {
    throw new Error("Student not found.");
  }

  const existingRequest = await findExistingRequest(student.student_id);

  if (existingRequest) {
    const reviews = await getRequestReviews(existingRequest.request_id);

    return {
      alreadyApplied: true,
      request: existingRequest,
      reviews,
    };
  }

  const request = await createClearanceRequest(student.student_id);

  const officers = await getReviewOfficers(student.department_id);

  for (const officer of officers) {
    await createReview(request.request_id, officer.officer_id);
  }

  return {
    alreadyApplied: false,
    request,
  };
};

module.exports = {
  applyForClearance,
};
