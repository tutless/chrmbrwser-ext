import Avatar from "react-nice-avatar";
import { AvatarUtil } from "../../util/AvatarUtil";

const HmessageWidget = (props: { data: string }) => {
  const { personAvatar, lawyerAvatar } = AvatarUtil();

  return (
    <>
      <div className="chat chat-start">
        <div className="chat-image avatar">
          <div className="w-30 h-30 rounded-full">
            <Avatar className="w-10 h-10" {...personAvatar} />
          </div>
        </div>
        <div className="chat-bubble bg-green-700">{props.data}</div>
      </div>
      <div className="chat chat-end">
        <div className="chat-image avatar">
          <div className="w-30 h-30 rounded-full">
            <Avatar className="w-10 h-10" {...lawyerAvatar} />
          </div>
        </div>
        <div className="chat-bubble bg-gray-300 text-gray-700">
          <span className="loading loading-dots loading-sm"></span>
        </div>
      </div>
    </>
  );
};

export default HmessageWidget;
