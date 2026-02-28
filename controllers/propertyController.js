const Property = require("../models/Property");

exports.createProperty = async (req, res) => {
    try {
        const property = new Property(req.body);
        await property.save();
        res.status(201).json(property);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getProperties = async (req, res) => {
    try {
        const properties = await Property.find({ approved: true }).populate("owner", "name phone");
        res.json(properties);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};