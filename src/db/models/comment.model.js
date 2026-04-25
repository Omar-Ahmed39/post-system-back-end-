const { DataTypes , Model } = require("sequelize");
const {sequelize} = require("../connection")

class Comment extends Model{}

Comment.init({
    content:{
        type: DataTypes.TEXT,
        allowNull:false
    }
},{
    sequelize,
    modelName:"Comment"
})

module.exports = {Comment}
