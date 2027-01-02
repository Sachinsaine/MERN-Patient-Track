/* eslint-disable no-undef */
const Invoice = require("../../models/Invoices");
const razorpay = require("../../config/razorpay");
const onlinePaymentLink = async (req, res) => {
  console.log("Online payment link API called");

  try {
    const { invoiceNumber } = req.body;
    const invoiceData = await Invoice.findOne({ invoiceNumber }).populate(
      "patient",
    );

    if (!invoiceData) {
      return res.status(404).json({
        message: "Invoice Not Found!",
      });
    }

    if (invoiceData.status === "Paid" || invoiceData.status === "Cancelled") {
      return res.status(400).json({
        message:
          "Payment link cannot be generated for a Paid or Cancelled invoice.",
      });
    }

    const remainingAmount = invoiceData.amount - invoiceData.amountPaid;

    if (remainingAmount <= 0) {
      return res.status(400).json({
        message: "Remaining amount must be greater than 0",
      });
    }

    if (!invoiceData.patient?.phone_number) {
      return res.status(400).json({
        message: "Patient mobile number not found!",
      });
    }

    const paymentLink = await razorpay.paymentLink.create({
      amount: Math.round(remainingAmount * 100),
      currency: "INR",
      accept_partial: false,
      reference_id: invoiceData.invoiceNumber,
      description: `Payment for invoice ${invoiceData.invoiceNumber}`,
      customer: {
        name: invoiceData.patient.name,
        contact: `+91${invoiceData.patient.phone_number}`,
      },
      notify: {
        sms: true,
        email: false,
      },
    });
    return res.status(200).json({
      message: "Online Payment link created successfully!",
      payment: paymentLink,
    });
  } catch (error) {
    console.log("Razorpay Error:", error);

    return res.status(400).json({
      message: error.message || "Payment link creation failed",
    });
  }
};
module.exports = { onlinePaymentLink };
