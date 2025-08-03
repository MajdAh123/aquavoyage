/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect } from "react";
import { ImageList, ImageListItem, Box, Modal, Button } from "@mui/material";
import { motion } from "framer-motion";
import { YachtModel } from "@/models/yacht.model";
// const images = [
//   { id: 1, src: "/static/images/imageyatch.png", alt: "Main Image" },
//   { id: 2, src: "/static/images/imageyatch.png", alt: "Image 1" },
//   { id: 3, src: "/static/images/imageyatch.png", alt: "Image 2" },
//   { id: 4, src: "/static/images/imageyatch.png", alt: "Image 3" },
//   { id: 5, src: "/static/images/boat.png", alt: "Image 4" },
//   { id: 6, src: "/static/images/imageyatch.png", alt: "Image 5" },
//   { id: 7, src: "/static/images/imageyatch.png", alt: "Image 6" },
//   { id: 8, src: "/static/images/imageyatch.png", alt: "Image 7" },
// ];

interface yacht {
    yatch: YachtModel
}

const YachtGallery  :React.FC<yacht > = ({ yatch })  => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [seeAllimages, setSeeAllimages] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleImages, setVisibleImages] = useState([]);

  useEffect(() => {
    setVisibleImages([]); // Clear on mount
    const timeouts: NodeJS.Timeout[] = [];
  
    yatch.images.forEach((image, index) => {
      const timeout = setTimeout(() => {
        setVisibleImages((prev) => [...prev, image]);
      }, index * 300);
      timeouts.push(timeout);
    });
  
    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [yatch.images]);
  useEffect(() => {
    setTimeout(() => {
      setSeeAllimages(true);
    }, 4000);
  }, []);

  const handleImageClick = (index) => {
    setSelectedImage(yatch.images[index]);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % yatch.images.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(yatch.images[nextIndex]);
  };

  const handlePrevious = () => {
    const prevIndex = (currentIndex - 1 + yatch.images.length) % yatch.images.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(yatch.images[prevIndex]);
  };

  const handleClose = () => {
    setSelectedImage(null);
  };
 
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        mt: 5,
      }}
    >
      {/* Main Image with Slide-in Animation */}
      <Box sx={{ flex: 2, mb: { xs: 2, md: 0 } ,height :{md:"500px",xs:"300px"} }}>
        <motion.img
          src={`/static/images/yatchs/${yatch.images[0]}`}
          alt={yatch.images[0]}
          initial={{ x: "-100vw", opacity: 0 }} // Start off-screen to the left
          animate={{ x: 0, opacity: 1 }} // Move into view
          transition={{ type: "spring", stiffness: 50, damping: 20, duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
          
          style={{
            width: "100%",
           height:"100%",
            objectFit: "cover",
            borderRadius: "8px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
          }}
        />
      </Box>

      {/* Image List */}
      <Box sx={{ flex: 1 }}>
        <ImageList cols={2} gap={8}>
          {visibleImages.slice(1, 7).map((image, index) => (
            <ImageListItem
              key={index}
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "8px",
                cursor: "pointer",
              }}
              onClick={() => handleImageClick(index + 1)}
            >
              <motion.img
                src={`/static/images/yatchs/${image}`}
                alt={image.alt}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.3 }}
                whileHover={{ scale: 1.05 }}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              {index === 5 && seeAllimages && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    color: "#fff",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "8px",
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    
                  }}
                  
                >
                  All Images
                </Box>
              )}
            </ImageListItem>
          ))}
        </ImageList>
      </Box>

      {/* Image Viewer Modal */}
      <Modal
        open={!!selectedImage}
        onClose={handleClose}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Box
          sx={{
            position: "relative",
            outline: "none",
            width: "80%",
            height: "90%",
            background: "#fff",
            borderRadius: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={`/static/images/yatchs/${selectedImage}`}
            alt="Selected"
            style={{
              maxWidth: "100%",
              height: "90%",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />
          {/* Previous Button */}
          <Button
            onClick={handlePrevious}
            sx={{
              position: "absolute",
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0, 0, 0, 0.5)",
              color: "#fff",
              borderRadius: "50%",
              padding: "10px",
              minWidth: "40px",
              height: "40px",
            }}
          >
            {"<"}
          </Button>
          {/* Next Button */}
          <Button
            onClick={handleNext}
            sx={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0, 0, 0, 0.5)",
              color: "#fff",
              borderRadius: "50%",
              padding: "10px",
              minWidth: "40px",
              height: "40px",
            }}
          >
            {">"}
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default YachtGallery;
