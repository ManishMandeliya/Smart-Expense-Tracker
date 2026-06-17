import Guard from "./Guard";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import { lazy, Suspense } from "react";
import Loader from "./components/Shared/Loader";

const Adminlayout = lazy(()=> import( "./components/Admin/Adminlayout"));
const Homepage = lazy(()=> import( "./components/home"));
const Signup = lazy(()=> import( "./components/home/signup"));
const Login = lazy(()=> import( "./components/home/login"));
const PageNotFound = lazy(()=> import( "./components"));
const Userlayout = lazy(()=> import( "./components/User/Userlayout"));
const ForgotPassword = lazy(()=> import( "./components/home/forgotpassword"));
const Dashboard = lazy(()=> import( "./components/Shared/Dashboard"));
const Report = lazy(()=> import( "./components/Shared/Report"));
const Transactions = lazy(() => import("./components/Shared/Transactions"));
const Users = lazy(() => import("./components/Shared/Users"));

const App = () => {
  return (

   <BrowserRouter>
   <Suspense fallback={<Loader/>}>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/forgot-password" element={<ForgotPassword/>}/>
      {/* admin related routes */}
      <Route path="/app/admin" 
      element={<Guard
        endpoint="/api/user/session"
        role="admin">
        <Adminlayout/>
        </Guard>}
      >
        <Route index element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="report" element={<Report/>}/>
        <Route path="transactions" element={<Transactions/>}/>
        <Route path="users" element={<Users/>}/>
      </Route>
      {/* user related routes */}
      <Route path="/app/user" 
      element={<Guard
        endpoint="/api/user/session"
        role="user">
        <Userlayout/>
        </Guard>}
      >
        <Route index element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="report" element={<Report/>}/>
        <Route path="transactions" element={<Transactions/>}/>
      </Route>
      <Route path="/*" element={<PageNotFound/>}/>
    </Routes>
    </Suspense>
    <ToastContainer/>
   </BrowserRouter>
  )
} 
export default App;