import { useState } from "react";
import InputField from "../register/InputField";
import { MdMail } from "react-icons/md";
import { TbPasswordMobilePhone } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import userServices from "../service/userServices";
import useUserContext from "../hooks/useUserContext";
import Loading from "../loader/Loading";

const Register = () => {
  let [formdata, setFormdata] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  let { globalState, setGlobalState } = useUserContext();
  let { isLoading,token,user } = globalState;

  
  let handleChange = (e) => {
    console.log(e);
    let { name, value } = e.target;
    setFormdata((preval) => ({ ...preval, [name]: value }));
  };
  console.log(formdata);

  let handleSubmit = async (e) => {
    e.preventDefault();
    let { email, password } = formdata;
    if (!email || !password) {
      toast.error("All feilds are mandatory");
      return;
    }
    setGlobalState((preval) => ({ ...preval, isLoading: true }));
    toast.success("login");
    console.log(formdata);
    console.log("okkk");
    try {
      let { data, status } = await userServices.loginUser(formdata);
      if (status == 200) {
        // setGlobalState((preval) => ({ ...preval, isLoading: false }));
        setGlobalState((preval)=>({...preval,"token":data.token,"user":data.user}))
        console.log(globalState);
        navigate("/home/");
        toast.success(`${data.message}`);
      }
    } catch (error) {
      toast.success(`${error}`);
      console.log(error);
    }
    setGlobalState((preval) => ({ ...preval, isLoading: false }));
  };
  return (
    <div className=" size-full flex justify-center items-center">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="h-2/4 w-2/5 rounded-2xl flex justify-center items-center p-5 flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-lg:w-11/12 max-md:w-11/12">
        <form
          action=""
          onSubmit={handleSubmit}
          className=" size-full px-10 py-3 flex flex-col gap-3.5 overflow-y-scroll [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex justify-center">
            <h1 className="text-2xl font-bold">Login</h1>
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
            name="password"
            value={formdata.password}
            handleChange={handleChange}
            type="password"
          >
            <TbPasswordMobilePhone />
          </InputField>

          <div className="w-full flex justify-center py-3">
            <button className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center" disabled={isLoading}>
              {isLoading ?<div className="flex">Sign in...<Loading></Loading></div>:"submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
