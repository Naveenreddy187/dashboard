import { useState } from "react";

const UserDropdown = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <img
        src="https://i.pravatar.cc/40"
        alt="user"
        className="w-10 h-10 rounded-full cursor-pointer"
        onClick={() => setOpen(!open)}
      />

      {open && (
        <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg w-40 p-2">
          <p className="p-2 hover:bg-gray-100 rounded cursor-pointer">
            Profile
          </p>

          <p className="p-2 hover:bg-gray-100 rounded cursor-pointer">
            Logout
          </p>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;