const volunteer = require('../models/volunteerSchema.js');

const registerVolunteer = async (req, res) => {
  try {
    const newVolunteer = new volunteer(req.body);
    await newVolunteer.save();

    res.status(201).json({
      success: true,
      message: "Volunteer registered successfully",
      data: newVolunteer
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to register volunteer",
      error: error.message
    });
  }
};

const getVolunteer = async (req, res) => {
  try {
    const data = await volunteer.find();
    res.status(200).send(data);
  } catch (error) {
    res.status(404).send(error);
  }
};

const deleteVolunteer = async (req, res) => {
  try {
    const _id = req.params.id;
    await volunteer.findByIdAndRemove(_id);
    res.send("Volunteer deleted Successfully");
  } catch (error) {
    res.status(409).send(error);
  }
};

module.exports = { registerVolunteer, getVolunteer, deleteVolunteer };
