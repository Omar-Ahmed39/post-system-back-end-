const { DataTypes , Model } = require("sequelize");
const {sequelize} = require("../connection")

class Post extends Model { }

Post.init({
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT,
        allowNull : false
    }
}, {
    sequelize, 
    modelName: 'Post',
    paranoid:true
});

module.exports = {Post}