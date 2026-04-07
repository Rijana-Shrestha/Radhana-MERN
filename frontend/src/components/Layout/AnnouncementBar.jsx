import React from "react";

const AnnouncementBar = () => {
  const announcementText =
    "🎨 Premium Laser Engraving  |  📦 Custom Wooden & Acrylic Products  |  🎁 Perfect Gifts  |  📞 +977 9823939106  |  🚚 Fast Delivery Kathmandu  |  💳 eSewa · Khalti · FonePay Accepted  |  ✨ Premium Laser Engraving  |  📦 Custom Wooden & Acrylic Products  |  🎁 Perfect Gifts  |  📞 +977 9823939106  |  🚚 Fast Delivery Kathmandu  |  💳 eSewa · Khalti · FonePay Accepted";

  return (
    <div
      style={{ position: "sticky", top: 0, zIndex: 70 }}
      className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-gray-800 py-2.5 px-4 overflow-hidden"
    >
      <div className="flex whitespace-nowrap animate-scroll">
        <span className="font-sub text-xs md:text-sm font-medium inline-block pr-16">
          {announcementText}
        </span>
        <span className="font-sub text-xs md:text-sm font-medium inline-block pr-16">
          {announcementText}
        </span>
      </div>
    </div>
  );
};

export default AnnouncementBar;
