const User = require("../modals/userModal");



const addUserData = async(req, res)=>{
    try{
        const {email,name}=req.body;

        const userData = await User.create({
            email:email,
            name:name
        })

        console.log(userData);
        res.status(201).send(`${name} data is created`)
    }catch(err){
        res.status(500).send("Something went wrong while creating new user.")
    }
}



const getUserData = async(req, res)=>{
    try{
  
        
        const userData = await User.findAll();

        console.log(userData);
        res.status(201).send(userData);
    }catch(err){
        res.status(500).send("Something went wrong while creating new user.")
    }
}


const deleteUserData = async(req, res)=>{
    const {id} = req.params;
    console.log(id);
    try{
        const userData = await User.findByPk(id);
        if(!userData){
            return res.status(404).send({message:"User not found"});
        }

        await userData.destroy();

        console.log("Deleted user :",userData);
        res.status(200).send(`User data deleted successfullt : ${userData}`);
    }catch(err){
        res.status(500).send("Something went wrong while deleting user data.")
    }
}


module.exports={
    addUserData,
    getUserData,
    deleteUserData
}