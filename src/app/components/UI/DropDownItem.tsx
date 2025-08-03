import React from "react";
import { Box, TextField, MenuItem, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface DropdownFieldProps {
  title: string; // The title above the dropdown
  label: string; // The placeholder/label for the dropdown
  options: string[] | number[]; // List of options
  value: string | number; // Current selected value
  onChange: (value: string | number) => void; // Callback to handle value change
  isYatch:boolean;
}

const DropdownField: React.FC<DropdownFieldProps> = ({
  title,
  label,
  options,
  value,
  onChange,
  isYatch,
}) => {
  const handleSelectChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    onChange(event.target.value);
  };

  return (
    <Box sx={{ marginBottom: isYatch?"0px":"20px" }}>
      {!isYatch && (<Typography fontFamily={"Unna"} color="black" sx={{ marginBottom: "10px" }}>
        {title}
      </Typography>)}
      
      <TextField
        select
        fullWidth
        label={isYatch?title: label}
        variant="filled"
        value={value}
        onChange={handleSelectChange}
        SelectProps={{
          IconComponent: ExpandMoreIcon, // Custom dropdown icon
        }}
        InputLabelProps={{
          sx: {
            
            fontSize:isYatch?"15px": "10px", // Change the label font size
            color:isYatch?"#000": "gray",
          },
        }}
        sx={{
          "& .MuiFilledInput-root": {
            borderRadius:isYatch?"25px": "12px", // Add border-radius
            overflow: "hidden", // Prevent any overflow from rounded corners
            backgroundColor:isYatch?"#d1ddff": "#f9f9f9",
          },
          "& .MuiFilledInput-root::before": {
            borderBottom: "none",
          },
          "& .MuiFilledInput-root::after": {
            borderBottom: "none",
          },
          "& .MuiFilledInput-root:hover": {
            backgroundColor: "#f0f0f0",
          },
        }}
        InputProps={{
          disableUnderline: true,
        }}
      >
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
};

export default DropdownField;
