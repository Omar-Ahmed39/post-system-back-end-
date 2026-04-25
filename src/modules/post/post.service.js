const { model } = require("mongoose")
const { Post, User, Comment } = require("../../db")
const { findUserById } = require("../user/user.service")

const creatPost = async (post) => {
    let addedPost = new Post(post)
    addedPost = await addedPost.save()
    if (!addedPost) {
        throw new Error("Faild to create post." , {cause : 400});
        
    }
    return addedPost
}

const deletePost = async (postId, userId) => {
    const post = await Post.findByPk(postId);

    if (!post) {
        throw new Error("Post not found." , {cause:404});
    }


    if (post.dataValues.UserId !== userId) {
        throw new Error("You are not authorized to delete this post." , {cause :403});
    }

    await post.destroy();
    return true;
}

const getAllPosts = async () => {
    const posts = await Post.findAll({ attributes: ["id", "title"], include: [{ model: User, attributes: ["name"] } , {model : Comment , attributes:["id","content"]}] })

    if (posts == 0) {
        throw new Error("No posts found." ,{cause : 404});
        
    }
    
    const formattedPost = posts.map((post) => {        
        post = {
            id: post.dataValues.id,
            title: post.dataValues.title,
            user: post.dataValues.User.dataValues,
            comments : post.dataValues.Comments
        }
        return post
    })
    return formattedPost
}

const getAllPostsAndCommentCount = async () => {
    const posts = await Post.findAll({ attributes: ["id", "title"], include: [{model : Comment}] })
    // console.log(posts);
    

    if (posts == 0) {
        throw new Error("No posts found." ,{cause : 404});  
    }
    
    const formattedPost = posts.map((post) => {        
        post = {
            id: post.dataValues.id,
            title: post.dataValues.title,
            commentCount : post.dataValues.Comments.length
        }
        console.log(post);
        
        return post
    })
    return formattedPost
}


module.exports = { creatPost, deletePost, getAllPosts, getAllPostsAndCommentCount }

