import "./Hero.css";
import mainImg from "../../assets/HeroImgs/image111.webp";
import { useState } from "react";
import video from "../../assets/Roshni_Creations_jewellery_video.mp4";

export default function Hero() {
  const [videoEnded, setVideoEnded] = useState(false);
  return (
    <section className="hero">
      {!videoEnded ? (
        <div className="hero-video">
          <video autoPlay muted onEnded={() => setVideoEnded(true)}>
            <source src={video} type="video/mp4" />
          </video>
        </div>
      ) : (
        <div className="hero-content show">
          <div className="hero-left">
            <p>HANDCRAFTED JEWELLERY</p>

            <h1>Designed For Quiet Elegance</h1>

            <span>
              Subtle adornments for the modern woman. Discover a collection that
              celebrates the art of understated luxury.
            </span>

            <button>EXPLORE COLLECTION</button>
          </div>
          <div className="hero-right">
            <img className="main-img" src={mainImg} alt="mainImg" />
          </div>
        </div>
      )}
    </section>
  );
}

{
  /* <div className="floating top-left">
          <img
            src={Img1}
            alt="Img1"
          />
        </div>

        <div className="floating top-right">
          <img
            src={Img2}
            alt="Img2"
          />
        </div>

        <div className="floating bottom-left">
          <img
            src={Img3}
            alt="Img3"
          />
        </div>

        <div className="floating bottom-right">
          <img
            src={Img4}
            alt="Img4"
          />
        </div> */
}
