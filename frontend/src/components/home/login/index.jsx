import { Card, Form, Input, Button } from "antd";
import {UserOutlined, LockOutlined} from "@ant-design/icons";
import { Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import http from "../../../utils/http";


const{ Item } = Form;

const login = () => {
        const navigate = useNavigate();

        const [loginForm] = Form.useForm();

        const [loading, setLoading] = useState(false);
            

        const onFinish = async(values) => {
             try{
                 setLoading(true);
                  const {data} = await http.post("/api/user/login", values);
                  const {role} = data;
                  if(role === "admin")
                      return navigate("/app/admin/dashboard");
                  if(role === "user")
                     return navigate("/app/user/dashboard");
                //   setOtp(data.otp);
                //   setFormData(values);
                // console.log(data);
                // toast.success("Login successful");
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
            track your expenses
        </h2>
        <Form 
        name="Login-form"
        layout="vertical"
        onFinish={onFinish}
        form={loginForm}
        >
            <Item 
            name="email"
            label="Username"
            rules={[{required:true}]}
            >
                <Input 
                prefix={<UserOutlined/>}
                placeholder="Email" type="email"/>
            </Item>
            <Item
            name="password"
            label="Password"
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
                    Login
                </Button>
            </Item>
        </Form>
        <div className="flex items-center justify-between">
            <Link 
               style={{textDecoration: "underline"}}
               to="/forgot-password"
               className="!text-[#FF735C] !font-bold"
               >
                forgot password?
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
        )
}
export default login;