import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import userServices from "../service/userServices";
import useUserContext from "../hooks/useUserContext";
import Loading from "../loader/Loading";

const Validate = () => {
  let [otp, setOtp] = useState(0);
  const location = useLocation();
  const { email, userid } = location.state;
  let { globalState, setGlobalState } = useUserContext();
  let { isLoading } = globalState;
  console.log(isLoading);
  const navigate = useNavigate();
  let handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalState((preval) => ({ ...preval, isLoading: true }));
    console.log(isLoading);
    try {
      let { data, status } = await userServices.verifyUser({
        userId: userid,
        otp: otp,
      });
      if (status == 200) {
        toast.success(`${data.message}`);
        // setGlobalState((preval) => ({ ...preval, isLoading: false }));
        navigate("/login/");
      } else {
        // setGlobalState((preval) => ({ ...preval, isLoading: false }));
        toast.error(`${data.message}`);
      }
    } catch (error) {
      // setGlobalState((preval) => ({ ...preval, isLoading: false }));
      console.log(error);
    }
    console.log(isLoading);
    setGlobalState((preval) => ({ ...preval, isLoading: false }));
    console.log("it is cha");
  };
  return (
    <div className="size-full flex justify-center items-center">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="h-80 w-90 rounded-3xl flex flex-col gap-5 justify-center items-center  shadow-[0px_4px_16px_rgba(17,17,26,0.1),0px_8px_24px_rgba(17,17,26,0.1),0px_16px_56px_rgba(17,17,26,0.1)]">
        <h1> Verify your email {email}</h1>
        <form action="" onSubmit={handleSubmit}>
          <input
            type="text1"
            placeholder="Enter Your OTP"
            className="border py-3 px-5 flex justify-center text-2xl rounded-4xl  [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            onChange={(e) => {
              setOtp((preval) => e.target.value);
            }}
            minLength="6"
            maxLength="6"
          />
          <div className="w-full flex justify-center py-3 mt-4">
            <button
              className="border-2 px-4 py-2 rounded-4xl flex justify-center items-center"
              disabled={isLoading}
            >
              {isLoading ? <div className="flex gap-2">Verifing... <Loading></Loading></div> : "submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Validate;
