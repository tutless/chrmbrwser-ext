import Avatar from "react-nice-avatar";
import { AvatarUtil } from "../../util/AvatarUtil";

const LoadingWidget = () => {
  const { lawyerAvatar } = AvatarUtil();

  return (
    <div className="chat chat-end">
      <div className="chat-image avatar">
        <div className="w-30 h-30 rounded-full">
          <Avatar className="w-10 h-10" {...lawyerAvatar} />
        </div>
      </div>
      <div className="chat-bubble bg-green-700">
        <span className="loading loading-dots loading-sm"></span>
      </div>
    </div>
  );
};

export default LoadingWidget;
