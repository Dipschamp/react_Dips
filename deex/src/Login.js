import React from "react";
import shape from "./assets/Shape.png";  
import {

  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  InputLabel
} from "@mui/material";

function LoginPage() {
  return (
        <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#4d7cff",
        backgroundImage: `url(${shape})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Card sx={{ width: 460, borderRadius: 3, boxShadow: 6 }}>
        <CardContent sx={{ textAlign: "center",paddingTop:7}}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            DeetsX
          </Typography>
          <Typography variant="body1"mt={0} mb={3} fontWeight="bold" fontSize={"1.3rem"}>
            Welcome to login
          </Typography>

          <Box
            component="form"
            
            sx={{
              display: "flex",
              width: "90%",
                margin: "0 auto",   
              flexDirection: "column",
              gap: 1,
          
            }}
          >
            <InputLabel htmlFor="username"  variant="body2" sx={{minWidth: 80, textAlign: "left", fontSize:"0.95rem"}}>Username</InputLabel>
            <TextField size="small" type="email" fullWidth />
            <InputLabel htmlFor="Password"  variant="body2" sx={{  minWidth: 80, textAlign: "left" ,fontSize:"0.95rem" }}>Password</InputLabel>
            <TextField  size="small"  type="password" fullWidth />

            <Button variant="contained" fullWidth sx={{ borderRadius: 2, mt:4 ,mb: 1 , textTransform: "none" }}>
              Log in
            </Button>
            <Button variant="contained"  fullWidth sx={{ borderRadius: 2 ,mb: 1, textTransform: "none" }}>
              Log in via Gmail
            </Button>
            <Button variant="contained" fullWidth sx={{ borderRadius: 2,mb: 1 , textTransform: "none" }}>
              I forgot my password
            </Button>
          </Box>

          <Typography variant="caption" color="text.secondary"sx={{ display: "block", mt: 3 }}  >    
            DeetsX, © All rights reserved
          </Typography>
        </CardContent>
      </Card>
    </Box>    
  );
}export default LoginPage;

