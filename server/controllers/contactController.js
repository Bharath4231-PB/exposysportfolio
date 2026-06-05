const ContactMessage = require('../models/contactModel');

exports.submitMessage = async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Name, email, subject and message are required' });
  }

  try {
    const messageId = await ContactMessage.create(name, email, phone, subject, message);

    res.status(201).json({
      message: 'Message submitted successfully',
      messageId
    });
  } catch (error) {
    console.error('Error in submitMessage:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
