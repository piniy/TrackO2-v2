import Image from "next/image";
import { Link } from "@/i18n/navigation";
import logo from "../../../public/images/tracko2-logo.webp";

export function Logo() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center">
      <Image src={logo} alt="TraCkO₂" className="h-auto w-32 md:w-36" loading="eager" />
    </Link>
  );
}
