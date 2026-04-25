const { DataTypes } =require("sequelize");
const { sequelize } =require("../connection");

const User = sequelize.define("User", {
    name: {
        type : DataTypes.STRING,
        allowNull: false
    },
    email:{
        type : DataTypes.STRING,
        allowNull:false,
        unique:true,
        validate:{
            isEmail : {
                msg : "its not email"
            }
        }
    },
    password:{
        type : DataTypes.STRING,
        allowNull:false,
        validate:{
            checkPasswordLength(value){
                if (value.length <= 6) {
                    throw new Error("the password must be greater than 6 character")
                }
            }
        }
    },
    role:{
        type : DataTypes.ENUM("user", "admin"),
        allowNull:false
    }
},{
    hooks: {
        beforeCreate: (user) => {
            if (user.name.length <= 2) { 
                throw new Error("the name must be greater than 2 characters");
            }
        }
    }
})

module.exports = {User}