import type { ReactNode } from "react";

const DialogWidget = (props: { children: ReactNode; isOpen: boolean }) => {
  const { children, isOpen } = props;
  return (
    <div className="absolute top-1/2  left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-40">
      <input
        type="checkbox"
        id="clear-session"
        className="modal-toggle"
        checked={isOpen}
        onChange={(e) => e.target.checked}
      />
      <div
        className="modal backdrop:bg-white bg-transparent items-center content-center"
        role="dialog"
      >
        <div className="modal-box">{children}</div>
      </div>
    </div>
  );
};
export default DialogWidget;
