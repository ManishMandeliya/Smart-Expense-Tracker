import { Card, Form, Input, Button } from "antd";
import {UserOutlined, LockOutlined, PhoneOutlined} from "@ant-design/icons";
import { Link } from "react-router-dom";
import Homelayout from "../../../layout/Homelayout";
import { useState } from "react";
import { toast } from "react-toastify";
import http from "../../../utils/http";

const{ Item } = Form;

const Signup = () => {

    const [signupForm] = Form.useForm();

    const [formData, setFormData] = useState(null);
    const [otp, setOtp] = useState(null);
    const [loading, setLoading] = useState(false);
        
        const onFinish = async(values) => {
        try{
            setLoading(true);
             const {data} = await http.post("/api/user/send-mail",values);
             setOtp(data.otp);
             setFormData(values);
        }
        catch(err){
            toast.error(err.response ? err.response.data.message : err.message);
            setOtp(null);
            setFormData(null);
        }
        finally{
            setLoading(false);
        }
        // console.log(values);
    }

       const onSignup = async(values) => {
        try{
            if(Number(values.otp) !== Number(otp))
                return toast.error("Invalid OTP");
            setLoading(true);
            //  const {data} =
              await http.post("/api/user/signup",formData);
             toast.success("Signup successful");
             setOtp(null);
            setFormData(null);
            signupForm.resetFields();
            //  setOtp(data.otp);
            //  setFormData(values);
        }
        catch(err){
            
            toast.error(err.response ? err.response.data.message : err.message);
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
            track your expenses
        </h2>


       {
        otp ?
         <Form 
        name="otp-form"
        layout="vertical"
        onFinish={onSignup}
        >
                   <Item 
            name="otp"
            label="OTP"
            rules={[{required:true}]}
            >
                <Input.OTP
                prefix={<UserOutlined/>}
                placeholder="Enter your fullname"/>
            </Item>

            <Item>
                <Button 
                loading={loading}
                type="text"
                htmlType="submit"
                block
                className="w-full !bg-[#FF735C] !font-bold !text-white py-2 rounded-md hover:bg-[#ff5c3c]  transition duration-300">
                    verify otp
                </Button>
            </Item>
        </Form>


        :
         <Form 
        name="signup-form"
        layout="vertical"
        onFinish={onFinish}
        form={signupForm}
        >
            <Item 
            name="fullname"
            label="fullname"
            rules={[{required:true}]}
            >
                <Input 
                prefix={<UserOutlined/>}
                placeholder="Enter your fullname"/>
            </Item>

            <Item 
            name="mobile"
            label="mobile"
            rules={[{required:true}]}
            >
                <Input 
                prefix={<PhoneOutlined/>}
                placeholder="enter your mobile Number"/>
            </Item>
            <Item 
            name="email"
            label="email id"
            unique="true"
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
                loading={loading}
                type="submit"
                htmlType="submit"
                className="w-full bg-[#FF735C] text-white py-2 rounded-md hover:bg-[#ff5c3c] transition duration-300">
                    signup
                </Button>
            </Item>
        </Form>
       }
        <div className="flex items-center justify-between">
           <div></div>
            <Link
                style={{textDecoration: "underline"}}
                to="/"
                className="!text-[#FF735C] !font-bold"
            >
                already have an account</Link>
        </div>
        </Card>
    </div>
    </div>
    </Homelayout>
        )
}
export default Signup;