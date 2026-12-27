/* eslint-disable no-undef */
const express = require("express");
const { makePayments, getPayments } = require("../Controller/Payments");
const router = express.Router();
router.post("/", makePayments);
router.get("/:invoiceId", getPayments);

module.exports = router;
