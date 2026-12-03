type Props = { className?: string; fill?: string };

export function FlowerLogo({ className, fill = "#fff" }: Props) {
  return (
    <svg
      className={className}
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill={fill}
      stroke="#0B0B0B"
      strokeWidth="2.5"
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="32" cy="15" rx="9" ry="13" transform={`rotate(${angle} 32 32)`} />
      ))}
    </svg>
  );
}