
import Image from "next/image";

export default function FastMartLogo() {
  return (
    <Image
      src="/logos/fastmart-logo.svg"
      alt="FastMart"
      width={42}
      height={42}
      priority
    />
  );
}
