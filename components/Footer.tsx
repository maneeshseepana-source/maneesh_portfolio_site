import Image from "next/image";
import Link from "next/link";
import { siteContent } from "../data/siteContent";

export default function Footer() {
  const { biography, columns, copyright } = siteContent.footer;

  return (
    <footer className="bg-[#050506] border-t border-white/[0.08] pt-12 pb-10 sm:pt-12 sm:pb-9 px-5 sm:px-6">
      <div className="max-w-[1120px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12 mb-8 sm:mb-10">
          <div className="shrink-0 flex flex-col items-start gap-2.5">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 hover:opacity-95 transition-opacity duration-200"
            >
              <Image
                src="/maneesh-avatar.webp"
                alt=""
                width={28}
                height={28}
                unoptimized
                className="w-7 h-7 rounded-full shrink-0"
              />
              <span className="font-serif text-[22px] leading-none tracking-[-0.02em] text-slash-silver">
                {biography.name}
              </span>
            </Link>

            <p className="text-[12.5px] sm:text-[12px] text-zinc-500">
              Contact me:{" "}
              <a
                href={`mailto:${biography.email}`}
                className="inline-block py-1 sm:py-0 text-zinc-300 hover:text-[#E7CB73] transition-colors duration-200"
              >
                {biography.email}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:items-start gap-x-6 gap-y-7 sm:gap-8 lg:gap-12 xl:gap-14">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[#E7CB73] font-medium text-[12px] mb-3 sm:mb-3.5 tracking-[0.01em]">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-1 sm:gap-2 text-[12.5px] sm:text-[12px] text-zinc-400">
                  {column.links.map((link) => {
                    const isExternal =
                      link.href.startsWith("http") ||
                      link.href.startsWith("mailto:");
                    return (
                      <li key={link.name}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block py-1 sm:py-0 whitespace-nowrap hover:text-[#E7CB73] transition-colors duration-200"
                          >
                            {link.name}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="inline-block py-1 sm:py-0 whitespace-nowrap hover:text-[#E7CB73] transition-colors duration-200"
                          >
                            {link.name}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-6 flex justify-center items-center text-center">
          <p className="text-zinc-500 text-[12px]">
            &copy; {new Date().getFullYear()} {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
