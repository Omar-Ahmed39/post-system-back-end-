const express = require("express");
const { connectDB , sequelize} = require("./db");
const { userRouter, postRouter, commentRouter } = require("./modules");

const app = express()
const port = 3000
app.listen(port , (err)=>{
    err ? console.log("server error") : console.log(`server run successfully at port ${port}`);
})

connectDB()
// sequelize.sync({alter:true})
app.use(express.json())

app.use("/users" , userRouter)
app.use("/posts" , postRouter)
app.use("/comments" , commentRouter)