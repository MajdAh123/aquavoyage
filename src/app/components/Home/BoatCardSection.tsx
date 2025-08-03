"use client"
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Grid ,Box} from "@mui/material";
import { useInView } from "react-intersection-observer";
import BoatCard from "../Home/BoatCard";
import { yachts as yachtData } from "@/data/yachts"; 
interface BoatCardSectionProps {
  boatData: number[]; // Array of Boat objects
}

const BoatCardSection: React.FC<BoatCardSectionProps> = ({ boatData }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [animationStarted, setAnimationStarted] = useState(false);
  const filteredYachts = yachtData.filter((yacht) => boatData.includes(yacht.id));
  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setAnimationStarted(true), 500);
      return () => clearTimeout(timer); // Cleanup timeout
    }
  }, [inView]);

  return (
    <div ref={ref}>
      <Grid container justifyContent={"center"} spacing={10}>
        {filteredYachts.map((yatch, index) => (
          <Grid item key={yatch.id} xs={12} sm={6} md={4}>
            {animationStarted ? (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.4,
                  ease: "easeOut",
                }}
              >
                <BoatCard yatch={yatch} />
              </motion.div>
            ):<Box height={200} ></Box>}
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default BoatCardSection;
