import { Link } from "react-router-dom";
import {
  FiHeart,
  FiHome,
  FiUsers,
  FiCalendar,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import Logo from "../../assets/Logo.png";
import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.brandSection}>
          <Link to="/overview">
            <img src={Logo} alt="TechCareLogo" />
          </Link>

          <p>
            Making healthcare management simpler, smarter, and more accessible.
            Manage patient information and healthcare records with ease.
          </p>

          <div className={styles.tagline}>
            <FiHeart />
            <span>Care that makes a difference.</span>
          </div>
        </div>

        <div className={styles.linksSection}>
          <h3>Quick Links</h3>

          <Link to="/overview">
            <FiHome /> Dashboard
          </Link>
          <Link to="/dashboard">
            <FiUsers /> Patients
          </Link>
          <Link to="/schedule">
            <FiCalendar /> Appointments
          </Link>
        </div>

        <div className={styles.contactSection}>
          <h3>Contact Us</h3>

          <p>
            <FiMail /> support@patienttrack.com
          </p>
          <p>
            <FiPhone /> +91 98765 43210
          </p>
          <p>
            <FiMapPin /> Hyderabad, India
          </p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© {new Date().getFullYear()} PatientTrack. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
