import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import { FiCalendar, FiCheck, FiFileText, FiHash } from "react-icons/fi";
import { MdCurrencyRupee } from "react-icons/md";
import { CiStickyNote } from "react-icons/ci";
import { GoPerson } from "react-icons/go";
import styles from "./billing.module.css";
import { Loader } from "../Loader/Loader";
import { PatientContext } from "../../context/PatientContext";
import { useContext, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

const paymentSchema = (remainingBalance) =>
  z.object({
    amount: z.coerce
      .number()
      .positive("Amount must be greater than zero")
      .finite("Please enter a valid amount")
      .max(
        remainingBalance,
        "Payment amount cannot exceed the remaining balance",
      ),

    paymentMethod: z.string().trim().min(1, "Payment method is required"),

    paymentDate: z.string().trim().min(1, "Payment date is required"),

    note: z.string().trim(),
  });

export const DialogPaymentRecord = ({
  open,
  setOpen,
  selectedInvoice,
  onPaymentSuccess,
}) => {
  const { loading } = useContext(PatientContext);

  const remainingBalance = selectedInvoice
    ? selectedInvoice.amount - selectedInvoice.amountPaid
    : 0;

  const dialogClose = () => {
    setOpen(false);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(paymentSchema(remainingBalance)),
    defaultValues: {
      amount: "",
      paymentMethod: "",
      paymentDate: "",
      note: "",
    },
  });

  const onSubmit = async (data) => {
    console.log(data);

    try {
      if (!selectedInvoice?._id) {
        throw new Error("Please select a valid invoice");
      }

      const payload = {
        ...data,
        invoice: selectedInvoice._id,
      };

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/payments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to make payment");
      }
      onPaymentSuccess(result.invoice);

      toast.success("Payment Record added successfully");
      reset();
      dialogClose();
    } catch (error) {
      console.log("Payment Error:", error.message);
      toast.error(error.message || "Payment Error");
    }

    dialogClose();
  };

  useEffect(() => {
    if (open) {
      reset({
        amount: "",
        paymentMethod: "",
        paymentDate: "",
        note: "",
      });
    }
  }, [open, selectedInvoice, reset]);

  return (
    <>
      <Dialog open={open} onClose={dialogClose}>
        <DialogTitle style={{ fontWeight: "bold" }}>Record Payment</DialogTitle>
        <DialogContent>
          <main className={styles.page}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div className={styles.sectionIcon}>
                    <FiFileText size={20} />
                  </div>

                  <div>
                    <h2>Invoice Information</h2>
                    <p>
                      Enter patient and billing details to create an invoice.
                    </p>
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
                        <GoPerson />
                        <input
                          type="text"
                          placeholder="Patient Name"
                          disabled
                          value={selectedInvoice?.patient?.name || ""}
                        />
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label>Invoice Number</label>

                      <div className={styles.inputWithIcon}>
                        <FiHash size={18} />
                        <input
                          type="text"
                          placeholder="Invoice Number"
                          disabled
                          value={selectedInvoice?.invoiceNumber || ""}
                        />
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label>
                        Total Invoice Amount (₹)<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <MdCurrencyRupee size={18} />
                        <input
                          type="text"
                          placeholder="Total Invoice Amount"
                          disabled
                          value={selectedInvoice?.amount ?? ""}
                        />
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label>
                        Amount Already Paid (₹) <span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <MdCurrencyRupee size={18} />
                        <input
                          type="number"
                          min="1"
                          placeholder="Amount Already Paid"
                          disabled
                          value={selectedInvoice?.amountPaid ?? 0}
                        />
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label>
                        Remaining Balance (₹)<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <MdCurrencyRupee size={18} />
                        <input
                          type="text"
                          placeholder="Remaining Balance"
                          value={
                            selectedInvoice
                              ? selectedInvoice.amount -
                                selectedInvoice.amountPaid
                              : 0
                          }
                          disabled
                        />
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label>
                        Payment Amount (₹)<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <MdCurrencyRupee size={18} />
                        <input
                          type="number"
                          placeholder="Payment Amount"
                          {...register("amount")}
                        />
                      </div>
                      {errors.amount && <small>{errors.amount.message}</small>}
                    </div>

                    <div className={styles.formGroup}>
                      <label>
                        Payment Method<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <select name="" id="" {...register("paymentMethod")}>
                          <option value="">Select peyment method</option>
                          <option value="Cash">Cash</option>
                          <option value="UPI">UPI</option>
                          <option value="Card">Card</option>
                          <option value="Bank Transfer">Bank Transfer</option>
                        </select>
                      </div>
                      {errors.paymentMethod && (
                        <small>{errors.paymentMethod.message}</small>
                      )}
                    </div>
                    <div className={styles.formGroup}>
                      <label>
                        Payment Date<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <FiCalendar size={18} />
                        <input type="date" {...register("paymentDate")} />
                      </div>
                      {errors.paymentDate && (
                        <small>{errors.paymentDate.message}</small>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label>Note</label>
                      <div className={styles.inputWithIcon}>
                        <CiStickyNote size={18} />
                        <input
                          type="text"
                          placeholder="Note..."
                          {...register("note")}
                        />
                      </div>
                      {errors.note && <small>{errors.note.message}</small>}
                    </div>
                  </div>
                )}
              </section>
              <div className={styles.formFooter}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={dialogClose}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  <FiCheck size={18} />
                  {isSubmitting ? "Submitting..." : "Submit Payment"}
                </button>
              </div>
            </form>
          </main>
        </DialogContent>
      </Dialog>
    </>
  );
};
