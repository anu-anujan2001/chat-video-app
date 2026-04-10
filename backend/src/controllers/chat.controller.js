const { generateStreamToken } = require("../lib/stream");

const getStreamToken = (req, res) => {
  try {
    const token = generateStreamToken(req.user.id); // Assuming you have a function to generate the token
    res.json({ token });
  } catch (error) {
    console.log("Error generating Stream token:", error);
    res.status(500).json({ error: "Failed to generate Stream token" });
  }
};

module.exports = {
    getStreamToken,
    
};
