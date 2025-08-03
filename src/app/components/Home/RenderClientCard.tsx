// ClientCard.tsx
"use client";
import { Avatar, Box, Typography } from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
// import themeColor from "@/app/constant/color";

interface Client {
  name: string;
  role: string;
  feedback: string;
  rating: number;
  image: string;
}

interface ClientCardProps {
  client: Client;
  index: number;
  animationKey: number;
  isMobile:boolean
}

const ClientCard: React.FC<ClientCardProps> = ({ client, index,animationKey,isMobile }) => {
  const desktopAnimationVariants = {
    initial: { x: index === 0 ? "100%" : index === 2 ? "-100%" : "0", opacity: 0 },
    animate: {
      x: "0",
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const mobileAnimationVariants = {
    initial: { opacity: 0, scale: 0.8, x: "100%" },
    animate: {
      opacity: 1,
      scale: 1,
      x: "0",
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: "#FFA033" }}>
        {i < rating ? "★" : "☆"}
      </span>
    ));
  };
  const [isChrome, setIsChrome] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setIsChrome(navigator.vendor === "Google Inc.");
    }
  }, []);

  // return isChrome;
// };
  return (
    
    <motion.div
          key={`${animationKey}-${index}`} 
          initial="initial"
           whileInView="animate"
           viewport={{ once: true }} 
          animate="animate"
          variants={isMobile ? mobileAnimationVariants : desktopAnimationVariants}
          style={{
            position: "relative",
            display: "block",
            width: "100%",
            zIndex: index ===1?1000:50
          }}
        >
        <Box
          key={index}
          position="relative"
          sx={{
            display: {
              xs:  "block",
              md: "block",
              justifyItems:index===0?"right":index ===1?"center":"left"
            },
          }}
        >
         <Box display={{md:"block",xs:"none"}}>
         <Image
            src={`/static/images/${index === 0 ? "left" : index === 1 ? "midle" : "right"}.svg`}
            alt="Client Background"
            width={index === 1 ? 450 : 400}
            height={200}
            objectFit="cover"
            loading="lazy"
          />
         </Box>
         <Box  display={{md:"none",xs:"block"}}>
         <Image
            src={`/static/images/midle.svg`}
            alt="Client Background"
            width={400}
            style={{margin:"auto"}}
            height={200}
            loading="lazy"
            objectFit="cover"
            
          />
         </Box>
          <Box
          
            position="absolute"
            width={{md: index ===1?1:0.9,xs:1}}
            top={15}
            textAlign="center"
            // justifySelf={"right"}
            right={ index ===1?5:undefined}
            left={index === 0?isChrome? 90:0: undefined}
            px={{md:index === 1 ? "10%" : "15%",xs:"15%"}}
            //  pr={index ===2?"0px" : "10px"}
            maxHeight={index === 1 ? 400 : 330}
            height={{ md: index === 1 ? "27vw" : "24vw", xs: "80vw" }}
            // maxWidth={600}
            // mx={"0px"}
            
            // sx={{backgroundColor:"blue"}}
          >
            <Avatar
              alt={client.name}
              src={`/static/images/clients/${client.image}`}
              sx={{
                width:{md: index === 1 ? 70 : 60,xs:70},
                height: {md: index === 1 ? 70 : 60,xs:70},
                margin: "auto",
              }}
            />
            <Typography
              fontSize={{ xs: "14px", md: "18px" }}
              fontWeight={700}
              sx={{ color: "#525252" }}
            >
              {client.name}
            </Typography>
            <Typography
              fontSize={{ xs: "10px", md: "12px" }}
              fontWeight={300}
              sx={{ color: "#525252" }}
            >
              {client.role}
            </Typography>
            <Box display="flex" justifyContent="center" my={1}>
              <Image src="/static/images/upposterf.svg" loading="lazy" height={30} width={30} alt="Quote Icon" />
            </Box>
            <Box maxWidth={380} 
            // sx={{backgroundColor:"red"}}
             margin={"auto"}>

            <Typography
              fontSize={{
                xs: "14px",
                md: index === 1 ? "clamp(10px, 1.2vw, 22px)" : "clamp(7px, 0.8vw, 14px)",
                
              }}
              fontWeight={300}
              sx={{ color: "#525252",pl:index ===0?4:undefined ,pr:index ===2?4:undefined }}
            >
              {client.feedback}
            </Typography>
            </Box>
            
            <Box position="absolute" bottom={5} width="70%" display="flex" justifyContent="center">
              {renderStars(client.rating)}
            </Box>
          </Box>
        </Box>
      </motion.div>
  );
};

export default ClientCard;
