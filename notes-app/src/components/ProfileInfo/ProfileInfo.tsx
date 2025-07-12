import React from "react";
import { getInitials } from "../../utils/helper";

type ProfileInfoProps = {
  onLogout: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const ProfileInfo = ({ onLogout }: ProfileInfoProps) => {
  const name = "Ujan Sthapit";
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 flex items-center justify-center rounded-full text-slate-900 font-medium bg-slate-200">
        {getInitials(name)}
        {/* Initials here */}
      </div>
      <div>
        <p className="text-sm font-medium">William</p>
        <button className="text-sm text-slate-700 underline" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileInfo;
