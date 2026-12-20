import { useRef } from "react";

export const Banner = () => {
    const term = useRef(null);

    /* Inclinaison 3D du terminal qui suit la souris */
    const onMove = (e) => {
        const el = term.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${-14 + x * 16}deg`);
        el.style.setProperty("--rx", `${6 - y * 14}deg`);
    };
    const onLeave = () => {
        const el = term.current;
        if (!el) return;
        el.style.setProperty("--ry", "-14deg");
        el.style.setProperty("--rx", "6deg");
    };

    return (
        <section className="hero" id="home">
            <div className="wrap hero__grid">
                <div className="hero__text">
                    <span className="chip chip--live"><i /> Bienvenue dans mon portfolio</span>
                    <h1>
                        <span>Ibrahim</span>
                        <span className="grad">Diakité</span>
                    </h1>
                    <p>
                        Finissant à la maîtrise en génie informatique, option cybersécurité, à Polytechnique Montréal.
                        J'analyse les vulnérabilités, je détecte les menaces et je sécurise les systèmes, du réseau au cloud.
                    </p>
                    <div className="hero__cta">
                        <a href="#projects" className="btn btn--primary">Voir mes projets</a>
                        <a href="/Ibrahim_Diakite_CV.pdf" download className="btn btn--ghost">Télécharger mon CV <span className="arrow arrow--down">↓</span></a>
                    </div>
                </div>

                <div className="hero__visual" onMouseMove={onMove} onMouseLeave={onLeave}>
                    <div className="term" ref={term} aria-hidden="true">
                        <div className="term__dots"><i /><i /><i /></div>
                        <p style={{ "--i": 0 }}><b>$</b> whoami</p>
                        <p style={{ "--i": 1 }} className="t-white">ibrahim.diakite</p>
                        <p style={{ "--i": 2 }}><b>$</b> stack --list</p>
                        <p style={{ "--i": 3 }} className="t-violet">SIEM · Pentest · GRC · Cloud</p>
                        <p style={{ "--i": 4 }}><b>$</b> status</p>
                        <p style={{ "--i": 5 }} className="t-green">● ouvert aux opportunités<span className="caret" /></p>
                    </div>
                    <div className="float float--a">SOC · Réponse aux incidents</div>
                    <div className="float float--b">Audit · GRC · Sécurité cloud</div>
                </div>
            </div>
        </section>
    );
};
