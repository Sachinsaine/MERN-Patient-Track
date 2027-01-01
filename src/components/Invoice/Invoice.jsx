import { Link } from "react-router-dom";
import styles from "./invoice.module.css";
import { FiCalendar, FiCheck, FiFileText, FiHash } from "react-icons/fi";
import { motion } from "motion/react";
import { MdCurrencyRupee } from "react-icons/md";
import { usePatients } from "../../hooks/usePatients";
import { Loader } from "../Loader/Loader";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

const invoiceSchema = z.object({
  patient: z.string().min(1, "Please select a patient"),
  description: z.string().min(1, "Description is required"),
  amount: z.coerce
    .number()
    .positive("Amount must be greater than zero")
    .finite("Please enter a valid amount"),
  dueDate: z.string().min(1, "Due date is required"),
});

export const Invoice = () => {
  const { patients, loading } = usePatients();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
  } = useForm({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      patient: "",
      description: "",
      amount: "",
      dueDate: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      console.log("Submitting invoice data:", data);
      console.log("JSON payload:", JSON.stringify(data));
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/invoices`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      console.log("API Response:", result);

      if (!response.ok) {
        throw new Error(result.message || "Failed to create invoice");
      }

      toast.success("Invoice created successfully!");

      reset();
    } catch (error) {
      console.error("Invoice creation error:", error);
      toast.error(error.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <main className={styles.page}>
        <form className={styles.formCard} onSubmit={handleSubmit(onSubmit)}>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <FiFileText size={20} />
              </div>

              <div>
                <h2>Invoice Information</h2>
                <p>Enter patient and billing details to create an invoice.</p>
              </div>
            </div>

            {loading ? (
              <Loader />
            ) : (
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>
                    Patient Name <span>*</span>
                  </label>

                  <div className={styles.inputWithIcon}>
                    <select {...register("patient")}>
                      <option value="" disabled>
                        Select patient
                      </option>
                      {patients.map((patient) => {
                        return (
                          <option key={patient._id} value={patient._id}>
                            {patient.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                  {errors.patient && <small>{errors.patient.message}</small>}
                </div>

                <div className={styles.formGroup}>
                  <label>Invoice Number</label>

                  <div className={styles.inputWithIcon}>
                    <FiHash size={18} />
                    <input type="text" placeholder="Auto-generated" disabled />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>
                    Description <span>*</span>
                  </label>

                  <div className={styles.inputWithIcon}>
                    <FiFileText size={18} />
                    <input
                      type="text"
                      placeholder="Enter invoice description"
                      {...register("description")}
                    />
                  </div>
                  {errors.description && (
                    <small>{errors.description.message}</small>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>
                    Amount (₹) <span>*</span>
                  </label>

                  <div className={styles.inputWithIcon}>
                    <MdCurrencyRupee size={18} />
                    <input
                      type="number"
                      min="1"
                      placeholder="Enter invoice amount"
                      {...register("amount")}
                    />
                  </div>
                  {errors.amount && <small>{errors.amount.message}</small>}
                </div>

                <div className={styles.formGroup}>
                  <label>
                    Due Date <span>*</span>
                  </label>

                  <div className={styles.inputWithIcon}>
                    <FiCalendar size={18} />
                    <input type="date" {...register("dueDate")} />
                  </div>
                  {errors.dueDate && <small>{errors.dueDate.message}</small>}
                </div>
              </div>
            )}
          </section>

          <div className={styles.formFooter}>
            <Link to="/billing" className={styles.cancelButton}>
              Cancel
            </Link>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting || loading}
            >
              <FiCheck size={18} />
              {isSubmitting ? "Creating Invoice..." : "Create Invoice"}
            </button>
          </div>
        </form>
      </main>
    </motion.div>
  );
};
