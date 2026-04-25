const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("post_system" , "root" , "" ,{
    host:"localhost",
    dialect:"mysql"
})

function connectDB() {
    sequelize.authenticate().then(()=>{
        console.log("db connected successfully");
    }).catch(()=>{
        console.log("error in db");
    })
}
module.exports = {sequelize , connectDB}