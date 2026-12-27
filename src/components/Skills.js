import cppicon from "../assets/img/cpp.svg";
import pythonicon from "../assets/img/python-5.svg";
import htmlicon from "../assets/img/html-1.svg";
import cssicon from "../assets/img/css-3.svg";
import jsicon from "../assets/img/javascript-1.svg";
import reacticon from "../assets/img/react-2.svg";
import kotlinicon from "../assets/img/kotlin-1.svg";
import sqlicon from "../assets/img/database-icon.svg";
import cybersecurityicon from "../assets/img/cybersecu.svg";
import mlicon from "../assets/img/machinelearning.svg";
import reseauicon from "../assets/img/reseau.svg";
import cloud from "../assets/img/cloud.svg";
import forensic from "../assets/img/forensic.svg";
import docker from "../assets/img/docker.svg";
import { useState } from "react";
import { Reveal } from "./Reveal";

const groups = [
    { title: "Cybersécurité", icon: cybersecurityicon, desc: "SIEM, tests d'intrusion, analyse de vulnérabilités, gestion des cyberrisques et réponse aux incidents.", chips: [
        { n: "Splunk" }, { n: "Elastic" }, { n: "Nessus" }, { n: "Nmap" }, { n: "Wireshark" }, { n: "Metasploit" },
        { n: "OWASP ZAP" }, { n: "MITRE ATT&CK" }, { n: "IDS / IPS" }, { n: "Pentest" }, { n: "EBIOS RM" }, { n: "CVSS" },
    ] },
    { title: "Systèmes & Réseaux", icon: reseauicon, desc: "Administration de systèmes, configuration réseau (VLAN, pare-feu) et protocoles industriels.", chips: [
        { n: "Linux" }, { n: "PowerShell" }, { n: "TCP/IP" }, { n: "VLAN" }, { n: "Cisco" }, { n: "Modbus/TCP" },
    ] },
    { title: "Forensic", icon: forensic, desc: "Acquisition et analyse de preuves numériques : disques, mémoire et artefacts.", chips: [{ n: "Autopsy" }, { n: "FTK Imager" }, { n: "Volatility" }] },
    { title: "Cloud & DevOps", icon: cloud, desc: "Déploiement d'applications conteneurisées et automatisation CI/CD sur Azure et AWS.", chips: [
        { n: "Azure" }, { n: "AWS" }, { n: "Docker", i: docker }, { n: "Kubernetes" }, { n: "CI/CD" }, { n: "Azure DevOps" },
    ] },
    { title: "Data & IA", icon: mlicon, desc: "Préparation de données, classification, modélisation prédictive et visualisation.", chips: [
        { n: "Python", i: pythonicon }, { n: "R" }, { n: "Pandas" }, { n: "SQL", i: sqlicon }, { n: "Machine Learning", i: mlicon }, { n: "Visualisation" },
    ] },
    { title: "Programmation", icon: cppicon, desc: "Développement logiciel et web, du C++ système au front-end React.", chips: [
        { n: "Python", i: pythonicon }, { n: "C++", i: cppicon }, { n: "C#" }, { n: "SQL", i: sqlicon }, { n: "JavaScript", i: jsicon },
        { n: "ReactJs", i: reacticon }, { n: "Kotlin", i: kotlinicon }, { n: "Html", i: htmlicon }, { n: "Css", i: cssicon }, { n: "Roblox Studio" },
    ] },
];

export const Skills = () => {
    const [active, setActive] = useState(0);
    const g = groups[active];

    /* Flèches gauche/droite pour naviguer entre les onglets */
    const onKey = (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const next = (active + (e.key === "ArrowRight" ? 1 : groups.length - 1)) % groups.length;
        setActive(next);
        document.getElementById(`sk-tab-${next}`)?.focus();
    };

    return (
        <section className="section" id="skills">
            <div className="wrap">
                <Reveal className="section__head">
                    <span className="kicker">{"// COMPÉTENCES"}</span>
                    <h2>Mon arsenal technique</h2>
                    <p>Les outils et technologies que j'utilise, un domaine à la fois.</p>
                </Reveal>

                <div className="tabs" role="tablist" onKeyDown={onKey}>
                    {groups.map((t, i) => (
                        <button key={t.title} id={`sk-tab-${i}`} role="tab" aria-selected={active === i} aria-controls="sk-panel"
                            tabIndex={active === i ? 0 : -1} className={`tab ${active === i ? "is-active" : ""}`} onClick={() => setActive(i)}>
                            {t.title}
                        </button>
                    ))}
                </div>

                <div id="sk-panel" role="tabpanel" aria-labelledby={`sk-tab-${active}`} className="card sk-panel">
                    <div className="sk-panel__body" key={active}>
                        <div className="sk-panel__intro">
                            <div className="sk__head">
                                <span className="skill__icon"><img src={g.icon} alt="" /></span>
                                <h3>{g.title}</h3>
                            </div>
                            <p>{g.desc}</p>
                        </div>
                        <ul className="chips chips--lg">
                            {g.chips.map((c, i) => (
                                <li key={c.n} className="sc" style={{ "--i": i }}>{c.i && <img src={c.i} alt="" />}{c.n}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
