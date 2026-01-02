import p1 from "../assets/projects/project1.jpg";
import p2 from "../assets/projects/project2.jpg";


function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "80px 60px",
        background: "#f5f8ff"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
        Projects
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px"
        }}
      >
        
        <ProjectCard
          image={p1}
          title="Mini E-Commerce Website"
          desc="Responsive product listing website with clean UI."
          tech={["HTML", "CSS", "JavaScript"]}
          link="https://github.com/sharshavardhanram518-hasha/FUTURE_FS_02"
        />

        <ProjectCard
          image={p2}
          title="Adidas Neo Motion
A futuristic AI-powered redesign of the adidas sportswear experience."
          desc="Landing page with hero section and CTA."
          tech={["HTML", "CSS"]}
          link="https://github.com/sharshavardhanram518-hasha/FUTURE_FS_03"
        />
      </div>
    </section>
  );
}

/* PROJECT CARD */
function ProjectCard({ image, title, desc, tech, link }) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />

      <div style={{ padding: "16px" }}>
        <h3>{title}</h3>
        <p style={{ fontSize: "14px", color: "#555" }}>
          {desc}
        </p>

        <div style={{ marginTop: "10px" }}>
          {tech.map(t => (
            <span key={t} style={techTag}>{t}</span>
          ))}
        </div>

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          style={{ display: "inline-block", marginTop: "12px", color: "#4f46e5" }}
        >
          GitHub →
        </a>
      </div>
    </div>
  );
}

/* TECH TAG */
const techTag = {
  display: "inline-block",
  background: "#e0e7ff",
  padding: "5px 10px",
  borderRadius: "14px",
  fontSize: "12px",
  marginRight: "6px",
  marginTop: "6px"
};

export default Projects;
