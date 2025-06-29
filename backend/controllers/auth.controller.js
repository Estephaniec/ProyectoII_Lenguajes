const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(400).json({ error: true, message: "Email already exists" });
        }
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);

        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        
        return res.status(201).json({ message: "User registered successfully", name: { name } });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message});
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: true, message: "User not found" });
        }

        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: true, message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, name: user.name }, 
            JWT_SECRET,                        
            { expiresIn: '1h' }                
        );

        
        return res.status(200).json({ message: "Login successful", token });

    }catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }

};

module.exports = {
    registerUser,
    login
};