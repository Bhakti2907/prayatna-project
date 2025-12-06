const RegisterNgo = require("../models/regNgoSchema");

// Register NGO
const registerNgo = async (req, res) => {
  try {
    const ngo = new RegisterNgo(req.body);
    await ngo.save();
    res.status(201).json({
      success: true,
      message: "NGO registered successfully",
      data: ngo,
    });
  } catch (error) {
    console.log("Registration error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to register NGO",
      error: error.message,
    });
  }
};

// Get all NGOs
const getNgo = async (req, res) => {
  try {
    const ngos = await RegisterNgo.find();
    res.json(ngos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete NGO
const deleteNgo = async (req, res) => {
  try {
    await RegisterNgo.findByIdAndDelete(req.params.id);
    res.json({ message: "NGO deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerNgo, getNgo, deleteNgo };
