const InternshipApplication = require('../models/internshipModel');

exports.applyInternship = async (req, res) => {
  const { fullName, email, phone, education, domain, duration } = req.body;

  if (!fullName || !email || !phone || !education || !domain || !duration) {
    return res.status(400).json({ message: 'All required fields (fullName, email, phone, education, domain, duration) must be provided.' });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'Resume file is required' });
  }

  const resumeUrl = `/uploads/${req.file.filename}`;

  try {
    const applicationId = await InternshipApplication.create(
      fullName,
      email,
      phone,
      education,
      domain,
      duration,
      resumeUrl,
      'pending'
    );

    res.status(201).json({
      message: 'Internship application submitted successfully',
      applicationId,
      resumeUrl
    });
  } catch (error) {
    console.error('Error in applyInternship:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
