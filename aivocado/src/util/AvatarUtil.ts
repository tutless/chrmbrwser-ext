import { useMemo } from 'react';
import { genConfig } from 'react-nice-avatar';

export const AvatarUtil = () => {

    const personAvatar = useMemo(() => {
        return genConfig({
          hairStyle: "normal",
          eyeBrowStyle: "up",
          eyeStyle: "circle",
        });
      }, []);
      const lawyerAvatar = useMemo(() => {
        return genConfig({
          sex: "man",
          hairStyle: "thick",
          eyeStyle: "smile",
          glassesStyle: "round",
        });
      }, []);
      return {personAvatar,lawyerAvatar}
}