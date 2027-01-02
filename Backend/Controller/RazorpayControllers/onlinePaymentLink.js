/* eslint-disable no-undef */
const Invoice = require("../../models/Invoices");

/* eslint-disable no-undef */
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
  } catch (error) {
    return res.status(400).json({
      message: error.message || "Failed to generate the link!",
    });
  }

  return res.status(200).json({
    message: "Online payment link route is working!",
  });
};
module.exports = { onlinePaymentLink };
