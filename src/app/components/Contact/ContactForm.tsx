"use client";
import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";
import Swal from "sweetalert2";
import { post } from "@/handler/api.handler";
interface Errors {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_number?: string;
  message?: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  // Function to handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Function to validate form fields
  const validateFields = (): boolean => {
    const newErrors: { 
      first_name?: string;
      last_name?: string;
      email?: string;
      phone_number?: string;
      message?: string;
    } = {}; // Define type for newErrors
  
    if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
    if (!formData.last_name.trim()) newErrors.last_name = "Last name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid email is required";
    if (!formData.phone_number.trim() || !/^\+?\d{10,15}$/.test(formData.phone_number)) {
      newErrors.phone_number = "Valid phone number is required";
    }
    
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  

  // Function to handle form submission
  const handleSubmit = async () => {
    if (!validateFields()) return;

    setLoading(true);
    try {
      const res = await post("contact-us", formData, "");
      setLoading(false);

      if (res.status_code === 200) {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "Your message has been successfully sent. We'll get back to you soon.",
          timer: 2000,
          showConfirmButton: false,
        });
        setFormData({ first_name: "", last_name: "", email: "", phone_number: "", message: "" });
      } else {
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: res.message || "An error occurred. Please try again later.",
          confirmButtonText: "Close",
        });
      }
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Unexpected Error",
        text: error.message || "Something went wrong. Please try again later.",
        confirmButtonText: "Close",
      });
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "600px",
        margin: "auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <Typography
        variant="h5"
        color="#000"
        mb={2}
        pl={1}
        textAlign={"start"}
        fontFamily={"unna"}
      >
        Contact Form
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        {/* First and Last Name */}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="first_name"
            placeholder="Enter your first name"
            variant="outlined"
            value={formData.first_name}
            onChange={handleInputChange}
            error={!!errors.first_name}
            helperText={errors.first_name}
            sx={inputStyles}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="last_name"
            placeholder="Enter your last name"
            variant="outlined"
            value={formData.last_name}
            onChange={handleInputChange}
            error={!!errors.last_name}
            helperText={errors.last_name}
            sx={inputStyles}
          />
        </Grid>

        {/* Email and phone_number */}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="email"
            placeholder="Enter your email"
            variant="outlined"
            value={formData.email}
            onChange={handleInputChange}
            error={!!errors.email}
            helperText={errors.email}
            sx={inputStyles}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="phone_number"
            placeholder="Enter your phone_number"
            variant="outlined"
            value={formData.phone_number}
            onChange={handleInputChange}
            error={!!errors.phone_number}
            helperText={errors.phone_number}
            sx={inputStyles}
          />
        </Grid>

        {/* Message */}
        <Grid item xs={12}>
          <Typography
            variant="h5"
            color="#000"
            mt={3}
            mb={2}
            pl={1}
            textAlign={"start"}
            fontFamily={"unna"}
          >
            Your Message
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            name="message"
            placeholder="Enter your message"
            variant="outlined"
            value={formData.message}
            onChange={handleInputChange}
            error={!!errors.message}
            helperText={errors.message}
            sx={{
              ...inputStyles,
              backgroundColor: "#f5f5f5",
              borderRadius: "10px",
            }}
          />
        </Grid>

        {/* Send Message Button */}
        <Box justifyItems={"flex-start"} pl={3} mt={3} width={1}>
          <Grid item xs={12}>
            <Button
              onClick={handleSubmit}
              variant="contained"
              color="primary"
              sx={{
                borderRadius: "25px",
                padding: "15px 40px",
                backgroundColor: "#4285F4",
                textTransform: "none",
                minWidth: "160px",
                minHeight: "50px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Send Message"}
            </Button>
          </Grid>
        </Box>
      </Grid>
    </Box>
  );
};

// Styles for inputs
const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "25px",
    backgroundColor: "#f5f5f5",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)", // Add shadow effect
    border: "none",
  },
  "& .MuiOutlinedInput-input": {
    padding: "10px 20px",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
};

export default ContactForm;
