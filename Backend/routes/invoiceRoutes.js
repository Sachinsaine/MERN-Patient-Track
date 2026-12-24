/* eslint-disable no-undef */
const express = require("express");
const router = express.Router();
const { CreateInvoice, getInvoices } = require("../Controller/Invoices");

router.post("/", CreateInvoice);
router.get("/", getInvoices);
module.exports = router;