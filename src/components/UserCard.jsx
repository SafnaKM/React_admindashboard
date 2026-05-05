import React from "react";
import { Card, CardContent, Typography, Avatar, Box } from "@mui/material";

const UserCard = ({ user }) => {
  return (
    <Card sx={{ borderRadius: 3, p: 2,bgcolor:"rgb(44, 19, 40)",color:"#dae2f5"}}>

      <Box display="flex" alignItems="center" gap={2}>
        <Avatar sx={{ bgcolor: "#0c121f", color:"#fff"}}>
          {user.firstName?.[0]}
        </Avatar>

        <Typography variant="h6">
          {user.firstName} {user.lastName}
        </Typography>
      </Box>

      <CardContent>
        <Typography>Email: {user.email}</Typography>
        <Typography>Phone: {user.phone}</Typography>
        <Typography>Age: {user.age}</Typography>
        <Typography>Company: {user.company?.name}</Typography>
      </CardContent>

    </Card>
  );
};

export default UserCard;