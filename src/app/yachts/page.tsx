"use client"
import React, { ReactNode, useState, useEffect, Suspense } from "react";
import Layout from '../components/Layout/layout'
import { Box, Button, Divider, Grid, MenuItem, Slider, TextField, Typography } from '@mui/material'
import MapWidget from '../components/Contact/map'
import DateFieldWithPicker from '../components/UI/DatePicker';
import DropdownField from '../components/UI/DropDownItem';
import themeColor from "../constant/color";
import YatchCard from "../components/Yatchs/YatchCard";
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { YachtModel } from "@/models/yacht.model";
import { yachts as yachtData } from "@/data/yachts";
import { useSearchParams } from "next/navigation";

// import { useEffect, } from "react";
// import BoatCardSection from "../components/Home/BoatCardSection";
interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
}
const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2, // Trigger when 20% of the section is visible
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay,
      },
    },
  };

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={sectionVariants}>
      {children}
    </motion.div>
  );
};
const YachtsContent = () => {
  // const [yachts, setYachts] = useState<YachtModel[]>([]);
  useEffect(() => {
    setFilteredYachts(yachtData);
  }, []);
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };
  const searchParams = useSearchParams();

  const yachtTypeParams = searchParams.get("yachtType") ?? "";
  const locationParams = searchParams.get("location") ?? "";
  const guestsParams = searchParams.get("guests") ?? "";
  const fromDateParams = searchParams.get("fromDate") ? new Date(searchParams.get("fromDate") as string) : null;
  const toDateParams = searchParams.get("toDate") ? new Date(searchParams.get("toDate") as string) : null;

  const [filteredYachts, setFilteredYachts] = useState < YachtModel[] > (yachtData);
  const [yachtType, setYachtType] = useState < string | number > (yachtTypeParams);
  const [location, setLocation] = useState < string | number > (locationParams);
  const [guests, setGuests] = useState < string | number > (guestsParams);
  const [fromDate, setFromDate] = useState < Date | null > (fromDateParams);
  const [toDate, setToDate] = useState < Date | null > (toDateParams);
  const [filterVisible, setFilterVisible] = useState(false);

  // const slug = searchParams.get("slug");
  const yachtTypes = [
    "Luxury Yacht", "Sport Yacht", "Motor Yacht", "Catamaran",
    "Superyacht", "Classic Yacht", "Sailing Yacht", "Expedition Yacht", "Mega Yacht"
  ];
  const yachtLocation = ["Dubai Marina", "Creek Harbour", "Palm Jumeirah", "Dubai Harbour"];
  const guestsOptions = [5, 10, 15, 20, 25, 30];
  const [selectedOption, setSelectedOption] = useState < string > ("Recommended");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    setSelectedOption(event.target.value);
    if(event.target.value ==="Price: Low to High" ){
      filteredYachts.sort((a, b) => a.price_per_day - b.price_per_day);
    }
    if(event.target.value === "Price: High to Low"){
      filteredYachts.sort((a, b) => b.price_per_day - a.price_per_day);
    }
    if(event.target.value === "Recommended"){
      filteredYachts.sort((a, b) => b.rate - a.rate);
    }
    if(event.target.value === "Latest Added"){
      filteredYachts.sort((a, b) => a.id - b.id);
    }
  };

  const sortOptions = ["Recommended",
    "Price: Low to High",
    "Price: High to Low",
    "Latest Added"
    ];


  // const [priceRange, setPriceRange] = useState < number[] > ([1000, 300000]);
  const [selectedRating, setSelectedRating] = useState < string | null > (null);
  const [selectedLength, setSelectedLength] = useState < string | null > (null);
  const [selectedGuests, setSelectedGuests] = useState < string | null > (null);
  useEffect(() => {
    onSearch();
  }, []);
  const onSearch = () => {
    // const filteredByType = yachtTypeParams ? yachtData.filter((yacht) => yacht.type_yacht.includes(yachtTypeParams)) : yachtData;
    // const filteredByLocation = locationParams ? yachtData.filter((yacht) => yacht.attractions_yacht.includes(locationParams.toLowerCase())) : yachtData;
    // const filteredByGuests = guestsParams ? yachtData.filter((yacht) => yacht.max_guests >= parseInt(guestsParams as string, 10)) : yachtData;

    // // Merge results but keep only unique yachts
    // const combinedFilteredYachts = Array.from(new Set([...filteredByType, ...filteredByLocation, ...filteredByGuests]));
    let filtered = yachtData;

    if (yachtType) {
      filtered = filtered.filter((yacht) => yacht.type_yacht.includes(yachtType as string));
    }

    if (location) {
      filtered = filtered.filter((yacht) => yacht.attractions_yacht.includes(location as string));
    }

    if (guests) {
      filtered = filtered.filter((yacht) => yacht.max_guests >= parseInt(guests as string, 10));
    }
    setFilteredYachts(filtered);
  };

  const getMinLength = (selectedLength: string | null): number | null => {
    if (!selectedLength) return null; // Return null if no selection
    const match = selectedLength.match(/\d+/); // Get the first number
    return match ? parseInt(match[0], 10) : null;
  };
  const getMinGuests = (selectedGuests: string | null): number | null => {
    if (!selectedGuests) return null; // Return null if no selection
    const match = selectedGuests.match(/\d+/); // Extract first number
    return match ? parseInt(match[0], 10) : null;
  };
  const getMaxGuests = (selectedGuests: string | null): number | null => {
    if (!selectedGuests) return null; // Return null if no selection
    const match = selectedGuests.match(/\d+/g); // Extract all numbers
    return match && match.length > 1 ? parseInt(match[1], 10) : parseInt(match[0], 10);
  };
  

  const onApplyFilter = () => {
    // const filteredByType = yachtTypeParams ? yachtData.filter((yacht) => yacht.type_yacht.includes(yachtTypeParams)) : yachtData;
    // const filteredByLocation = locationParams ? yachtData.filter((yacht) => yacht.attractions_yacht.includes(locationParams.toLowerCase())) : yachtData;
    // const filteredByGuests = guestsParams ? yachtData.filter((yacht) => yacht.max_guests >= parseInt(guestsParams as string, 10)) : yachtData;

    // // Merge results but keep only unique yachts
    // const combinedFilteredYachts = Array.from(new Set([...filteredByType, ...filteredByLocation, ...filteredByGuests]));
   
    let filtered = yachtData;

    if (yachtType) {
      filtered = filtered.filter((yacht) => yacht.type_yacht.includes(yachtType as string));
    }

    if (location) {
      filtered = filtered.filter((yacht) => yacht.attractions_yacht.includes(location as string));
    }

    if (guests) {
      filtered = filtered.filter((yacht) => yacht.max_guests >= parseInt(guests as string, 10));
      filtered = filtered.filter((yacht) => yacht.max_guests >= parseInt(guests as string, 10));
    }
    if (selectedRating) {
      const ratingNumber = parseFloat(selectedRating.match(/[\d\.]+/)?.[0] || "0");



      filtered = filtered.filter((yacht) => yacht.rate >= ratingNumber);
    }

    if (selectedLength) {
      const minLength = getMinLength(selectedLength);
      filtered = filtered.filter((yacht) => yacht.size >= minLength);
    }

    if (selectedGuests) {
      const minGuests = getMinGuests(selectedGuests);
      filtered = filtered.filter((yacht) => yacht.max_guests >= minGuests);
      if(minGuests != 12){
        const maxGuests = getMaxGuests(selectedGuests);
        filtered = filtered.filter((yacht) => yacht.max_guests <= maxGuests);
      }
      

    }
    // if(priceRange[0]){
    //   filtered = filtered.filter((yacht) => yacht.price_per_day >= priceRange[0]);
    // }
    // if(priceRange[1]){
    //   filtered = filtered.filter((yacht) => yacht.price_per_day <= priceRange[1]);
    // }
    
    setFilteredYachts(filtered);
  };
  // const handlePriceChange = (event: Event, newValue: number | number[]) => {
  //   setPriceRange(newValue as number[]);
  // };

  const renderFilterButtons = (
    options: string[],
    selectedValue: string | null,
    setSelectedValue: (value: string) => void
  ) => {
    return options.map((option) => (

      <Button
        key={option}
        // variant={selectedValue === option ? "contained" : "outlined"}
        onClick={() => setSelectedValue(option)}
        sx={{
          textTransform: "none",
          borderRadius: "8px",
          padding: "8px 20px",
          margin: "5px",
          fontSize: "14px",
          border: "1px solid #AAC2FF",
          backgroundColor: selectedValue === option ? themeColor.primary.main : "#fff",
          color: selectedValue === option ? "#fff" : "#000",
          borderColor: selectedValue === option ? themeColor.primary.main : "#AAC2FF",
          "&:hover": {
            backgroundColor: selectedValue === option ? "#303f9f" : "#f0f0f0",
          },
        }}
      >
        {option}
      </Button>
    ));
  };
  return (
    <Layout >

      <Box sx={{ background: themeColor.white.main }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>

          <Grid sx={{ boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)", }}>
            <MapWidget hi={"300px"} yatchs={filteredYachts}/>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px",
                backgroundColor: "#F5F7FF", // Light background color
                borderRadius: "30px",

              }}
            >
              <Grid
                container
                spacing={2}
                justifyContent="center"
                alignItems="center"
                sx={{
                  width: "100%",
                  //   maxWidth: "1000px",
                }}
              >
                {/* Yacht Type */}
                <Grid item xs={12} sm={6} md={2}>
                  <DropdownField
                    title="Yacht Type"
                    label="Select"
                    options={yachtTypes}
                    value={yachtType}
                    onChange={setYachtType}
                    isYatch={true}
                  />
                </Grid>

                {/* Location */}
                <Grid item xs={12} sm={6} md={2}>
                  <DropdownField
                    title="Location"
                    label="Select"
                    options={yachtLocation}
                    value={location}
                    onChange={setLocation}
                    isYatch={true}
                  />
                </Grid>

                {/* Guests */}
                <Grid item xs={12} sm={6} md={2}>
                  <DropdownField
                    title="Guests"
                    label="Select"
                    options={guestsOptions}
                    value={guests}
                    onChange={setGuests}
                    isYatch={true}
                  />
                </Grid>

                {/* From Date */}
                <Grid item xs={12} sm={6} md={2}>
                  <DateFieldWithPicker
                    label="Check-in"
                    hint="Select Date"
                    value={fromDate}
                    isYatch={true}

                    onChange={(newValue) => setFromDate(newValue)}
                    minDate={new Date()}
                    maxDate={toDate ? new Date(new Date(toDate).setDate(new Date(toDate).getDate() - 1)) : new Date("2030-12-31")}
                  />
                </Grid>

                {/* To Date */}
                <Grid item xs={12} sm={6} md={2}>
                  <DateFieldWithPicker
                    label="Check-out"
                    hint="Select Date"
                    value={toDate}
                    isYatch={true}
                    isDiabled={!fromDate}
                    onChange={(newValue) => setToDate(newValue)}
                    minDate={fromDate ? new Date(fromDate.getTime() + 24 * 60 * 60 * 1000) : new Date()} // Ensure "To" is after "From"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <Button onClick={onSearch} sx={{ backgroundColor: themeColor.primary.light, width: 1, color: "#fff", height: 50, borderRadius: 20 }}>search</Button>
                </Grid>

              </Grid>
            </Box>
          </Grid>
        </motion.div>
        <AnimatedSection>
          <motion.div variants={fadeIn}>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "space-between", md: "flex-end" },
                alignItems: "center",
                padding: "20px",
                mt: 2,
                width: 0.95
              }}
            >

              <Box
                display={{ xs: "block", md: "none" }}
                onClick={() => setFilterVisible(!filterVisible)}
                sx={{ cursor: "pointer" }}
              > {filterVisible ? <FilterAltOffIcon style={{ color: themeColor.primary.main, fontSize: 40 }} /> : <FilterAltIcon style={{ color: themeColor.primary.main, fontSize: 40 }} />} </Box>

              <TextField
                select
                value={selectedOption}
                onChange={handleChange}
                variant="outlined"
                sx={{
                  minWidth: 200,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "5px", // Rounded edges
                    padding: "0px", // Adjust padding for compact size
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "gry", // Light blue border
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#A5B4FC", // Slightly darker on hover
                  },
                  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: themeColor.secondary.dark, // Highlight on focus
                  },
                }}
              >
                {sortOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>

            </Box>
          </motion.div>
        </AnimatedSection>
        <Grid container mt={5}  >

          <Grid md={4} xs={12} display={{ md: "block", xs: filterVisible ? "block" : "none" }} justifyContent={"center"} justifyItems={"center"}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
              style={{
                width: "100%",
                maxWidth: "400px",
              }}
            >

              <Box
                sx={{
                  width: "100%",
                  maxWidth: "400px",
                  padding: "40px",
                  backgroundColor: "#fff",
                  borderRadius: "16px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
                }}
              >
                {/* Price Range */}
                {/* <Typography variant="h6" color="#000" sx={{ fontWeight: 500, marginBottom: "10px" }}>
                  Price Range <span style={{ fontSize: 10 }}>per day</span>
                </Typography> */}
                {/* <Box sx={{ marginBottom: "20px" }}>
                  <Typography sx={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: themeColor.primary.main, fontWeight: "bold" }}>{priceRange[0].toLocaleString()}<span style={{fontSize:10}}>AED</span></span>
                    <span style={{ color: themeColor.primary.main, fontWeight: "bold" }}>{priceRange[1].toLocaleString()}<span style={{fontSize:10}}>AED</span></span>
                  </Typography>
                  <Slider
                    value={priceRange}
                    onChange={handlePriceChange}
                    min={1000}
                    max={300000}
                    step={1000}
                    sx={{
                      "& .MuiSlider-thumb": {
                        backgroundColor: themeColor.primary.main,
                      },
                      "& .MuiSlider-track": {
                        backgroundColor: themeColor.primary.light,
                      },
                    }}
                  />
                </Box>
                <Divider sx={{ mt: "12px", mb: "10px", background: "gray", opacity: 0.2 }} />
                Rating */}
                <Typography variant="h6" color="#000" sx={{ fontWeight: 500, marginBottom: "10px" }}>
                  Rating
                </Typography>
                <Grid container>
                  {renderFilterButtons(
                    ["5.0 Stars", "4.5+ Stars", "4.0+ Stars", "3.5+ Stars"],
                    selectedRating,
                    setSelectedRating
                  )}
                </Grid>
                <Divider sx={{ mt: "12px", mb: "10px", background: "gray", opacity: 0.2 }} />
                {/* Yacht Length */}
                <Typography variant="h6" color="#000" sx={{ fontWeight: 500, margin: "20px 0 10px" }}>
                  Yacht Length
                </Typography>
                <Grid container>
                  {renderFilterButtons(
                    ["40-60 ft", "60-80 ft", "80-100 ft", "100+ ft"],
                    selectedLength,
                    setSelectedLength
                  )}
                </Grid>
                <Divider sx={{ mt: "12px", mb: "10px", background: "gray", opacity: 0.2 }} />
                {/* Number of Guests */}
                <Typography variant="h6" color="#000" sx={{ fontWeight: 500, margin: "20px 0 10px" }}>
                  Number of Guests
                </Typography>
                <Grid container>
                  {renderFilterButtons(
                    ["4-6", "6-8", "8-10", "10-12", "12+"],
                    selectedGuests,
                    setSelectedGuests
                  )}
                </Grid>

                {/* Apply Filter Button */}
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    marginTop: "20px",
                    backgroundColor: themeColor.primary.main,
                    textTransform: "none",
                    borderRadius: "20px",
                    fontWeight: 500,
                    fontFamily: "unna",
                    fontSize: "16px",
                    "&:hover": {
                      backgroundColor: "#303f9f",
                    },
                  }}
                  onClick={onApplyFilter}
                >
                  Apply Filter
                </Button>
              </Box>
            </motion.div>

          </Grid>
          <Grid item md={8} xs={12}>
            {filteredYachts.length === 0 ? (
              <Box sx={{ color: "#000", textAlign: "center" }}>No data found!</Box>
            ) : (
              filteredYachts.map((e) => <YatchCard key={e.id} yatch={e} />)
            )}
          </Grid>

        </Grid>
        <Box height={50}></Box>

      </Box></Layout>
  )
}


const Yachts = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <YachtsContent />
    </Suspense>
  );
};

export default Yachts;