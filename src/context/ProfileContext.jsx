import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const ProfileContext =
  createContext();

export const ProfileProvider = ({
  children,
}) => {
  const [profileImage, setProfileImage] =
    useState(
      localStorage.getItem(
        "profileImage"
      ) || ""
    );

  useEffect(() => {
    localStorage.setItem(
      "profileImage",
      profileImage
    );
  }, [profileImage]);

  return (
    <ProfileContext.Provider
      value={{
        profileImage,
        setProfileImage,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () =>
  useContext(ProfileContext);