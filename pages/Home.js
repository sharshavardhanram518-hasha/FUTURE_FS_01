import profile from "../assets/profile.jpg";

function Home() {
  return (
    <section
      id="home"
      style={{
        padding: "140px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f5f8ff"
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ maxWidth: "550px" }}>
        <p>Hello, I am</p>

        <h1 style={{ fontSize: "42px", margin: "10px 0" }}>
         SODDALA HARSHAVARDHAN RAM
        </h1>

        <h3 style={{ color: "#555" }}>
          UI / Frontend Developer
        </h3>

        <div style={{ marginTop: "25px" }}>
          <button style={primaryBtn}>View My Work</button>
          <button style={secondaryBtn}>Download Résumé</button>
        </div>

        {/* SKILLS */}
        <div style={{ marginTop: "25px" }}>
          {["HTML", "CSS", "JavaScript", "React"].map(skill => (
            <span key={skill} style={skillTag}>{skill}</span>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div>
        <img
          src={profile}
          alt="profile"
          style={{
            width: "260px",
            height: "260px",
            borderRadius: "50%",
            border: "6px solid #4f46e5",
            objectFit: "cover"
          }}
        />
      </div>
    </section>
  );
}

/* STYLES */
const primaryBtn = {
  background: "#4f46e5",
  color: "#fff",
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  marginRight: "10px",
  cursor: "pointer"
};

const secondaryBtn = {
  background: "#fff",
  border: "1px solid #ccc",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer"
};

const skillTag = {
  display: "inline-block",
  background: "#e0e7ff",
  padding: "6px 12px",
  borderRadius: "20px",
  marginRight: "8px",
  marginTop: "8px",
  fontSize: "14px"
};

export default Home;
