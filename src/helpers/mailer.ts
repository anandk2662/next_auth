import User from "@/models/useModel";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
interface EmailOptions {
  email: string;
  emailType: "VERIFY" | "RESET";
  userId: string;
}

export const sendEmail = async ({ email, emailType, userId }: EmailOptions) => {
  try {
    if (!process.env.MAILTRAP_USER || !process.env.MAILTRAP_PASS || !process.env.DOMAIN) {
      throw new Error("SMTP credentials or DOMAIN not set in .env.local");
    }

    // Create hashed token
    const hashedToken = await bcrypt.hash(userId.toString(), 10);

    // Update DB
    const updateData =
      emailType === "VERIFY"
        ? { verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000 }
        : { forgotPasswordToken: hashedToken, forgotPasswordTokenExpiry: Date.now() + 3600000 };

    await User.findByIdAndUpdate(userId, updateData, { new: true });
    

    // Nodemailer transport
    const transport = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'willa.kemmer@ethereal.email',
        pass: 'kX3BMA3gxqU2zvbmmW'
    }
});

    await transport.verify();
    console.log("SMTP connected successfully");

    // Mail options
    const mailOptions = {
      from: '"Anand Kumar" <anandk2534@gmail.com>',
      to: email,
      subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"} or copy and paste the link below:<br>${process.env.DOMAIN}/verifyemail?token=${hashedToken}</p>`,
    };

    const mailResponse = await transport.sendMail(mailOptions);
    console.log("Email sent:", mailResponse);

    return mailResponse;
  } catch (error: any) {
    console.error("Error sending email:", error);
    throw new Error(error.message);
  }
};
