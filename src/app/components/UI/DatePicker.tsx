import React from "react";
import { Box, TextField, Typography } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface DateFieldWithPickerProps {
  label: string;
  hint: string;
  value: Date | null;
  onChange: (newValue: Date | null) => void;
  minDate?: Date; // Optional minDate prop
  maxDate?: Date; // Optional maxDate prop
  isDiabled ?: boolean;
  isYatch :boolean;
}

const DateFieldWithPicker: React.FC<DateFieldWithPickerProps> = ({
  label,
  hint,
  value,
  onChange,
  minDate,
  maxDate,
  isDiabled,
  isYatch,
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box flex={1}>
       {!isYatch && ( <Typography fontFamily={"Unna"} color="black" sx={{ marginBottom: "10px" }}>
          {label}
        </Typography>)}
        <DatePicker
        disabled={isDiabled}
          label={ isYatch ?label: hint}
          value={value}
          onChange={onChange}
          minDate={minDate}
          maxDate={maxDate}
          slots={{
            textField: TextField, // Use the TextField for input customization
          }}
          slotProps={{
            textField: {
              variant: "filled",
              InputLabelProps: {
                sx: {
                  fontSize:isYatch?"15px": "10px",
                  color:isYatch?"#000": "gray",
                  mt: 0.5,
                  mx: 5,
                },
              },
              sx: {
                "& .MuiFilledInput-root": {
                  borderRadius:isYatch?"25px": "12px",
                  overflow: "hidden",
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
              },
              InputProps: {
                disableUnderline: true,
              },
            },
          }}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default DateFieldWithPicker;
