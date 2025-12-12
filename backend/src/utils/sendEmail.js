const { transporter } = require("./transporter");

const sendEmail = async ({ name, email, phone, message }) => {
  const mailOptions = {
    from: `"Zoom Beauty Academy" <${process.env.SMTP_EMAIL}>`,
    to: process.env.RECEIVER_EMAIL,
    subject: "New Contact Form Submission",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <header style="background-color: #f7f7f7; padding: 10px 20px; border-bottom: 1px solid #ddd;">
          <h1 style="margin: 0; font-size: 20px; color: #222;">Beauty Hub Contact Form</h1>
        </header>

        <main style="padding: 20px;">
          <p>You have received a new message from the contact form:</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <tr>
              <td style="padding: 8px; font-weight: bold;">Name:</td>
              <td style="padding: 8px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold;">Email:</td>
              <td style="padding: 8px;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold;">Phone:</td>
              <td style="padding: 8px;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold;">Message:</td>
              <td style="padding: 8px;">${message || "(No message provided)"}</td>
            </tr>
          </table>
        </main>

        <footer style="background-color: #f7f7f7; padding: 10px 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666;">
          &copy; ${new Date().getFullYear()} Beauty Hub. All rights reserved.
        </footer>
      </div>
    `,
  };

  return await transporter.sendMail(mailOptions);
};


async function verificationMail(to, token) {
  const verificationUrl = `${process.env.FROTEND_URL}/verify/${token}`;
  const htmlContent = `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
        <header style="background-color: #f97316; padding: 30px 20px; text-align: center; color: white;">
          <h1 style="margin: 0; font-size: 28px;">Zoom Beauty Academy</h1>
        </header>
        <main style="padding: 40px 20px; background: #f9f9f9; text-align: center;">
          <h2 style="color: #333;">Welcome!</h2>
          <p style="font-size: 16px; color: #555;">
            Thank you for registering! Please click the button below to verify your email and activate your account.
          </p>
          <p style="margin: 40px 0;">
            <a 
              href="${verificationUrl}"
              target="_blank"
              style="
                background-color: #f97316;
                color: white;
                padding: 16px 32px;
                text-decoration: none;
                border-radius: 8px;
                font-weight: bold;
                font-size: 18px;
                display: inline-block;
                box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4);
              "
            >
              Verify Email Address
            </a>
          </p>
          <p style="color: #777; font-size: 14px;">
            Or copy this link if the button doesn't work:<br/>
            <a href="${verificationUrl}" style="color: #f97316;">${verificationUrl}</a>
          </p>
        </main>
        <footer style="text-align: center; padding: 20px; background: #333; color: #aaa; font-size: 12px;">
          &copy; ${new Date().getFullYear()} Zoom Beauty Academy. All rights reserved.
        </footer>
      </div>`
  const mailOptions = {
    from: `"Zoom Beauty Academy" <${process.env.SMTP_EMAIL}>`,
    to,
    subject: "Verify Your Zoom Beauty Academy Account",
    html: htmlContent,

  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Verification email sent to:", to);
  } catch (error) {
    console.error("Email send failed:", error);
    throw error;
  }
}


module.exports = { sendEmail, verificationMail };
