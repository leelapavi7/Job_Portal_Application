// import React from 'react'

// const DashBoard = () => {
//   return (
//     <div>DashBoard</div>
//   )
// }

// export default DashBoard

import React, { useEffect, useState } from "react";
import userServices from "../service/userServices";
import useUserContext from "../hooks/useUserContext";
import Loading from "../loader/Loading";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

const DashBoard = () => {
  let { globalState, setGlobalState } = useUserContext();
  let { isLoading, token, user } = globalState;
  let [viewdata, setViewdata] = useState(false);
  let [ondata, setOnData] = useState([]);
  useEffect(() => {
    (async () => {
      setGlobalState((preval) => ({ ...preval, isLoading: true }));
      try {
        let { data, status } = await userServices.getAllCompanies();
        if (status == 200) {
          console.log(data);
          setGlobalState((preval) => ({
            ...preval,
            companies: data.companies,
            isLoading: false,
          }));
        } else {
          setGlobalState((preval) => ({ ...preval, isLoading: false }));
        }
      } catch (error) {
        setGlobalState((preval) => ({ ...preval, isLoading: false }));
      }
    })();
  }, []);

  let getData = (data) => {
    setViewdata(true);
    setOnData((preval) => [data]);
    console.log(data);
  };

  let close = () => {
    setViewdata(false);
    setOnData([]);
    console.log(data);
  };

  let handleApply = async (id) => {
     let data = await userServices.applyCompanies(id,globalState.token);
    console.log(data);
  };

  console.log(globalState);
  console.log(viewdata);
  return (
    <div className="flex justify-between size-full">
      <div
        className={`h-full flex py-5 ${
          viewdata
            ? "w-2/4 flex-col gap-10 items-center justify-start overflow-y-scroll"
            : "flex-wrap w-full justify-around"
        } duration-100`}
      >
        {isLoading ? (
          <div className="flex">
            <Loading></Loading>
          </div>
        ) : (
          globalState.companies.map((ele) => (
            <div className="h-fit w-95 border-2 px-6 py-5 rounded-2xl flex flex-col justify-center gap-3">
              <h1 className="text-xl font-bold">{ele.companyName}</h1>
              <div className="flex gap-2">
                {ele.companyLocation.map((loc) => (
                  <span className="bg-blue-100 text-blue-600 p-0.5 rounded-sm flex justify-center items-center">
                    {loc}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 overflow-scroll">
                {ele.requiredSkills.map((loc) => (
                  <span className="bg-green-100 text-green-600 px-2 rounded-sm flex justify-center items-center">
                    {loc}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex gap-10">
                  <span className="font-bold text-sm">CTC : {ele.CTC}</span>
                  <span className="font-bold text-sm">
                    Last Date :{" "}
                    <span className="text-red-500">
                      {ele.applicationDeadline
                        .split("T")[0]
                        .split("-")
                        .reverse()
                        .join("-")}
                    </span>
                  </span>
                </div>
              </div>
              <button
                onClick={() => getData(ele)}
                className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center"
              >
                View Details
              </button>
            </div>
          ))
        )}
      </div>
      <div
        className={`w-2/4 h-full bg-blue-200 fixed ${
          viewdata ? "right-0" : "-right-2/4"
        } top-0 px-5`}
      >
        <div className="flex justify-end p-5">
          <IoCloseSharp className="text-3xl" onClick={close} />
        </div>
        <div className="h-[90%] overflow-y-scroll border-2 p-5 rounded-2xl">
          {ondata.map((ele) => (
            <div>
              <div className="">
                <span className=" px-3 py-2">Company Name :</span>
                <h1 className="bg-white px-3 py-2 rounded-2xl">{ele.companyName}</h1>
              </div>
              <div>
                <span className=" px-3 py-2 ">Company Location :</span>
                <h1 className="bg-white px-3 py-4 rounded-2xl">
                  {ele.companyLocation.map((el) => (
                    <span className="bg-green-300 mx-2 p-2 rounded-xl text-green-800 ">
                      {el}
                    </span>
                  ))}
                </h1>
              </div>
              <div>
                <span className=" px-3 py-2">Eligibility Criteria :</span>
                <h1 className="bg-white px-3 py-4 rounded-2xl">
                  {ele.eligibilityCriteria.map((el) => (
                    <h2 className="bg-green-300 my-2 p-2 rounded-xl text-green-800">
                      {el}
                    </h2>
                  ))}
                </h1>
              </div>
              <div>
                <span className=" px-3 py-2">Job Functions :</span>
                <h1 className="bg-white px-3 py-4 rounded-2xl">
                  {ele.jobFunctions.map((el) => (
                    <h2 className="bg-green-300 my-2 p-2 rounded-xl text-green-800">
                      {el}
                    </h2>
                  ))}
                </h1>
              </div>
              <div>
                <span className=" px-3 py-2">Required Skills :</span>
                <h1 className="bg-white px-3 py-4 rounded-2xl">
                  {ele.requiredSkills.map((el) => (
                    <h2 className="bg-green-300 my-2 p-2 rounded-xl text-green-800">
                      {el}
                    </h2>
                  ))}
                </h1>
              </div>
              <div>
                <span className="px-3 py-2">Last Date : </span>
                <h1 className="text-red-500 bg-white rounded-2xl px-3 py-2">
                  {ele.applicationDeadline
                    .split("T")[0]
                    .split("-")
                    .reverse()
                    .join("-")}
                </h1>
              </div>
              <div>
                <Link
                  to={ele.companyWebsite}
                  className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center my-3"
                >
                  Company Website
                </Link>
                <Link
                  to={ele.jobDescriptionLink}
                  className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center my-3"
                >
                  Job Description Link
                </Link>
                <button className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center my-3" onClick={()=>handleApply(ele._id)}>
                  Application Job
                </button>
                <Link
                  to={ele.brochureLink}
                  className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center my-3"
                >
                  Brochure Link
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
