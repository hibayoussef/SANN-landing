
import { motion } from "framer-motion";
const AnimationFade = ({src,alt,delay}) => {
  return (
    <>
      <motion.img
        src={src}
        alt={alt}
        animate={{
          filter: [
            "brightness(.5)",
            "brightness(.5)",
            "brightness(.5)",
            "brightness(.5)",
            "brightness(.5)",
            "brightness(.5)",
            "brightness(1)",
            "brightness(1)",
          ],
          top: ["10%", "15%", "20%", "25%", "30%", "35%", "40%", "45%"],
          right: ["10%", "15%", "20%", "25%", "30%", "35%", "40%", "45%"],
          zIndex: [9100, 9101, 9102, 9103, 9104, 9105, 9106, 9107],
          transform: [
            "scale(1)",
            "scale(1)",
            "scale(1)",
            "scale(1)",
            "scale(1)",
            "scale(1)",
            "scale(1)",
            "scale(0)",
          ],
        }}
        transition={{
          duration: 3,
          times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
          ease: "easeInOut",
          delay: delay * 0.5,
          repeat:Infinity,
        }}
        style={{
          position: "absolute",
          width: "20vw",
          height: "20vw",
        }}
      />
    </>
  );
};

export default AnimationFade;
