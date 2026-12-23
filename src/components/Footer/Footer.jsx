import { Link, NavLink } from "react-router-dom";

import {
  FiHeart,
  FiMail,
  FiPhone,
  FiMapPin,
  FiHome,
  FiUsers,
  FiCalendar,
  FiFileText,
  FiCreditCard,
} from "react-icons/fi";

import Logo from "../../assets/Logo.png";
import styles from "./footer.module.css";

const NAV_ITEMS = [
  { label: "Overview", icon: FiHome, path: "/overview" },
  { label: "Patients", icon: FiUsers, path: "/dashboard" },
  { label: "Schedule", icon: FiCalendar, path: "/schedule" },
  { label: "Billing", icon: FiFileText, path: "/billing" },
  { label: "Paymetns", icon: FiCreditCard, path: "/payments" },
];

const Footer = () => {
  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.brandSection}>
            <Link to="/overview">
              <img
                src={Logo}
                alt="TechCare Logo"
                className={styles.footerLogo}
              />
            </Link>

            <p>
              Making healthcare management simpler, smarter, and more
              accessible. Manage patient information and healthcare records with
              ease.
            </p>

            <div className={styles.tagline}>
              <FiHeart />
              <span>Care that makes a difference.</span>
            </div>
          </div>

          <div className={styles.linksSection}>
            <h3>Quick Links</h3>

            {NAV_ITEMS.map(({ label, icon: Icon, path }) => (
              <Link key={label} to={path}>
                <Icon />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          <div className={styles.contactSection}>
            <h3>Contact Us</h3>

            <p>
              <FiMail />
              <span>support@patienttrack.com</span>
            </p>

            <p>
              <FiPhone />
              <span>+91 98765 43210</span>
            </p>

            <p>
              <FiMapPin />
              <span>Hyderabad, India</span>
            </p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} PatientTrack. All rights reserved.</p>
        </div>
      </footer>

      <nav className={styles.mobileNav} aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={label}
            to={path}
            aria-label={label}
            title={label}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            <Icon size={21} />
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Footer;
