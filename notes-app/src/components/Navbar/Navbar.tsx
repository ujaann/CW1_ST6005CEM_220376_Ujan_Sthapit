import React, { useState } from "react";
import ProfileInfo from "../Cards/ProfileInfo";
import { useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import type { UserProfile } from "../../pages/Home/user_reponse";
import { useAuth } from "../../utils/auth_context";
import axiosInstance from "../../utils/axiosInstance";

interface NavbarProps {
  userInfo: UserProfile | null;
  onSearchNote: (query: string) => void;
  handleClearSearch: () => void;
}

const Navbar = ({ userInfo, onSearchNote, handleClearSearch }: NavbarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();

  const onLogout = async () => {
    await logoutUser();
    navigate("/login");
  };
  const logoutUser = async () => {
    try {
      // Make sure to include credentials for cookies
      const response = await axiosInstance.post("/api/user/logout");
      logout();

      return response;
    } catch (error) {
      // Even if API fails, ensure local logout
      const { logout } = useAuth();
      logout();
    }
  };

  const handleSearch = () => {
    if (searchQuery.length === 0) {
      handleClearSearch();
    }
    if (searchQuery) {
      onSearchNote(searchQuery);
    }
  };
  const onClearSearch = () => {
    setSearchQuery("");
    handleClearSearch();
  };

  

  return (
    <div className="bg-white flex items-center justify-between px-6 py-2 drop-shadow">
      <h1 className="text-xl font-medium text-black py-2">Notes</h1>
      {userInfo && (
        <SearchBar
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
          }}
          handleSearch={handleSearch}
          onClearSearch={onClearSearch}
        />
      )}
      {userInfo && <ProfileInfo userInfo={userInfo} onLogout={onLogout} />}
    </div>
  );
};

export default Navbar;
