const { User } = require("../../db");

const checkUserExist = async (condition) => {
    const isExist = await User.findOne({ where: condition })
    console.log(isExist.dataValues);

    if (!isExist) {
        return false
    }
    return true
}
const creatUser = async (data) => {
    const createdUser = await User.create(data)
    return createdUser
}

const upsertUser = async (newData) => {
    // upsert take the id from newData
    const res = await User.upsert(newData, { validate: false })
    // I return res[1] bcz its created if it false then the user found and updated if true then user not found and i will create him
    return res[1]
}

const findUserByEmail = async (condition) => {
    const userData = await User.findOne({ where: condition, attributes: { exclude: "password" } })
    if (userData == null) {
        throw new Error("no user found.", { cause: 404 });
    }
    return userData.dataValues
}

const findUserById = async (id)=>{
    const userData = await User.findByPk(id , {attributes :{exclude:["role" ,"password"]}})
    if (userData == null) {
        throw new Error("no user found.", { cause: 404 });
    }
    return userData.dataValues
}

module.exports = { checkUserExist, creatUser, upsertUser, findUserByEmail,findUserById }

