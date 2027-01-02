import {
  LuPlus,
  LuFileText,
  LuIndianRupee,
  LuCircleAlert,
  LuClock,
} from "react-icons/lu";
import { HiOutlineDownload } from "react-icons/hi";
import { useEffect, useState } from "react";
import styles from "./billing.module.css";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { DialogPaymentRecord } from "./DialogPaymentRecord";
import { Loader } from "../Loader/Loader";

const summary = [
  {
    label: "Total Revenue",
    value: "₹125L",
    icon: LuIndianRupee,
    color: styles.blue,
    title: "From paid invoices",
  },
  {
    label: "Pending Amount",
    value: "₹2.5L",
    icon: LuClock,
    color: styles.green,
    title: "Awaiting payment",
  },
  {
    label: "Overdue Amount",
    value: "₹0",
    icon: LuCircleAlert,
    color: styles.amber,
    title: "Past due date",
  },
  {
    label: "Total invoices",
    value: "3",
    icon: LuFileText,
    color: styles.pink,
    title: "This month",
  },
];



export const Billing = () => {
  const [activeTab, setActiveTab] = useState("invoices");
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [input, setInput] = useState("");
  const [dropdown, setDropdown] = useState("All Status");

  const filterInvoices = invoices.filter((invoice) => {
    const filterByName = invoice.patient.name
      .toLowerCase()
      .includes(input.toLowerCase());

    const filterByDropdown =
      dropdown === "All Status" || invoice.status === dropdown;

    return filterByName && filterByDropdown;
  });

  const handleOpenDialog = (invoice) => {
    setOpen(true);
    setSelectedInvoice(invoice);
  };

  const handlePaymentSuccess = (updatedInvoice) => {
    setInvoices((prev) =>
      prev.map((invoice) =>
        invoice._id === updatedInvoice._id
          ? {
              ...invoice,
              amountPaid: updatedInvoice.amountPaid,
              status: updatedInvoice.status,
            }
          : invoice,
      ),
    );

    setSelectedInvoice((prev) => ({
      ...prev,
      amountPaid: updatedInvoice.amountPaid,
      status: updatedInvoice.status,
    }));
  };

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/invoices`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Failed to Invoices");
        }

        const data = await response.json();

        setInvoices(data);
      } catch (error) {
        console.log(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <main className={styles.page}>
        <section className={styles.card}>
          <div className={styles.row}>
            <div>
              <p className={styles.eyebrow}>PATIENT TRACK</p>

              <h1 className={styles.title}>Invoices &amp; Reports</h1>

              <p className={styles.muted}>
                Manage patient invoices and billing reports
              </p>
            </div>

            <Link to="/create-invoice" className={`bttn ${styles.button}`}>
              <LuPlus size={18} />
              Create Invoice
            </Link>
          </div>

          <div className={styles.summary}>
            {summary.map(({ label, value, icon: Icon, color, title }) => (
              <div key={label} className={`${styles.tile} ${color}`}>
                <div className={styles.tileTop}>
                  <span className={styles.icon}>
                    <Icon size={21} />
                  </span>

                  <div>
                    <p className={styles.label}>{label}</p>
                    <p className={styles.value}>{value}</p>
                  </div>
                </div>

                <p className={styles.note}>{title}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.card}>
          <div className={styles.groupCard}>
            <div className={styles.group}>
              <button
                type="button"
                className={
                  activeTab === "invoices" ? styles.activeBtn : styles.nonActive
                }
                onClick={() => setActiveTab("invoices")}
              >
                Invoices
              </button>

              <button
                type="button"
                className={
                  activeTab === "reports" ? styles.activeBtn : styles.nonActive
                }
                onClick={() => setActiveTab("reports")}
              >
                Reports
              </button>
            </div>
          </div>

          {activeTab === "invoices" && (
            <section>
              <div className={styles.tabHeader}>
                <div>
                  <h2 className={styles.heading}>Invoice Management</h2>

                  <p className={styles.muted}>
                    View and manage all patient invoices
                  </p>
                </div>

                <div className={styles.filters}>
                  <label className={styles.filter}>
                    Search Invoice
                    <input
                      type="search"
                      placeholder="Patient or invoice ID"
                      className={styles.field}
                      onChange={(e) => setInput(e.target.value)}
                    />
                  </label>

                  <label className={styles.filter}>
                    Payment Status
                    <select
                      className={styles.field}
                      defaultValue="All Status"
                      onChange={(e) => setDropdown(e.target.value)}
                    >
                      <option value="All Status">All Status</option>
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Invoice ID</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      <tr>
                        <Loader />
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="5">{error}</td>
                      </tr>
                    ) : invoices.length === 0 ? (
                      <tr>
                        <td colSpan="5">No invoices found.</td>
                      </tr>
                    ) : filterInvoices.length === 0 ? (
                      <tr>
                        <td colSpan="5" className={styles.emptyCell}>
                          <div className={styles.emptyState}>
                            <LuFileText size={35} />
                            <h3>Patient Invoice Not Found!</h3>
                            <p>No invoices match your search criteria.</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filterInvoices.map((invoice) => (
                        <tr key={invoice._id}>
                          <td className={styles.patient}>
                            {invoice.patient?.name}
                          </td>

                          <td>{invoice.invoiceNumber}</td>

                          <td>
                            {Number(invoice.amount).toLocaleString("en-IN", {
                              style: "currency",
                              currency: "INR",
                              maximumFractionDigits: 0,
                            })}
                          </td>

                          <td>
                            <span
                              className={`status-badge ${
                                invoice.status === "Paid"
                                  ? "status-cured"
                                  : invoice.status === "Pending"
                                    ? "status-treated"
                                    : "status-untreated"
                              }`}
                            >
                              {invoice.status}
                            </span>
                          </td>

                          <td>
                            <div className={styles.actions}>
                              <button
                                type="button"
                                className={styles.view}
                                onClick={() => handleOpenDialog(invoice)}
                              >
                                <FiPlus /> Record Payment
                              </button>
                              <button className={styles.viewDetails}>
                                View Details
                              </button>
                              <button
                                type="button"
                                className={styles.download}
                                title="Download invoice"
                              >
                                <HiOutlineDownload size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === "reports" && (
            <section className={styles.tabContent}>
              <h2 className={styles.heading}>Billing Reports</h2>

              <p className={styles.muted}>
                View revenue, pending payments and billing analytics.
              </p>

              <div className={styles.emptyState}>
                <LuFileText size={35} />

                <h3>Billing Analytics</h3>

                <p>
                  Your billing reports and revenue analytics will appear here.
                </p>
              </div>
            </section>
          )}
        </section>
        <DialogPaymentRecord
          open={open}
          setOpen={setOpen}
          selectedInvoice={selectedInvoice}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </main>
    </motion.div>
  );
};
