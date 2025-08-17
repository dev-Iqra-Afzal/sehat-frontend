import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user info object
  const [notifications, setNotifications] = useState([]);

  return (
    <UserContext.Provider value={{ user, setUser, notifications, setNotifications }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
