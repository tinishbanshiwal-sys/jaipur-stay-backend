const Owner = require("../models/Owner");
const bcrypt = require("bcryptjs");

exports.registerOwner = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        const existingOwner = await Owner.findOne({ email });
        if (existingOwner) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const owner = new Owner({
            name,
            email,
            password: hashedPassword,
            phone
        });

        await owner.save();

        res.status(201).json({ message: "Owner registered successfully" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};