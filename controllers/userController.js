const User = require('../models/User')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { json } = require('body-parser');

exports.getAllUsers = async (req,res) =>{
    try {
        const users = await User.find();
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.createuser = async (req,res) =>{
    const {name,email,password,role} = req.body;
    if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email and password are required" });
  }

    try {

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt)

        user = {name,email,password:hashedPassword,role}
        savedUser = new User(user)
        savedUser.save()
        res.status(201).json(savedUser)

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.login = async (req,res) => {
    const {email, password} = req.body

    try {
        const user = await User.findOne({email: email})
        if (!user){
            return res.status(401).json({message:"Invalid email orpassword}"})
        }
        const isMatched = await bcrypt.compare(password,user.password)
        if(!isMatched){
            return res.status(401).json({message:"Invalid email or password"})
        }
        
        if(user){
        const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET, {expiresIn: '1h'});
            res.status(200).json({message: 'login successful', user, token});
        }
        else{
            res.status(401).json({message: 'invalid email or password'})
        }
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.getUserByName = async (req,res) => {
    const {name} = req.body;

    try {
        users = await User.find({name:name})
        res.status(200).json(users)

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.DeleteUserById = async (req,res) => {
    const {id} = req.params
    
    try {
        DeleteUser = await User.findByIdAndDelete(id)
        res.status(200).json({message:"user deleted"})

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.UpdateUserProfile = async (req,res) => {
    const id = req.user.id;
    const {name,email} = req.body;
    
    try {
        UpdateUser = await User.findByIdAndUpdate(id,{name,email})
        res.status(200).json({message:"user updated",user:UpdateUser})

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.Profile = async (req,res) =>{
    const id = req.user.id;

    try {
        const userprofile = await User.findById(id)
        res.status(200).json(userprofile)

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.auth = async (req,res,next) => {
    const token = req.header('Auth')
    if (!token){
        return res.status(400).json({message:"Token not found"})
    }

    try {
        const verified = jwt.verify(token,JWT_SECRET)
        req.user = verified
        next();

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

exports.editPassword = async (req,res) =>{
    const id = req.user.id;
    const {oldPassword, newPassword} = req.body;

    try {
        const user = await User.findById(id)
        const isMatched = await bcrypt.compare(oldPassword, user.password)
        if(!isMatched){
            res.status(401).json({message:"Old Password is incorrect"})
            return;
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword;
        await user.save();
        res.status(200).json({message:"Password update successfully"})

    } catch (error) {
        res.status(500).json({message:error.message});
        
    }
}

exports.checkUserRole = async(req,res) => {
    const userid = req.user.id;

    try {
        var user = await User.findById(userid)
        if(user.role !== 'admin'){
            return res.status(403).json({message: "Access denied"})
        }
        res.status(200).json({message: "Access garanteed"})
        
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

exports.updateByID = async(req,res) =>{
    const id = req.params.id;
    const {name, email, role} = req.body;

    try {
        const userToUpdate = await User.findByIdAndUpdate(id,{name, email, role})
        res.status(200).json({message:"user updated done", user:userToUpdate})

    } catch (error) {
        res.status(500).json({message:error.message});
    }
}