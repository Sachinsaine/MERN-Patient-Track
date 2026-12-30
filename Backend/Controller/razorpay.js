/* eslint-disable no-undef */
const razorpay = require("../config/razorpay");
const Payment = require("../models/Payment");
const Invoice = require("../models/Invoices");

const createPaymentLink = async (req, res) => {
  try {
    const { invoiceNumber } = req.body;
    const invoice = await Invoice.findOne({ invoiceNumber });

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
        message: "Remaining amount should be greater than 0",
      });
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = { createPaymentLink };
