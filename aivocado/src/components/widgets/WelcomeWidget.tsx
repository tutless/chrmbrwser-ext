import { useMemo } from "react";
import Avatar, { genConfig } from "react-nice-avatar";

const WelcomeWidget = (props: { data: string }) => {
  const { data } = props;
  const lawyerAvatar = useMemo(() => {
    return genConfig({
      sex: "man",
      hairStyle: "thick",
      eyeStyle: "smile",
      glassesStyle: "round",
    });
  }, []);
  return (
    <div className="chat chat-end w-full">
      <div className="chat-image avatar">
        <div className="w-30 h-30 rounded-full">
          <Avatar className="w-10 h-10" {...lawyerAvatar} />
        </div>
      </div>
      <div className="chat-bubble bg-green-700">{data}</div>
    </div>
  );
};
export default WelcomeWidget;
