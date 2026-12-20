import { Reveal } from "./Reveal";
import { spotlight } from "../hooks/useReveal";

const items = [
    {
        date: "2026", type: "Expérience", place: "Dakar",
        title: "Stagiaire en infrastructure TI",
        org: "Platform Technologies · Banque Centrale de Madagascar",
        points: [
            "Déploiement de serveurs, baies de stockage, commutateurs et équipements réseau : rack, câblage, mise à jour des firmwares.",
            "Configuration d'hyperviseurs, machines virtuelles, stockage RAID 6, VLAN, TCP/IP et pare-feu.",
            "Tests de connectivité, dépannage et rédaction de la documentation technique.",
        ],
    },
    {
        date: "2025", type: "Expérience", place: "Québec",
        title: "Stage en cybersécurité",
        org: "Université du Québec à Chicoutimi (UQAC)",
        points: [
            "Audits techniques de sécurité et analyses de risques : scans Nmap et Nessus, analyse de la surface d'attaque.",
            "Rapports d'analyse, cartographie des risques avec MITRE ATT&CK, recommandations et pistes de mitigation.",
        ],
    },
    {
        date: "2025 – 2027", type: "Formation", place: "Montréal",
        title: "Maîtrise en génie informatique, option cybersécurité",
        org: "École polytechnique de Montréal",
    },
    {
        date: "2022 – 2025", type: "Formation", place: "Québec",
        title: "Baccalauréat en informatique",
        org: "Université du Québec à Chicoutimi (UQAC) · GPA 3.6",
    },
];

export const Experience = () => (
    <section className="section" id="experience">
        <div className="wrap">
            <Reveal className="section__head">
                <span className="kicker">{"// PARCOURS"}</span>
                <h2>Expériences et formation</h2>
                <p>Du terrain aux bancs d'école, avec la cybersécurité comme fil conducteur.</p>
            </Reveal>
            <ol className="timeline">
                {items.map((it, i) => (
                    <Reveal as="li" key={it.title} delay={i * 80} className="tl">
                        <span className="tl__dot" aria-hidden="true" />
                        <div className="card tl__card" onMouseMove={spotlight}>
                            <div className="tl__meta">
                                <span className={`tl__type ${it.type === "Formation" ? "is-edu" : ""}`}>{it.type}</span>
                                <span>{it.date} · {it.place}</span>
                            </div>
                            <h3>{it.title}</h3>
                            <div className="tl__org">{it.org}</div>
                            {it.points && <ul>{it.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                        </div>
                    </Reveal>
                ))}
            </ol>
        </div>
    </section>
);
