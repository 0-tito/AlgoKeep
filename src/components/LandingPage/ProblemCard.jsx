import Card from "../Card.jsx"
import { Typography } from "@mui/material";
export default function ProblemCard({buttonText}){
    return <Card buttonText={buttonText}>
       <Typography variant="h3" color="primary" sx={{
        fontSize:{xs:"0.7rem", sm: "1.6rem", md: "2rem"}
       }}> Problem Suumary </Typography>

    </Card>
}