import { useEffect } from "react";

const LoggedUser = () => {
  useEffect(() => {
    chrome.storage.local.get(["loggedUser"], (result) => {
      if (result.loggedUser) {
        // User is logged in, you can use the user data
        console.log("Logged user:", result.loggedUser);
      } else {
        // No user is logged in
        console.log("No user is logged in");
      }
    });
  }, []);

  return null;
};

export default LoggedUser;
