const express = require('express');
const {
  getRecommendedUsers,
  getMyFriends,
  sendFriendRequest,
  acceptFriendRequest,
  getFriendRequests,
  getOutgoingFriendRequests,
} = require("../controllers/user.controller");
const { protectedRoute } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protectedRoute);

router.get('/', getRecommendedUsers);

router.get('/friends', getMyFriends);

router.post('/add-friend/:friendId', sendFriendRequest);

router.put("/accept-friend/:friendId/accept", acceptFriendRequest);

router.get('/friend-requests', getFriendRequests);
router.get('/outgoing-friend-requests', getOutgoingFriendRequests);



module.exports = router;