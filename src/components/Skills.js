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
import { Reveal } from "./Reveal";
import { spotlight } from "../hooks/useReveal";

const skills = [
    { name: "CyberSécurité", tag: "Pentest · OWASP ZAP · Metasploit", icon: cybersecurityicon },
    { name: "SIEM", tag: "Splunk · Elastic", glyph: "SIEM" },
    { name: "Analyse de vulnérabilités", tag: "Nessus · Nmap · MITRE ATT&CK", glyph: "CVE" },
    { name: "GRC & cyberrisques", tag: "EBIOS RM · ANSSI · CVSS", glyph: "GRC" },
    { name: "Forensic", tag: "Autopsy · FTK Imager · Volatility", icon: forensic },
    { name: "Réseau d'ordinateurs", tag: "TCP/IP · VLAN · Wireshark", icon: reseauicon },
    { name: "Cloud", tag: "Azure · AWS · CI/CD", icon: cloud },
    { name: "Docker", tag: "Conteneurs · Kubernetes", icon: docker },
    { name: "Python", tag: "Langage", icon: pythonicon },
    { name: "C++", tag: "Langage", icon: cppicon },
    { name: "Machine Learning", tag: "Classification · Prévision", icon: mlicon },
    { name: "SQL", tag: "Données", icon: sqlicon },
    { name: "JavaScript", tag: "Web", icon: jsicon },
    { name: "ReactJs", tag: "Web", icon: reacticon },
    { name: "Kotlin", tag: "Mobile", icon: kotlinicon },
    { name: "Html", tag: "Web", icon: htmlicon },
    { name: "Css", tag: "Web", icon: cssicon },
];

export const Skills = () => (
    <section className="section" id="skills">
        <div className="wrap">
            <Reveal className="section__head">
                <span className="kicker">{"// COMPÉTENCES"}</span>
                <h2>Mon arsenal technique</h2>
                <p>Les compétences en informatique acquises tout au long de mon parcours.</p>
            </Reveal>
            <div className="skills">
                {skills.map((s, i) => (
                    <Reveal key={s.name} delay={(i % 4) * 70} className="card skill" onMouseMove={spotlight}>
                        <span className="skill__icon">{s.icon ? <img src={s.icon} alt="" /> : <b>{s.glyph}</b>}</span>
                        <h3>{s.name}</h3>
                        <small>{s.tag}</small>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
