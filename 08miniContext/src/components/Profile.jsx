import { React, useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { suraj } = useContext(UserContext);

  if (!suraj) return <div>please login</div>;

  return <div>Welcome {suraj.username}</div>;
};

export default Profile;
