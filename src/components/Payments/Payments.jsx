import {
  FiCreditCard,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiCalendar,
} from "react-icons/fi";

import styles from "./payments.module.css";
import { motion } from "motion/react";

const payments = [
  {
    id: "PAY-001",
    patient: "Jessica Smith",
    invoiceId: "INV-001",
    amount: "₹500",
    method: "UPI",
    transactionId: "pay_RZP10001",
    date: "20 Dec 2026",
    status: "Successful",
  },
  {
    id: "PAY-002",
    patient: "Akila Reddy",
    invoiceId: "INV-002",
    amount: "₹1,200",
    method: "Credit Card",
    transactionId: "pay_RZP10002",
    date: "21 Dec 2026",
    status: "Pending",
  },
  {
    id: "PAY-003",
    patient: "David Kumar",
    invoiceId: "INV-003",
    amount: "₹800",
    method: "Debit Card",
    transactionId: "pay_RZP10003",
    date: "22 Dec 2026",
    status: "Failed",
  },
  {
    id: "PAY-004",
    patient: "Priya Sharma",
    invoiceId: "INV-004",
    amount: "₹1,500",
    method: "UPI",
    transactionId: "pay_RZP10004",
    date: "23 Dec 2026",
    status: "Successful",
  },
  {
    id: "PAY-005",
    patient: "Rahul Verma",
    invoiceId: "INV-005",
    amount: "₹950",
    method: "Net Banking",
    transactionId: "pay_RZP10005",
    date: "24 Dec 2026",
    status: "Pending",
  },
  {
    id: "PAY-006",
    patient: "Sneha Rao",
    invoiceId: "INV-006",
    amount: "₹700",
    method: "UPI",
    transactionId: "pay_RZP10006",
    date: "24 Dec 2026",
    status: "Successful",
  },
];

export const Payments = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <main className={styles.page}>
        <section className={styles.headingCont}>
          <header className={styles.pageHeader}>
            <div>
              <p className={styles.eyebrow}>Patient Track</p>
              <h1>Payments</h1>
              <p className={styles.subtitle}>
                Manage and track all patient payment transactions.
              </p>
            </div>
          </header>

          {/* Summary Cards */}
          <section className={styles.summaryGrid}>
            <article className={`${styles.summaryCard} ${styles.blueCard}`}>
              <span className={styles.summaryIcon}>
                <FiCreditCard size={21} />
              </span>
              <div>
                <p>Total Revenue</p>
                <strong>₹2,700</strong>
              </div>
            </article>

            <article className={`${styles.summaryCard} ${styles.greenCard}`}>
              <span className={styles.summaryIcon}>
                <FiCheckCircle size={21} />
              </span>
              <div>
                <p>Successful Payments</p>
                <strong>3</strong>
              </div>
            </article>

            <article className={`${styles.summaryCard} ${styles.yellowCard}`}>
              <span className={styles.summaryIcon}>
                <FiClock size={21} />
              </span>
              <div>
                <p>Pending Payments</p>
                <strong>2</strong>
              </div>
            </article>

            <article className={`${styles.summaryCard} ${styles.pinkCard}`}>
              <span className={styles.summaryIcon}>
                <FiXCircle size={21} />
              </span>
              <div>
                <p>Failed Payments</p>
                <strong>1</strong>
              </div>
            </article>
          </section>
        </section>

        <section className={styles.paymentCard}>
          <div className={styles.paymentHeader}>
            <div>
              <h2>Payment Transactions</h2>
              <p>View and manage patient payment history.</p>
            </div>
          </div>

          {/* Static Filters */}
          <div className={styles.filtersContainer}>
            <div className={styles.filterGroup}>
              <label htmlFor="paymentSearch">Search Payments</label>
              <input
                id="paymentSearch"
                className={styles.searchInput}
                type="text"
                placeholder="Patient or transaction ID..."
              />
            </div>

            <div className={styles.filterGroup}>
              <label htmlFor="paymentStatus">Payment Status</label>
              <select
                id="paymentStatus"
                className={styles.filterSelect}
                defaultValue="All"
              >
                <option value="All">All Status</option>
                <option value="Successful">Successful</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label htmlFor="paymentDate">Payment Date</label>
              <div className={styles.dateWrapper}>
                <FiCalendar size={16} />
                <input
                  id="paymentDate"
                  className={styles.dateInput}
                  type="date"
                />
              </div>
            </div>
          </div>

          {/* Payments Table */}
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Transaction ID</th>
                  <th>Invoice ID</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className={styles.patientName}>{payment.patient}</td>

                    <td className={styles.transactionId}>
                      {payment.transactionId}
                    </td>

                    <td>{payment.invoiceId}</td>

                    <td className={styles.amount}>{payment.amount}</td>

                    <td>{payment.method}</td>

                    <td>{payment.date}</td>

                    <td>
                      <span
                        className={`${styles.statusBadge} ${
                          payment.status === "Successful"
                            ? styles.success
                            : payment.status === "Pending"
                              ? styles.pending
                              : styles.failed
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </motion.div>
  );
};
