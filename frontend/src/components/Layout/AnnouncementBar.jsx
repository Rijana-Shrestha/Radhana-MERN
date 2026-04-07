import React from "react";

const AnnouncementBar = () => {
  const announcementText =
    "🎨 Premium Laser Engraving &nbsp;|&nbsp; 📦 Custom Wooden &amp; Acrylic Products &nbsp;|&nbsp; 🎁 Perfect Gifts &nbsp;|&nbsp; 📞 +977 9823939106 &nbsp;|&nbsp; 🚚 Fast Delivery Kathmandu &nbsp;|&nbsp; 💳 eSewa · Khalti · FonePay Accepted";

  return (
    <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-gray-800 py-2.5 px-4 overflow-hidden sticky top-0 z-[70]">
      <div className="flex whitespace-nowrap animate-scroll">
        <p className="font-sub text-xs md:text-sm font-medium inline-block pr-20">
          {announcementText}
        </p>
        <p className="font-sub text-xs md:text-sm font-medium inline-block pr-20">
          {announcementText}
        </p>
      </div>
    </div>
  );
};

export default AnnouncementBar;
