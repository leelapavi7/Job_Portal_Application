import React, { useState } from "react";
import SideBar from "./SideBar";
import DashBoard from "./DashBoard";
import { useNavigate } from "react-router-dom";
import useUserContext from "../hooks/useUserContext";
import toast from "react-hot-toast";

const Home = () => {
  let { globalState, setGlobalState } = useUserContext();
  let { isLoading, token, user } = globalState;
  let [onIt, setOnIt] = useState(false);
  let handleMouseEnter = () => {
    setOnIt(true);
    console.log(onIt);
  };
  let handleMouseLeave = () => {
    setOnIt(false);
  };

  let handleclick = () => {
    setOnIt((preval) => !preval);
    console.log(onIt);
  };
  console.log(onIt);

  return (
    <div className="size-full">
      <div
        className={`w-70 h-full bg-blue-100 fixed ${
          onIt ? "left-0" : "-left-65"
        } duration-100`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleclick}
      >
        <SideBar></SideBar>
      </div>
      <div className={`border h-full ${onIt ? "ml-70" : "ml-5"} duration-100`}>
        <DashBoard></DashBoard>
      </div>
    </div>
  );
};

export default Home;
