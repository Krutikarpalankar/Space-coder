import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../Services/api";

const MySubmissions = () => {

    const [submissions, setSubmissions] = useState([]);
   const [statusFilter, setStatusFilter] = useState("ALL");
    useEffect(() => {

        axiosInstance
            .get("/coding/submissions")
            .then((response) => {
                console.log("All Submissions:", response.data);
                setSubmissions(response.data);
            })
            .catch((error) => {
                console.log("Error:", error);
            });

    }, []);

    const filteredSubmissions = submissions.filter((submission) => {
    if (statusFilter === "ALL") {
        return true;
    }

    return submission.submissionStatus === statusFilter;
});
const totalSubmissions = submissions.length;

const acceptedCount = submissions.filter(
    (s) => s.submissionStatus === "Accepted"
).length;

const wrongAnswerCount = submissions.filter(
    (s) => s.submissionStatus === "Wrong Answer"
).length;

const runtimeErrorCount = submissions.filter(
    (s) => s.submissionStatus.includes("Runtime Error")
).length;
    return (
        <div className="container mt-4">

            <h2>My Submissions</h2>
            <div className="row mt-4">

    <div className="col-md-3">
        <div className="card text-center shadow-sm">
            <div className="card-body">
                <h5>Total Submissions</h5>
                <h2>{totalSubmissions}</h2>
            </div>
        </div>
    </div>

    <div className="col-md-3">
        <div className="card text-center shadow-sm">
            <div className="card-body">
                <h5>Accepted</h5>
                <h2 className="text-success">{acceptedCount}</h2>
            </div>
        </div>
    </div>

    <div className="col-md-3">
        <div className="card text-center shadow-sm">
            <div className="card-body">
                <h5>Wrong Answer</h5>
                <h2 className="text-danger">{wrongAnswerCount}</h2>
            </div>
        </div>
    </div>

    <div className="col-md-3">
        <div className="card text-center shadow-sm">
            <div className="card-body">
                <h5>Runtime Error</h5>
                <h2 className="text-warning">{runtimeErrorCount}</h2>
            </div>
        </div>
    </div>

</div>
             <select
    className="form-select mt-3"
    style={{ width: "220px" }}
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
>
    <option value="ALL">All Submissions</option>
    <option value="Accepted">Accepted</option>
    <option value="Wrong Answer">Wrong Answer</option>
    <option value="Runtime Error (NZEC)">Runtime Error</option>
    <option value="Pending">Pending</option>
</select>
            <table className="table table-bordered mt-4">

                <thead>
                    <tr>
                        <th>Submission ID</th>
                      <th>Problem ID</th>
                       <th>Problem Title</th>
                        <th>Language</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                       {filteredSubmissions.map((submission) => (
                        <tr key={submission.submissionId}>

                            <td>{submission.submissionId}</td>
                              
                            <td>{submission.probId}</td>
                            <td>{submission.probTitle}</td>
                            <td>{submission.language}</td>

                            <td>{submission.submissionStatus}</td>

                            <td>
                                <Link
                                    to={`/submissions/${submission.submissionId}`}
                                    className="btn  btn-sm" style={{backgroundColor:"#748D92"}}
                                >
                                    View Result
                                </Link>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default MySubmissions;