import React from "react";

const InputField = ({ name, value, handleChange ,type, m_password,children}) => {
  return (
    <div className={`relative border-b-2 px-4 group flex items-center ${
        !value
          ? "focus-within:border-2 focus-within:rounded-sm"
          : "border-2 rounded-sm"
      } ${name=="confirmpassword"?m_password!=value&&value!=""?"border-red-500":"":""}`}>
      <input
        type={type}
        onChange={handleChange}
        name={name}
        value={value}
        id={name}
        className="size-full outline-0 py-4"
      />
      <label
        htmlFor={name}
        className={`absolute duration-200 left-4 ${
          !value
            ? `top-2 group-focus-within:-top-3.5 bg-white  flex justify-center items-center gap-1`
            : `-top-3.5 bg-white flex justify-center items-center gap-1`
        } max-md:top-4 `}
      >
        <h1 className="max-md:text-[12px] capitalize">{name}</h1>
      </label>
      {children}
    </div>
  );
};

export default InputField;
