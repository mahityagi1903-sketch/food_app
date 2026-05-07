import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerHome from "./pages/OwnerHome";
import CustomerHome from "./pages/CustomerHome";
import AddRestaurant from "./pages/AddRestaurant";
import AddMenuItem from "./pages/AddMenuItem";
import OwnerOrders from "./pages/OwnerOrders";
import MenuItems from "./pages/MenuIems";
import Order from "./pages/Order";
import Cart from "./pages/Cart";
import OrderHistory from "./pages/OrderHistory";
import Navbar from "./components/Navbar";
import OwnerNavbar from "./components/OwnerNavbar";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function OwnerLayout() {
  return (
    <>
      <OwnerNavbar />
      <Outlet />
    </>
  );
}

function CustomerLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Login & Register */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Owner routes — with OwnerNavbar */}
          <Route element={<OwnerLayout />}>
            <Route path="/owner" element={<OwnerHome />} />
            <Route path="/add-restaurant" element={<AddRestaurant />} />
            <Route path="/add-menu/:id" element={<AddMenuItem />} />
            <Route path="/owner-orders" element={<OwnerOrders />} />
          </Route>

          {/* Customer routes — with Navbar */}
          <Route element={<CustomerLayout />}>
            <Route path="/customer" element={<CustomerHome />} />
            <Route path="/menu/:id" element={<MenuItems />} />
            <Route path="/order" element={<Order />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/history" element={<OrderHistory />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
    </>
  );
}

export default App;