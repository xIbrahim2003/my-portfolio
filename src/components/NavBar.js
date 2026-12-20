import { useState, useEffect } from "react";
import navIcon1 from "../assets/img/nav-icon1.svg";

const links = [
    { id: "home", label: "Accueil" },
    { id: "skills", label: "Compétences" },
    { id: "experience", label: "Parcours" },
    { id: "projects", label: "Projets" },
];

export const NavBar = () => {
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* Met en évidence la section visible */
    useEffect(() => {
        const ids = [...links.map((l) => l.id), "connect"];
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
        return () => io.disconnect();
    }, []);

    return (
        <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
            <a className="nav__logo" href="#home" aria-label="Accueil">I<span>D</span></a>
            <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
                <i /><i /><i />
            </button>
            <nav className="nav__links" aria-label="Navigation principale">
                {links.map((l) => (
                    <a key={l.id} href={`#${l.id}`} className={active === l.id ? "is-active" : ""} onClick={() => setOpen(false)}>
                        {l.label}
                    </a>
                ))}
                <a className="nav__social" href="https://www.linkedin.com/in/ibrahimdkt/?originalSubdomain=ca" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <img src={navIcon1} alt="" />
                </a>
                <a className="btn btn--primary btn--sm" href="#connect" onClick={() => setOpen(false)}>Me contacter</a>
            </nav>
        </header>
    );
};
