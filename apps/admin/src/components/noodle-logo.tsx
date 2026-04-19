type Props = {
  size?: number;
  className?: string;
};

export function NoodleLogo({ size = 48, className }: Props) {
  return (
    <span
      role="img"
      aria-label="Noodles Breakfast logo"
      className={className}
      style={{ fontSize: size, lineHeight: 1 }}
    >
      🍜
    </span>
  );
}
