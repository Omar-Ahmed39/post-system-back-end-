const { Router } = require("express");
const { creatPost, deletePost, getAllPosts, getAllPostsAndCommentCount } = require("./post.service");

const router = Router()

router.post("/", async (req, res, next) => {
    try {
        const { UserId, title, content } = req.body
        await creatPost({ UserId, title, content })
        return res
            .status(200)
            .json({ message: "Post created successfully.", success: true })
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.delete("/:postId", async (req, res, next) => {
    try {
        const { postId } = req.params
        const { userId } = req.body

        await deletePost(postId, userId);

        return res.status(200).json({ message: "Post deleted.", success: true });


    } catch (error) {

        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.get("/details", async (req, res, next) => {
    try {
        const posts = await getAllPosts()
        return res
        .status(200)
        .json({message : "posts found successfully" , success : true , data : posts})
        
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })

    }
})

router.get("/comment-count", async (req, res, next) => {
    try {
        const posts = await getAllPostsAndCommentCount()
        return res
        .status(200)
        .json({message : "posts found successfully" , success : true , data : posts})
        
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })

    }
})

module.exports = { postRouter: router }