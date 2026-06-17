import { EyeInvisibleOutlined, EyeOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Table } from "antd";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import http from "../../../utils/http";
import useSWR, { mutate } from "swr";
import fetcher from "../../../utils/fetcher";
import { formatDate } from "../../../utils/date";


const Users = () => {

    // const [transactionForm] = Form.useForm();
    // const [edit, setEdit] = useState(null);
    // const [modal, setModal] = useState(false);
    const [loading, setLoading] = useState(false);
    // const [users, setUsers] = useState([]);
    // const [no, setNo] = useState(0);
    // const [pagination, setPagination] = useState({
        // current : 1,
        // pageSize : 2,
        // total : 0
    // });
// 
    const columns = [
        {
            title : "Role",
            dataIndex : "role",
            key : "role",
            className : "capitalize"
        },

        {
            title : "FullName",
            dataIndex : "fullname",
            key : "fullname",
            className : "capitalize"
        },
        {
            title : "Mobile",
            dataIndex : "mobile",
            key : "mobile",
            className : "capitalize"
        },
        {
            title : "Email",
            dataIndex : "email",
            key : "email",
            className : "capitalize"
        },
        // {
            // title : "Title",
            // dataIndex : "title",
            // key : "title",
            // className : "capitalize"
        // },
        // {
            // title : "Amount",
            // dataIndex : "amount",
            // key : "amount",
            // className : "capitalize"
        // },
        // {
            // title : "Payment Method",
            // dataIndex : "paymentMethod",
            // key : "paymentMethod",
            // className : "capitalize"
        // },
        // {
            // title : "Notes",
            // dataIndex : "notes",
            // key : "notes",
            // className : "capitalize"
        // },
        // {
            // title : "Payment Method",
            // dataIndex : "paymentMethod",
            // key : "paymentMethod",
            // className : "capitalize"
        // },

        {
            title : "Date",
            dataIndex : "createdAt",
            key : "createdAt",
            render : (date) => formatDate(date)
        },
        {
            title : "Status",
            dataIndex : "status",
            key : "status",
            className : "capitalize",
            render : (status, obj) => (
                status ?
                <Button
                shape="circle"
                icon={<EyeOutlined/>}
                className="!bg-green-500 !text-white"
                onClick={() => onStatus(obj)}
                loading={loading}
                />
                :
                <Button
                shape="circle"
                icon={<EyeInvisibleOutlined/>}
                className="!bg-rose-400 !text-white"
                onClick={() => onStatus(obj)}
                loading={loading}
                />
            )
        },

    ]

    const {data:users, transactions, error, isLoading} = useSWR(
        "/api/user/get",
        fetcher
    );
    
    //     const fetchUsers = async (page = 1, pageSize = 5) => {
    //   try{
    //         setLoading(true);
    //         const res = await http.get(`/api/user/get?page=${page}&limit=${pageSize}`);
    //         const {data, total} = res.data;
    //         setUsers(data);
    //         setPagination({
    //             current : page,
    //             pageSize : pageSize,
    //             total : total
    //         })
    //   }catch(err){
    //         toast.error(err?.message?.data?.message || err.message);
    //   }finally{
    //         setLoading(false);
    //   }
    // }
    
    // //useEffect for fetch transactions when page or pageSize change
    // useEffect(() => {
    //     fetchUsers(
    //     pagination.current,
    //     pagination.pageSize
    // );
    // },[no]);

    // console.log(transactions,error,isLoading);


    //onStatus change status of user
    const onStatus = async (obj) => {
        try{
            setLoading(true);
            await http.put(`/api/user/status/${obj._id}`,{status : !obj.status});
            toast.success("Status updated successfully !");
            // setNo(no + 1);
            mutate("/api/user/get");
        }catch(err){
            toast.error(err?.message?.data?.message || err.message);
        }finally{
            setLoading(false);
        }
    }
    
    // const handleTableChange = (pagination) => {
    //     fetchUsers(
    //         pagination.current,
    //         pagination.pageSize
    //         );
    // };
    
    // console.log(users);
    // console.log(res.data);
    //return jsx
    return (
      <div>
          <div className="grid">
            <Card 
            title = "Transaction List"
            style={{ overflowX: "auto" }}
            extra={
                <div className="mt-2 md:mt-0 flex flex-col md:flex-row gap-3" >
                    <Input 
                        placeholder="Search by all"
                        prefix={<SearchOutlined/>}
                    />
                </div>
            }
            >
            {/*table component for show transactions */}
            <Table
                columns={columns}
                dataSource={users}
                scroll={{ x: "max-content"}}
                loading={isLoading}
                // rowKey="_id"
                // onChange={handleTableChange}
                // pagination={pagination}
            />

            </Card>
          </div>
          
      </div>

    )
}
export default Users;