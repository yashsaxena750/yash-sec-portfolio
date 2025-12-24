// components/SkillsRadar.jsx
export default function SkillsRadar() {
  return (
    <section className="skills">
      <h2>Defense Matrix</h2>

      <div className="grid">
        {[
          "OWASP Top 10",
          "SAST / DAST / SCA",
          "Secure Code Review",
          "Pentesting",
          "Containers",
          "Cloud Security",
          "Python / Java",
          "Automation (pytest)"
        ].map(skill => (
          <div key={skill} className="skill-card">{skill}</div>
        ))}
      </div>
    </section>
  );
}
