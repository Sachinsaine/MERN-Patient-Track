/* eslint-disable no-undef */
const crypto = require("crypto");

const verifyWebHook = async (req, res) => {
  try {
    const webhookSignature = req.headers["x-razorpay-signature"];
    const webhookSecrete = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSignature || !webhookSecrete) {
      return res.status(400).json({
        message: "Webhook signature or secret is missing!",
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecrete)
      .update(req.body)
      .digest("hex");

    if (expectedSignature !== webhookSignature) {
      return res.status(400).json({
        message: "Invalid webhook signature!",
      });
    }
    return res.status(200).json({
      message: "Webhook signature verified successfully!",
    });
  } catch (error) {
    console.log(error.message);

    return res.status(400).json({
      message: error.message || "Webhook verification failed!",
    });
  }
};
module.exports = { verifyWebHook };
