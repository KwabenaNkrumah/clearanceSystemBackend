const { findStudentProfile } = require("../queries/student.query");

const getProfile = async (userId) => {
  const student = await findStudentProfile(userId);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
};

module.exports = { getProfile };
