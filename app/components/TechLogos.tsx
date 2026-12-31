"use client";

import React from "react";

export function renderTechLogo(id: string, size = 24): React.ReactNode {
  switch (id) {
    case "swift":
    case "kotlin":
      return <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill={id === "swift" ? "#C44520" : "#7044BD"} />
        <text x="16" y="21" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">{id === "swift" ? "Sw" : "Kt"}</text>
      </svg>;
    case "typescript":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="6" fill="#3178C6" />
          <path
            d="M9.5 14.5H16.5V16.8H14.2V25H11.8V16.8H9.5V14.5ZM23.8 16.4C23.1 16 22.2 15.8 21.4 15.8C20.4 15.8 19.9 16.2 19.9 16.8C19.9 17.5 20.5 17.8 21.9 18.4C23.9 19.2 24.9 20.1 24.9 21.9C24.9 23.9 23.3 25.2 20.7 25.2C19.4 25.2 18.1 24.9 17.2 24.4V21.9C18.1 22.5 19.4 22.9 20.5 22.9C21.6 22.9 22.3 22.5 22.3 21.8C22.3 21.1 21.7 20.7 20.2 20.1C18.3 19.3 17.3 18.4 17.3 16.7C17.3 14.8 18.9 13.6 21.3 13.6C22.4 13.6 23.1 13.8 23.8 14.1V16.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="6" fill="#F7DF1E" />
          <path
            d="M14.8 21.6C14.8 23.8 13.5 24.9 11.4 24.9C10 24.9 8.9 24.2 8.4 23.1L10.3 21.9C10.6 22.5 10.9 22.9 11.5 22.9C12.2 22.9 12.5 22.6 12.5 21.4V14.3H14.8V21.6ZM20.5 24.9C18.7 24.9 17.4 24 16.7 22.6L18.6 21.5C19.1 22.3 19.6 22.8 20.6 22.8C21.5 22.8 22 22.4 22 21.8C22 21.1 21.4 20.8 20.2 20.3L19.5 20C17.7 19.2 16.7 18.3 16.7 16.5C16.7 14.8 18 13.7 20.1 13.7C21.6 13.7 22.7 14.2 23.5 15.4L21.7 16.6C21.3 15.9 20.8 15.6 20.1 15.6C19.3 15.6 18.9 16 18.9 16.5C18.9 17.1 19.4 17.4 20.6 17.9L21.3 18.2C23.3 19.1 24.3 20 24.3 21.8C24.3 23.8 22.7 24.9 20.5 24.9Z"
            fill="#111111"
          />
        </svg>
      );
    case "python":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M15.9 3C10.9 3 11.2 5.2 11.2 5.2V7.6H16V8.4H8.9C8.9 8.4 5.5 8 5.5 13C5.5 18 8.5 17.8 8.5 17.8H10.3V15.4C10.3 15.4 10.2 12.4 13.3 12.4H18.4C18.4 12.4 21.3 12.5 21.3 9.6V5.8C21.3 5.8 21.7 3 15.9 3ZM13.3 4.8C13.9 4.8 14.3 5.2 14.3 5.8C14.3 6.4 13.9 6.8 13.3 6.8C12.7 6.8 12.3 6.4 12.3 5.8C12.3 5.2 12.7 4.8 13.3 4.8Z"
            fill="#3776AB"
          />
          <path
            d="M16.1 29C21.1 29 20.8 26.8 20.8 26.8V24.4H16V23.6H23.1C23.1 23.6 26.5 24 26.5 19C26.5 14 23.5 14.2 23.5 14.2H21.7V16.6C21.7 16.6 21.8 19.6 18.7 19.6H13.6C13.6 19.6 10.7 19.5 10.7 22.4V26.2C10.7 26.2 10.3 29 16.1 29ZM18.7 27.2C18.1 27.2 17.7 26.8 17.7 26.2C17.7 25.6 18.1 25.2 18.7 25.2C19.3 25.2 19.7 25.6 19.7 26.2C19.7 26.8 19.3 27.2 18.7 27.2Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "react":
    case "react-nextjs":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#00B4D8" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#00B4D8" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#00B4D8"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="#00B4D8"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "threejs":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M5 7L27 12.5L11.5 27.5L5 7Z"
            stroke="#FF5226"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M16 9.8L19.2 20L8.5 17.2L16 9.8Z"
            stroke="#FF5226"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16 9.8L11.5 27.5" stroke="#FF5226" strokeWidth="1.2" opacity="0.6" />
        </svg>
      );
    case "flutter":
    case "flutter-dart":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M17.5 3.5L6 15L9.6 18.6L24.7 3.5H17.5Z" fill="#54C5F8" />
          <path d="M17.5 14.8L11.4 20.9L15 24.5L24.7 14.8H17.5Z" fill="#54C5F8" />
          <path d="M15 24.5L18.1 27.6H25L18.5 21.1L15 24.5Z" fill="#02569B" />
        </svg>
      );
    case "cpp":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3L27.2 9.5V22.5L16 29L4.8 22.5V9.5L16 3Z" fill="#00599C" />
          <path
            d="M16 9.5C12.4 9.5 9.5 12.4 9.5 16C9.5 19.6 12.4 22.5 16 22.5C17.8 22.5 19.4 21.7 20.6 20.4L18.1 18.9C17.5 19.5 16.8 19.8 16 19.8C13.9 19.8 12.2 18.1 12.2 16C12.2 13.9 13.9 12.2 16 12.2C16.8 12.2 17.5 12.5 18.1 13.1L20.6 11.6C19.4 10.3 17.8 9.5 16 9.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M22.2 14.4H23.6V15.8H25V17.2H23.6V18.6H22.2V17.2H20.8V15.8H22.2V14.4ZM26.8 14.4H28.2V15.8H29.6V17.2H28.2V18.6H26.8V17.2H25.4V15.8H26.8V14.4Z"
            fill="#659AD2"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#009688" />
          <path
            d="M17.2 7.5L10.5 17.4H15.6L14.5 24.5L21.5 14.6H16.4L17.2 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "docker":
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="13" width="4" height="4" rx="0.8" fill="#2496ED" />
          <rect x="11" y="13" width="4" height="4" rx="0.8" fill="#2496ED" />
          <rect x="16" y="13" width="4" height="4" rx="0.8" fill="#2496ED" />
          <rect x="11" y="8" width="4" height="4" rx="0.8" fill="#2496ED" />
          <rect x="16" y="8" width="4" height="4" rx="0.8" fill="#2496ED" />
          <path
            d="M4 18.5H24.2C25.9 18.5 27.6 17.4 28.4 15.8C27.1 15.3 25.8 15.5 25 16.2C24.5 14.8 23.3 14.2 23.3 14.2C22.4 15.4 22.5 17 23.2 18.5H4C4.2 23.1 8 26 14 26C20.5 26 25.6 22.5 26.8 18.5"
            stroke="#2496ED"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
