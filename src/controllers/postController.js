const Post = require('../models/Post');

exports.getPosts = async (req, res) => {
  const posts = await Post.find();
  res.send({ posts });
};