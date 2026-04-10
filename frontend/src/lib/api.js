import axiosInstance from "./axios";

const signup = async (signupData) => {
  // Simulate an API call with a delay
  const res = await axiosInstance.post("/auth/register", signupData);
  return res.data;
};

const getAuthUser = async () => {
  try {
    const res = await axiosInstance.get("/auth/check-auth");
    return res.data;
  } catch (error) {
    console.log("Error fetching auth user:", error);
    return null; // Return null if there's an error (e.g., not authenticated)
  }
};

const completeOnboarding = async (onboardingData) => {
  const res = await axiosInstance.post("/auth/onboarding", onboardingData);
  return res.data;
};

const login = async (loginData) => {
  const res = await axiosInstance.post("/auth/login", loginData);
  return res.data;
};

const LogOut = async () => {
  const res = await axiosInstance.post("/auth/logout");
  return res.data;
};

const getUserFriends = async () => {
  const res = await axiosInstance.get("/user/friends");
  return res.data;
}

const getRecommendedUsers = async () => {
  const res = await axiosInstance.get("/user");
  return res.data;
}

const getOutgoingFriendReqs = async () => {
  const res = await axiosInstance.get("/user/outgoing-friend-requests");
  return res.data;
}

const sendFriendRequest = async (recipientId) => {
  const res = await axiosInstance.post(`/user/add-friend/${recipientId}`);
  return res.data;
};

const getFriendRequests = async () => {
  const res = await axiosInstance.get("/user/friend-requests");
  return res.data;
};

const acceptFriendRequest = async (requestId) => {
  const res = await axiosInstance.put(`/user/accept-friend/${requestId}/accept`);
  return res.data;
};

const getStreamToken = async () => {
  const res = await axiosInstance.get("/chat/token");
  return res.data;
};





export {
  signup,
  getAuthUser,
  completeOnboarding,
  login,
  LogOut,
  getUserFriends,
  getRecommendedUsers,
  getOutgoingFriendReqs,
  sendFriendRequest,
  acceptFriendRequest,
  getFriendRequests,
  getStreamToken,
};