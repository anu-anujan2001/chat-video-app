const User = require('../models/User');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');
const { generateToken } = require('../lib/utils');
const { upsertStreamUser } = require('../lib/stream');

const registerUser = asyncHandler(async (req, res) => {
    const { fullName, email, password } = req.body;

    try {
      if (!fullName || !email || !password) {
        return res
          .status(400)
          .json({ message: "Please provide all required fields" });
      }

      if (password.length < 6) {
        return res
          .status(400)
          .json({ message: "Password must be at least 6 characters long" });
      }

      if (!/\S+@\S+\.\S+/.test(email)) {
        return res
          .status(400)
          .json({ message: "Please enter a valid email address" });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Email is already in use" });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

        //generate random profile picture URL using DiceBear Avatars https://robohash.org/1.png
        const profilePic = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(fullName)}`;

      const newUser = new User({
        fullName,
        email,
        password: hashedPassword,
        profilePic,

      });

      const savedUser = await newUser.save();

      if (savedUser) {
        const streamUser = {
          id: savedUser._id.toString(),
          name: savedUser.fullName,
          image: savedUser.profilePic || "",
        };

        console.log("Stream payload:", streamUser);

        await upsertStreamUser(streamUser);

        console.log(
          "Stream user created successfully for user:",
          savedUser._id,
        );

        const token = generateToken(res, savedUser._id);

        res.status(201).json({
          _id: savedUser._id,
          fullName: savedUser.fullName,
          email: savedUser.email,
          profilePic: savedUser.profilePic,
          bio: savedUser.bio,
          nativeLanguage: savedUser.nativeLanguage,
          learningLanguage: savedUser.learningLanguage,
          location: savedUser.location,
          onboarded: savedUser.isOnboarded,
          friends: savedUser.friends,
          token,
        });
      } else {
        res.status(400).json({ message: "Invalid user data" });
      }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Please provide both email and password" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        if (user && (await bcrypt.compare(password, user.password))) {
            const token = generateToken(res, user._id);
            res.json({
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
                profilePic: user.profilePic,
                bio: user.bio,
                nativeLanguage: user.nativeLanguage,
                learningLanguage: user.learningLanguage,
                location: user.location,
                onboarded: user.isOnboarded,
                friends: user.friends,
                token,
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


const logoutUser = asyncHandler(async (req, res) => {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV !== "development",
      sameSite: "strict",
    });
    res.json({ message: "Logged out successfully" });
});

const onboard = asyncHandler(async (req, res) => {
    const userId = req.user._id;
    const {fullName,bio, nativeLanguage, learningLanguage, location } = req.body;
    try {

        if (!nativeLanguage || !learningLanguage || !location||!fullName||!bio) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                fullName,
                bio,
                nativeLanguage,
                learningLanguage,
                location,
                isOnboarded: true,
            },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(400).json({ message: "Failed to update user profile" });
        }

        const streamUser = {
          id: updatedUser._id.toString(),
          name: updatedUser.fullName,
          image: updatedUser.profilePic || "",
        };

        console.log("Stream payload:", streamUser);

        await upsertStreamUser(streamUser);

        console.log(
          "Stream user updated successfully for user:",
          updatedUser._id,
        );



        res.json({
            _id: updatedUser._id,
            fullName: updatedUser.fullName,
            email: updatedUser.email,
            profilePic: updatedUser.profilePic,
            bio: updatedUser.bio,
            nativeLanguage: updatedUser.nativeLanguage,
            learningLanguage: updatedUser.learningLanguage,
            location: updatedUser.location,
            onboarded: updatedUser.isOnboarded,
            friends: updatedUser.friends,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});

const checkAuth = asyncHandler(async (req, res) => {
  try {
    res.status(200).json({ message: "User is authenticated", user: req.user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  onboard,
  checkAuth,
};

