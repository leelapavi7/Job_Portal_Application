import React, { createContext, useState } from "react";

export const ContextApi = createContext();
let { Provider } = ContextApi;
const UserContext = ({ children }) => {
  let [globalState, setGlobalState] = useState({
    user: null,
    token: null,
    isLoading: false,
    companies: [],
  });
  return (
    <Provider value={{ globalState, setGlobalState }}>{children}</Provider>
  );
};

export default UserContext;
