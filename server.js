const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Booking route
app.post("/book", async (req, res) => {
  const { name, email, phone, date, message } = req.body;

  try {
    // Configure transporter (use your email + app password here)
    const transporter = nodemailer.createTransport({
      service: "gmail", // or "smtp.mailtrap.io", "outlook", etc.
      auth: {
        user: "nexa5ivee@gmail.com",
        pass: "auyo zzqg lsri mxfg", // use app password, not your normal one
      },
    });

    // Mail options
    const mailOptions = {
      from: email,
      to: "nexa5ivee@gmail.com", // where you receive booking details
      subject: "New Booking Request",
      html: `
        <h3>Booking Details</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Date:</b> ${date}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Booking request sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send booking request." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
