const { Router } = require("express");
const { createComments, updateComment, findOrCreateComment, findAndCountComments, find3NewComments, findCommentByPK } = require("./comment.service");

const router = Router()

router.post("/", async (req, res, next) => {
    try {
        const { comments } = req.body
        const addedcomments = await createComments(comments)
        return res
            .status(200)
            .json({ message: "Comment created successfully.", success: true, comments: addedcomments })
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})


router.patch("/:commentId", async (req, res, next) => {
    try {
        const { commentId } = req.params
        const { userId, content } = req.body
        await updateComment({ userId, content }, commentId)
        return res
            .status(200)
            .json({ message: "Comment updated.", success: true });

    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.post("/find-or-create", async (req, res, next) => {
    try {
        const [comment, created] = await findOrCreateComment(req.body)

        const message = created ? "Comment created successfully." : "Comment find successfully"

        return res
            .status(200)
            .json({ message: message, success: true, comment: comment.dataValues, created: created })

    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.get("/search", async (req, res, next) => {
    try {
        const word = req.query.word
        const { count, rows } = await findAndCountComments(word)
        const comments = rows.map((comment) => {
            return comment.dataValues
        })
        return res
            .status(200)
            .json({ message: "comments found successfully", success: true, count: count, comments: comments })
    } catch (error) {

        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })

    }
})

router.get("/newest/:postId", async (req, res, next) => {
    try {

        const { postId } = req.params
        let comments = await find3NewComments(postId)
        comments = comments.map((comment) => { return comment.dataValues })
        return res
            .status(200)
            .json({ message: "comments found successfully", success: true, comments: comments })

    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.get("/details/:commentId", async (req, res, next) => {
    try {

        const { commentId } = req.params
        const comment = await findCommentByPK(commentId)
        return res
            .status(200)
            .json({ message: "comment found successfully", success: true, comment: comment })

    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

module.exports = { commentRouter: router }