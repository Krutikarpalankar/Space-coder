import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../Services/api";

const SubmissionResult = () => {

    const { id } = useParams();

    const [submission, setSubmission] = useState(null);

    useEffect(() => {

        axiosInstance
            .get(`/coding/submissions/${id}`)
            .then((response) => {
                console.log("Submission Details:", response.data);
                setSubmission(response.data);
            })
            .catch((error) => {
                console.log("Error:", error);
            });

    }, [id]);

    if (!submission) {
        return <h3>Loading submission...</h3>;
    }

    return (
        <div className="container mt-4">

            <h2>Submission Result</h2>

            <hr />

            <h3>{submission.submissionStatus}</h3>

            <p><strong>Submission ID:</strong> {submission.submissionId}</p>

            <p>
    <strong>Problem ID:</strong> {submission.probId}
</p>

<p>
    <strong>Problem Title:</strong> {submission.probTitle}
</p>
            
            <p><strong>Language:</strong> {submission.language}</p>

            <p><strong>Execution Time:</strong> {submission.executionTime} seconds</p>

            <p><strong>Memory Used:</strong> {submission.memoryUsed} KB</p>

            <p><strong>Submitted At:</strong> {submission.submittedAt}</p>

            <h4>Source Code</h4>

            <pre className="bg-dark text-white p-3">
                {submission.sourceCode}
            </pre>

        </div>
    );
};

export default SubmissionResult;
