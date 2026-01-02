import profile from "../assets/profile.jpg";

function About() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 60px",
        background: "#ffffff"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
        About Me
      </h2>

      <div
        style={{
          display: "flex",
          gap: "50px",
          alignItems: "center",
          maxWidth: "1100px",
          margin: "0 auto"
        }}
      >
        {/* LEFT IMAGE */}
        <img
          src={profile}
          alt="profile"
          style={{
            width: "260px",
            height: "320px",
            objectFit: "cover",
            borderRadius: "12px",
            border: "5px solid #4f46e5"
          }}
        />

        {/* RIGHT CONTENT */}
        <div>
          <p style={{ maxWidth: "600px", marginBottom: "25px" }}>
            I am a B-Tech student and Frontend Developer skilled in HTML, CSS,
            JavaScript, and React. I love building modern, visually polished
            websites that feel fast, clean, and user-friendly.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px"
            }}
          >
            <InfoCard title="Current">
              B-Tech (2nd Year)
            </InfoCard>

            <InfoCard title="Focus">
              Frontend (HTML, CSS, JS, React)
            </InfoCard>

            <InfoCard title="Interests">
              UI/UX, Open-source, Clean Design
            </InfoCard>

            <InfoCard title="Goal">
              Internships & Real-world Projects
            </InfoCard>
          </div>
        </div>
      </div>
    </section>
  );
}

/* CARD COMPONENT */
function InfoCard({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "8px",
        background: "#f9f9ff"
      }}
    >
      <h4 style={{ marginBottom: "8px" }}>{title}</h4>
      <p style={{ fontSize: "14px" }}>{children}</p>
    </div>
  );
}

export default About;
