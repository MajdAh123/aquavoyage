import themeColor from "@/app/constant/color";
import { Box, Typography } from "@mui/material";
interface StepComponentProps {
    number: string;
    title: string;
    desc: string;
  }
  
 function StepComponent({ number, title, desc }: StepComponentProps) {
    return (
      <Box width={290}  pt={"60px"} textAlign={"center"} justifyContent={"center"} justifyItems={"center"}>
      <Box width={50} margin={"auto"} height={50}  justifySelf={"center"}  sx={{backgroundColor:themeColor.secondary.main,borderRadius:2,textAlign:"center",alignContent:"center",fontFamily:"unna"}} >{number}</Box>
      <Typography fontSize={22}  textAlign={"center"} mt={2} color='#000'>{title}</Typography>
      <Typography fontSize={15} mt={1} color='#9499A6'>{desc}</Typography>
    </Box>
    )
  }
  export default StepComponent