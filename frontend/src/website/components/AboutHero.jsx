
import React, { useEffect, useState } from "react";

const AboutHero = () => {
    const [hero, setHero] = useState(null);

    useEffect(() => {
        const fetchHero = async () => {
            try {
                const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/about-hero");
                const data = await res.json();

                if (data.success) {
                    setHero(data.hero);
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchHero();
    }, []);

    if (!hero) return null;

    return (
        <section className="about-hero">

            <div className="about-hero-content">
                <p>{hero.subtitle}</p>

                <h1>{hero.heading}</h1>

                <span>{hero.description}</span>

                <div className="about-hero-line"></div>
            </div>

            <div className="about-hero-image">
                <img
                    src={hero.image || "https://images.openai.com/static-rsc-4/2XZ-rGU_pkenvBXBGAogogQULwppj4jIz5Rp7POKX30OT7znK5f_iLJuv009kMwB-ba_j3GFpap-PxCFXdGcGVbhkfeXwxKODZlRAmgz_L1pHONOPcg37QG_WjoBJls_m5tTQmjyHDZv9Fw22h7-Fflzg2CD2lM1s5PbnhkRe-cIInOP-Z1xHnmArAzBPklq?purpose=fullsize"}
                    alt="About StyleAura"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://images.openai.com/static-rsc-4/2XZ-rGU_pkenvBXBGAogogQULwppj4jIz5Rp7POKX30OT7znK5f_iLJuv009kMwB-ba_j3GFpap-PxCFXdGcGVbhkfeXwxKODZlRAmgz_L1pHONOPcg37QG_WjoBJls_m5tTQmjyHDZv9Fw22h7-Fflzg2CD2lM1s5PbnhkRe-cIInOP-Z1xHnmArAzBPklq?purpose=fullsize";
                    }}
                />
            </div>

        </section>
    );
};

export default AboutHero;
