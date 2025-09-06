import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import type { User } from "../viewmodel/ChatQueryState";

const MainPageLayout = (props: { children: ReactNode }) => {
  const navigate = useNavigate();
  const viewModel = useChatViewModelContext();

  useEffect(() => {
    chrome.runtime.sendMessage(
      { action: "getLoggedUserProfile" },
      (response) => {
        console.log("Received user profile:", response.userProfile);
        if (
          response.userProfile === null ||
          response.userProfile === undefined
        ) {
          viewModel.setLoggedUser({
            email: response.userProfile?.email || "",
            firstName: response.userProfile?.firstName || "",
            lastName: response.userProfile?.lastName || "",
            picture: response.userProfile?.picture || "",
            token: response.userProfile?.token || "",
          } as User);
          navigate("/login");
        }
      }
    );
  }, [navigate, viewModel]);

  return (
    <main className="relative bg-blue-100 h-[500px] w-[400px]  justify-center m-3 rounded-lg shadow-lg ">
      {props.children}
    </main>
  );
};

export default MainPageLayout;
