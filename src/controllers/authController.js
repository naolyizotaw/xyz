const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const register = async (req, res) => {
    try {
        const { username, password } = req.body;

        const userCount = await User.countDocuments();

        if (userCount > 0) {
            return res.status(403).json({ message: "Registration is closed. Contact admin to create a new user" });
        }

        // Hashed password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user and save it to the database with the admin role
        const newUser = new User({
            username,
            password: hashedPassword,
            role: "admin",
        });
        await newUser.save();

        res.status(201).json({ message: `Admin user registered with username: ${username}` });
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

const login = async (req, res) => {
    try {
    const { username, password} = req.body;

    const user = await User.findOne({username});
    
    //compare username with in the database 
    if(!user) {
        return res.status(404).json({message: `User with username: ${username} not found!`})
    }

    //compare password with database 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.status(400).json({message: `Invalid credentials!`});
    }
     
    //Access Token generator
    const token = jwt.sign(
        { id: user._id, role: user.role }, 
        process.env.JWT_SECRET,
         {expiresIn: "1h"}
        );
        res.status(200).json({token});

} catch {
    res.status(404).json({message: `sth went wrong!`});
};

};

const createUser = async (req, res) => {
    try {
        const { username, password, role } = req.body;

        // Hashed password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user and save it to the database
        const newUser = new User({
            username,
            password: hashedPassword,
            role,
        });
        await newUser.save();

        res.status(201).json({ message: `User created with username: ${username}` });
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

module.exports = {
    register,
    login,
    createUser,
};