const { StreamChat } = require("stream-chat");
const dotenv = require("dotenv");
dotenv.config();

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apiKey || !apiSecret) {
  throw new Error(
    "Stream API key and secret must be set in environment variables",
  );
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

const upsertStreamUser = async (userData) => {
  try {
    if (!userData?.id) {
      throw new Error("User ID is missing before calling Stream");
    }

    await streamClient.upsertUser(userData);
    return userData;
  } catch (error) {
    console.log("Error upserting Stream user:", error);
    throw new Error("Failed to upsert Stream user");
  }
};

const generateStreamToken = (userId) => {
  try {
    if (!userId) {
      throw new Error("User ID is required to generate Stream token");
    }

    const userIdStr = userId.toString(); // Ensure userId is a string

    return streamClient.createToken(userIdStr);
  }
  catch (error) {
    console.log("Error generating Stream token:", error);
    throw new Error("Failed to generate Stream token");
  }
};

module.exports = { upsertStreamUser, generateStreamToken };
