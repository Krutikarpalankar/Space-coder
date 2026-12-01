

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axiosInstance from "../Services/api";
// import CodeEditor from "../Components/CodeEditor";
// const ProblemDetails = () => {

//     const { id } = useParams();

//     const [problem, setProblem] = useState(null);

//     useEffect(() => {

//         console.log("Problem ID:", id);

//         axiosInstance
//             .get(`/coding/problems/${id}`)
//             .then((response) => {
//                 console.log("Problem API Response:", response.data);
//                 setProblem(response.data);
//             })
//             .catch((error) => {
//                 console.log("Problem API Error:", error.response?.status);
//                 console.log(error.response?.data || error.message);
//             });

//     }, [id]);

//     if (!problem) {
//         return <h3>Loading problem...</h3>;
//     }

//     return (
//         // <div className="container  mt-4">
//         //     <div className="row">
//         //     <div classname="col-4 ">
//         //         <h2>{problem.probTitle}</h2>
//         //     <p>{problem.probDifficulty}</p>

//         //     <h4>Description</h4>
//         //     <p>{problem.probDesc}</p>

//         //     <h4>Constraints</h4>
//         //     <p>{problem.probConstraints}</p>

//         //     <h4>Sample Input</h4>
//         //     <pre>{problem.sampleInput}</pre>

//         //     <h4>Sample Output</h4>
//         //     <pre>{problem.sampleOutput}</pre>

//         //     </div>
//         //     <div classname="col-8">
//         //         <CodeEditor probId={problem.probId} />
//         //     </div>

//         //     </div>

//         // </div>
//         <div className="container mt-4">
//     <div className="row">

//         {/* Left side - Problem Description */}
//         <div className="col-md-4">
//             <h2>{problem.probTitle}</h2>
//             <p>{problem.probDifficulty}</p>

//             <h4>Description</h4>
//             <p>{problem.probDesc}</p>

//             <h4>Constraints</h4>
//             <p>{problem.probConstraints}</p>

//             <h4>Sample Input</h4>
//             <pre>{problem.sampleInput}</pre>

//             <h4>Sample Output</h4>
//             <pre>{problem.sampleOutput}</pre>
//         </div>

//         {/* Right side - Code Editor */}
//         <div className="col-md-8">
//             <CodeEditor probId={problem.probId} />
//         </div>

//     </div>
// </div>
//     );
// };

// export default ProblemDetails;

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axiosInstance from "../Services/api";
// import CodeEditor from "../Components/CodeEditor";

// const ProblemDetails = () => {
//     const { id } = useParams();
//     const [problem, setProblem] = useState(null);

//     useEffect(() => {
//         axiosInstance
//             .get(`/coding/problems/${id}`)
//             .then((response) => {
//                 setProblem(response.data);
//             })
//             .catch((error) => {
//                 console.log("Problem API Error:", error.response?.status);
//                 console.log(error.response?.data || error.message);
//             });
//     }, [id]);

//     if (!problem) {
//         return (
//             <div className="problem-loading">
//                 <h3>Loading problem...</h3>
//             </div>
//         );
//     }

//     return (
//         <div className="problem-details-page">
//             <div className="problem-details-layout">

//                 {/* Problem Description */}
//                 <div className="problem-description">
//                     <h2>{problem.probTitle}</h2>

//                     <span className="problem-difficulty">
//                         {problem.probDifficulty}
//                     </span>

//                     <h4>Description</h4>
//                     <p>{problem.probDesc}</p>

//                     <h4>Constraints</h4>
//                     <p>{problem.probConstraints}</p>

//                     <h4>Sample Input</h4>
//                     <pre>{problem.sampleInput}</pre>

//                     <h4>Sample Output</h4>
//                     <pre>{problem.sampleOutput}</pre>
//                 </div>

//                 {/* Code Editor */}
//                 <div className="problem-editor">
//                     <CodeEditor probId={problem.probId} />
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default ProblemDetails;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../Services/api";
import CodeEditor from "../Components/CodeEditor";

const ProblemDetails = () => {
    const { id } = useParams();

    const [problem, setProblem] = useState(null);
    const [testCases, setTestCases] = useState([]);

    useEffect(() => {
        axiosInstance
            .get(`/coding/problems/${id}`)
            .then((response) => {
                setProblem(response.data);
            })
            .catch((error) => {
                console.log("Problem API Error:", error.response?.status);
                console.log(error.response?.data || error.message);
            });

        axiosInstance
            .get("/coding/testcases")
            // .then((response) => {
            //     const allTestCases = response.data;

                .then((response) => {
    console.log("Test Cases API Response:", response.data);
    const allTestCases = response.data;
                // const problemTestCases = allTestCases.filter(
                //     (testCase) =>
                //         testCase.problem?.probId === Number(id) &&
                //         testCase.isHidden !== true
                // );

                // setTestCases(problemTestCases);

const problemTestCases = allTestCases.filter(
    (testCase) =>
        testCase.probId === Number(id) &&
        testCase.hidden === false
);

setTestCases(problemTestCases);

            })
            .catch((error) => {
                console.log("Test Cases API Error:", error.response?.status);
                console.log(error.response?.data || error.message);
            });
    }, [id]);

    if (!problem) {
        return (
            <div className="problem-loading">
                <h3>Loading problem...</h3>
            </div>
        );
    }

    return (
        <div className="problem-details-page">
            <div className="problem-details-layout">

                {/* Problem Description */}
                <div className="problem-description">
                    <h2>{problem.probTitle}</h2>

                    <span className="problem-difficulty">
                        {problem.probDifficulty}
                    </span>

                    <h4>Description</h4>
                    <p>{problem.probDesc}</p>

                    <h4>Constraints</h4>
                    <p>{problem.probConstraints}</p>

                    <h4>Sample Input</h4>
                    <pre>{problem.sampleInput}</pre>

                    <h4>Sample Output</h4>
                    <pre>{problem.sampleOutput}</pre>

                    {/* Sample Test Cases */}
                    <h4>Sample Test Cases</h4>

                    {testCases.length === 0 ? (
                        <p>No sample test cases available.</p>
                    ) : (
                        // testCases.map((testCase, index) => (
                        //     <div
                        //         className="sample-test-case"
                        //         key={testCase.testCaseId}
                        //     >
                        //         <h5>Test Case {index + 1}</h5>

                        //         <strong>Input</strong>
                        //         <pre>{testCase.input}</pre>

                        //         <strong>Expected Output</strong>
                        //         <pre>{testCase.output}</pre>
                        //     </div>
                        // ))

testCases.map((testCase, index) => (
    <div
        className="sample-test-case"
        key={testCase.testCaseId}
    >
        <h5>Test Case {index + 1}</h5>

        <strong>Input</strong>
        <pre>{testCase.sampleInput}</pre>

        <strong>Expected Output</strong>
        <pre>{testCase.sampleOutput}</pre>
    </div>
))

                    )}
                </div>

                {/* Code Editor */}
                <div className="problem-editor">
                    <CodeEditor probId={problem.probId} />
                </div>

            </div>
        </div>
    );
};

export default ProblemDetails;
