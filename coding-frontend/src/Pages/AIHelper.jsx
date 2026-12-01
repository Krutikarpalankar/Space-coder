
import React, { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
function AIHelper() {

    const [code, setCode] = useState("");
    const [language, setLanguage] = useState("JAVA");
    const [action, setAction] = useState("EXPLAIN");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const handleClearCode = () => {
    setCode("");
    setResult("");
};

const handleCopyResponse = async () => {
    try {
        await navigator.clipboard.writeText(result);
        alert("AI response copied successfully!");
    } catch (error) {
        alert("Unable to copy response.");
    }
};
    const handleAskAI = async () => {

        if (!code.trim()) {
            alert("Please enter your code");
            return;
        }

        setLoading(true);
        setResult("");

        try {
            const response = await axios.post(
                "http://localhost:8083/api/ai/process",
                {
                    code: code,
                    language: language,
                    action: action
                }
            );

            setResult(response.data.result);

        } catch (error) {
    console.error("AI Error:", error);

    if (error.response?.status === 429 ||
        error.response?.data?.message?.includes("quota")) {
        setResult(
            "AI request limit reached. Please try again after your Gemini API quota resets."
        );
    } else {
        setResult(
            "Unable to get AI response. Please try again later."
        );
    }
}

        setLoading(false);
    };

    return (
        <div className="ai-container">

            <h1>SpaceCoder AI Helper</h1>

            <p>Ask AI to explain, debug or optimize your code.</p>

            <div className="ai-controls">

                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option value="JAVA">Java</option>
                    <option value="PYTHON">Python</option>
                    <option value="CPP">C++</option>
                </select>

                <select
                    value={action}
                    onChange={(e) => setAction(e.target.value)}
                >
                    <option value="EXPLAIN">Explain Code</option>
                    <option value="DEBUG">Debug Code</option>
                    <option value="OPTIMIZE">Optimize Code</option>
                </select>

            </div>

          <div className="monaco-container">
    <Editor
        height="400px"
        language={
            language === "JAVA" ? "java" :
            language === "PYTHON" ? "python" : "cpp"
        }
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
            fontSize: 15,
            minimap: { enabled: true },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            lineNumbers: "on"
        }}
    />
</div>

            <div className="ai-buttons">

    <button onClick={handleAskAI} disabled={loading}>
        {loading ? "Thinking..." : "Ask AI"}
    </button>

    <button onClick={handleClearCode}>
        Clear Code
    </button>

</div>

          {result && (
    <div className="ai-result">
        <h2>AI Response</h2>
          <button onClick={handleCopyResponse}>
           Copy Response
           </button>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {result}
        </ReactMarkdown>
    </div>
)}
        </div>
    );
}

export default AIHelper;
