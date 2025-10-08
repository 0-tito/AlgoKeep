// appBar inports 
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from "@mui/material/Box";
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
// import Switch from '@mui/material/Switch';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import FormGroup from '@mui/material/FormGroup';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import AppBarLogo from './LandingPage/AppBarLogo';

export default function Header(){
    return  <Box sx={{ flexGrow: 1 , marginBottom:"15px"} }>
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
}