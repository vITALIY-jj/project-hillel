import { Alert, Avatar, Box, Button, Card, CardContent, Chip, CircularProgress, Paper, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchUsers } from "../redux/asyncActions/fetchUsers";
import { selectUsers, selectUsersError, selectUsersStatus, type User } from "../redux/slices/appSlice";

export default function UserDirectory() {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const status = useAppSelector(selectUsersStatus);
  const error = useAppSelector(selectUsersError);

  return (
    <Paper component="section" variant="outlined" className="directory" aria-labelledby="directory-title" aria-live="polite">
      <Box className="section-heading" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box>
          <Typography className="eyebrow" component="p">TEAM</Typography>
          <Typography id="directory-title" variant="h2" component="h2">Team members</Typography>
        </Box>
        {status === "succeeded" && <Chip label={`${users.length} members`} color="primary" size="small" />}
      </Box>

      {status === "loading" && (
        <Box className="request-message" sx={{ display: "flex", gap: 1.5, alignItems: "center", justifyContent: "center" }}>
          <CircularProgress size={20} aria-label="Loading team members" />
          <Typography color="text.secondary">Loading team members...</Typography>
        </Box>
      )}
      {status === "failed" && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => void dispatch(fetchUsers())}>Try again</Button>}>
          Could not load team members. {error}
        </Alert>
      )}
      {status === "succeeded" && (
        <Box className="user-list" sx={{ display: "grid", gap: 1 }}>
          {users.map((user) => <UserCard key={user.id} user={user} />)}
        </Box>
      )}
    </Paper>
  );
}

function UserCard({ user }: { user: User }) {
  const initials = user.name.split(" ").map((part) => part[0]).slice(0, 2).join("");

  return (
    <Card variant="outlined" className="user-card">
      <CardContent sx={{ display: "flex", alignItems: "center", gap: 1.75, p: "15px !important" }}>
        <Avatar sx={{ bgcolor: "primary.light", color: "primary.dark", fontWeight: 800 }}>{initials}</Avatar>
        <Box className="user-info" sx={{ flex: 1, minWidth: 0 }}>
          <Typography component="h3" variant="subtitle2" sx={{ fontWeight: 700 }}>{user.name}</Typography>
          <Typography component="p" variant="body2" color="text.secondary">{user.role}</Typography>
        </Box>
        <UserStatus online={user.online} />
      </CardContent>
    </Card>
  );
}

function UserStatus({ online }: { online: boolean }) {
  return <Chip label={online ? "Online" : "Offline"} color={online ? "success" : "default"} size="small" variant="outlined" />;
}
