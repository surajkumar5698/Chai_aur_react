import { React, useState } from "react";
import UserContext from "./UserContext";
// import { useContext } from "react";
const UserContextProvide = ({ children }) => {
  const [suraj, setSuraj] = useState(null);
  return (
    <UserContext.Provider value={{ suraj, setSuraj }}>
      {children};
    </UserContext.Provider>
  );
};

export default UserContextProvide;
