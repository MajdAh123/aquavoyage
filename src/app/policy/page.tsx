"use client"
import React from 'react';
import { Box, Typography, Link } from '@mui/material';
import { motion } from 'framer-motion';
import Layout from '../components/Layout/layout';
import themeColor from '../constant/color';

const privacySections = [
  {
    title: "Information We Collect",
    content: "We may collect personal information about you when you use our website or services. This information may include your name, email address, phone number, and payment information. We may also collect information about your use of our website or services, such as the pages you visit and the features you use."
  },
  {
    title: "How We Protect Your Information",
    content: "We take strong measures to safeguard your personal information from unauthorized access, loss, misuse, or alteration. Our security protocols include encryption, secure servers, and strict access controls to ensure your data remains protected. While we strive to use the best security practices, no system is completely foolproof, and we encourage users to take precautions when sharing information online."
  },
  {
    title: "Your Choices",
    content: "You have the right to access and correct your personal information, and to request that we delete it. You may also choose to opt out of receiving marketing communications from us."
  },
  {
    title: "Security",
    content: "We take reasonable measures to protect your personal information from unauthorized access, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee the absolute security of your information."
  },
  {
    title: "Changes to This Policy",
    content: "We may update this Privacy Policy from time to time. If we make material changes, we will provide notice on our website and obtain your consent as required by law."
  },
  {
    title: "Contact Us",
    content: "If you have any questions or concerns about this Privacy Policy, please contact us at ",
    linkText: "here"
  }
];

export default function PrivacyPolicy() {
  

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
          height: { xs: "400px", md: "450px" },
          backgroundImage: 'url("/static/images/policy.png")',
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
        <Box sx={{ backgroundColor: "#fff" }} width={0.8} py={"40px"} margin={"0px auto"}>
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Typography variant="h4" fontFamily={"unna"} mb={5} color={themeColor.secondary.dark} gutterBottom>
              Privacy & Policy
            </Typography>
            <Typography color={'#000'} mb={3}>
              At Dubriani Yachts, we take your privacy seriously. This Privacy Policy describes how we collect, use, and share your personal information when you use our website or services. By using our website or services, you agree to the terms of this Privacy Policy.
            </Typography>
          </motion.div>
          {privacySections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              style={{ marginBottom: "20px" }}
            >
              <Typography variant="h6" color={themeColor.secondary.dark} gutterBottom>
                {section.title}
              </Typography>
              <Typography fontSize={14} color={"#222"}>
                {section.content}
                {section.linkText && (
                  <Link href="/contact-us" color="primary" >
                    {section.linkText}
                  </Link>
                )}
              </Typography>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Layout>
  );
}
