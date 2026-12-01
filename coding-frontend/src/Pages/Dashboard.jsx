
import React, { useEffect, useState } from 'react';
import api from '../Services/api';

const Dashboard = () => {

    const [stats, setStats] = useState({
        problemsSolved: 0,
        totalSubmissions: 0,
        acceptanceRate: 0,
        dayStreak: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [recentSubmissions, setRecentSubmissions] = useState([]);
    const [activityLoading, setActivityLoading] = useState(true);

    useEffect(() => {

        // Fetch Dashboard Statistics
        const fetchDashboardStats = async () => {
            try {
                const response = await api.get('/coding/dashboard');
                setStats(response.data);

            } catch (err) {
                console.error('Dashboard API Error:', err);
                setError('Unable to load dashboard statistics.');

            } finally {
                setLoading(false);
            }
        };

        // Fetch Recent Submissions
        const fetchRecentSubmissions = async () => {
            try {
                const response = await api.get('/coding/submissions');

                const sortedSubmissions = [...response.data]
                    .sort((a, b) =>
                        new Date(b.submittedAt) - new Date(a.submittedAt)
                    )
                    .slice(0, 5);

                setRecentSubmissions(sortedSubmissions);

            } catch (err) {
                console.error('Recent Activity API Error:', err);

            } finally {
                setActivityLoading(false);
            }
        };

        fetchDashboardStats();
        fetchRecentSubmissions();

    }, []);

    return (
        <div className="dashboard">

            {/* Welcome Section */}
            <div className="welcome-section">
    <div>
        <h1>Welcome to SpaceCoder! 👋</h1>
        <p>Ready to improve your coding skills today?</p>
    </div>

    <div className="welcome-buttons">

        <button
            className="start-btn"
            onClick={() => window.location.href = '/problems'}
        >
            Start Coding
        </button>

        <button
            className="ai-helper-btn"
            onClick={() => window.location.href = '/ai-helper'}
        >
            🤖 AI Helper
        </button>

    </div>
</div>

            {/* Dashboard Statistics */}
            {loading ? (
                <p>Loading dashboard...</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <div className="stats-container">

                    <div className="stat-card">
                        <h3>Problems Solved</h3>
                        <h2>{stats.problemsSolved}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Total Submissions</h3>
                        <h2>{stats.totalSubmissions}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Acceptance Rate</h3>
                        <h2>{stats.acceptanceRate}%</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Day Streak</h3>
                        <h2>{stats.dayStreak} 🔥</h2>
                    </div>

                </div>
            )}

            {/* Recent Activity */}
            <div className="dashboard-section">

                <h2>Recent Activity</h2>

                {activityLoading ? (
                    <p>Loading recent activity...</p>

                ) : recentSubmissions.length === 0 ? (
                    <p>No submissions found. Start solving problems!</p>

                ) : (
                    <div className="recent-activity-list">

                        {recentSubmissions.map((submission) => (

                            <div
                                className="activity-card"
                                key={submission.submissionId}
                            >
                                <div>
                                    <h3>
                                        {submission.probTitle || `Problem #${submission.probId}`}
                                    </h3>

                                    <p>
                                        Language: {submission.language}
                                    </p>

                                    <p>
                                        Submitted: {
                                            submission.submittedAt
                                                ? new Date(submission.submittedAt).toLocaleString()
                                                : 'Date unavailable'
                                        }
                                    </p>
                                </div>

                                <div>
                                    <span className="submission-status">
                                        {submission.submissionStatus}
                                    </span>

                                    <p>
                                        Execution Time: {
                                            submission.executionTime ?? 'N/A'
                                        } ms
                                    </p>
                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </div>

            {/* Recommended Problems */}
            <div className="dashboard-section">

                <h2>Recommended Problems</h2>

                <p>
                    Start solving problems and improve your coding skills!
                </p>

                <button
                    className="start-btn"
                    onClick={() => window.location.href = '/problems'}
                >
                    Explore Problems
                </button>

            </div>

        </div>
    );
};

export default Dashboard;
