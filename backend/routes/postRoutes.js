const express = require("express");
const Post = require("../models/Post");
const router = express.Router();
router.post("/add", async (req, res) => {
try {
    const { username, content } = req.body;
    const newPost = new Post({
        username,
        content,
    });
    await newPost.save();
    res.status(201).json({
        message: "Post Created Successfully",
    });
} catch (error) {
    res.status(500).json({
        message: error.message,
    });
}
});
router.get("/", async (req, res) => {
try {
    const posts = await Post.find();
    res.status(200).json(posts);
} catch (error) {
    res.status(500).json({
        message: error.message,
    });
}
});
module.exports = router;