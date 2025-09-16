"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const ChatWidget = () => {
  const [isShown, setIsShown] = useState(false);
  const handleClick = (event) => {
    setIsShown((current) => !current);
  };

  // Loop through 3 items
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentItemIndex((index) => (index + 1) % 3);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  // Loop through 3 items

  return (
    <>
      <section>
        <div className="ChatBox">
          {isShown && (
            <div className="chatOptions">
              <Link
                href="https://www.instagram.com"
                target="_blank"
                className="icons instagram mb-3 relative group"
                onClick={handleClick}
              >
                <Image
                  src="/instagram_icon.svg"
                  alt="img"
                  width={22}
                  height={22}
                />
                <span className="tooltip">Instagram</span>
              </Link>

              <Link
                href="https://www.facebook.com"
                target="_blank"
                className="icons messanger mb-3 relative group"
                onClick={handleClick}
              >
                <Image src="/messanger.svg" width={22} height={22} alt="img" />
                <span className="tooltip">Messenger</span>
              </Link>

              <Link
                href="https://wa.me/8801700000000?text=Hello"
                target="_blank"
                className="icons whatsApp mb-3 relative group"
                onClick={handleClick}
              >
                <Image
                  src="/whatsapp_icon.svg"
                  width={22}
                  height={22}
                  alt="img"
                />
                <span className="tooltip">WhatsApp</span>
              </Link>
            </div>
          )}

          <button
            onClick={handleClick}
            className="fadeOutBackground ChatBtn border-0 bg-[#FAA533]"
          >
            <div
              className={`item ${
                currentItemIndex === 2 ? "fadeIn" : "fadeOut"
              }`}
            >
              <Image
                src="/instagram_icon.svg"
                width={22}
                height={22}
                alt="img"
              />
            </div>
            <div
              className={`item ${
                currentItemIndex === 1 ? "fadeIn" : "fadeOut"
              }`}
            >
              <Image src="/messanger.svg" width={22} height={22} alt="img" />
            </div>
            <div
              className={`item ${
                currentItemIndex === 0 ? "fadeIn" : "fadeOut"
              }`}
            >
              <Image
                src="/whatsapp_icon.svg"
                width={22}
                height={22}
                alt="img"
              />
            </div>
          </button>
        </div>
      </section>
    </>
  );
};

export default ChatWidget;
