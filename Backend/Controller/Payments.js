/* eslint-disable no-undef */
const Invoice = require("../models/Invoices");
const Payment = require("../models/Payment");

const makePayments = async (req, res) => {
  try {
    const { invoice, amount, paymentMethod } = req.body;

    if (!invoice || !amount || !paymentMethod) {
      return res.status(400).json({
        message: "Invoice, amount and payment method are required",
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Please provide a valid payment amount",
      });
    }

    const invoiceData = await Invoice.findById(invoice);
    if (!invoiceData) {
      return res.status(404).json({
        message: "Invoice not found",
      });
    }

    if (invoiceData.status === "Paid" || invoiceData.status === "Cancelled") {
      return res.status(400).json({
        message: "Payment cannot be added to this invoice",
      });
    }

    const remainingBalance = invoiceData.amount - invoiceData.amountPaid;

    if (Number(amount) > remainingBalance) {
      return res.status(400).json({
        message: `Payment exceeds remaining balance of ₹${remainingBalance}`,
      });
    }

    const newPayment = await Payment.create({
      invoice,
      amount: Number(amount),
      paymentMethod,
      paymentDate: req.body.paymentDate,
      note: req.body.note,
    });

    invoiceData.amountPaid =
      Number(invoiceData.amountPaid || 0) + Number(amount);

    if (invoiceData.amountPaid >= invoiceData.amount) {
      invoiceData.status = "Paid";
    } else {
      invoiceData.status = "Partially Paid";
    }

    await invoiceData.save();

    return res.status(201).json({
      message: "Payment recorded successfully!",
      payment: newPayment,
      invoice: invoiceData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getPayments = async (req, res) => {
  try {
    const { invoiceId } = req.params;

    if (!invoiceId) {
      return res.status(400).json({
        message: "Invoice Id is required!",
      });
    }

    const invoiceData = await Invoice.findById(invoiceId);

    if (!invoiceData) {
      return res.status(404).json({
        message: "Invoice is not found!",
      });
    }

    const payments = await Payment.find({ invoice: invoiceId });

    return res.status(200).json({
      message: "Payments fetched successfully!",
      invoice: invoiceData,
      payments,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = { makePayments, getPayments };
