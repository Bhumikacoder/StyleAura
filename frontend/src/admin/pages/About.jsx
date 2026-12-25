import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AboutOverview from "../components/AboutOverview";
import AboutHeroOverview from "../components/AboutHeroOverview";
import AboutStoryOverview from "../components/AboutStoryOverview";

function About() {
    const [about, setAbout] = useState(null);
    const [hero, setHero] = useState(null);
    const [story, setStory] = useState(null);

    const fetchAboutData = async () => {
        try {
            const [aboutRes, heroRes, storyRes] = await Promise.all([
                fetch("https://styleaura-backend-flqa.onrender.com/api/about", { credentials: "include" }),
                fetch("https://styleaura-backend-flqa.onrender.com/api/about-hero", { credentials: "include" }),
                fetch("https://styleaura-backend-flqa.onrender.com/api/about-story", { credentials: "include" })
            ]);

            const aboutData = await aboutRes.json();
            const heroData = await heroRes.json();
            const storyData = await storyRes.json();

            if (aboutData.success) setAbout(aboutData.about);
            if (heroData.success) setHero(heroData.hero);
            if (storyData.success) setStory(storyData.story);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAboutData();
    }, []);

    const saveData = async (url, content, setContent, message) => {
        try {
            const res = await fetch(url, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(content)
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Update failed");
                return false;
            }

            setContent(data.hero || data.story || data.about);
            alert(message);
            return true;

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
            return false;
        }
    };

    const saveAbout = (data) =>
        saveData("https://styleaura-backend-flqa.onrender.com/api/about", data, setAbout, "About Section Updated!");

    const saveHero = (data) =>
        saveData("https://styleaura-backend-flqa.onrender.com/api/about-hero", data, setHero, "About Hero Updated!");

    const saveStory = (data) =>
        saveData("https://styleaura-backend-flqa.onrender.com/api/about-story", data, setStory, "About Story Updated!");

    return (
        <div className="admin-layout">
            <AdminSidebar />

            <main className="admin-main">
                <section className="admin-content pt-0">

                    <AboutHeroOverview hero={hero} onSaveHero={saveHero} />

                    <AboutStoryOverview story={story} onSaveStory={saveStory} />

                    {about && (
                        <AboutOverview
                            about={about}
                            onSaveAbout={saveAbout}
                        />
                    )}

                </section>
            </main>
        </div>
    );
}

export default About;