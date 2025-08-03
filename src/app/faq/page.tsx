"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '../components/Layout/layout';
import { Accordion, Box, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import themeColor from '../constant/color';

const faqs = [
  {
    question: "Are non-members allowed to rent yachts from the club?",
    answer: "Yes, non-members can rent yachts from our club. We offer yacht charter services to both members and non-members, ensuring that everyone can enjoy the beauty of yachting and explore the open waters."
  },
  {
    question: "How can I become a member of the yacht club?",
    answer: "Contact us through our official website or visit the club in person to learn about membership options and benefits."
  },
  {
    question: "What types of yachts are available for charter?",
    answer: "We offer a wide range of yachts, including luxury, motor, and sailing yachts to suit different preferences and occasions."
  },
  {
    question: "Are crew members provided with the yacht charter?",
    answer: "Yes, professional crew members are available to ensure a safe and enjoyable yachting experience."
  },
  {
    question: "Can I customize my yacht charter itinerary?",
    answer: "Absolutely! We offer customizable itineraries to fit your preferences and travel goals."
  },
  {
    question: "Can I host events or parties on a yacht?",
    answer: "Yes, our yachts are perfect for hosting events, celebrations, and corporate gatherings."
  },
  {
    question: "Are there any age restrictions for yacht charters?",
    answer: "There are no strict age restrictions, but minors must be accompanied by an adult."
  },
  {
    question: "What safety measures are in place on the yachts?",
    answer: "All our yachts are equipped with the latest safety gear, and our crew is trained to handle emergencies efficiently."
  }
];

export default function FAQ() {
  const [expanded, setExpanded] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500); // Delayed animation trigger
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : null);
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Box
          sx={{
            position: "relative",
            height: { xs: "500px", md: "450px" },
            backgroundImage: 'url("/static/images/faq.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            objectFit: "cover",
          }}
        />
      </motion.div>
      <Box width={1} sx={{ backgroundColor: "#fff" }}>
        <AnimatePresence>
          {showContent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <Box sx={{ backgroundColor: "#fff" }} width={0.8} py={"40px"} margin={"0px auto"}>
                <Typography variant="h4" mb={5} color={themeColor.secondary.main} gutterBottom>
                  Discover the Answers to Your Yachting Questions
                </Typography>
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                  >
                    <Accordion
                      sx={{ color: themeColor.secondary.dark, backgroundColor: "#fff", my: "20px" }}
                      expanded={expanded === index}
                      onChange={handleChange(index)}
                    >
                      <AccordionSummary
                        sx={{ backgroundColor: "#F0F4FF" }}
                        expandIcon={<ArrowDropDownIcon style={{ color: themeColor.secondary.main }} />}
                        aria-controls={`panel${index}-content`}
                        id={`panel${index}-header`}
                      >
                        <Typography sx={{ px: "20px" }}>{faq.question}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography fontSize={14} sx={{ px: "20px" }} style={{ color: "#000" }}>
                          {faq.answer}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </Layout>
  );
}