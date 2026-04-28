import { useState } from "react";

export default function App() {
  const [subjects, setSubjects] = useState("");
  const [deadline, setDeadline] = useState("");
  const [hours, setHours] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const fallbackPlan = () => {
    const subjectList = subjects.split(",").map(s => s.trim());

    let plan = "📚 AI Generated Study Plan (Demo Mode)\n\n";

    subjectList.forEach((sub, index) => {
      plan += `Day ${index + 1}:\n`;
      plan += `- Study ${sub} concepts\n`;
      plan += `- Practice questions\n\n`;
    });

    plan += `📅 Deadline: ${deadline}\n`;
    plan += `⏱ Daily Study Time: ${hours} hours\n\n`;

    plan += "⚡ Strategy:\n";
    plan += "- Focus on weak topics first\n";
    plan += "- Revise daily\n";
    plan += "- Practice consistently\n\n";

    plan += "🚀 Tips:\n";
    plan += "- Use Pomodoro technique\n";
    plan += "- Avoid distractions\n";
    plan += "- Track progress\n";

    return plan;
  };

  const generatePlan = async () => {
    if (!subjects || !deadline || !hours) {
      return alert("Please fill all fields");
    }

    setLoading(true);
    setOutput("Generating plan...");

    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: `Create a detailed study plan:

Subjects: ${subjects}
Deadline: ${deadline}
Daily study hours: ${hours}

Provide:
1. Day-wise schedule
2. Topic breakdown
3. Revision strategy
4. Productivity tips`
            }
          ]
        })
      });

      const data = await res.json();
      console.log("FULL RESPONSE:", data);

      if (data.choices && data.choices.length > 0) {
        setOutput(data.choices[0].message.content);
      } else {
        // 🔥 FALLBACK TRIGGER
        setOutput(fallbackPlan());
      }

    } catch (err) {
      console.error(err);
      // 🔥 FALLBACK TRIGGER
      setOutput(fallbackPlan());
    }

    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a, #1e293b)",
      color: "white",
      padding: "40px",
      fontFamily: "sans-serif"
    }}>
      <h1 style={{
        fontSize: "36px",
        marginBottom: "20px",
        textAlign: "center"
      }}>
        🤖 AI Study Planner
      </h1>

      <div style={{ maxWidth: "600px", margin: "auto" }}>
        <input
          placeholder="Subjects (e.g. Math, Physics, Chemistry)"
          value={subjects}
          onChange={(e) => setSubjects(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <input
          placeholder="Deadline (e.g. 7 days)"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <input
          placeholder="Daily study hours (e.g. 4)"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <button
          onClick={generatePlan}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            background: "#6366f1",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          {loading ? "Generating..." : "Generate Study Plan"}
        </button>

        <div style={{
          marginTop: "20px",
          padding: "20px",
          background: "#020617",
          borderRadius: "12px",
          whiteSpace: "pre-wrap",
          minHeight: "150px"
        }}>
          {output}
        </div>
      </div>
    </div>
  );
}