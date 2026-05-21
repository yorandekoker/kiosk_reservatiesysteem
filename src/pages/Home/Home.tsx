import { useNavigate } from "react-router";
import { ROUTES } from "../../constants";
import Footer from "../../components/Footer/Footer";
import styles from "./Home.module.css";
import logoUrl from "../../assets/logo.svg?url";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.home}>
      <main className={styles.content} onClick={() => navigate(ROUTES.MOVIES)}>
        <h1 className={styles.title}>Welkom bij de Cinegraaf</h1>
        <p className={styles.subtitle}>Raak het scherm aan om te beginnen</p>

        <div className={styles.illustrationWrap}>
          <img src={logoUrl} alt="Cinegraaf" className={styles.heroLogo} />
        </div>
      </main>

      <footer className={styles.footer} aria-label="Cinegraaf logo">
        <Footer />
      </footer>
    </div>
  );
};

export default Home;
