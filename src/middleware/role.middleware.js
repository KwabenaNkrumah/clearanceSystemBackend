const authorize = (...roles) => {
  return (req, res, next) => {
    roles = roles.map((role) => role.toLowerCase());
    if (!roles.includes(req.user.role.toLowerCase())) {
      return res.status(403).json({
        success: false,
        message: "Forbidden. You do not have permission.",
      });
    }
    next();
  };
};

module.exports = authorize;
