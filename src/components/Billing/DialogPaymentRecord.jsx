import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import { FiCalendar, FiCheck, FiFileText, FiHash } from "react-icons/fi";
import { MdCurrencyRupee } from "react-icons/md";
import { CiStickyNote } from "react-icons/ci";
import { GoPerson } from "react-icons/go";
import styles from "./billing.module.css";
import { Loader } from "../Loader/Loader";
import { PatientContext } from "../../context/PatientContext";
import { useContext } from "react";

export const DialogPaymentRecord = ({ open, setOpen, selectedInvoice }) => {
  const { loading } = useContext(PatientContext);
  const dialogClose = () => {
    setOpen(false);
  };
  console.log(selectedInvoice);

  return (
    <>
      <Dialog open={open} onClose={dialogClose}>
        <DialogTitle style={{ fontWeight: "bold" }}>Record Payment</DialogTitle>
        <DialogContent>
          <main className={styles.page}>
            <form>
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
                        <input type="number" placeholder="Payment Amount" />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label>
                        Payment Method<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <select name="" id="">
                          <option value="Select peyment method">
                            Select peyment method
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label>
                        Payment Date<span>*</span>
                      </label>

                      <div className={styles.inputWithIcon}>
                        <FiCalendar size={18} />
                        <input type="date" />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label>Note</label>
                      <div className={styles.inputWithIcon}>
                        <CiStickyNote size={18} />
                        <input type="text" placeholder="Note..." />
                      </div>
                    </div>
                  </div>
                )}
              </section>
            </form>
          </main>
        </DialogContent>
        <DialogActions>
          <div className={styles.formFooter}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={dialogClose}
            >
              Cancel
            </button>

            <button type="submit" className={styles.submitButton}>
              <FiCheck size={18} />
              Submit Payment
            </button>
          </div>
        </DialogActions>
      </Dialog>
    </>
  );
};
