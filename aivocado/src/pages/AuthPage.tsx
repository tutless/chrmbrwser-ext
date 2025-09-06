import { useEffect, useMemo } from "react";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import type { User } from "../viewmodel/ChatQueryState";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const searchParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  );
  const viewModel = useChatViewModelContext();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      const userInfo = {
        id: searchParams.get("id") ? parseInt(searchParams.get("id")!) : 0,
        email: searchParams.get("email") || "",
        firstName: searchParams.get("firstName") || "",
        lastName: searchParams.get("lastName") || "",
        picture: searchParams.get("picture") || "",
        token: token,
      } as User;
      viewModel.setLoggedUser(userInfo);
      navigate("/");
    } else {
      navigate("/login");
    }
  }, [navigate, searchParams, viewModel]);

  return null;
};

export default AuthPage;
