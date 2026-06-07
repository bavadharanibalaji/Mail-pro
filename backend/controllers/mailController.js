const nodemailer = require("nodemailer");
const Mail = require("../models/Mail");

const sendMail = async (req, res) => {
  const { subject, body, recipients } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipients,
      subject,
      text: body,
    });

    const mail = await Mail.create({ subject, body, recipients, status: "Sent" });
    res.json(mail);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { sendMail };
