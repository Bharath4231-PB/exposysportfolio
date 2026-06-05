const CareerApplication = require('../models/careerModel');

exports.applyJob = async (req, res) => {
  const { fullName, email, phone, position } = req.body;

  if (!fullName || !email || !phone || !position) {
    return res.status(400).json({ message: 'Full name, email, phone and position are required' });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'Resume file is required' });
  }

  // File path/url to save in database
  const resumeUrl = `/uploads/${req.file.filename}`;

  try {
    const applicationId = await CareerApplication.create(
      fullName,
      email,
      phone,
      position,
      resumeUrl,
      'pending'
    );

    res.status(201).json({
      message: 'Application submitted successfully',
      applicationId,
      resumeUrl
    });
  } catch (error) {
    console.error('Error in applyJob:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
