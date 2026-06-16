import React, { useState, useEffect, useMemo } from "react";
import "./style.css";

import img1 from "../../assets/images/slideshow/20241030_140937.jpg";
import img2 from "../../assets/images/slideshow/20250523_130045.jpg";
import img3 from "../../assets/images/slideshow/20250523_144947.jpg";
import img4 from "../../assets/images/slideshow/20260324_220115.jpg";
import img5 from "../../assets/images/slideshow/IMG_0077.jpg";
import img6 from "../../assets/images/slideshow/IMG_20260304_175012.jpg";

const images = [img1, img2, img3, img4, img5, img6];

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export const Slideshow = ({ className }) => {
    const shuffled = useMemo(() => shuffle(images), []);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(i => (i + 1) % shuffled.length);
        }, 10000);
        return () => clearInterval(timer);
    }, [shuffled.length]);

    return (
        <div className={`slideshow-container ${className || ""}`}>
            {shuffled.map((src, i) => (
                <div
                    key={i}
                    className="slideshow-slide"
                    style={{
                        backgroundImage: `url(${src})`,
                        opacity: i === current ? 1 : 0,
                    }}
                />
            ))}
        </div>
    );
};
