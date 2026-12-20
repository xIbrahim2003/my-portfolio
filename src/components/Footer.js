import navIcon1 from "../assets/img/nav-icon1.svg";

export const Footer = () => (
    <footer className="footer">
        <div className="wrap footer__in">
            <a className="nav__logo" href="#home" aria-label="Retour en haut">I<span>D</span></a>
            <p>Développé par Ibrahim Diakité © {new Date().getFullYear()}</p>
            <a className="nav__social" href="https://www.linkedin.com/in/ibrahimdkt/?originalSubdomain=ca" target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src={navIcon1} alt="" /></a>
        </div>
    </footer>
);
