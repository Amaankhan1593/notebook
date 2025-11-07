const express = require("express");
const User = require("../models/User");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");
var fetchuser = require("../middleware/fetchuser");

const JWT_SECRET = "Amaankhanisagoodb$oy";

// route:1 create a user using: Post "/api/auth/createuser". no login requried
router.post(
  "/createuser",
  [
    body("name", "Enter a valid name").isLength({ min: 3 }),
    body("email", "Enter a valid name").isEmail(),
    body("password", "Password must contain five letters").isLength({ min: 5 }),
  ],
  async (req, res) => {
    let success = false;
    //
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success, errors: errors.array() });
    }
    //
    try {
      let user = await User.findOne({ email: req.body.email });
      if (user) {
        return res.status(400).json({ success, error: "email is already taken" });
      }
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(req.body.password, salt);
      //
      user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secPass,
      });
      const data = {
        user: {
          id: user.id,
        },
      };

      const authtoken = jwt.sign(data, JWT_SECRET);

      //res.json(user);
      success = true;
      res.json({ success, authtoken });
    } 
    catch (error) {
      console.log(error.message);
      res.status(500).send("Internal Server Error");
    }
  }
);

// route 2 Authentification of user using: Post "/api/auth/login". no login requried
router.post(
  "/login",
  [
    body("email", "Enter a valid name").isEmail(),
    body("password", "Password cannot be blank").exists(),
  ],
  async (req, res) => {
    let success = false;
    //
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success, errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      if (!user) {
        return (
          res.status(499),
          json({ success, error: "Please try to login with correct information" })
        );
      }

      const passwordCompare = await bcrypt.compare(password, user.password);
      if (!passwordCompare) { 
        success = false
        return (
          res.status(499),
          json({ success, error: "Please try to login with correct information" })
        );
      }

      const data = {
        user: {
          id: user.id,
        },
      };

      const authtoken = jwt.sign(data, JWT_SECRET);
      success = true
      res.json({success, authtoken });
    }
     catch (error) {
      console.log(error.message);
      res.status(500).send("Internal Server Error");
    }
  }
);

// route 3 get login in user details: Post "/api/auth/getuser". login requried
router.post("/getuser", fetchuser,  async (req, res) => {
    try {
      userId = req.user.id;
      const user = await User.findById(userId).select("-password");
      res.send(user);
    } catch (error) {
      console.log(error.message);
      res.status(500).send("Internal Server Error");
    }
  }
);
module.exports = router;
