import { useEffect, useState } from "react";
import DialogWidget from "./widgets/DialogWidget";
import { useNavigate } from "react-router-dom";
import { useUserProfile } from "../hooks/ChatQueries";

const AuthDialogComponent = () => {
  const [isOpen, setIsOpen] = useState(true);
  const { userProfileError, userProfileData } = useUserProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (userProfileError) {
      setIsOpen(true);
    } else if (userProfileData) {
      setIsOpen(false);
    }
  }, [userProfileError, userProfileData]);

  return (
    <DialogWidget isOpen={isOpen}>
      <h3 className="font-bold text-lg">Unauthorized</h3>
      <p className="py-4">Invalid or expired token, Please login again.</p>
      <div className="modal-action">
        <label
          htmlFor="clear-session"
          className="btn"
          onClick={() => navigate("/login")}
        >
          OK
        </label>
      </div>
    </DialogWidget>
  );
};

export default AuthDialogComponent;
