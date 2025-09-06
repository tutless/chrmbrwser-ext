import { useCallback } from "react";
import MainPageLayout from "./MainPage";
import type { User } from "../viewmodel/ChatQueryState";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const viewModel = useChatViewModelContext();
  const navigate = useNavigate();
  const loginWithGoogle = useCallback(() => {
    // Implement Google login logic here
    // window.location.href = "http://localhost:8000/auth/google/callback";
    const backendUrl = "http://localhost:8000/auth/google/callback";
    chrome.identity.launchWebAuthFlow(
      {
        url: backendUrl,
        interactive: true,
      },
      (redirectUrl) => {
        // Handle the redirect URL
        if (chrome.runtime.lastError || !redirectUrl) {
          console.error("Login failed:", chrome.runtime.lastError);
          return;
        }

        const params = new URLSearchParams(new URL(redirectUrl).search);
        const token = params.get("token");
        const email = params.get("email");
        const firstName = params.get("firstName");
        const lastName = params.get("lastName");
        const picture = params.get("picture");
        const user = {
          email,
          firstName,
          lastName,
          picture,
          token,
        } as User;

        chrome.storage.local.set({ loggedUser: user });
        viewModel.setLoggedUser(user);
        navigate("/");
      }
    );
  }, [navigate, viewModel]);

  return (
    <MainPageLayout>
      <div className="flex items-center justify-center h-full text-black">
        <div className="flex flex-col items-center justify-center p-4 bg-transparent rounded w-96">
          <img className="h-40 w-40" src="/images/avocado.png" alt="Login" />
          <button className="btn mt-4 bg-blue-950" onClick={loginWithGoogle}>
            <img
              className="h-4 w-4"
              src="/images/google.png"
              alt="Login with Google"
            />
            <span className="text-sm ">Continue with Google</span>
          </button>
          <span className="mt-6 text-xs text-gray-500">
            Otherwise enter your email to sign in
          </span>
          <span className="mt-1 text-xs text-gray-500">
            or create an account
          </span>
          <div className="mt-3">
            <div className="join">
              <div>
                <label className="input validator join-item">
                  <svg
                    className="h-[1em] text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      fill="none"
                      stroke="currentColor"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </g>
                  </svg>
                  <input
                    className="text-white bg-transparent border-b border-white focus:outline-none"
                    type="email"
                    placeholder="mail@site.com"
                    required
                  />
                </label>
                <div className="validator-hint hidden">
                  Enter valid email address
                </div>
              </div>
              <button className="btn btn-neutral join-item text-white bg-green-700 hover:bg-green-600">
                <span>Continue </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainPageLayout>
  );
};

export default LoginPage;
