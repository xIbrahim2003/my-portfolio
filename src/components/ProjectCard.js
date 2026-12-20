import { spotlight } from "../hooks/useReveal";

export const ProjectCard = ({ title, description, imgUrl, tag, index, onOpen }) => (
    <button type="button" className="card proj" style={{ "--i": index }} onMouseMove={spotlight} onClick={onOpen}>
        <span className="proj__img">
            {imgUrl ? <img src={imgUrl} alt="" loading="lazy" /> : <span className="proj__ph" aria-hidden="true">&lt;/&gt;</span>}
            <span className="proj__tag">{tag}</span>
        </span>
        <span className="proj__body">
            <h3>{title}</h3>
            <span className="proj__desc">{description}</span>
            <span className="proj__more">Voir le détail <span className="arrow">→</span></span>
        </span>
    </button>
);
