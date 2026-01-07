const express = require("express");
const router = express.Router();
const z = require("zod");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const JWT_SECRET = require("../config"); // ✅ import secret
const authMiddleware = require("../middleware");
const Account = require("../models/Account");

const signupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
const updateBody = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

router.post("/signup", async (req, res) => {
  const result = signupSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      msg: "not valid input",
    });
  }
  const { firstName, lastName, email, password } = result.data;
  const existing = await User.findOne({ email });
  if (existing) {
    res.status(411).json({
      msg: "user already exists  ",
    });
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    password,
  });

  const account = await Account.create({
    user: user._id,
    balance: 1 + Math.random() * 1000,
  });

  res.status(201).json({
    message: "User created successfully",
    userId: user._id,
  });
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ msg: "invalid credential" });
  }

  if (password !== user.password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { userId: user._id },
    JWT_SECRET // ✅ use config secret
  );

  res.json({
    message: "Signin successful",
    token,
  });
});

router.put("/", authMiddleware, async (req, res) => {
  const { success } = updateBody.safeParse(req.body);
  if (!success) {
    res.status(411).json({
      msg: "Error while updating information",
    });
  }

  await User.updateOne(req.body, {
    id: req.userId,
  });

  res.json({
    msg: " updated successfully",
  });
});

router.get("/profile", authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json({
    user,
  });
});

router.get("/bulk", authMiddleware, async (req, res) => {
  const filter = req.query.filter || "";
  const users = await User.find({
    $or: [
      {
        firstName: {
          $regex: filter,
          $options: "i",
        },
      },
      {
        lastName: {
          $regex: filter,
          $options: "i",
        },
      },
    ],
  });
  res.json({
    user: users.map((user) => ({
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      _id: user._id,
    })),
  });
});

module.exports = router;
