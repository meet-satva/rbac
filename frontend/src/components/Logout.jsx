import { Button } from "antd";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logOut } from "../redux/slices/authSlice.js";

const LogoutButton = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logOut());     
    navigate("/login", { replace: true });
  };

  return (
    <Button danger onClick={handleLogout}>
      Logout
    </Button>
  );
};

export default LogoutButton;