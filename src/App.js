import Box from "@mui/material/Box";
import { Grid,} from "@mui/material";
import Typography from "@mui/material/Typography";
import SolutionCard from "./components/SolutionCard";
import ProblemCard from "./components/ProblemCard";
import AppBarLogo from "./components/AppBarLogo";

// appBar inports 
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';

let dnaSequence = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTT";

function findRepeatedDnaSequence() {
  let seen = new Set();
  let output = new Set();
  for (let r = 0; r <= dnaSequence.length - 10; r++) {
    const result = dnaSequence.slice(r, r + 10);

    if (seen.has(result)) {
      output.add(result);
    } else {
      seen.add(result);
    }
  }
  console.log(output);
  return [...output];
}

function App() {
  return (
    <div className="App">
    <Box sx={{ flexGrow: 1 , marginBottom:"15px"} }>
      {/* <FormGroup>
        <FormControlLabel
          control={
            <Switch
              // checked={auth}
              // onChange={handleChange}
            />
          }
          label={'Login'}
        />
      </FormGroup> */}
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
           <AppBarLogo />

            <div>
              <IconButton
                size="large"
                // onClick={handleMenu}
                color="inherit"
              >
                <AccountCircle />
              </IconButton>
              <Menu
                id="menu-appbar"
                // anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                // open={Boolean(anchorEl)}
                // onClose={handleClose}
              >
                <MenuItem>Profile</MenuItem>
                <MenuItem >My account</MenuItem>
              </Menu>
            </div>
    
        </Toolbar>
      </AppBar>
    </Box>
    <Typography variant={"h4"} color="grey">Recent solutions</Typography>
      <Grid container spacing={"10px"} minWidth={"25%"} maxWidth={"75%"}>
        {/* Left column: SummaryList */}
       <SolutionCard />
       <ProblemCard />
      </Grid>
    </div>
  );
}

export default App;
