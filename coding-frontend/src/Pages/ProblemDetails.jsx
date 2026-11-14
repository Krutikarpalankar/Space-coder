

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../Services/api";
import CodeEditor from "../Components/CodeEditor";
const ProblemDetails = () => {

    const { id } = useParams();

    const [problem, setProblem] = useState(null);

    useEffect(() => {

        console.log("Problem ID:", id);

        axiosInstance
            .get(`/coding/problems/${id}`)
            .then((response) => {
                console.log("Problem API Response:", response.data);
                setProblem(response.data);
            })
            .catch((error) => {
                console.log("Problem API Error:", error.response?.status);
                console.log(error.response?.data || error.message);
            });

    }, [id]);

    if (!problem) {
        return <h3>Loading problem...</h3>;
    }

    return (
        // <div className="container  mt-4">
        //     <div className="row">
        //     <div classname="col-4 ">
        //         <h2>{problem.probTitle}</h2>
        //     <p>{problem.probDifficulty}</p>

        //     <h4>Description</h4>
        //     <p>{problem.probDesc}</p>

        //     <h4>Constraints</h4>
        //     <p>{problem.probConstraints}</p>

        //     <h4>Sample Input</h4>
        //     <pre>{problem.sampleInput}</pre>

        //     <h4>Sample Output</h4>
        //     <pre>{problem.sampleOutput}</pre>

        //     </div>
        //     <div classname="col-8">
        //         <CodeEditor probId={problem.probId} />
        //     </div>

        //     </div>

        // </div>
        <div className="container mt-4">
    <div className="row">

        {/* Left side - Problem Description */}
        <div className="col-md-4">
            <h2>{problem.probTitle}</h2>
            <p>{problem.probDifficulty}</p>

            <h4>Description</h4>
            <p>{problem.probDesc}</p>

            <h4>Constraints</h4>
            <p>{problem.probConstraints}</p>

            <h4>Sample Input</h4>
            <pre>{problem.sampleInput}</pre>

            <h4>Sample Output</h4>
            <pre>{problem.sampleOutput}</pre>
        </div>

        {/* Right side - Code Editor */}
        <div className="col-md-8">
            <CodeEditor probId={problem.probId} />
        </div>

    </div>
</div>
    );
};

export default ProblemDetails;