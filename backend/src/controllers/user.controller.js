const User = require('../models/User');
const asyncHandler = require('express-async-handler');
const FriendRequest = require('../models/FriendRequest');

const getRecommendedUsers = asyncHandler(async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const currentUser = req.user; 

        if (!currentUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        const recommendedUsers = await User.find({
            $and: [
                { _id: { $ne: currentUserId } },
                { _id: { $nin: currentUser.friends } },
                { isOnboarded: true }
            ]
        }).select('fullName profilePic nativeLanguage learningLanguage bio email');
        res.json(recommendedUsers);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

const getMyFriends = asyncHandler(async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const currentUser = req.user;

        if (!currentUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        const friends = await User.find({ _id: { $in: currentUser.friends } }).select('fullName profilePic nativeLanguage learningLanguage');
        res.status(200).json(friends);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

const sendFriendRequest = asyncHandler(async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const friendId = req.params.friendId;

        if (currentUserId.toString() === friendId) {
            return res.status(400).json({ message: 'You cannot send a friend request to yourself' });
        }

        const currentUser = await User.findById(currentUserId);
        const friendUser = await User.findById(friendId);

        if (!friendUser) {
            return res.status(404).json({ message: 'Friend user not found' });
        }

        if (currentUser.friends.includes(friendId)) {
            return res.status(400).json({ message: 'You are already friends with this user' });
        }

        const existingRequest = await FriendRequest.findOne({
            $or: [
                { sender: currentUserId, receiver: friendId },
                { sender: friendId, receiver: currentUserId }
            ]
        });

        if (existingRequest) {
            return res.status(400).json({ message: 'Friend request already exists' });
        }

        const friendRequest = new FriendRequest({
            sender: currentUserId,
            receiver: friendId
        });

        await friendRequest.save();

        res.status(200).json({ message: 'Friend request sent successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

const acceptFriendRequest = asyncHandler(async (req, res) => {
    try {
        const { friendId: requestId } = req.params;

        const friendRequest = await FriendRequest.findById(requestId);

    if (!friendRequest) {
      return res.status(404).json({ message: "Friend request not found" });
    }

    // Verify the current user is the recipient
    if (friendRequest.receiver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to accept this request" });
    }

    friendRequest.status = "accepted";
    await friendRequest.save();

    // add each user to the other's friends array
    // $addToSet: adds elements to an array only if they do not already exist.
    await User.findByIdAndUpdate(friendRequest.sender, {
      $addToSet: { friends: friendRequest.receiver },
    });

    await User.findByIdAndUpdate(friendRequest.receiver, {
      $addToSet: { friends: friendRequest.sender },
    });

    res.status(200).json({ message: "Friend request accepted" });
  } catch (error) {
    console.log("Error in acceptFriendRequest controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
    }
});

const getFriendRequests = asyncHandler(async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const friendRequests = await FriendRequest.find({ receiver: currentUserId, status: 'pending' }).populate('sender', 'fullName profilePic nativeLanguage learningLanguage');
        
        const acceptedRequests = await FriendRequest.find({ sender: currentUserId, status: 'accepted' }).populate('receiver', 'fullName profilePic ');
        res.status(200).json({ incomingReqs: friendRequests, acceptedReqs: acceptedRequests });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

const getOutgoingFriendRequests = asyncHandler(async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const outgoingRequests = await FriendRequest.find({ sender: currentUserId, status: 'pending' }).populate('receiver', 'fullName profilePic nativeLanguage learningLanguage');
        res.status(200).json(outgoingRequests);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});


module.exports = {
  getRecommendedUsers,
  getMyFriends,
  sendFriendRequest,
  acceptFriendRequest,
  getFriendRequests,
  getOutgoingFriendRequests,
};