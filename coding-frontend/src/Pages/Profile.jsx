
import React, { useEffect, useState } from "react";
import api from "../Services/api";

const Profile = () => {

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/auth/profile");
                setProfile(response.data);
            } catch (error) {
                setError("Unable to load profile.");
                console.log(error);
            }
        };

        fetchProfile();
    }, []);

    if (error) {
        return <p>{error}</p>;
    }

    if (!profile) {
        return <p>Loading profile...</p>;
    }

    return (
        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-avatar">
                    {profile.fullName.charAt(0).toUpperCase()}
                </div>

                <h2>{profile.fullName}</h2>

                <span className="profile-role">
                    {profile.role}
                </span>

                <div className="profile-details">

                    <div className="profile-item">
                        <span>User ID</span>
                        <strong>{profile.userId}</strong>
                    </div>

                    <div className="profile-item">
                        <span>Email Address</span>
                        <strong>{profile.email}</strong>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;
