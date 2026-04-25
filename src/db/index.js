const { connectDB, sequelize } = require("./connection");
const { Comment } = require("./models/comment.model");
const { Post } = require("./models/post.model");
const { User } = require("./models/user.model");


Post.belongsTo(User, {foreignKey:"UserId"})
User.hasMany(Post, {foreignKey:"UserId"})

Comment.belongsTo(User,{foreignKey:"UserId"})
User.hasMany(Comment, {foreignKey:"UserId"})

Comment.belongsTo(Post,{foreignKey:"PostId"})
Post.hasMany(Comment,{foreignKey:"PostId"})

module.exports = { connectDB , sequelize ,Comment ,  Post , User}