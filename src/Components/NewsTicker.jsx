import { useState } from "react";
import Marquee from "react-fast-marquee";

 function NewsTicker() {
  const [news] = useState([
    "Welcome to our green heaven",
    "Hope you all are doing great",
    "It is great news that you are going to attend admission test in CUET",
  ]);

  return (
   <Marquee
      speed={60}
      pauseOnHover
      gradient={false}
      style={{ background: "#0a3d2e", color: "white", padding: "10px" }}
    >
      {news.map((item, index) => (
        <span key={index} style={{ marginRight: "20px" }}>
          {item}
        </span>
      ))}
    </Marquee>
  );
}


export default NewsTicker