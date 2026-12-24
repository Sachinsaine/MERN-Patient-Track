import { Link } from "react-router-dom";
import styles from "./invoice.module.css";
import { FiCalendar, FiCheck, FiFileText, FiHash } from "react-icons/fi";
import { MdCurrencyRupee } from "react-icons/md";

export const Invoice = () => {
  return (
    <main className={styles.page}>
      <form className={styles.formCard}>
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

          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>
                Patient Name <span>*</span>
              </label>

              <div className={styles.inputWithIcon}>
                <select required defaultValue="">
                  <option value="" disabled>
                    Select patient
                  </option>
                </select>
              </div>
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
                  required
                />
              </div>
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
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>
                Due Date <span>*</span>
              </label>

              <div className={styles.inputWithIcon}>
                <FiCalendar size={18} />
                <input type="date" required />
              </div>
            </div>
          </div>
        </section>

        <div className={styles.formFooter}>
          <Link to="/billing" className={styles.cancelButton}>
            Cancel
          </Link>

          <button type="submit" className={styles.submitButton}>
            <FiCheck size={18} />
            Create Invoice
          </button>
        </div>
      </form>
    </main>
  );
};
