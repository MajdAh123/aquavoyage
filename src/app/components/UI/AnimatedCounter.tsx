"use client";
import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Grid } from "@mui/material";
import themeColor from "@/app/constant/color";

interface AnimatedCounterProps {
  end: number;
  duration: number;
  isVisible: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  duration,
  isVisible,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = Math.max(1, Math.ceil(end / (duration / 50)));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 50);

    return () => clearInterval(timer); // Cleanup interval
  }, [end, duration, isVisible]);

  return (
    <Typography
      variant="h2"
      sx={{
        fontWeight: 400,
        color: themeColor.secondary.main,
        textAlign: "center",
      }}
    >
      {count}+
    </Typography>
  );
};

const StatsSection = () => {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentRef = statsRef.current; // Store ref locally to prevent React warnings

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.3,
      }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const stats = [
    { end: 25, label: "Total Yacht Fleet", duration: 2000 },
    { end: 60, label: "Exclusive Destinations", duration: 2000 },
    { end: 32, label: "Years of Experience", duration: 2000 },
  ];

  return (
    <Box ref={statsRef} sx={{ py: 0 }}>
      <Grid container spacing={4} justifyContent="center">
        {stats.map((stat, index) => (
          <Grid key={index} item xs={12} sm={4} textAlign="center">
            <AnimatedCounter
              end={stat.end}
              duration={stat.duration}
              isVisible={isVisible}
            />
            <Typography
              variant="subtitle1"
              sx={{
                color: themeColor.greyColor,
                fontSize: "16px",
                mt: 1,
                fontWeight: 400,
              }}
            >
              {stat.label}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default StatsSection;
