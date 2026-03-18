"use client";

import { useState } from "react";

export default function Terminal() {
  const [activeTab, setActiveTab] = useState("tech-stack");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState<string[]>([
    'Welcome to Jaydeebryann\'s terminal. Type "help" for commands.',
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = command.toLowerCase().trim();

    let response = "";
    switch (cmd) {
      case "help":
        response =
          "Available commands: about, skills, projects, contact, clear";
        break;
      case "about":
        response = "Fullstack Developer • Mobile Dev • Senior College Student";
        break;
      case "skills":
        response = "Check out the tabs above! Frontend, Mobile, Backend, etc.";
        break;
      case "projects":
        response = "Visit my GitHub: https://github.com/Arthritisboy";
        break;
      case "contact":
        response = "Email: angjaydeebryann@gmail.com";
        break;
      case "clear":
        setOutput([]);
        setCommand("");
        return;
      default:
        response = `Command not found: ${cmd}. Type "help" for available commands.`;
    }

    setOutput([...output, `$ ${command}`, response]);
    setCommand("");
  };

  // Documentation links for each technology
  const getTechLink = (tech: string): string => {
    const links: Record<string, string> = {
      // Frontend
      React: "https://react.dev",
      "Next.js": "https://nextjs.org/docs",
      TypeScript: "https://www.typescriptlang.org/docs",
      Tailwind: "https://tailwindcss.com/docs",
      Vue: "https://vuejs.org/guide",
      Redux: "https://redux.js.org",
      // Mobile
      Flutter: "https://docs.flutter.dev",
      Dart: "https://dart.dev/guides",
      Kotlin: "https://kotlinlang.org/docs",
      "React Native": "https://reactnative.dev/docs",
      "Android Studio": "https://developer.android.com/docs",
      // Backend
      "Node.js": "https://nodejs.org/docs",
      Express: "https://expressjs.com",
      Python: "https://docs.python.org",
      PHP: "https://www.php.net/docs",
      Laravel: "https://laravel.com/docs",
      Java: "https://docs.oracle.com/en/java",
      // Databases
      MongoDB: "https://www.mongodb.com/docs",
      PostgreSQL: "https://www.postgresql.org/docs",
      MySQL: "https://dev.mysql.com/doc",
      SQLite: "https://www.sqlite.org/docs",
      Firebase: "https://firebase.google.com/docs",
      // Languages
      JavaScript: "https://developer.mozilla.org/docs/Web/JavaScript",
      C: "https://en.cppreference.com/w/c",
      "C++": "https://en.cppreference.com/w/cpp",
      "C#": "https://learn.microsoft.com/en-us/dotnet/csharp",
      // Tools
      Git: "https://git-scm.com/doc",
      Docker: "https://docs.docker.com",
      AWS: "https://docs.aws.amazon.com",
      Vercel: "https://vercel.com/docs",
      Figma: "https://help.figma.com",
      Postman: "https://learning.postman.com",
      Bash: "https://www.gnu.org/software/bash/manual",
      Unity: "https://docs.unity3d.com",
    };
    return links[tech] || "#";
  };

  const techData = {
    frontend: [
      { name: "React", icon: "⚛️", color: "#61DAFB" },
      { name: "Next.js", icon: "▲", color: "#FFFFFF" },
      { name: "TypeScript", icon: "TS", color: "#3178C6" },
      { name: "Tailwind", icon: "🎨", color: "#38B2AC" },
      { name: "Vue", icon: "🟢", color: "#4FC08D" },
      { name: "Redux", icon: "🔄", color: "#764ABC" },
    ],
    mobile: [
      { name: "Flutter", icon: "🦋", color: "#02569B" },
      { name: "Dart", icon: "🎯", color: "#0175C2" },
      { name: "Kotlin", icon: "📱", color: "#7F52FF" },
      { name: "React Native", icon: "⚛️", color: "#61DAFB" },
      { name: "Android Studio", icon: "🤖", color: "#3DDC84" },
    ],
    backend: [
      { name: "Node.js", icon: "🟢", color: "#339933" },
      { name: "Express", icon: "⚡", color: "#FFFFFF" },
      { name: "Python", icon: "🐍", color: "#3776AB" },
      { name: "PHP", icon: "🐘", color: "#777BB4" },
      { name: "Laravel", icon: "🧪", color: "#FF2D20" },
      { name: "Java", icon: "☕", color: "#007396" },
    ],
    databases: [
      { name: "MongoDB", icon: "🍃", color: "#47A248" },
      { name: "PostgreSQL", icon: "🐘", color: "#336791" },
      { name: "MySQL", icon: "📊", color: "#4479A1" },
      { name: "SQLite", icon: "📁", color: "#07405E" },
      { name: "Firebase", icon: "🔥", color: "#FFCA28" },
    ],
    languages: [
      { name: "JavaScript", icon: "📜", color: "#F7DF1E" },
      { name: "TypeScript", icon: "🔷", color: "#3178C6" },
      { name: "Python", icon: "🐍", color: "#3776AB" },
      { name: "Java", icon: "☕", color: "#007396" },
      { name: "Kotlin", icon: "📱", color: "#7F52FF" },
      { name: "Dart", icon: "🎯", color: "#0175C2" },
      { name: "PHP", icon: "🐘", color: "#777BB4" },
      { name: "C", icon: "⚙️", color: "#A8B9CC" },
      { name: "C++", icon: "⚡", color: "#00599C" },
      { name: "C#", icon: "🎮", color: "#239120" },
    ],
    tools: [
      { name: "Git", icon: "📦", color: "#F05032" },
      { name: "Docker", icon: "🐳", color: "#2496ED" },
      { name: "AWS", icon: "☁️", color: "#FF9900" },
      { name: "Vercel", icon: "▲", color: "#FFFFFF" },
      { name: "Figma", icon: "🎨", color: "#F24E1E" },
      { name: "Postman", icon: "📬", color: "#FF6C37" },
      { name: "Bash", icon: "⌨️", color: "#4EAA25" },
      { name: "Unity", icon: "🎮", color: "#FFFFFF" },
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#1A1B1E",
        fontFamily: "monospace",
        padding: "20px",
      }}
    >
      {/* Main Terminal Window */}
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          backgroundColor: "#232428",
          border: "2px solid #2B2D31",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        {/* Terminal Title Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 16px",
            backgroundColor: "#1E1F22",
            borderBottom: "2px solid #2B2D31",
          }}
        >
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#FF5F56",
                border: "none",
                cursor: "pointer",
              }}
            />
            <button
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#FFBD2E",
                border: "none",
                cursor: "pointer",
              }}
            />
            <button
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#27C93F",
                border: "none",
                cursor: "pointer",
              }}
            />
          </div>
          <span
            style={{ color: "#B5BAC1", fontSize: "14px", marginLeft: "10px" }}
          >
            jaydeebryann@dev:~
          </span>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "2px",
            backgroundColor: "#1E1F22",
            padding: "0 16px",
          }}
        >
          {["tech-stack", "about", "projects", "contact"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "10px 20px",
                backgroundColor: activeTab === tab ? "#232428" : "transparent",
                color: activeTab === tab ? "#00FF00" : "#B5BAC1",
                border: "none",
                borderTopLeftRadius: "4px",
                borderTopRightRadius: "4px",
                cursor: "pointer",
                fontFamily: "monospace",
                fontSize: "14px",
                transition: "all 0.2s",
              }}
            >
              $ {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ padding: "24px" }}>
          {activeTab === "tech-stack" && (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              {/* Tech Stack Sections */}
              {Object.entries(techData).map(([category, items]) => (
                <div
                  key={category}
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    <span style={{ color: "#00FF00" }}>└─📁</span>
                    <span
                      style={{
                        color: "#FFD700",
                        fontWeight: "bold",
                        textTransform: "capitalize",
                      }}
                    >
                      {category}/
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginLeft: "30px",
                    }}
                  >
                    {items.map((tech) => (
                      <a
                        key={tech.name}
                        href={getTechLink(tech.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setHoveredTech(tech.name)}
                        onMouseLeave={() => setHoveredTech(null)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "8px 16px",
                          backgroundColor:
                            hoveredTech === tech.name ? "#2B2D31" : "#1E1F22",
                          border: `1px solid ${hoveredTech === tech.name ? tech.color : "#404249"}`,
                          borderRadius: "4px",
                          cursor: "pointer",
                          transition: "all 0.2s",
                          color:
                            hoveredTech === tech.name ? tech.color : "#DBDEE1",
                          transform:
                            hoveredTech === tech.name
                              ? "scale(1.05)"
                              : "scale(1)",
                          textDecoration: "none",
                        }}
                      >
                        <span>{tech.icon}</span>
                        <span>{tech.name}</span>
                        {hoveredTech === tech.name && (
                          <span
                            style={{
                              fontSize: "12px",
                              marginLeft: "4px",
                              color: "#949BA4",
                            }}
                          >
                            ↗
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              ))}

              {/* Interactive Stats */}
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  marginTop: "16px",
                  padding: "16px",
                  backgroundColor: "#1E1F22",
                  border: "1px solid #2B2D31",
                  borderRadius: "4px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span style={{ color: "#00FF00" }}>$</span>
                  <span style={{ color: "#FFD700" }}>systemctl status</span>
                </div>
                <a
                  href="https://github.com/Arthritisboy"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginLeft: "auto",
                    padding: "4px 12px",
                    backgroundColor: "#2B2D31",
                    color: "#DBDEE1",
                    border: "1px solid #404249",
                    borderRadius: "4px",
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#404249")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#2B2D31")
                  }
                >
                  <span>📂</span>
                  View GitHub
                </a>
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <div style={{ color: "#DBDEE1", lineHeight: "1.8" }}>
              <p>
                <span style={{ color: "#00FF00" }}>$ whoami</span>
              </p>
              <p style={{ marginLeft: "20px" }}>
                Fullstack Developer • Mobile Dev • Senior College Student
              </p>
              <p style={{ marginTop: "20px" }}>
                <span style={{ color: "#00FF00" }}>$ cat bio.txt</span>
              </p>
              <p style={{ marginLeft: "20px" }}>
                I sometimes have the urge to make a project out of nowhere.
              </p>
            </div>
          )}

          {activeTab === "projects" && (
            <div style={{ color: "#DBDEE1" }}>
              <p>
                <span style={{ color: "#00FF00" }}>$ ls projects/</span>
              </p>
              <div
                style={{
                  marginLeft: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <a
                  href="https://github.com/Arthritisboy"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textAlign: "left",
                    padding: "12px",
                    backgroundColor: "#1E1F22",
                    border: "1px solid #404249",
                    borderRadius: "4px",
                    color: "#DBDEE1",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    textDecoration: "none",
                    display: "block",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#2B2D31")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1E1F22")
                  }
                >
                  <span style={{ color: "#00FF00" }}>📁 github/</span>
                  <span
                    style={{
                      color: "#949BA4",
                      fontSize: "14px",
                      marginLeft: "20px",
                    }}
                  >
                    All repositories
                  </span>
                </a>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div style={{ color: "#DBDEE1" }}>
              <p>
                <span style={{ color: "#00FF00" }}>$ ./contact.sh</span>
              </p>
              <div
                style={{
                  marginLeft: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <button
                  onClick={() => {
                    navigator.clipboard.writeText("angjaydeebryann@gmail.com");
                    alert("Email copied to clipboard!");
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    backgroundColor: "#1E1F22",
                    border: "1px solid #404249",
                    borderRadius: "4px",
                    color: "#DBDEE1",
                    cursor: "pointer",
                    width: "100%",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#2B2D31")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1E1F22")
                  }
                >
                  <span>📧</span>
                  <span>angjaydeebryann@gmail.com</span>
                  <span
                    style={{
                      color: "#949BA4",
                      fontSize: "12px",
                      marginLeft: "auto",
                    }}
                  >
                    click to copy
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Terminal Input */}
        <div
          style={{
            padding: "16px 24px",
            backgroundColor: "#1E1F22",
            borderTop: "1px solid #2B2D31",
          }}
        >
          <form
            onSubmit={handleCommand}
            style={{ display: "flex", alignItems: "center", gap: "12px" }}
          >
            <span style={{ color: "#00FF00", fontSize: "16px" }}>
              user@profile:~$
            </span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              style={{
                flex: 1,
                backgroundColor: "transparent",
                border: "none",
                color: "#DBDEE1",
                fontFamily: "monospace",
                fontSize: "16px",
                outline: "none",
              }}
              placeholder="Type help for commands..."
            />
            <button
              type="submit"
              style={{
                padding: "4px 12px",
                backgroundColor: "#2B2D31",
                color: "#DBDEE1",
                border: "1px solid #404249",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#404249")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#2B2D31")
              }
            >
              Enter
            </button>
          </form>

          {/* Command Output */}
          <div style={{ marginTop: "12px", color: "#DBDEE1" }}>
            {output.map((line, i) => (
              <div
                key={i}
                style={{
                  color: line.startsWith("$") ? "#00FF00" : "#B5BAC1",
                  marginBottom: "4px",
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
