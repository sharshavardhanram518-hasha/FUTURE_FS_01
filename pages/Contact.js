function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "80px 60px",
        background: "#f5f8ff"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        Contact
      </h2>

      <p style={{ textAlign: "center", marginBottom: "40px", color: "#555" }}>
        Reach out for projects, collaborations, or just to say hi!
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        <ContactCard
          title="Email"
          value="harshavardhanram@gmail.com"
          link="mailto:harshavardhanram@gmail.com"
        />

        <ContactCard
          title="LinkedIn"
          value="LinkedIn Profile"
          link="https://linkedin/in/harsha-vardhan-ram-soddala-a2604333b"
        />

        <ContactCard
          title="GitHub"
          value="GitHub Profile"
          link="https://github.com"
        />
      </div>

      <p style={{ textAlign: "center", marginTop: "40px", fontSize: "14px" }}>
        © 2025 Your Name. All rights reserved.
      </p>
    </section>
  );
}

/* CONTACT CARD */
function ContactCard({ title, value, link }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      style={{
        textDecoration: "none",
        color: "inherit"
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          textAlign: "center",
          boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
        }}
      >
        <strong>{title}</strong>
        <p style={{ marginTop: "8px", color: "#555" }}>{value}</p>
      </div>
    </a>
  );
}

export default Contact;