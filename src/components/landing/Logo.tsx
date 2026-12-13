import Image from "next/image";
export default function Logo() {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-3 font-extrabold tracking-tight"
    >
      <Image src="/mark.svg" width="24" height="24" alt="" />
      The Managing Co.
    </a>
  );
}

