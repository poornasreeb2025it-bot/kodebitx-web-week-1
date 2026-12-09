import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export default function Button({
  children,
  href,
  variant = "primary",
  onClick,
}: ButtonProps) {
  const className = `button button-${variant} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d3f]`;

  if (href) {
    return <a className={className} href={href}>{children}</a>;
  }

  return (
    <button className={className} type="button" onClick={onClick}>
      {children}
    </button>
  );
}
