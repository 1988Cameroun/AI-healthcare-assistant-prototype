"use client";

import { useState } from "react";

//  Type definition
type Sections = {
  overview: string;
  symptoms: string;
  lifestyle: string;
  doctor: string;
  disclaimer: string;
};

//  Parser
function parseSections(text: string): Sections {
  const sections: Sections = {
    overview: "",
    symptoms: "",
    lifestyle: "",
    doctor: "",
    disclaimer: "",
  };

  let current: keyof Sections | "" = "";

  text.split("\n").forEach((line: string) => {
    if (line.startsWith("Condition Overview")) current = "overview";
    else if (line.startsWith("Symptoms")) current = "symptoms";
    else if (line.startsWith("Lifestyle Recommendations")) current = "lifestyle";
    else if (line.startsWith("When to See a Doctor")) current = "doctor";
    else if (line.startsWith("Medical Disclaimer")) current = "disclaimer";
    else if (current) sections[current] += line + "\n";
  });

  return sections;
}

export default function HealthExplainer() {
  const [condition, setCondition] = useState("");
  const [parsed, setParsed] = useState<Sections | null>(null);
  const [loading, setLoading] = useState(false);

  //  Fetch AI response
  const generate = async (input?: string) => {
    const value = input || condition;
    if (!value) return;

    setLoading(true);
    setParsed(null);

    const res = await fetch("/api/health-explainer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ condition: value }),
    });

    const data = await res.json();

    const sections = parseSections(data.result);
    setParsed(sections);

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">

      {/*  Title */}
      <h2 className="text-2xl font-bold mb-4">
        AI Healthcare Assistant
      </h2>

      {/*  Input */}
      <input
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        placeholder="Enter a condition (e.g. hypertension)"
        className="w-full border p-3 rounded-lg"
      />

      {/*  Generate button */}
      <button
        onClick={() => generate()}
        className="mt-4 px-6 py-2 bg-black text-white rounded-lg"
      >
        Generate Explanation
      </button>

      {/*  Example buttons */}
      <div className="mt-4 flex gap-2 flex-wrap">
        {["Hypertension", "Diabetes", "Asthma"].map((example) => (
          <button
            key={example}
            onClick={() => generate(example)}
            className="px-3 py-1 border rounded-lg text-sm"
          >
            {example}
          </button>
        ))}
      </div>

      {/*  Loading */}
      {loading && (
        <p className="mt-6 text-gray-500">
          Generating AI explanation...
        </p>
      )}

      {/*  Cards */}
      {parsed && (
        <div className="grid gap-6 mt-8">

          <Card title="Condition Overview" content={parsed.overview} />
          <Card title="Symptoms" content={parsed.symptoms} />
          <Card title="Lifestyle Recommendations" content={parsed.lifestyle} />
          <Card title="When to See a Doctor" content={parsed.doctor} />
          <Card title="Medical Disclaimer" content={parsed.disclaimer} />

        </div>
      )}
    </div>
  );
}

//  Reusable Card component
function Card({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-700 whitespace-pre-line">
        {content || "No data available."}
      </p>
    </div>
  );
}