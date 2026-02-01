import axiosinstance from "../instance/asiosInstance"

const userServices = {
  regsterUser:async (payload) => {
    let data = await axiosinstance.post("/api/users/register",payload)
    return data
  },
  verifyUser:async (payload) => {
    let data = await axiosinstance.post("/api/users/verify-otp",payload)
    return data
  },
  loginUser:async (payload) => {
    let data = await axiosinstance.post("/api/users/login",payload)
    return data
  },
  getAllCompanies:async () => {
    let data = await axiosinstance.get("/api/companies")
    return data
  },
  applyCompanies:async (payload,token) => {
    let data = await axiosinstance.post("/api/companies/apply",payload,{
      headers:{
        "Authorization": `Bearer ${token}`
      }
    })
    return data
  },

}

export default userServices