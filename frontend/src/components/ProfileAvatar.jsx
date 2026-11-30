import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";

/**
 * Renders a user's profile image when available, falling back to initials or a user icon
 * when no profile picture was uploaded or the image fails to load.
 */
const ProfileAvatar = ({
  profile,
  firstName = "",
  lastName = "",
  alt = "Profile",
  className = "w-40 h-40 rounded-full object-cover",
  iconClassName = "text-4xl",
  initialsClassName = "text-3xl",
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [profile]);

  if (profile && !imgError) {
    return (
      <img
        src={`${process.env.REACT_APP_MEDIA_LINK}/${profile}`}
        alt={alt}
        className={className}
        onError={() => setImgError(true)}
      />
    );
  }

  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();

  return (
    <div
      className={`${className} bg-blue-100 text-blue-600 flex items-center justify-center font-semibold select-none ${initialsClassName}`}
      aria-label={alt}
    >
      {initials || <FaUser className={iconClassName} />}
    </div>
  );
};

export default ProfileAvatar;
