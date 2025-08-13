const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  id: Number,
  name: String,
  review: String,
});
module.exports = mongoose.model("posts", postSchema);