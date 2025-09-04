// (logic for handling routes)
// This handles CRUD for users (create, read, update, delete), and we can also include authentication basics (signup/login).

// controllers/userController.js
const User = require("../models/userModel");
const bcrypt = require("bcrypt"); //for password hashing

//create user (signup)
const createUser = async(req, res)=>{
    try{
        const {username, email, password} = req.body;

        // check if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "Email already registered"});
        }

        // hash password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();
        res.status(201).json({message: "User created successfully", user});
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
};

//get all users
const getUsers = async(req, res)=>{
    try {
        const users = await User.find().select("-password"); // hide password
        res.json(users);
    } catch (error){
        res.status(500).json({ message: error.message});
    }
};


// Get single user by ID
const getUserById = async(req, res) => {
    try{
        const user = await User.findById(req.params.id).select("-password");
        if(!user) return res.status(404).json({ message: "User not found"});
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};


// Update user
const updateUser = async(req, res) =>{
    try{
        const {password, ...updateData} = req.body;

        // if password is being updated, hash it
        if (password){
            updateData.password = await bcrypt.hash(password,10);
        }

        const user = await User.findByIdAndUpdate(req.params.id, updateData, {new:true}).select("-password");
        if (!user) return res.status(404).json({message: "User not found"});

        res.json(user);
    } catch (error){
        res.status(400).json({message: error.message});
    }
};

// Delete user
const deleteUser = async(req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({message: "User not found"});

        res.json({message: "User deleted successfully"});
    } catch (error){
        res.status(500).json({message: error.message});
    }
    
};


// Login user
const loginUser = async(req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if (!user) return res.status(404).json({message: "User not found"});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message: "Invalid credentials"});

        res.json({message: "Login successful", user: {id: user._id, username: user.username, email: user.email} });

    } catch (error){
        res.status(500).json({message: error.message});
    }
};

module.exports = {
createUser,
getUsers,
getUserById,
updateUser, 
deleteUser,
loginUser
};
