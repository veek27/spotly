export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rounded square background */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="#FF3D2E"
      />
      {/* Map pin icon */}
      <path
        d="M24 12C19.58 12 16 15.58 16 20C16 26.5 24 36 24 36C24 36 32 26.5 32 20C32 15.58 28.42 12 24 12ZM24 23C22.34 23 21 21.66 21 20C21 18.34 22.34 17 24 17C25.66 17 27 18.34 27 20C27 21.66 25.66 23 24 23Z"
        fill="white"
      />
    </svg>
  );
}
