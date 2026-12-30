const userModel = require('../models/user.models')


module.exports.createUser = ({
  firstName ,email , password , lastName
})=>{
    if(!firstName || !lastName || !password){
      throw new Error("All field are required")
    }

    const user = userModel.create({
      fullName : {
        firstName,
        lastName,
      },
      password,
      email

    })

    return user
}