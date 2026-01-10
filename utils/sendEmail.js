const nodemailer = require("nodemailer");

const sendEmail = async ({ name, email, message }) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,              // you receive mail
    replyTo: email,                          // reply goes to user
    subject: "📩 New Portfolio Contact Message",
    html: `
      <div style="max-width:600px;margin:auto;font-family:Arial,sans-serif;
                  background:#f9f9f9;padding:20px;border-radius:8px;">
        
        <h2 style="text-align:center;color:#333;">
          📬 New Contact Form Submission
        </h2>

        <div style="background:#ffffff;padding:20px;border-radius:6px;
                    box-shadow:0 2px 8px rgba(0,0,0,0.1);">

          <p>there is an query updated in your database please check</p>

          <hr style="margin:15px 0;" />
        </div>

        <p style="font-size:12px;color:#888;text-align:center;margin-top:15px;">
          Received on ${new Date().toLocaleString()}
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
