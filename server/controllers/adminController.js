const User = require('../models/userModel');
const ContactMessage = require('../models/contactModel');
const CareerApplication = require('../models/careerModel');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error in getUsers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.findAll();
    res.status(200).json(messages);
  } catch (error) {
    console.error('Error in getMessages:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const applications = await CareerApplication.findAll();
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error in getApplications:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
