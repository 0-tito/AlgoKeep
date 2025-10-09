import { Typography} from "@mui/material";
import Card from "../Card.jsx";
export default function SolutionCard({buttonText}) {
  return (
          <Card buttonText={buttonText}>
            <Typography
              variant={"h6"}
              fontWeight={600}
              sx={{ fontSize: { xs: "1.2rem", sm: "1.6rem", md: "2rem" } }}
            >
              variables
            </Typography>

            <Typography
              variant="body2"
              sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" } }}
            >
              i used a couple of variables to for this algorithem first two sets
              objects, the one for operating with the sliding window, and the
              other for computing the strings that occur more than once in the
              sequence
            </Typography>

            <Typography
              variant={"h6"}
              fontWeight={600}
              sx={{ fontSize: { xs: "1.1rem", sm: "1.4rem", md: "1.8rem" } }}
            >
              {" "}
              idea{" "}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.85rem", md: "0.95rem" } }}
            >
              The idea for the solution is straight forward: first step of to
              create a sliding window of length L then check if the sequence in
              the window ex
            </Typography>
          </Card>
  );
}
