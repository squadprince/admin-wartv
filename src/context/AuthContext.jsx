import { createContext, useState } from "react"
import React from React
import api from "../api/axios.js";


const AuthContext = createContext();

export const AuthProvider = ({ Children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    //login

    const login = async(email,password) =>{

       try {
        
        const res = await api.post("/admin/adminlogin",{
            email ,password
        })

          if (res.data.success) {
        setAdmin(res.data.user);
        return { success: true };
      }

      return { success: false, message: res.data.message };


       } catch (error) {
        
         return {
        success: false,
        message: err.response?.data?.message || "Login failed",
      };

       }

    }

    return (
        <AuthContext.Provider value={{admin,login,logout}}>

        </AuthContext.Provider>
    )

}