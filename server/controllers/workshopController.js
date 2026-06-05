const WorkshopRegistration = require('../models/workshopModel');

exports.registerWorkshop = async (req, res) => {
  const { fullName, email, phone, education, workshop } = req.body;

  if (!fullName || !email || !phone || !education || !workshop) {
    return res.status(400).json({ message: 'All fields (fullName, email, phone, education, workshop) are required' });
  }

  try {
    const registrationId = await WorkshopRegistration.create(
      fullName,
      email,
      phone,
      education,
      workshop,
      'registered'
    );

    res.status(201).json({
      message: 'Workshop registration submitted successfully',
      registrationId
    });
  } catch (error) {
    console.error('Error in registerWorkshop:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
