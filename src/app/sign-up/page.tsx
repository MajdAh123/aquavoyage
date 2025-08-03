"use client";
import { Grid, Box, TextField, Typography, Button, Link, FormHelperText } from '@mui/material';
import React, { useState } from 'react';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ReCAPTCHA from "react-google-recaptcha";
import themeColor from '../constant/color';
import { motion } from "framer-motion";

export default function SignUpPage() {
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [captchaValue, setCaptchaValue] = useState(null);

    const handlePasswordToggle = () => {
        setPasswordVisible(!passwordVisible);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!captchaValue) {
            alert("Please complete the reCAPTCHA");
            return;
        }

        // Send the captcha response and other form data to the server for verification
        const response = await fetch('/api/verifyRecaptcha', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ captchaValue }),
        });

        const result = await response.json();
        if (result.success) {
            alert("Form submitted successfully!");
        } else {
            alert("reCAPTCHA verification failed.");
        }
    };

    const handleCaptchaChange = (value) => {
        setCaptchaValue(value);
    };

    const containerVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <Grid container sx={{ width: 1, height: { xs: "100vh", md: "100vh" } }}>
            {/* Left Grid with Background */}
            {/* <Grid
                item
                md={6}
                xs={12}
                component={motion.div}
                initial={{ x: "-100vw" }}
                animate={{ x: 0 }}
                transition={{ duration: 1 }}
                maxheight={"50%vw"}
                minHeight={"300px"}
                sx={{
                    backgroundImage: `url("/static/images/auth.png")`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                }}
            /> */}
 <Grid
                item
                md={6}
                xs={12}
                component={motion.div}
                initial={{ x: "-100vw" }}
                animate={{ x: 0 }}
                transition={{ duration: 1 }}
                height={"50%vw"}
                minHeight={"300px"}
                sx={{
                    backgroundImage: `url("/static/images/auth.png")`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                }}
            />
            {/* <motion.div
                initial={{ x: "-100vw" }}
                animate={{ x: 0 }}
                transition={{ duration: 1 }}
                style={{ width: '100%' }}  // Maintain the grid's full width
            >
                <Grid
                    item
                    md={6}
                    xs={12}
                    sx={{
                        backgroundImage: `url("/static/images/auth.png")`,
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                        maxHeight: "50vw",
                        minHeight: "300px",
                    }}
                />
            </motion.div> */}


            {/* Form Section */}
            <Grid
                item
                md={6}
                xs={12}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 4,
                }}
                component={motion.div}
                initial={{ x: "100vw" }}
                animate={{ x: 0 }}
                transition={{ duration: 1 }}
            >
                <Box sx={{ maxWidth: 500, width: '100%' }}>
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                    >
                        <motion.div variants={itemVariants}>
                            <Typography variant="h4" color='#000' fontFamily={"unna"} fontWeight="bold" mb={1}>
                                Create an account
                            </Typography>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Typography mb={3} color='#222'>
                                Already have an account? <Link href="/login" color='#222' underline="hover">Log in</Link>
                            </Typography>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <TextField
                                fullWidth
                                label="User name"
                                variant="outlined"
                                margin="normal"
                                InputLabelProps={{ shrink: true }}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <TextField
                                fullWidth
                                label="Email address"
                                variant="outlined"
                                margin="normal"
                                InputLabelProps={{ shrink: true }}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <TextField
                                fullWidth
                                label="Password"
                                type={passwordVisible ? "text" : "password"}
                                variant="outlined"
                                margin="normal"
                                InputProps={{
                                    endAdornment: (
                                        <Button onClick={handlePasswordToggle} sx={{ minWidth: 0, p: 0, fontSize: 10, color: "#666", textTransform: "none", fontFamily: "unna" }}>
                                            {passwordVisible ? <VisibilityOffIcon sx={{ mr: 1 }} style={{ width: 20 }} /> : <VisibilityIcon sx={{ mr: 1 }} style={{ width: 20 }} />}
                                            {passwordVisible ? 'Hide' : 'Show'}
                                        </Button>
                                    ),
                                }}
                                InputLabelProps={{ shrink: true }}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <FormHelperText>
                                Use 8 or more characters with a mix of letters, numbers & symbols
                            </FormHelperText>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Typography variant="body1" mt={2} mb={3} color='#333'>
                                By creating an account, you agree to our <Link href="/policy" color='#000'>Privacy Policy</Link>.
                            </Typography>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <ReCAPTCHA
                                sitekey="6LeIMM8qAAAAAKUASKbhnjLE9IeY5xHIMZzwAaW_"
                                onChange={handleCaptchaChange}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Button
                                fullWidth
                                size="large"
                                sx={{
                                    mt: 3,
                                    backgroundColor: themeColor.secondary.dark,
                                    width: 250,
                                    padding: "15px 10px",
                                    borderRadius: "25px",
                                    color: "#fff",
                                    fontFamily: "unna",
                                    textTransform: "none",
                                    fontSize: 20
                                }}
                                onClick={handleSubmit}
                            >
                                Create an account
                            </Button>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Typography mt={2} textAlign="left" color='#333'>
                                Already have an account? <Link href="/login" color='#000' underline="hover">Log in</Link>
                            </Typography>
                        </motion.div>
                    </motion.div>
                </Box>
            </Grid>
        </Grid>
    );
}
