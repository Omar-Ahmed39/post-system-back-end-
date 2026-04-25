const { Router } = require("express");
const { checkUserExist, creatUser, upsertUser, findUserByEmail, findUserById } = require("./user.service");

const router = Router()

router.post("/signup", async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body
        const userExist = await checkUserExist({ email })
        if (userExist) {
            throw new Error("Email already exist.", { cause: 409 });
        }

        const createdUser = await creatUser({ name, email, password, role })

        return res
            .status(201)
            .json({ message: "user created successfully.", success: true, data: { user: createdUser.dataValues } })

    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.put("/:id", async (req, res, next) => {
    try {
        const { id } = req.params
        const { name, email, password, role } = req.body

        const isCreated = await upsertUser({ id, name, email, password, role });

        const statusMessage = isCreated
            ? "User created successfully"
            : "User updated successfully";

        res
            .status(200)
            .json({ message: statusMessage, success: true })

    } catch (error) {
        res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }

})

router.get("/by-email", async (req, res, next) => {
    try {
        const userEmail = req.query.email
        const userData = await findUserByEmail({ email: userEmail })
        res
            .status(200)
            .json({ message: "User founded successfully", success: true, user: userData })

    } catch (error) {

        res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })
    }
})

router.get("/:id", async (req, res, next) => {
    try {
        const { id } = req.params
        const userData = await findUserById(id)
        res
            .status(200)
            .json({ message: "User founded successfully", success: true, user: userData })

    } catch (error) {
        res
            .status(error.cause || 500)
            .json({ message: error.message, success: false })

    }
})

module.exports = { userRouter: router }