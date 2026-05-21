import { Link } from "react-router";
import { ROUTES } from "../../constants";
import logoUrl from "../../assets/logo.svg?url";

const Logo = () => {
  return (
    <Link to={ROUTES.HOME} aria-label="Cinegraaf logo" style={{ display: "inline-flex", alignItems: "center" }}>
      <img src={logoUrl} alt="Cinegraaf" style={{ height: 32, width: "auto", display: "block" }} />
    </Link>
  );
};

export default Logo;
