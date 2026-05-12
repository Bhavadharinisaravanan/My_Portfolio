import { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { motion } from "framer-motion";

export default function GithubSection() {
  const [repos, setRepos] = useState([]);
  useEffect(() => {
    fetch("https://api.github.com/users/Bhavadharinisaravanan/repos?sort=updated&per_page=6")
      .then(r => r.json())
      .then(d => Array.isArray(d) && setRepos(d.slice(0, 6)))
      .catch(() => {});
  }, []);

  return (
    <section id="github" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">// open source</span>
          <h2 className="section-heading" style={{ marginBottom: 24 }}>GitHub Activity</h2>
          <a href="https://github.com/Bhavadharinisaravanan" target="_blank" rel="noopener noreferrer"
            className="btn-outline" style={{ fontSize: 13, padding: "10px 22px" }}>
            <FaGithub size={14} /> View GitHub Profile
          </a>
        </motion.div>

        {repos.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {repos.map((repo, i) => (
              <motion.div key={repo.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                style={{
                  borderRadius: 16, padding: 20, display: "flex", flexDirection: "column",
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.3s",
                }}
                whileHover={{ borderColor: "rgba(99,102,241,0.3)", boxShadow: "0 8px 30px rgba(99,102,241,0.1)", y: -4 }}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "#f0f4ff", textDecoration: "none", marginBottom: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {repo.name}
                </a>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#475569", lineHeight: 1.6, flex: 1, marginBottom: 16, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {repo.description || "No description"}
                </p>
                <div style={{ display: "flex", gap: 16, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#475569", display: "flex", alignItems: "center", gap: 4 }}><FaStar size={10} /> {repo.stargazers_count}</span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#475569", display: "flex", alignItems: "center", gap: 4 }}><FaCodeBranch size={10} /> {repo.forks_count}</span>
                  {repo.language && <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#06b6d4" }}>{repo.language}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
