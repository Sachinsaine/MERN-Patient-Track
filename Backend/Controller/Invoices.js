/* eslint-disable no-undef */
const Invoice = require("../models/Invoices");
const Patient = require("../models/PatientModel");

const CreateInvoice = async (req, res) => {
  try {
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Request Body:", req.body);

    const { patient, description, amount, dueDate } = req.body || {};

    const missing = Object.entries({
      patient,
      description,
      amount,
      dueDate,
    })
      .filter(
        ([, value]) => value === undefined || value === null || value === "",
      )
      .map(([key]) => key);

    if (missing.length > 0) {
      return res.status(400).json({
        message: `Missing fields: ${missing.join(", ")}`,
      });
    }

    // Validate amount
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Please provide a valid invoice amount",
      });
    }

    // Check patient
    const patientExist = await Patient.findById(patient);

    if (!patientExist) {
      return res.status(404).json({
        message: "Patient not found!",
      });
    }

    // Generate invoice number
    const lastInvoice = await Invoice.findOne().sort({ createdAt: -1 });

    let nextNumber = 1;

    if (lastInvoice) {
      nextNumber = Number(lastInvoice.invoiceNumber.split("-")[1]) + 1;
    }

    const invoiceNumber = `INV-${String(nextNumber).padStart(3, "0")}`;

    // Create invoice
    const create = await Invoice.create({
      invoiceNumber,
      patient,
      description,
      amount: Number(amount),
      dueDate,
    });

    return res.status(201).json({
      message: "Invoice created successfully",
      invoice: create,
    });
  } catch (error) {
    console.error("CREATE INVOICE ERROR:", error);

    return res.status(500).json({
      message: "Invoice creation failed",
      error: error.message,
    });
  }
};

const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate("patient", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(invoices);
  } catch (error) {
    console.error("GET INVOICES ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch invoices",
      error: error.message,
    });
  }
};

module.exports = { CreateInvoice, getInvoices };
