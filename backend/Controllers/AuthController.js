const bcrypt = require('bcrypt');
const UserModel = require("../Models/User");

const signup = async(res, res) => {
    try{
        const {name, email, password} = req.body;
        const user = await UserModel.findOne({email});
        if(user){
            return res.status(409)
                .json({message: 'User already exists, you can login', success: false});

        }
        const usermodel = new UserModel({name, email, password});
        usermodel.password = await bcrypt.hash(password, 10);
        await usermodel.save();
        res.status(201)
            .json({
                message: "Signup successfully",
                success: true
            })
    }catch (err) {
        res.status(500)
        .json({
            message: "Internal server error",
            success: false
        })
    }
}

module.exports = {
    signup
}