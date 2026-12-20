import { useState } from "react";
import { Reveal } from "./Reveal";

const formInitialDetails = { firstName: "", lastName: "", email: "", phone: "", message: "" };

export const Contact = () => {
    const [formDetails, setFormDetails] = useState(formInitialDetails);
    const [buttonText, setButtonText] = useState("Envoyer le message");
    const [status, setStatus] = useState({});

    const onFormUpdate = (category, value) => setFormDetails({ ...formDetails, [category]: value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setButtonText("Envoi en cours...");
        try {
            const response = await fetch("/.netlify/functions/sendContact", {
                method: "POST",
                headers: { "Content-Type": "application/json;charset=utf-8" },
                body: JSON.stringify(formDetails),
            });
            const result = await response.json();
            if (result.code === 200) {
                setFormDetails(formInitialDetails);
                setStatus({ success: true, message: "Message envoyé, merci !" });
            } else {
                setStatus({ success: false, message: "Une erreur est survenue, réessaie plus tard." });
            }
        } catch (err) {
            setStatus({ success: false, message: "Une erreur est survenue, réessaie plus tard." });
        }
        setButtonText("Envoyer le message");
    };

    return (
        <section className="section" id="connect">
            <div className="wrap">
                <Reveal className="contact">
                    <div className="contact__intro">
                        <span className="kicker">{"// CONTACT"}</span>
                        <h2>Travaillons ensemble</h2>
                        <p>Un projet, un stage, une collaboration ? Écris-moi, je réponds rapidement.</p>
                    </div>
                    <form className="form" onSubmit={handleSubmit}>
                        <label>Prénom<input type="text" value={formDetails.firstName} onChange={(e) => onFormUpdate("firstName", e.target.value)} /></label>
                        <label>Nom<input type="text" value={formDetails.lastName} onChange={(e) => onFormUpdate("lastName", e.target.value)} /></label>
                        <label>Adresse courriel<input type="email" required value={formDetails.email} onChange={(e) => onFormUpdate("email", e.target.value)} /></label>
                        <label>Téléphone<input type="tel" value={formDetails.phone} onChange={(e) => onFormUpdate("phone", e.target.value)} /></label>
                        <label className="form__full">Message<textarea rows={5} required value={formDetails.message} onChange={(e) => onFormUpdate("message", e.target.value)} /></label>
                        <div className="form__full form__actions">
                            <button type="submit" className="btn btn--primary">{buttonText} <span className="arrow">→</span></button>
                            {status.message && <p role="status" className={status.success ? "ok" : "ko"}>{status.message}</p>}
                        </div>
                    </form>
                </Reveal>
            </div>
        </section>
    );
};
