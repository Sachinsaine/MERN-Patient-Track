/* eslint-disable no-undef */
const Invoice = require("../models/Invoices");
const Patient = require("../models/PatientModel");

const CreateInvoice = async (req, res) => {
  try {
    const { invoiceNumber, patient, description, amount, dueDate } = req.body;

    if (!invoiceNumber || !patient || !description || !amount || !dueDate) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Please provide a valid invoice amount",
      });
    }

    const patientExist = await Patient.findById(patient);

    if (!patientExist) {
      return res.status(404).json({
        message: "Patient not found!",
      });
    }

    const invoiceExist = await Invoice.findOne({
      invoiceNumber,
    });

    if (invoiceExist) {
      return res.status(400).json({
        message: "Invoice number already exists!",
      });
    }

    const create = await Invoice.create({
      invoiceNumber,
      patient,
      description,
      amount: Number(amount),
      dueDate,
    });

    res.status(201).json({
      message: "Invoice created successfully",
      invoice: create,
    });
  } catch (error) {
    res.status(500).json({
      message: "create invoince failed:",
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
