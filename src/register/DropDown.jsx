import React, { useState } from "react";
import { CiCircleChevDown } from "react-icons/ci";
import { IoCloseOutline } from "react-icons/io5";

const DropDown = ({ name, value, handleChange, dropOption, setFormdata }) => {
  let [onfocus, setOnfocus] = useState(false);
  let [drop, setDrop] = useState(dropOption);
  let dropevent = () => {
    setOnfocus(!onfocus);
  };

  let handledrop = (ele_val) => {
    console.log(ele_val);
    if (name == "skills") {
      let upadated = drop.filter((ele) => ele != ele_val);
      setDrop((preval) => upadated);
    }
  };

  let handleRemove = (ele_val) => {
    setDrop((preval) => [ele_val, ...preval]);
    let upadated = value.filter((ele) => ele != ele_val);
    setFormdata((preval) => ({ ...preval, [name]: upadated }));
  };
  return (
    <div className="relative">
      <div
        className="border-b-2 flex justify-around items-center"
        onClick={dropevent}
      >
        <div className="h-7 w-11/12 flex items-center gap-2 px-4 py-6">
          {value == "" ? (
            <h1> Select the {name}</h1>
          ) : (
            value.map((ele,ind) => (
              <div className="border-2 px-3 py-2 flex items-center gap-2 rounded-3xl" key={ind}>
                <span>{ele}</span>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(ele);
                  }}
                >
                  <IoCloseOutline />
                </span>
              </div>
            ))
          )}
        </div>
        <div>
          <CiCircleChevDown className="text-3xl" />
        </div>
      </div>
      {onfocus && (
        <div
          className={`absolute border-2 bg-white w-full left-0 z-10 flex flex-col gap-1 max-h-45 overflow-y-scroll top-15 p-2 rounded-2xl  [&::-webkit-scrollbar]:hidden`}
        >
          {drop.map((ele, ind) => (
            <div
              onClick={(e) => {
                e.stopPropagation();
                handledrop(ele);
              }}
            >
              <div
                onClick={handleChange}
                key={ind}
                name={name}
                className="w-full border px-3 bg-gray-200 rounded-2xl"
              >
                {ele}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DropDown;
