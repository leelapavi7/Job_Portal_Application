import React, { useRef, useState } from "react";
import InputField from "./InputField";
import DropDown from "./DropDown";
import { MdMail, MdOutlineMapsHomeWork } from "react-icons/md";
import { CiCalendar, CiCalendarDate } from "react-icons/ci";
import { TbPasswordMobilePhone } from "react-icons/tb";
import { FiPhone } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { validatePassword } from "val-pass";
import toast, { Toaster } from "react-hot-toast";
import userServices from "../service/userServices";
import useUserContext from "../hooks/useUserContext";
import Loading from "../loader/Loading";

const Register = () => {
  let [formdata, setFormdata] = useState({
    email: "",
    name: "",
    mobile: "",
    password: "",
    confirmpassword: "",
    skills: [],
    positionApplyingFor: "",
    yearOfPassout: "",
    joinedInstitute: false,
    instituteName: "",
    college: "",
  });
  let { globalState, setGlobalState } = useUserContext();
  let { isLoading } = globalState;

  let [errmsg, setErrmsg] = useState();
  let { validateAll } = validatePassword(formdata.password, 8);
  let [checkconfirmpassword, setCheckconfirmpassword] = useState(true);
  const navigate = useNavigate();
  let checkjoinedInstitute = useRef();

  let handleChange = (e) => {
    console.log(e);
    let { name, value } = e.target;

    if (name == "password") {
      let { getAllValidationErrorMessage } = validatePassword(value, 8);
      setErrmsg(() => getAllValidationErrorMessage());
      if (value == "") {
        setErrmsg("");
      }
    }

    if (name == "confirmpassword") {
      if (value != formdata.password) {
        setCheckconfirmpassword(false);
      } else {
        setCheckconfirmpassword(true);
      }
    }

    if (e.target.attributes.name.value == "skills") {
      setFormdata((preval) => ({
        ...preval,
        ["skills"]: [...formdata.skills, e.target.innerText],
      }));
      return;
    }
    if (e.target.attributes.name.value == "positionApplyingFor") {
      setFormdata((preval) => ({
        ...preval,
        ["positionApplyingFor"]: [e.target.innerText],
      }));
      return;
    }
    console.log(e);
    setFormdata((preval) => ({ ...preval, [name]: value }));
  };
  console.log(globalState.isLoading);

  let handleSubmit = async (e) => {
    e.preventDefault();
    let {
      email,
      name,
      mobile,
      password,
      confirmpassword,
      skills,
      positionApplyingFor,
      yearOfPassout,
      joinedInstitute,
      instituteName,
      college,
    } = formdata;

    if (
      !email ||
      !name ||
      !mobile ||
      !password ||
      !confirmpassword ||
      !skills.length ||
      !yearOfPassout ||
      !positionApplyingFor ||
      !college
    ) {
      toast.error("All feilds are mandatory");
      return;
    }
    if (password != confirmpassword) {
      toast.error("Password and Confirm Password are not same");
      return;
    }
    if (joinedInstitute && !instituteName) {
      toast.error("enter your Institute Name");
      return;
    }
    toast.success("U can login");
    console.log(formdata);
    console.log("okkk");
    setGlobalState((preval) => ({ ...preval, isLoading: true }));
    try {
      let { data, status } = await userServices.regsterUser({
        ...formdata,
        positionApplyingFor: formdata.positionApplyingFor.join(),
      });
      if (status == 201) {
        navigate("/validate/", {
          state: {
            userid: data.userId,
            email: formdata.email,
          },
        });
        toast.success("Verify your Otp");
      }
    } catch (error) {
      console.log(error);
    }
    console.log("it is cha");
    setGlobalState((preval) => ({ ...preval, isLoading: false }));
    console.log(isLoading);
  };



  console.log(isLoading);
  return (
    <div className=" size-full flex justify-center items-center">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="h-[95%] w-2/5 rounded-2xl flex items-center p-5 flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-lg:w-11/12 max-md:w-11/12">
        <form
          action=""
          onSubmit={handleSubmit}
          className=" size-full px-10 py-3 flex flex-col gap-3.5 overflow-y-scroll [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex justify-center">
            <h1 className="text-2xl font-bold">Register</h1>
          </div>
          <InputField
            name="email"
            value={formdata.email}
            handleChange={handleChange}
            type="email"
          >
            <MdMail />
          </InputField>

          <InputField
            name="name"
            value={formdata.name}
            handleChange={handleChange}
            type="text"
          >
            <MdMail />
          </InputField>

          <InputField
            name="mobile"
            value={formdata.mobile}
            handleChange={handleChange}
            type="tel"
          >
            <FiPhone />
          </InputField>

          <InputField
            name="password"
            value={formdata.password}
            handleChange={handleChange}
            type="password"
          >
            <TbPasswordMobilePhone />
          </InputField>
          {errmsg && !validateAll() && (
            <div className="text-red-700">{errmsg}*</div>
          )}
          <InputField
            name="confirmpassword"
            value={formdata.confirmpassword}
            handleChange={handleChange}
            type="password"
            m_password={formdata.password}
          >
            <TbPasswordMobilePhone />
          </InputField>

          <InputField
            name="yearOfPassout"
            value={formdata.yearOfPassout}
            handleChange={handleChange}
            type="number"
          >
            <CiCalendarDate />
          </InputField>

          <DropDown
            dropOption={[
              "Python",
              "JavaScript",
              "Java",
              "C#",
              "TypeScript",
              "React",
              "Django",
              "Spring Boot",
              "Node.js",
              "Flutter",
            ]}
            name="skills"
            value={formdata.skills}
            handleChange={handleChange}
            setFormdata={setFormdata}
          ></DropDown>

          <DropDown
            dropOption={["testing", "development"]}
            name="positionApplyingFor"
            value={formdata.positionApplyingFor}
            handleChange={handleChange}
            setFormdata={setFormdata}
          ></DropDown>

          <InputField
            name="college"
            value={formdata.college}
            handleChange={handleChange}
            type="text"
          >
            <CiCalendar />
          </InputField>
          <div className="px-4 flex gap-3 capitalize">
            <input
              type="checkbox"
              ref={checkjoinedInstitute}
              name="joinedInstitute"
              id="joinedInstitute"
              onClick={() =>
                setFormdata((preval) => ({
                  ...preval,
                  [checkjoinedInstitute.current.name]:
                    checkjoinedInstitute.current.checked,
                }))
              }
            />
            <label htmlFor="joinedInstitute">joinedInstitute</label>
          </div>
          {formdata.joinedInstitute && (
            <InputField
              name="instituteName"
              value={formdata.instituteName}
              handleChange={handleChange}
              type="text"
            >
              <MdOutlineMapsHomeWork />
            </InputField>
          )}
          <div className="w-full flex justify-center py-3">
            <button className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center" disabled={isLoading}>
              {isLoading?<div className="flex">Registering... <Loading></Loading></div>:"submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
