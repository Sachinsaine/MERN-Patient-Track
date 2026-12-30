/* eslint-disable no-undef */
const razorpay = require("../config/razorpay");
const Invoice = require("../models/Invoices");

const createPaymentLink = async (req, res) => {
  try {
    const { invoiceNumber } = req.body;
    const invoice = await Invoice.findOne({ invoiceNumber }).populate(
      "patient",
    );

    if (!invoice) {
      return res.status(404).json({
        message: "Invoice Id not found!",
      });
    }

    if (invoice.status === "Paid") {
      return res.status(400).json({
        message: "This invoice is already paid!",
      });
    }

    if (invoice.status === "Cancelled") {
      return res.status(400).json({
        message: "This invoice is cancelled!",
      });
    }

    const remainingAmount = invoice.amount - invoice.amountPaid;

    if (remainingAmount <= 0) {
      return res.status(400).json({
        message: "Remaining amount must be greater than 0",
      });
    }

    if (!invoice.patient?.phone_number) {
      return res.status(400).json({
        message: "Patient mobile number not found!",
      });
    }

    const paymentLink = await razorpay.paymentLink.create({
      amount: Math.round(remainingAmount * 100),
      currency: "INR",
      accept_partial: false,
      upi_link: true,

      reference_id: invoice.invoiceNumber,
      description: `Payment for invoice ${invoice.invoiceNumber}`,

      customer: {
        name: invoice.patient.name,
        contact: invoice.patient.phone_number,
      },

      notify: {
        sms: true,
        email: false,
      },
    });

    return res.status(200).json({
      message: "Payment link created successfully!",
      payment: paymentLink,
    });
  } catch (error) {
    console.log("Payment link create errror:", error.message);
    return res.status(500).json({
      message: "Failed to create payment link",
    });
  }
};

module.exports = { createPaymentLink };
