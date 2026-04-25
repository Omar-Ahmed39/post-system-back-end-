const { Op } = require("sequelize");
const { Comment, User, Post } = require("../../db");
const { model } = require("mongoose");

const createComments = async (comments) => {

    const addedcomments = await Comment.bulkCreate(comments)
    if (!addedcomments) {
        throw new Error("faild to create comments", { cause: 400 });
    }
    return addedcomments
}

const updateComment = async (newComment, commentId) => {
    const comment = await Comment.findByPk(commentId)


    if (!comment) {
        throw new Error("Comment not found.", { cause: 404 });
    }

    if (comment.dataValues.UserId != newComment.userId) {
        throw new Error("You are not authorized to delete this post.", { cause: 403 });
    }

    await Comment.update({ content: newComment.content }, { where: { id: commentId } })

    return true
}

const findOrCreateComment = async (condition) => {
    const comment = await Comment.findOrCreate({ where: condition })
    return comment
}

const findAndCountComments = async (word) => {
    const comment = await Comment.findAndCountAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    })
    if (comment.count == 0) {
        throw new Error("no comments found.", { cause: 404 });
    }
    return comment
}

const find3NewComments = async (postId) => {
    const comments = await Comment.findAll({
        where: { PostId: postId },
        order: [['createdAt', 'DESC']],
        limit: 3,
        attributes: ['id', 'content', 'createdAt']
    })

    if (comments.length == 0) {
        throw new Error("no comments found.", { cause: 404 });
    }
    return comments
}

const findCommentByPK = async (commentId) => {
    const comment = await Comment.findByPk(commentId , {include :[{model: User , attributes : ["id" , "name" , "email"]},{model:Post , attributes : ["id" , "content" , "title"]} ] , attributes : ["id" , "content"]})
    console.log(comment.dataValues);
    
    if (!comment) {
        throw new Error("no comment found.", { cause: 404 });
    }

    const formattedcomment = {
        id : comment.dataValues.id,
        content:comment.dataValues.content,
        user: comment.dataValues.User,
        post: comment.dataValues.Post
    }
    return formattedcomment
}


module.exports = { createComments, updateComment, findOrCreateComment, findAndCountComments, find3NewComments, findCommentByPK }