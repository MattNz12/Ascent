import React from 'react';

export const AscentLogo = ({ className }: { className?: string }) => (
    <svg 
        viewBox="0 0 320 100"
        xmlns="http://www.w3.org/2000/svg" 
        className={className}
        aria-label="Ascent Bouldering App Logo"
        role="img"
    >
        {/* Graphic part */}
        <g transform="scale(0.9) translate(0, -5)">
            {/* Rock facet 1 (darker) */}
            <path d="M73.5 6L112.5 41L101.5 98L73.5 88Z" fill="#CDD1D5"/>
            {/* Rock facet 2 (lighter) */}
            <path d="M73.5 6L41.5 45L48.5 95L73.5 88Z" fill="#F7F7F8"/>
            
            {/* Outer Frame */}
            <path d="M120 40L120 80L82.5 105L45 80L45 40L82.5 15L105 28" fill="none" stroke="#E4E6E8" strokeWidth="4" />

            {/* Holds */}
            <g>
                <path d="M98 25L103 28L100 33L95 30Z" fill="#F59E0B"/>
                <path d="M55 40L60 37L63 42L58 45Z" fill="#3B82F6"/>
                <path d="M100 60L105 58L108 63L103 65Z" fill="#F59E0B"/>
                <path d="M85 88L90 86L93 91L88 93Z" fill="#F59E0B"/>
                <path d="M55 70L60 72L57 77L52 75Z" fill="#3B82F6"/>
            </g>

            {/* Climber */}
            <g transform="translate(15, 0)">
                <path d="M68,39 C64,42 61,48 62,55 C63,65 68,70 65,78 L60,82" fill="none" stroke="#0A0E14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M62,55 C68,54 74,50 78,44 L83,30 L90,28" fill="none" stroke="#0A0E14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="70" cy="35" r="6" fill="#0A0E14" />
                <path d="M64,45 C70,48 74,55 72,60" fill="#F59E0B" />
                <path d="M63,60 L65,78 L70,75 L68,60 Z" fill="#3B82F6" />
                <rect x="71" y="58" width="5" height="6" fill="#FFFFFF" rx="1"/>
            </g>
        </g>
        
        {/* Text part */}
        <g transform="translate(135, 20)">
            <text x="0" y="30" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" fontSize="32" fontWeight="800" fill="#e4e6e8" letterSpacing="1">ASCENT</text>
            <text x="0" y="52" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" fontSize="11" fontWeight="500" fill="#a8afb9" letterSpacing="2.5">BOULDERING APP</text>
        </g>
    </svg>
);


export const MountainIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-label="Ascend Logo"
    role="img"
  >
    <path d="M5 12L0 22H10z" />
    <path d="M12 2L7 22H17z" />
    <path d="M19 12L14 22H24z" />
  </svg>
);

export const PlusIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
  </svg>
);

export const ChartBarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M2.25 13.5a.75.75 0 0 0 .75.75H6a.75.75 0 0 0 .75-.75V3a.75.75 0 0 0-.75-.75H3a.75.75 0 0 0-.75.75v10.5ZM18 3a.75.75 0 0 0-.75.75v16.5a.75.75 0 0 0 .75.75h3a.75.75 0 0 0 .75-.75V3.75a.75.75 0 0 0-.75-.75h-3ZM9.75 21a.75.75 0 0 0 .75-.75V9a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v11.25a.75.75 0 0 0 .75.75h3Z" />
    </svg>
);

export const CalendarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z" clipRule="evenodd" />
    </svg>
);

export const TrashIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.006a.75.75 0 0 1-.742.742H5.673a.75.75 0 0 1-.742-.742L3.885 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.347-9Zm5.244 0a.75.75 0 1 0-1.5-.058l-.347 9a.75.75 0 1 0 1.5.058l.347-9Z" clipRule="evenodd" />
    </svg>
);

export const CameraIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z" />
      <path fillRule="evenodd" d="M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.78.72 1.964 1.663l.31 1.238c.13.528.448.972.898 1.25l1.238.774c.944.59 1.422 1.763.972 2.723l-.774 1.682a6.75 6.75 0 0 1-1.25.898l-1.238.31c-.528.13-.972.448-1.25.898l-.774 1.238c-.59.944-1.763 1.422-2.723.972l-1.682-.774a6.75 6.75 0 0 1-.898-1.25l-.31-1.238c-.13-.528-.448-.972-.898-1.25l-1.238-.774c-.944-.59-1.422-1.763-.972-2.723l.774-1.682c.278-.45.722-.77.898-1.25l.31-1.238c.184-.943.997-1.611 1.964-1.663ZM12 5.25a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Z" clipRule="evenodd" />
    </svg>
);

export const PencilIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
        <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
    </svg>
);


export const HomeIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z" />
        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.43Z" />
    </svg>
);

export const ClockIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
    </svg>
);

export const UserIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
    </svg>
);

export const StarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006Z" clipRule="evenodd" />
    </svg>
);

export const ListBulletIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
    </svg>
);

export const ClipboardIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M10.5 3A2.5 2.5 0 0 0 8 5.5V6h8v-.5A2.5 2.5 0 0 0 13.5 3h-3ZM8.625 4.5A1 1 0 0 1 9.5 5.5V6h5v-.5a1 1 0 0 1 1-1h-5.875Z" clipRule="evenodd" />
      <path d="M5.625 8.25a.75.75 0 0 0 0 1.5h12.75a.75.75 0 0 0 0-1.5H5.625ZM4.5 12.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 0 1.5H5.25a.75.75 0 0 1-.75-.75Z" />
      <path fillRule="evenodd" d="M3 9a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 .75.75v9A2.25 2.25 0 0 1 18.75 21H5.25A2.25 2.25 0 0 1 3 18.75v-9ZM4.5 9.75v9a.75.75 0 0 0 .75.75h13.5a.75.75 0 0 0 .75-.75v-9H4.5Z" clipRule="evenodd" />
    </svg>
);

export const FireIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 0 0-1.071 1.052A9.75 9.75 0 0 1 12 12.75v7.5a.75.75 0 0 1-1.5 0v-7.5a9.75 9.75 0 0 1-1.112-9.412.75.75 0 0 0-1.07-1.052 11.25 11.25 0 0 0 3.254 18.663.75.75 0 0 0 .536-1.393A9.75 9.75 0 0 1 12 14.25v-1.5a.75.75 0 0 1 1.5 0v1.5a9.75 9.75 0 0 1 .715 3.518.75.75 0 0 0 .536 1.393 11.25 11.25 0 0 0 3.254-18.663Z" clipRule="evenodd" />
    </svg>
);

export const MapPinIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 5.169-4.456 12.082 12.082 0 0 1-11.482 0 16.975 16.975 0 0 0 5.169 4.456ZM12 1.5a5.25 5.25 0 0 0-5.25 5.25c0 3.036 2.004 6.034 5.25 10.236C15.246 12.784 17.25 9.786 17.25 6.75A5.25 5.25 0 0 0 12 1.5Z" clipRule="evenodd" />
    </svg>
);

export const CogIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 5.85C8.01 6.238 7.05 6.832 6.19 7.45L4.43 6.643a1.875 1.875 0 0 0-2.31 1.031l-1.5 2.598a1.875 1.875 0 0 0 1.03 2.31l1.636.818c.11.37.194.751.257 1.138l-.42 1.87a1.875 1.875 0 0 0 1.503 2.23l2.598 1.5a1.875 1.875 0 0 0 2.23-1.502l.42-1.87c.387-.063.768-.147 1.138-.257l1.637-.818a1.875 1.875 0 0 0 1.03-2.31l-1.5-2.598a1.875 1.875 0 0 0-2.31-1.03l-1.76 1.173c-.86-.62-1.82-.121-2.86-.16C9.05 8.15 9.22 6.85 9.22 5.85l.17-1.423a1.875 1.875 0 0 0-1.85-1.567ZM12 9.75a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" clipRule="evenodd" />
    </svg>
);

export const ChevronLeftIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clipRule="evenodd" />
    </svg>
);

export const ChevronRightIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
    </svg>
);

export const CheckIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 0 1 1.04-.208Z" clipRule="evenodd" />
    </svg>
);

export const ShareIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M15.75 3.75a.75.75 0 0 0-1.5 0V4.5h-1.5a3 3 0 0 0-3 3v4.5H8.25a.75.75 0 0 0 0 1.5h1.5v4.5a3 3 0 0 0 3 3h1.5v.75a.75.75 0 0 0 1.5 0V18h1.5a.75.75 0 0 0 .75-.75V6a.75.75 0 0 0-.75-.75h-1.5V3.75Z" />
      <path fillRule="evenodd" d="M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h4.5a.75.75 0 0 0 0-1.5H4.5a1.5 1.5 0 0 1-1.5-1.5V6.75a1.5 1.5 0 0 1 1.5-1.5h10.5a1.5 1.5 0 0 1 1.5 1.5v.75a.75.75 0 0 0 1.5 0V6.75a3 3 0 0 0-3-3H4.5Z" clipRule="evenodd" />
    </svg>
);