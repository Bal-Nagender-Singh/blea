const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  let transporter;
  
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // Use STARTTLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });
  } else {
    // Fallback to ethereal for testing
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }

  const mailOptions = {
    from: `"BLEA Awards" <${process.env.EMAIL_USER || "no-reply@antigravity.com"}>`,
    to: options.email.trim(),
    subject: options.subject,
    text: options.message,
    html: `<div style="font-family: sans-serif; line-height: 1.5; color: #333;">
            ${options.message.split('\n').map(line => `<div>${line}</div>`).join('')}
           </div>`,
  };

  const info = await transporter.sendMail(mailOptions);
  
  if (!process.env.EMAIL_USER) {
    console.log("----------------OTP LOG----------------");
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Message: ${options.message}`);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    console.log("---------------------------------------");
  }
  
  return info;
};

module.exports = sendEmail;


