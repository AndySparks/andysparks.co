import { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  wide?: boolean;
  prose?: boolean;
  className?: string;
};

export function Container({
  children,
  wide = false,
  prose = false,
  className = "",
}: ContainerProps) {
  const maxWidth = wide
    ? "var(--width-wide)"
    : prose
      ? "var(--width-prose)"
      : "var(--width-content)";
  return (
    <div
      className={className}
      style={{
        maxWidth,
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: "clamp(20px, 4vw, 40px)",
        paddingRight: "clamp(20px, 4vw, 40px)",
      }}
    >
      {children}
    </div>
  );
}
