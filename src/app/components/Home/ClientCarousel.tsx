"use client"
import {  Box, Typography } from '@mui/material';
import React, { useState, useEffect } from "react";
import themeColor from '@/app/constant/color';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
import ClientCard from './RenderClientCard';
interface Client {
  name: string;
  role: string;
  feedback: string;
  rating: number;
  image: string;
}
const ClientCarousel: React.FC  = () => {
  const clients: Client[] = [
    {
      name: "Mohamed Sabri",
      role: "Business Executive",
      feedback:
        "My experience with Aqua Voyage was unforgettable! The yacht was stunning and equipped with incredible amenities. The service was exceptional from start to finish. I will definitely return for another trip!",
      rating: 5,
      image: "/mohamed.jpg",
    },
    {
      name: "Aisha Al-Kandi",
      role: "Marketing Specialist",
      feedback:
        "If you're looking for luxury and comfort, Aqua Voyage is the perfect choice. The crew was very professional and took care of every detail to ensure we enjoyed every moment.",
      rating: 5,
      image: "/aisha.png",
    },
    {
      name: "Ali Al-Jassim",
      role: "Event Planner",
      feedback:
        "I organized my wedding aboard a yacht from Aqua Voyage, and the experience was magical! Everything was coordinated perfectly, and the guests were amazed by the luxurious atmosphere.",
      rating: 5,
      image: "/ali.jpg",
    },
    {
      name: "Layla Hassan",
      role: "Travel Blogger",
      feedback:
        "Sailing with Aqua Voyage was an experience of a lifetime. The luxury, the breathtaking views, and the world-class service made it an unforgettable journey. Highly recommended!",
      rating: 5,
      image: "/layla.jpg",
    },
    {
      name: "Omar Khalid",
      role: "Finance Consultant",
      feedback:
        "The level of professionalism and attention to detail at Aqua Voyage is unmatched. From the moment we stepped on board, we were treated like royalty. A truly first-class experience!",
      rating: 5,
      image: "/omar.png",
    },
    {
      name: "Sarah Al-Farsi",
      role: "Luxury Lifestyle Influencer",
      feedback:
        "I have traveled extensively, but the Aqua Voyage experience was something truly special. The yacht was immaculate, the service impeccable, and every moment felt like a dream.",
      rating: 5,
      image: "/sarah.jpeg",
    },
    {
      name: "Nasser Al-Dhaheri",
      role: "Entrepreneur",
      feedback:
        "The best yachting experience I have ever had! From the gourmet dining to the scenic destinations, every aspect of the trip was meticulously planned to perfection.",
      rating: 5,
      image: "/nasser.png",
    },
    {
      name: "Faith Abara",
      role: "Hospitality Manager",
      feedback:
        "Aqua Voyage exceeded all expectations! The hospitality, the elegance, and the sense of adventure made it the perfect escape. A must-try for luxury lovers.",
      rating: 5,
      image: "/faith.jpg",
    },
    {
      name: "Faisal Al-Habsi",
      role: "Real Estate Investor",
      feedback:
        "Every detail was carefully considered, from the exquisite interiors to the personalized service. Aqua Voyage redefines luxury travel on the sea.",
      rating: 5,
      image: "/faisal.jpg",
    },
    {
      name: "Salud Aganad",
      role: "Wedding Coordinator",
      feedback:
        "Hosting an event on an Aqua Voyage yacht was the best decision we made. The ambiance, service, and views created an unparalleled experience for our guests.",
      rating: 5,
      image: "/salud.jpg",
    },
    {
      name: "Khalid Bin Rashid",
      role: "Adventure Enthusiast",
      feedback:
        "Aqua Voyage is not just about luxury, it's about adventure! From deep-sea diving to island hopping, it was the perfect combination of relaxation and excitement.",
      rating: 5,
      image: "/Khalid.jpg",
    },
    {
      name: "Emma Luka",
      role: "Fashion Designer",
      feedback:
        "From the moment we boarded, it was pure indulgence. The personalized service, the stunning decor, and the peaceful ambiance made it an escape like no other.",
      rating: 5,
      image: "/emma.jpg",
    },
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animationKey, setAnimationKey] = useState(0); 
  const [isMobile, setIsMobile] = useState(false);
  // const isMobile = typeof window !== "undefined" && window.innerWidth <= 900;
  // const itemsToShow = isMobile ? 1 : 3;

  const handleNext = () => {
    setCurrentIndex((prevIndex) => {

      console.log("prevIndex",Math.min(prevIndex + itemsToShow, clients.length - itemsToShow));
      if(currentIndex < clients.length - itemsToShow){
        setAnimationKey((prevKey) => prevKey + 1);
      }
      
      return( Math.min(prevIndex + itemsToShow, clients.length - itemsToShow))}
     
    );
    console.log("prevIndex",currentIndex);
   
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>{
    
        if(currentIndex != 0){
          setAnimationKey((prevKey) => prevKey + 1);
        }
      
        
      
      
      return(Math.max(prevIndex - itemsToShow, 0))}
  
  );
    // setAnimationKey((prevKey) => prevKey + 1);
    // console.log("prevIndex",currentIndex);

   
  };
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
    };

    // Initial check
    handleResize();

    // Listen for window resize events
    window.addEventListener("resize", handleResize);

    // Clean up the event listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const itemsToShow = isMobile ? 1 : 3;
  return (
    <Box width={1} height="auto" padding={{ xs: "40px 20px", md: "60px 40px" }}>
      <Box display="flex" alignItems="center" justifyContent="center" mb={10}>
        <ArrowBackIosNewOutlinedIcon
          onClick={handlePrev}
          sx={{
            width: 30,
            height: 30,
            marginRight: "60px",
            color: currentIndex === 0 ? themeColor.greyColor : "#525252",
            cursor: "pointer",
          }}
        />
        <Typography
          sx={{
            fontWeight: 200,
            color: themeColor.black.main,
            typography: { xs: "h6", md: "h3" },
          }}
        >
          Our Happy Clients
        </Typography>
        <ArrowForwardIosOutlinedIcon
          onClick={handleNext}
          sx={{
            width: 30,
            height: 30,
            marginLeft: "60px",
            color:
              currentIndex >= clients.length - itemsToShow
                ? themeColor.greyColor
                : "#525252",
            cursor: "pointer",
          }}
        />
      </Box>

      {/* Mobile View */}
      <Box
        display={{ xs: "flex", md: "none" }}
        justifyContent="center"
        gap={2}
        sx={{ overflow: "hidden" }}
      >
        {clients.map((client, index) =>
          index === currentIndex ?  <ClientCard key={index} client={client} animationKey={animationKey} index={index} isMobile={isMobile} /> : null
        )}
      </Box>

      {/* Desktop View */}
      <Box
        display={{ xs: "none", md: "flex" }}
        justifyContent="center"
        justifyItems={"center"}
        textAlign={"center"}
        // gap={2}
        sx={{ overflow: "visible" }}
      >
        {clients.slice(currentIndex, currentIndex + itemsToShow).map((client, index) =>
          <ClientCard key={index} client={client} animationKey={animationKey} index={index} isMobile={isMobile}/>
        )}
      </Box>

      {/* Pagination Dots */}
      <Box display="flex" justifyContent="center" mt={5}>
        {Array.from({ length: Math.ceil(clients.length / itemsToShow) }).map((_, i) => (
          <Box
            key={i}
            sx={{
              width: i === Math.floor(currentIndex / itemsToShow) ? 12 : 8,
              height: i === Math.floor(currentIndex / itemsToShow) ? 12 : 8,
              backgroundColor:
                i === Math.floor(currentIndex / itemsToShow)
                  ? themeColor.secondary.main
                  : "#cccccc",
              borderRadius: "50%",
              margin: "0 5px",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ClientCarousel;