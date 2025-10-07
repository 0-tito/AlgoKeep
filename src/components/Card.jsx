import { Grid, Paper, Typography, Box, Button } from "@mui/material";

export default function SolutionCard({children}) {
  return (
<Grid size={{ sm: 12, md: 6 }}  width={"80%"}>
          <Paper
            elevation={3}
            sx={{
              backdropFilter: "blur(12px)",
              background: "rgba(255, 255, 255, 0.15)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
              borderRadius: "20px",
              p: { xs: 2, md: 4 },

              display: "flex",
              flexDirection: "column",
              gap:1,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 12px 40px 0 rgba(31, 38, 135, 0.45)",
              },
            }}
          > 
           {children}
            <Button
              variant="contained"
              
              sx={{
                alignSelf: "flex-start",
                mt: 1,
                borderRadius: "12px",
                textTransform: "none",
                fontSize: { xs: "0.7rem", sm: "0.8rem", md: "0.9rem" },
                px: 3,
                py: 1,
                background:
                  "linear-gradient(135deg, rgba(63,81,181,0.9), rgba(92,107,192,0.9))",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, rgba(92,107,192,1), rgba(63,81,181,1))",
                },
              }}
            >
              Full Solution
            </Button>
          </Paper>
        </Grid>
  );
}