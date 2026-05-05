import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/usersApi";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";


import {
  Container,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Box,
  Pagination,
  CircularProgress,
  Dialog,
  IconButton,
  Chip,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["users", { search, page }],
    queryFn: fetchUsers,
  });

  const totalPages = data ? Math.ceil(data.total / 10) : 1;
    if (isLoading) {
    return (
      <Box
              sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "70vh",
        flexDirection: "column",
        gap: 2,
      }}

      >
        <CircularProgress />
        <Typography  sx={{
          fontSize: "16px",
          fontWeight: 500,
          color: "#64748b",
        }}>
        Loading users...
      </Typography>
      </Box>
    );
  }

  if (isError) {
    return <Typography color="error">Error loading data</Typography>;
  }



  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>

      {/* HEADER */}
      <Paper
        elevation={3}
        sx={{
          p: 2,
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderRadius: 3,
          background: "linear-gradient(90deg,#0f172a,#1e293b)",
          color: "#b89b9b",
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Admin Dashboard
        </Typography>

        <Box sx={{ width: "40%" }}>
          <SearchBar
            onSearch={(val) => {
              setSearch(val);
              setPage(1);
            }}
          />
        </Box>

        <Chip label="ADMIN" color="success" />
      </Paper>

      {/* LOADING */}
      {isLoading && (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      )}

      {/* ERROR */}
      {isError && (
        <Typography color="error">
          Failed to load users
        </Typography>
      )}

      {/* TABLE */}
      {data && (
        <Paper elevation={3} sx={{ borderRadius: 3, overflow: "hidden" }}>

          <Table>
            <TableHead>
              <TableRow sx={{ background: "#a2bcd6" }}>
                <TableCell><b>ID</b></TableCell>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Company</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data.users.map((user) => (
                <TableRow
                  key={user.id}
                  hover
                  onClick={() => setSelectedUser(user)}
                  sx={{
                    cursor: "pointer",
                    transition: "0.2s",
                    "&:hover": {
                      background: "#999269",
                    },
                  }}
                >
                  <TableCell sx={{ fontWeight: "bold", color: "#2b53aa" }}>
                    #{user.id}
                  </TableCell>

                  <TableCell>
                    {user.firstName} {user.lastName}
                  </TableCell>

                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.company?.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}

      {/* PAGINATION */}
      {data && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, val) => setPage(val)}
            color="primary"
          />
        </Box>
      )}

      {/* MODAL */}
      <Dialog
        open={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        fullWidth
        maxWidth="sm"
      >
        <Box p={2}>

          <Box display="flex" justifyContent="flex-end">
            <IconButton onClick={() => setSelectedUser(null)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {selectedUser && <UserCard user={selectedUser} />}

        </Box>
      </Dialog>

    </Container>
  );
};

export default Dashboard;