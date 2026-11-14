import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import axiosInstance from "../Services/api";
import { useNavigate } from "react-router-dom";
const CodeEditor = ({ probId }) => {
      const navigate = useNavigate();
    const [language, setLanguage] = useState("java");

    const [code, setCode] = useState(
`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Hello SpaceCoder");

    }
}`
    );

    const [stdin, setStdin] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);

  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;

    setLanguage(selectedLanguage);

    if (selectedLanguage === "java") {
        setCode(`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Hello SpaceCoder");
    }
}`);
    }
    else if (selectedLanguage === "python") {
        setCode(`name = input()
print("Welcome", name)`);
    }
    else if (selectedLanguage === "cpp") {
        setCode(`#include <iostream>
using namespace std;

int main() {
    cout << "Hello SpaceCoder" << endl;
    return 0;
}`);
    }
};

    // Run Code
    const handleRunCode = async () => {

        setLoading(true);
        setOutput("");

        const languageIds = {
            java: 91,
            python: 71,
            cpp: 54
        };

        const requestData = {
            source_code: code,
            language_id: languageIds[language],
            stdin: stdin
        };

        try {

            const response = await axiosInstance.post(
                "/coding/execute/add",
                requestData
            );

            const result = response.data;

            if (result.stdout) {
                setOutput(result.stdout);
            } 
            else if (result.compile_output) {
                setOutput(result.compile_output);
            } 
            else if (result.stderr) {
                setOutput(result.stderr);
            } 
            else if (result.message) {
                setOutput(result.message);
            } 
            else if (result.status) {
                setOutput(result.status.description);
            } 
            else {
                setOutput("No output received.");
            }

        } catch (error) {

            console.log(error);

            setOutput(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong."
            );

        } finally {
            setLoading(false);
        }
    };
        const handleSubmitCode = async () => {
    try {
        const response = await axiosInstance.post(
            "/coding/submissions/add",
            {
                submissionId: 25,
                userId: 1,
                probId: probId,
                sourceCode: code,
                language: language.toUpperCase()
            }
        );
         console.log("Code being submitted:", code);
        console.log("Submission Response:", response.data);
            navigate(`/submissions/${response.data.submissionId}`);
        // alert("Submission Status: " + response.data.submissionStatus);

    } catch (error) {
        console.log("Submission Error:", error.response?.data || error.message);
        alert("Submission failed!");
    }
};
    return (
        <div className="container mt-4">

            <h2>Code Editor</h2>

            <label>Select Language:</label>

            <select
                value={language}
                onChange={handleLanguageChange}
                className="form-select mb-3"
            >
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
            </select>

            <Editor
                height="600px"
                width="100%"
                language={language}
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || "")}
            />

            <h4 className="mt-3">Custom Input</h4>

            <textarea
                className="form-control"
                rows="4"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder="Enter input here..."
            />

            <button
                className="btn mt-3"
                onClick={handleRunCode}
                disabled={loading}

                style={{backgroundColor:"#748D92"}}
            >
                {loading ? "Running..." : "Run Code"}
            </button>

           <button
    className="btn  mt-3 ms-2" style={{backgroundColor:"#748D92"}}
    onClick={handleSubmitCode}
>
    Submit Code
</button>

            <h4 className="mt-4">Output</h4>

            <pre className="bg-dark text-white p-3">
                {output || "Your output will appear here..."}
            </pre>

        </div>
    );
};

export default CodeEditor;