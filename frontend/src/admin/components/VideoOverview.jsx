
import React, { useEffect, useState } from "react";

const VideoOverview = () => {
    const [video, setVideo] = useState({
        label: "",
        heading: "",
        description: "",
        videoUrl: "",
        kicker: "",
        videoHeading: "",
        buttonText: "",
        buttonLink: "",
        stamp: "",
        bottomText: "",
        slideNumber: ""
    });

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/video", {
                    credentials: "include"
                });
                const data = await res.json();
                if (data.success) setVideo(data.video);
            } catch (error) {
                console.log(error);
            }
        };
        fetchVideo();
    }, []);

    const handleChange = (e) => {
        setVideo({ ...video, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/video", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(video)
            });

            const data = await res.json();

            if (data.success) {
                alert("Video Section Updated Successfully!");
                setVideo(data.video);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong!");
        }
    };

    return (
        <div className="video-overview">
            <div className="video-page-heading">
                <p>STYLEAURA ADMIN PANEL</p>
                <h3>Video Section Management</h3>
                <span>Manage your website video section content.</span>
            </div>

            <div className="video-settings-card">
                <div className="video-card-heading">
                    <h5>Video Section Details</h5>
                    <p>Update the text, video and button displayed on your website.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {Object.keys(video).map(key => (
                        <div className="video-form-group" key={key}>
                            <label>
                                {key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
                            </label>

                            {key === "description" || key === "bottomText" ? (
                                <textarea
                                    rows="3"
                                    name={key}
                                    value={video[key] || ""}
                                    onChange={handleChange}
                                />
                            ) : (
                                <input
                                    type="text"
                                    name={key}
                                    value={video[key] || ""}
                                    onChange={handleChange}
                                />
                            )}
                        </div>
                    ))}

                    <div className="video-save-area">
                        <button type="submit">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default VideoOverview;
