import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

// Send OTP using Twilio Verify
export const sendOTP = async (req, res) => {
  try {
    const { mobile } = req.body;
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ message: "Invalid mobile number" });
    }

    const response = await client.verify.v2.services(process.env.TWILIO_VERIFY_SID)
      .verifications
      .create({
        to: `+91${mobile}`,
        channel: "sms", // could also be 'call'
      });

    res.status(200).json({
      message: "OTP sent successfully",
      status: response.status,
    });
  } catch (err) {
    console.error("OTP send error:", err.message);
    res.status(500).json({ message: `Failed to send OTP: ${err.message}` });
  }
};

// Verify OTP using Twilio Verify
export const verifyOTP = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const verification = await client.verify.v2.services(process.env.TWILIO_VERIFY_SID)
      .verificationChecks
      .create({
        to: `+91${mobile}`,
        code: otp,
      });

    if (verification.status === "approved") {
      res.status(200).json({ verified: true });
    } else {
      res.status(400).json({ message: "Invalid or expired OTP" });
    }
  } catch (err) {
    console.error("OTP verify error:", err.message);
    res.status(500).json({ message: `Failed to verify OTP: ${err.message}` });
  }
};
