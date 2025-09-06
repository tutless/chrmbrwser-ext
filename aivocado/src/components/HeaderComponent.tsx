import {
  useLocation,
  useNavigate,
  type NavigateFunction,
} from "react-router-dom";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import { useEffect, useRef, useState, type JSX } from "react";
import { ChatQueryState, type User } from "../viewmodel/ChatQueryState";
import { UserIcon } from "@heroicons/react/16/solid";

const HeaderComponent = () => {
  const viewModel = useChatViewModelContext();
  const navigate = useNavigate();
  const location = useLocation();
  const pattern = useRef(/\/(\d+)$/);
  const [loggedUser, setLoggedUser] = useState<User | null>(null);

  useEffect(() => {
    const loggedUserSubscription = viewModel
      .getLoggedUser()
      .subscribe((user) => {
        setLoggedUser(user);
      });
    return () => {
      loggedUserSubscription.unsubscribe();
    };
  }, [viewModel, viewModel.getLoggedUserValue]);
  return (
    <div className="absolute  top-0 left-0 right-0  w-full h-10 bg-green-700 rounded-tl-md rounded-tr-md shadow-lg flex justify-between items-center">
      <img src="/images/avocado.png" alt="Aivocado Logo" className="h-8 ml-2" />
      <div className="flex-1 items-center justify-evenly">
        <span className="text-green-300 text-md font-bold tracking-wider">
          AI
        </span>
        <span className="font-light text-green-50 text-sm tracking-widest">
          vocado
        </span>
      </div>
      {location.pathname == "/chats" && (
        <div className="flex-none items-center justify-end mr-3">
          <button
            className="btn btn-circle h-6 w-6 bg-green-600 border-0 hover:bg-green-500"
            onClick={() => navigate("/")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="size-3  text-green-100"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
              />
            </svg>
          </button>
        </div>
      )}
      {location.pathname == "/" && (
        <ItemNavigation
          viewModel={viewModel}
          navigate={navigate}
          userPicture={loggedUser?.picture ?? ""}
        />
      )}
      {pattern.current.test(location.pathname) && (
        <ItemNavigation
          viewModel={viewModel}
          navigate={navigate}
          userPicture={loggedUser?.picture ?? ""}
        />
      )}
    </div>
  );
};

const ItemNavigation = (props: {
  viewModel: ChatQueryState;
  navigate: NavigateFunction;
  userPicture: string | null;
}): JSX.Element => {
  const { viewModel, navigate, userPicture } = props;
  return (
    <div className="flex-none items-center justify-end mr-3">
      <div className="flex justify-between items-center w-auto h-full">
        <button
          className="btn btn-circle h-6 w-6 mr-1 bg-green-600 border-0 hover:bg-green-500"
          onClick={() => viewModel.setOpenDialog(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-3 text-green-100"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
            />
          </svg>
        </button>
        <button
          className="btn btn-circle h-6 w-6 mr-1 bg-green-600 border-0 hover:bg-green-500"
          onClick={() => navigate("/chats")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-3 text-green-100"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
            />
          </svg>
        </button>
        <div className="avatar  ">
          <div className="mask mask-squircle w-7 h-7 p-1 ml-4 bg-green-200">
            {userPicture && userPicture !== "" ? (
              <img
                src={userPicture}
                alt="User Avatar"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <UserIcon className="text-green-800" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderComponent;
