import { useCallback, useEffect, useState } from "react";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import DialogWidget from "./widgets/DialogWidget";

const NewDialogComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const viewModel = useChatViewModelContext();

  const callBackCancel = useCallback(
    () => viewModel.setOpenDialog(false),
    [viewModel]
  );
  const callBackOk = useCallback(() => {
    viewModel.setOpenDialog(false);
    viewModel.setLoading(true);
    viewModel.clearChatConversation();
    viewModel.setQuery(null);
    viewModel.setSessionId(uuidv4());
    navigate("/");
    console.log("about to clear");
  }, [navigate, viewModel]);

  useEffect(() => {
    const openDialog = viewModel
      .getOpenDialog()
      .subscribe((isOpen) => setIsOpen(isOpen));
    return () => openDialog.unsubscribe();
  }, [viewModel, isOpen]);

  return (
    <DialogWidget isOpen={isOpen}>
      <h3 className="font-bold text-lg">New Session</h3>
      <p className="py-4">Clear Chat Session?</p>
      <div className="modal-action">
        <label htmlFor="clear-session" className="btn" onClick={callBackCancel}>
          Cancel
        </label>
        <label htmlFor="clear-session" className="btn" onClick={callBackOk}>
          OK
        </label>
      </div>
    </DialogWidget>
  );

  // return (
  //   <div className="absolute top-1/2  left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-40">
  //     <input
  //       type="checkbox"
  //       id="clear-session"
  //       className="modal-toggle"
  //       checked={isOpen}
  //       onChange={(e) => e.target.checked}
  //     />
  //     <div
  //       className="modal backdrop:bg-white bg-transparent items-center content-center"
  //       role="dialog"
  //     >
  //       <div className="modal-box">
  //         <h3 className="font-bold text-lg">New Session</h3>
  //         <p className="py-4">Clear Chat Session?</p>
  //         <div className="modal-action">
  //           <label
  //             htmlFor="clear-session"
  //             className="btn"
  //             onClick={callBackCancel}
  //           >
  //             Cancel
  //           </label>
  //           <label htmlFor="clear-session" className="btn" onClick={callBackOk}>
  //             OK
  //           </label>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
};

export default NewDialogComponent;
