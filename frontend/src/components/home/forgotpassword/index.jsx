// import { Card, Form, Input, Button } from "antd";
// import {UserOutlined, LockOutlined} from "@ant-design/icons";
// import { Link, Navigate, useSearchParams } from "react-router-dom";
// import { useState } from "react";
// import { toast } from "react-toastify";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Homelayout from "../../../layout/Homelayout";
// axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

// const{ Item } = Form;

// const ForgotPassword = () => {
//         const navigate = useNavigate();
//         const [params] = useSearchParams();
//         // console.log(params.get("token"));


//         const [forgotForm] = Form.useForm();
//         const [rePasswordForm] = Form.useForm();

//         const [loading, setLoading] = useState(false);
//         const [token, setToken] = useState(params.get("token"));

//         const onFinish = async(values) => {
//              try{
//                  setLoading(true);
//                   await axios.post("/api/user/forgot-password", values);
//                   toast.success("please check your email to forgot password ");
//              }
//              catch(err){
//                  toast.error(err.response ? err.response.data.message : err.message);
//                 //  setOtp(null);
//                 //  setFormData(null);
//              }
//              finally{
//                  setLoading(false);
//              }
//              // console.log(values);
//          }


//         const onChangePassword = async(values) => {
//              try{
//                  setLoading(true);
//                   const {data} = await axios.post("/api/user/login", values);
//                   const {role} = data;
//                   if(role === "admin")
//                       return toast.success("Admin login successful");
//                   if(role === "user")
//                      return navigate("/app/user");
//                 //   setOtp(data.otp);
//                 //   setFormData(values);
//                 // console.log(data);
//                 // toast.success("Login successful");
//              }
//              catch(err){
//                  toast.error(err.response ? err.response.data.message : err.message);
//                 //  setOtp(null);
//                 //  setFormData(null);
//              }
//              finally{
//                  setLoading(false);
//              }
//              // console.log(values);
//          }

//   return (
//     <Homelayout>
//          <div className="flex">
//         <div className="w-1/2 hidden md:flex items-center justify-center">
//           <img
//              src="/exp-img.jpg"
//              alt="bank"
//              className="w-4/5 object-contain"
//             />
//     </div>
//     <div className="w-full md:w-1/2 flex items-center justify-center p-2 md:p-6 bg-w">
//       <Card className="w-full max-w-sm shadow-xl">
//         <h2 className="font-bold text-[#FF735C] text-2xl text-center mb-6">
//             Forgot Password
//         </h2>


//         {
//             token?
//         <Form 
//         name="Login-form"
//         layout="vertical"
//         onFinish={onChangePassword}
//         form={rePasswordForm}
//         >
//             <Item
//             name="password"
//             label="Password"
//             rules={[{required:true}]}
//             >
//                 <Input 
//                 prefix={<LockOutlined/>}
//                 placeholder="Enter Your Password" type="password"/>
//             </Item>
//             <Item
//             name="re-password"
//             label="Re Enter Password"
//             rules={[{required:true}]}
//             >
//                 <Input 
//                 prefix={<LockOutlined/>}
//                 placeholder="Enter Your Password" type="password"/>
//             </Item>

//             <Item>
//                 <Button 
//                 type="text"
//                 htmlType="submit"
//                 className="w-full !bg-[#FF735C] !font-bold !text-white py-2 rounded-md hover:bg-[#ff5c3c]  transition duration-300"
//                 loading={loading}>
//                     change password
//                 </Button>
//             </Item>
//         </Form>

//         :
//         <Form 
//         name="Login-form"
//         layout="vertical"
//         onFinish={onFinish}
//         form={forgotForm}
//         >
//             <Item 
//             name="email"
//             label="Email"
//             rules={[{required:true}]}
//             >
//                 <Input 
//                 prefix={<UserOutlined/>}
//                 placeholder="Email" type="email"/>
//             </Item>
//             <Item>
//                 <Button 
//                 type="text"
//                 htmlType="submit"
//                 className="w-full !bg-[#FF735C] !font-bold !text-white py-2 rounded-md hover:bg-[#ff5c3c]  transition duration-300"
//                 loading={loading}>
//                     Submit
//                 </Button>
//             </Item>
//         </Form>
//         }
        
        
//         <div className="flex items-center justify-between">
//             <Link 
//                style={{textDecoration: "underline"}}
//                to="/"
//                className="!text-[#FF735C] !font-bold"
//                >
//                 Sign In
//             </Link>
//             <Link
//                 style={{textDecoration: "underline"}}
//                 to="/signup"
//                 className="!text-[#FF735C] !font-bold"
//             >
//                 Don't have an account ?</Link>
//         </div>
//         </Card>
//     </div>
//          </div>
//     </Homelayout>
//         )
// }
// export default ForgotPassword;

// ----------------------------------------------------------------------------------

import { Card, Form, Input, Button } from "antd";
import {UserOutlined, LockOutlined} from "@ant-design/icons";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Homelayout from "../../../layout/Homelayout";
import http from "../../../utils/http";

const{ Item } = Form;

const ForgotPassword = () => {
    
        const navigate = useNavigate();
        const [params] = useSearchParams();
        // console.log(params.get("token"));

        const [forgotForm] = Form.useForm();
        const [rePasswordForm] = Form.useForm();

        const [loading, setLoading] = useState(false);
        const [token, setToken] = useState(null);

        useEffect(()=> {
            const tok = params.get("token");
            if(tok){
                checkToken(tok);
            }
            else{
                setToken(null);
            }
        }, [params]);

        const checkToken  = async (tok) =>{
           try{
             await http.post("/api/user/verify-token",{},{
                headers : {
                    Authorization : `Bearer ${tok}`
                }
             });
            setToken(tok);
           }
           catch(err){
            setToken(null);
           }

        }
          
        const onFinish = async(values) => {
             try{
                 setLoading(true);
                  await http.post("/api/user/forgot-password", values);
                  toast.success("please check your email")
                }
             catch(err){
                 toast.error(err.response ? err.response.data.message : err.message);
                //  setOtp(null);
                //  setFormData(null);
             }
             finally{
                 setLoading(false);
             }
             // console.log(values);
         }

        const onChangePassword = async(values) => {
             try{
                if(values.password !== values.rePassword)
                    return toast.warning("Password & reEnterPassword not match");
                 setLoading(true);
                  await http.put("/api/user/change-password", values,
                    {
                        headers : {
                            Authorization : `Bearer ${params.get("token")}`    //alternet of these vidio.14 time:19:00 min
                }
                    }
                  );
                toast.success("password updated succesfully,please wait...");
                setTimeout(()=>{
                    navigate("/")
                },3000)
             }
             catch(err){
                 toast.error(err.response ? err.response.data.message : err.message);
                //  setOtp(null);
                //  setFormData(null);
             }
             finally{
                 setLoading(false);
             }
             // console.log(values);
         }

  return (
    <Homelayout>
    <div className="flex">
        <div className="w-1/2 hidden md:flex items-center justify-center">
          <img
             src="/exp-img.jpg"
             alt="bank"
             className="w-4/5 object-contain"
            />
    </div>
    <div className="w-full md:w-1/2 flex items-center justify-center p-2 md:p-6 bg-w">
      <Card className="w-full max-w-sm shadow-xl">
        <h2 className="font-bold text-[#FF735C] text-2xl text-center mb-6">
          {
            token ?
          "change password"
          :  
            "forgot password"
         }
        </h2>
        {
            token ?
                <Form 
        name="Login-form"
        layout="vertical"
        onFinish={onChangePassword}
        form={rePasswordForm}
        >
            <Item
            name="password"
            label="Password"
            rules={[{required:true}]}
            >
                <Input 
                prefix={<LockOutlined/>}
                placeholder="Enter Your Password" type="password"/>
            </Item>
            <Item
            name="rePassword"
            label="Re Enter Password"
            rules={[{required:true}]}
            >
                <Input 
                prefix={<LockOutlined/>}
                placeholder="Enter Your Password" type="password"/>
            </Item>

            <Item>
                <Button 
                type="text"
                htmlType="submit"
                className="w-full !bg-[#FF735C] !font-bold !text-white py-2 rounded-md hover:bg-[#ff5c3c]  transition duration-300"
                loading={loading}>
                    change password
                </Button>
            </Item>
        </Form>

            :
        <Form 
        name="Login-form"
        layout="vertical"
        onFinish={onFinish}
        form={forgotForm}
        >
            <Item 
            name="email"
            label="Email"
            rules={[{required:true}]}
            >
                <Input 
                prefix={<UserOutlined/>}
                placeholder="Email" type="email"/>
            </Item>

            <Item>
                <Button 
                type="text"
                htmlType="submit"
                className="w-full !bg-[#FF735C] !font-bold !text-white py-2 rounded-md hover:bg-[#ff5c3c]  transition duration-300"
                loading={loading}>
                    Submit
                </Button>
            </Item>
        </Form>
}
        
        <div className="flex items-center justify-between">
            <Link 
               style={{textDecoration: "underline"}}
               to="/"
               className="!text-[#FF735C] !font-bold"
               >
                Sign In
            </Link>
            <Link
                style={{textDecoration: "underline"}}
                to="/signup"
                className="!text-[#FF735C] !font-bold"
            >
                Don't have an account ?</Link>
        </div>
        </Card>
    </div>
    </div>
        
        </Homelayout>
    )
}
export default ForgotPassword;
