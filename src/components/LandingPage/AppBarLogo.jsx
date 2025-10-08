import { Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function AppBarLogo(){
   const theme = useTheme(); 
 return  <Typography
  variant="h6"
  component="div"
  sx={{
    flexGrow: 1,
    fontWeight: 600,
    letterSpacing: {xs:0.5,sm:1,md:1.2},
    fontSize: { xs:"1.1rem", sm: "1.25rem", md: "1.5rem"},
    color:theme.palette.primary.main,
    textShadow: "0 0 6px rgba(255,255,255,0.3)",
    fontFamily: "'Montserrat', sans-serif",
  }}
>
  Algo Keep
</Typography>
}
