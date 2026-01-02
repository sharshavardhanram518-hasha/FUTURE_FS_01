function Resume() {
  return (
    <section
      id="resume"
      style={{
        padding: "60px 20px",
        backgroundColor: "#f4f4f4",
        textAlign: "center"
      }}
    >
      <h2>Resume</h2>

      <p>You can view or download my resume below.</p>

      <a href="/resume.pdf" download>
        <button style={{ marginTop: "15px" }}>
          Download Resume
        </button>
      </a>
    </section>
  );
}

export default Resume;
