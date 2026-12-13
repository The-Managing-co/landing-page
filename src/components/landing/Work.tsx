import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "../ui/dialog";
const work = [
  [
    "Northstar / 2026",
    "Making complexity feel inevitable",
    "Growth system + Brand",
    "bg-[#dde5d0]",
    "Team working in an open office",
  ],
  [
    "Kin / 2025",
    "A new operating system for care",
    "Strategy + Experience",
    "bg-[#c9d5ec]",
    "Two colleagues discussing a project",
  ],
  [
    "Orbital / 2025",
    "From invisible to impossible to ignore",
    "Identity + Launch",
    "bg-[#efe1c5]",
    "An open book with a process diagram",
  ],
];
export default function Work() {
  return (
    <div className="space-y-[6vw]">
      {work.map(([name, title, type, color, alt]) => {
        const src = "/" + name.split(" ")[0].toLowerCase() + ".jpg";
        return (
          <Dialog key={name}>
            <DialogTrigger className="group block w-full text-left">
              <span className={"block overflow-hidden p-[5%] " + color}>
                <Image
                  width={1324}
                  height={src === "/northstar.jpg" ? 370 : 460}
                  unoptimized
                  loading="lazy"
                  src={src}
                  alt={alt}
                  className="aspect-[2] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex items-center gap-5 border-b py-6">
                <span className="mr-auto">
                  <span className="meta block">{name}</span>
                  <span className="mt-2 block text-[max(18px,1.6vw)]">
                    {title}
                  </span>
                </span>
                <span className="meta hidden sm:block">{type}</span>
                <ArrowUpRight />
              </span>
            </DialogTrigger>
            <DialogContent className="max-w-5xl">
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>
                {name} · {type}
              </DialogDescription>
              <Image
                width={1324}
                height={src === "/northstar.jpg" ? 370 : 460}
                unoptimized
                src={src}
                alt={alt}
                className="w-full"
              />
            </DialogContent>
          </Dialog>
        );
      })}
    </div>
  );
}
