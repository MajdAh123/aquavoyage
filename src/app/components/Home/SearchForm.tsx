"use client";
import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import DropdownField from "../UI/DropDownItem";
import DateFieldWithPicker from "../UI/DatePicker";
import { useRouter } from "next/navigation";

const SearchForm = () => {
  // State for each field
  const [yachtType, setYachtType] = useState<string | number>("");
  const [location, setLocation] = useState<string | number>("");
  const [guests, setGuests] = useState<string | number>("");
  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);

  // State for validation errors
  const [errors, setErrors] = useState({
    yachtType: false,
    location: false,
    guests: false,
    fromDate: false,
    toDate: false,
  });

  const yachtTypes = [
    "Luxury Yacht", "Sport Yacht", "Motor Yacht", "Catamaran", 
    "Superyacht", "Classic Yacht", "Sailing Yacht", "Expedition Yacht", "Mega Yacht"
  ];
  const yachtLocations = ["Dubai Marina", "Creek Harbour", "Palm Jumeirah", "Dubai Harbour"];
  const guestsOptions = [5, 10, 15, 20, 25, 30];

  const router = useRouter();

  // **Validation Function**
  const handleBooking = () => {
    const newErrors = {
      yachtType: yachtType === "",
      location: location === "",
      guests: guests === "",
      fromDate: fromDate === null,
      toDate: toDate === null,
    };

    setErrors(newErrors);

    // Check if there are any errors before navigating
    if (!Object.values(newErrors).includes(true)) {
      router.push(`/yachts?yachtType=${yachtType}&location=${location}&guests=${guests}&fromDate=${fromDate?.toISOString()}&toDate=${toDate?.toISOString()}`);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        margin: "auto",
        background: "white",
        borderRadius: "20px",
        padding: "20px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Yacht Type */}
      <DropdownField
        title="Yacht Type"
        label="Select a Yacht Type"
        options={yachtTypes}
        value={yachtType}
        onChange={setYachtType}
        isYatch={false}
      />
      {errors.yachtType && <Typography color="red" fontSize={12}>Please select a yacht type.</Typography>}

      {/* Location */}
      <DropdownField
        title="Location"
        label="Select a Location"
        options={yachtLocations}
        value={location}
        onChange={setLocation}
        isYatch={false}
      />
      {errors.location && <Typography color="red" fontSize={12}>Please select a location.</Typography>}

      {/* Number of Guests */}
      <DropdownField
        title="Number of Guests"
        label="Select Guests"
        options={guestsOptions}
        value={guests}
        onChange={setGuests}
        isYatch={false}
      />
      {errors.guests && <Typography color="red" fontSize={12}>Please select the number of guests.</Typography>}

      {/* From and To Dates */}
      <Box display={"flex"} >
      <Box sx={{ display: "flex", flex:1, flexDirection:"column",  justifyContent: "space-between",  marginBottom: "25px" }}>
        <DateFieldWithPicker
          label="From"
          hint="Departure Date"
          value={fromDate}
          isYatch={false}
          onChange={(newValue) => setFromDate(newValue)}
          minDate={new Date()} // Restrict to future dates
          maxDate={toDate ? new Date(new Date(toDate).setDate(new Date(toDate).getDate() - 1)) : new Date("2030-12-31")}
        />
        {errors.fromDate && <Typography color="red" fontSize={12}>Please select a departure date.</Typography>}
      </Box>
      <Box width={10}></Box>

      <Box sx={{ display: "flex", flex:1,flexDirection:"column",  justifyContent: "space-between", marginBottom: "25px" }}>
        <DateFieldWithPicker
          label="To"
          hint="Return Date"
          value={toDate}
          isYatch={false}
          isDiabled={!fromDate}
          onChange={(newValue) => setToDate(newValue)}
          minDate={fromDate ? new Date(new Date(fromDate).setDate(new Date(fromDate).getDate() + 1)) : new Date()} // Restrict to future dates
        />
        {errors.toDate && <Typography color="red" fontSize={12}>Please select a return date.</Typography>}
      </Box>
      


      </Box>
      
      {/* Book Now Button */}
      <Button
        fullWidth
        onClick={handleBooking}
        variant="contained"
        sx={{
          background: "#001A72",
          color: "white",
          padding: "10px 20px",
          fontSize: "16px",
          textTransform: "none",
          borderRadius: "8px",
          "&:hover": {
            background: "#001055",
          },
        }}
      >
        Book Now
      </Button>
    </Box>
  );
};

export default SearchForm;
