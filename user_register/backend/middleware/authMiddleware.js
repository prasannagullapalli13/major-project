const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  // Header lo Authorization check chestham (Format: Bearer <token>)
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Token ni extract chestham
      token = req.headers.authorization.split(" ")[1];

      // Token ni verify chestham
      const decoded = jwt.verify(token, "secretkey"); // Controller lo use chesina same key undali

      // User ID ni request object ki attach chestham (Next route usage kosam)
      req.user = decoded.id;

      // Everything fine, next controller function execute avochu
      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token found" });
  }
};

module.exports = protect;