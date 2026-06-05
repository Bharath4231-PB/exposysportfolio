const User = require('../models/userModel');
const ContactMessage = require('../models/contactModel');
const CareerApplication = require('../models/careerModel');
const InternshipApplication = require('../models/internshipModel');
const WorkshopRegistration = require('../models/workshopModel');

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

exports.deleteMessage = async (req, res) => {
  const { id } = req.params;
  try {
    const success = await ContactMessage.delete(id);
    if (success) {
      res.status(200).json({ message: 'Message deleted successfully' });
    } else {
      res.status(404).json({ message: 'Message not found' });
    }
  } catch (error) {
    console.error('Error in deleteMessage:', error);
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

exports.updateCareerStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const success = await CareerApplication.updateStatus(id, status);
    if (success) {
      res.status(200).json({ message: 'Application status updated successfully' });
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    console.error('Error in updateCareerStatus:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteCareer = async (req, res) => {
  const { id } = req.params;
  try {
    const success = await CareerApplication.delete(id);
    if (success) {
      res.status(200).json({ message: 'Application deleted successfully' });
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    console.error('Error in deleteCareer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getInternships = async (req, res) => {
  try {
    const internships = await InternshipApplication.findAll();
    res.status(200).json(internships);
  } catch (error) {
    console.error('Error in getInternships:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateInternshipStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const success = await InternshipApplication.updateStatus(id, status);
    if (success) {
      res.status(200).json({ message: 'Internship status updated successfully' });
    } else {
      res.status(404).json({ message: 'Internship not found' });
    }
  } catch (error) {
    console.error('Error in updateInternshipStatus:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteInternship = async (req, res) => {
  const { id } = req.params;
  try {
    const success = await InternshipApplication.delete(id);
    if (success) {
      res.status(200).json({ message: 'Internship application deleted successfully' });
    } else {
      res.status(404).json({ message: 'Internship application not found' });
    }
  } catch (error) {
    console.error('Error in deleteInternship:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getWorkshops = async (req, res) => {
  try {
    const workshops = await WorkshopRegistration.findAll();
    res.status(200).json(workshops);
  } catch (error) {
    console.error('Error in getWorkshops:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateWorkshopStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const success = await WorkshopRegistration.updateStatus(id, status);
    if (success) {
      res.status(200).json({ message: 'Workshop registration status updated successfully' });
    } else {
      res.status(404).json({ message: 'Workshop registration not found' });
    }
  } catch (error) {
    console.error('Error in updateWorkshopStatus:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteWorkshop = async (req, res) => {
  const { id } = req.params;
  try {
    const success = await WorkshopRegistration.delete(id);
    if (success) {
      res.status(200).json({ message: 'Workshop registration deleted successfully' });
    } else {
      res.status(404).json({ message: 'Workshop registration not found' });
    }
  } catch (error) {
    console.error('Error in deleteWorkshop:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
