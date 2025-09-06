import type { Conversation } from "../../viewmodel/ChatQueryState";
import Avatar from "react-nice-avatar";
import { AvatarUtil } from "../../util/AvatarUtil";
import React from "react";

const ChatWidget = (props: { chat: Conversation[] }) => {
  const { chat } = props;
  const { personAvatar, lawyerAvatar } = AvatarUtil();

  const chatMessages = chat.map((message, index) => {
    return (
      <React.Fragment key={index}>
        <div className="chat chat-start">
          <div className="chat-image avatar">
            <div className="w-30 h-30 rounded-full">
              <Avatar className="w-10 h-10" {...personAvatar} />
            </div>
          </div>
          <div className="chat chat-bubble bg-green-700">
            {message.humanMessage}
          </div>
        </div>
        <div className="chat chat-end">
          <div className="chat-image avatar">
            <div className="w-30 h-30 rounded-full">
              <Avatar className="w-10 h-10" {...lawyerAvatar} />
            </div>
          </div>
          <div className="chat chat-bubble bg-gray-300 text-gray-700">
            {message.aiResponse}
          </div>
        </div>
      </React.Fragment>
    );
  });

  return chat.length > 0 ? <>{...chatMessages} </> : <></>;
};

export default ChatWidget;
