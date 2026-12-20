import { useState, useEffect } from "react";
import { projects, projects2, projects3 } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

const tabs = [
    { key: "cyber", label: "CyberSécurité", tag: "CYBER", items: projects3 },
    { key: "dev", label: "Développement", tag: "DEV", items: projects },
    { key: "data", label: "Science des données / IA", tag: "DATA · IA", items: projects2 },
];

/* Les liens sont stockés en HTML dans les données : on en extrait l'adresse et le libellé. */
const parseLink = (html) => {
    if (!html) return null;
    const href = /href=['"]([^'"]+)['"]/.exec(html);
    const label = />([^<]+)</.exec(html);
    return href ? { href: href[1], label: label ? label[1] : "Voir le travail" } : null;
};

export const Projects = () => {
    const [tab, setTab] = useState("cyber");
    const [selected, setSelected] = useState(null);
    const current = tabs.find((t) => t.key === tab);

    /* Fermer la fenêtre avec Échap + bloquer le défilement derrière */
    useEffect(() => {
        if (!selected) return;
        const onKey = (e) => e.key === "Escape" && setSelected(null);
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    }, [selected]);

    const link = selected ? parseLink(selected.videoLink) : null;

    return (
        <section className="section" id="projects">
            <div className="wrap">
                <Reveal className="section__head">
                    <span className="kicker">{"// PROJETS"}</span>
                    <h2>Mes réalisations</h2>
                    <p>Explore les projets que j'ai eu le plaisir de réaliser. Clique sur une carte pour en voir le détail.</p>
                </Reveal>

                <div className="tabs" role="tablist">
                    {tabs.map((t) => (
                        <button key={t.key} role="tab" aria-selected={tab === t.key} className={`tab ${tab === t.key ? "is-active" : ""}`} onClick={() => setTab(t.key)}>
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="projects" key={tab}>
                    {current.items.map((p, i) => (
                        <ProjectCard key={p.title} {...p} tag={current.tag} index={i} onOpen={() => setSelected({ ...p, tag: current.tag })} />
                    ))}
                </div>
            </div>

            {selected && (
                <div className="modal" onClick={() => setSelected(null)}>
                    <div className={`modal__box ${selected.imgUrl ? "" : "modal__box--noimg"}`} role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.stopPropagation()}>
                        <button className="modal__close" aria-label="Fermer" onClick={() => setSelected(null)}>×</button>
                        {selected.imgUrl && <img src={selected.imgUrl} alt="" />}
                        <div className="modal__body">
                            <span className="kicker">{selected.tag}</span>
                            <h3>{selected.title}</h3>
                            <p>{selected.description}</p>
                            {link && <a className="btn btn--primary" href={link.href} target="_blank" rel="noreferrer">{link.label} <span className="arrow">→</span></a>}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
