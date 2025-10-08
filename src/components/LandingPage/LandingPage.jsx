import { Grid} from "@mui/material";
import Typography from "@mui/material/Typography";
import SolutionCard from "./SolutionCard.jsx";
import ProblemCard from "./ProblemCard.jsx";
import Header from "../Header";
export default function LandingPage(){
    return <> 
         <Header />
    <Typography variant={"h4"} color="grey">Recent solutions</Typography>
      <Grid container spacing={"10px"} minWidth={"25%"} maxWidth={"75%"}>
        {/* Left column: SummaryList */}
       <SolutionCard  buttonText={"full solution"}/>
       <ProblemCard  buttonText={"access problem in leetCode"}/>
      </Grid>

    </>
}