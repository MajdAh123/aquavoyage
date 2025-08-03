// pages/itineraries.js
import themeColor from '@/app/constant/color';
import { Box, Grid, Typography, Card, CardContent } from '@mui/material';

export default function SampleItineraries() {
  return (
    <Box sx={{ padding: '80px 20px' ,backgroundColor:"#fff" }}>
      <Grid container spacing={4} alignItems="center">
        {/* Left Section: Image */}
        <Grid item display={"flex"} xs={12} md={6} pr={2} margin={{sx:"auto"}} justifyItems={"flex-end"} justifyContent={"flex-end"}>
          <Box
            component="img"
            src="/static/images/sample.png" // Replace with your image path
            alt="Man steering yacht"
            maxWidth={500}
            // justifySelf={"center"}
            margin={{xs:"auto",md:"0px"}}
            sx={{
              width: '100%',
              borderRadius: 2,
              objectFit: 'cover',
            }}
          />
        </Grid>

        {/* Right Section: Text and Cards */}
        <Grid item xs={12} md={6} justifyContent={"center"} justifyItems={"center"} >
          {/* Heading Section */}
          <Box maxWidth={500}>



         
          <Typography
            // variant="subtitle2"
            sx={{ color: themeColor.secondary.main, fontFamily:"unna", letterSpacing: 1, textTransform: 'uppercase', mb: 2 }}
          >
            Sample Itineraries
          </Typography>
          <Typography
            variant="h3"
            
            sx={{ color: '#020713', mb: 4 }}
          >
            Get inspired with Our Curated Itineraries for Each Destination.
          </Typography>
          <Typography
          fontSize={14.5}
            sx={{ color: '#9499A6', mb: 5  }}
          >
            Whether you’re dreaming of a tropical escape or a luxurious Mediterranean cruise, 
            we have the perfect itinerary for you. Explore each of our designed trips to find 
            inspiration for your next yacht adventure.
          </Typography>

          {/* Itinerary Cards */}
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Card
                sx={{
                  backgroundColor: themeColor.primary.light,
                  borderRadius: 2,
                  boxShadow: 'none',
                  padding: 2,
                  height: '100%',
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{  mb: 1, color: '#fff' }}
                  >
                    7-Day Bahamas Getaway
                  </Typography>
                  <Typography fontSize={13} sx={{ color: '#F5F5F5' }}>
                    Set sail on an unforgettable journey through the stunning islands of the Bahamas. 
                    Enjoy crystal-clear waters, white sandy beaches, and marine life. From snorkeling 
                    in colorful reefs to exploring secluded cays, this trip promises relaxation and adventure.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Card
                sx={{
                  backgroundColor: themeColor.secondary.main,
                  borderRadius: 2,
                  boxShadow: 'none',
                  padding: 2,
                  height: '100%',
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{ mb: 1, color: '#FFFFFF' }}
                  >
                    Mediterranean Cruise
                  </Typography>
                  <Typography fontSize={13} sx={{ color: '#F5F5F5' }}>
                    Embark on a luxurious Mediterranean cruise, where culture, history, and breathtaking 
                    landscapes meet. Experience the charm of coastal towns, indulge in exquisite cuisines, 
                    and dock at some of the most picturesque harbors in the world.
                  </Typography>
                </CardContent>
              </Card>
              
            </Grid>
          
          </Grid>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
