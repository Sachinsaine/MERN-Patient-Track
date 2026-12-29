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
  } catch (error) {
    console.log(error);
  }
};

module.exports = { createPaymentLink };
