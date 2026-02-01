import React from "react";
import useUserContext from "../hooks/useUserContext";
import { Navigate } from "react-router-dom";

const SideBar = () => {
  let { globalState, setGlobalState } = useUserContext();
  let { isLoading, token, user } = globalState;
  console.log(globalState);

  return (
    <div className="size-full flex flex-col justify-center items-center gap-10 p-5">
      <div className="h-full w-fit rounded-2xl p-4 flex flex-col items-center bg-gray-50 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] overflow-y-scroll">
        <div className="flex flex-col justify-center items-center gap-2">
          <div className="h-20 w-20 bg-red-400 flex justify-center items-center rounded-full">
            <h1 className="text-6xl">{user.email[0].toUpperCase()}</h1>
          </div>
          <div>
            <span>Name</span>
            <h1 className="border w-50 overflow-x-scroll bg-white rounded-2xl p-2">
              {user.name}
            </h1>
          </div>
          <div>
            <span>Email</span>
            <h1 className="border w-50 overflow-x-scroll bg-white rounded-2xl p-2">
              {user.email}
            </h1>
          </div>
          <div>
            <span>College</span>
            <h1 className="border w-50 overflow-x-scroll bg-white rounded-2xl p-2">
              {user.college}
            </h1>
          </div>
          <div>
            <span>Mobile</span>
            <h1 className="border w-50 overflow-x-scroll bg-white rounded-2xl p-2">
              {user.mobile}
            </h1>
          </div>
          {user.instituteName != "" && (
            <div>
              <span>InstituteName</span>
              <h1 className="border w-50 overflow-x-scroll bg-white rounded-2xl p-2">
                {user.instituteName}
              </h1>
            </div>
          )}
          <div>
            <span>Position Applying For</span>
            <h1 className="border w-50 overflow-x-scroll bg-white rounded-2xl p-2">
              {user.positionApplyingFor}
            </h1>
          </div>
          <div>
            <span>Skills</span>
            <div className="border w-50 h-32 overflow-y-scroll bg-white rounded-2xl p-2">
              <ul className="flex gap-3 flex-wrap">
                {user.skills.map((ele, ind) => {
                  return (
                    <li
                      className="border-2 p-2 border-green-300 rounded-2xl"
                      key={ind}
                    >
                      {ele}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="w-50 flex flex-col justify-center items-center border gap-3 p-1 rounded-2xl">
            <h1 className="text-center text-xl">Number of Companies Applied</h1>
            <h2 className="text-6xl">{user.appliedCompanies.length}</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
