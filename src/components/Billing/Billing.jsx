import {
  LuPlus,
  LuFileText,
  LuIndianRupee,
  LuCircleAlert,
  LuClock,
} from "react-icons/lu";
import styles from "./billing.module.css";

const summary = [
  {
    label: "Total Revenue",
    value: "₹125",
    icon: LuIndianRupee,
    color: styles.blue,
    title: "From paid invoices",
  },
  {
    label: "Pending payments",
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

const invoices = [
  {
    patient: "Jessica",
    id: "INV-001",
    amount: "₹500",
    status: "Paid",
    badge: "status-cured",
  },
  {
    patient: "Akila",
    id: "INV-002",
    amount: "₹1,200",
    status: "Pending",
    badge: "status-treated",
  },
  {
    patient: "David",
    id: "INV-003",
    amount: "₹800",
    status: "Overdue",
    badge: "status-untreated",
  },
];

export const Billing = () => {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.row}>
          <div>
            <p className={styles.eyebrow}>PATIENT TRACK</p>
            <h1 className={styles.title}>Billing &amp; Payments</h1>
            <p className={styles.muted}>
              Manage patient invoices, payments and billing reports
            </p>
          </div>
          <button type="button" className={`bttn ${styles.button}`}>
            <LuPlus size={18} /> Create Invoice
          </button>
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
      <section className={styles.group}>
        <button>Invoices</button>
        <button>Payments</button>
        <button>Reports</button>
      </section>

      <section className={styles.card}>
        <div className="Invoices">
          <div className={styles.row}>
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
                />
              </label>
              <label className={styles.filter}>
                Payment Status
                <select className={styles.field}>
                  <option>All Status</option>
                  <option>Paid</option>
                  <option>Pending</option>
                  <option>Overdue</option>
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
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id}>
                    <td className={styles.patient}>{invoice.patient}</td>
                    <td>{invoice.id}</td>
                    <td>{invoice.amount}</td>
                    <td>
                      <span className={`status-badge ${invoice.badge}`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td>
                      <button type="button" className={styles.view}>
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="Payments">
          <h1>Payment </h1>
        </div>
        <div className="Reports">
          <h1>Reports </h1>
        </div>
      </section>
    </main>
  );
};
