const eventModel = require("../models/eventModel");
const advantageModel = require("../models/eventModel");

// event create
exports.createEvent = async (req, res) => {
  try {
    let { title, description, date, time, location, organizerName, eventBanner } = req.body;

    let data = await advantageModel.create({
     title, description, date, time, location, organizerName, eventBanner
    });

    res.status(200).json({
      success: true,
      message: "event create successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

// event get all
exports.allEvent = async (req, res) => {
  try {
    let data = await advantageModel.find();

    res.status(200).json({
      success: true,
      message: "All Data event Get.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

// event single data get
exports.singleEvent = async (req, res) => {
  try {
    let { id } = req.params;
    let data = await eventModel.findById(id);

    res.status(200).json({
      success: true,
      message: "All Data event Get.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

// event single data update
exports.updateEvent = async (req, res) => {
  try {
    let { id } = req.params;
    let { title, description, date, time, location, organizerName, eventBanner } = req.body;
    let data = await eventModel.findByIdAndUpdate(
      id,
      { title, description, date, time, location, organizerName, eventBanner },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "event update successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};

// event single data delete
exports.deleteEvent = async (req, res) => {
  try {
    let { id } = req.params;

    let data = await eventModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "event delete successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong!",
    });
  }
};
