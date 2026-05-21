import { Outlet } from "react-router";
import styles from "./KioskLayout.module.css";

const KioskLayout = () => {
  return (
    <div className={styles.kiosk}>
      <Outlet />
    </div>
  );
};

export default KioskLayout;
