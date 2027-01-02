/* eslint-disable no-undef */
const express = require("express");
const { makePayments, getPayments } = require("../Controller/Payments");
const {
  onlinePaymentLink,
} = require("../Controller/RazorpayControllers/onlinePaymentLink");

const router = express.Router();

router.post("/", makePayments);

router.post("/create-payment-link", onlinePaymentLink);

router.get("/:invoiceId", getPayments);

module.exports = router;
