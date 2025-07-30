import React from "react";
import { getInitials } from "../../utils/helper";
import type { UserProfile } from "../../pages/Home/user_reponse";

type ProfileInfoProps = {
  userInfo:UserProfile ;
  onLogout: () => void;
};

const ProfileInfo = ({ userInfo,onLogout }: ProfileInfoProps) => {
  
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 flex items-center justify-center rounded-full text-slate-900 font-medium bg-slate-200">
        {getInitials(userInfo.fullName)}
        {/* Initials here */}
      </div>
      <div>
        <p className="text-sm font-medium">{userInfo.fullName}</p>
        <button className="text-sm text-slate-700 underline" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileInfo;
