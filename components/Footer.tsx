import Link from "next/link";
import { Mail } from "runeicons-react";
import { BrandLogo } from "runeicons-react/brands";
import { siteContent } from "../data/siteContent";

export default function Footer() {
  const { biography, columns, social, copyright } = siteContent.footer;

  const getSocialIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "linkedin":
        return (
          <span className="inline-flex grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-200">
            <BrandLogo name="linkedin" size={16} title="LinkedIn" />
          </span>
        );
      case "instagram":
        return (
          <span className="inline-flex grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-200">
            <BrandLogo name="instagram" size={16} title="Instagram" />
          </span>
        );
      case "gmail":
        return (
          <span className="inline-flex text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200">
            <Mail size={16} />
          </span>
        );
      case "youtube":
        return (
          <span className="inline-flex grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-200">
            <BrandLogo name="youtube" size={16} title="YouTube" />
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#050506] border-t border-white/[0.08] pt-10 pb-8 px-4 sm:px-6">
      <div className="max-w-[1120px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] gap-x-6 gap-y-8 lg:gap-8 mb-8 sm:mb-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-serif text-[22px] tracking-[-0.02em] text-white hover:text-[#E7CB73] transition-colors duration-200 mb-2.5"
            >
              {biography.name}
            </Link>
            <p className="font-serif italic text-[16px] text-zinc-400 leading-[1.45] max-w-[235px]">
              &ldquo;{biography.quote}&rdquo;
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-zinc-200 font-medium text-[12px] mb-3.5 sm:mb-4 tracking-[-0.01em]">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-1 sm:gap-2.5 text-[12.5px] sm:text-[12px] text-zinc-500">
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
                          className="inline-block py-1.5 sm:py-0 hover:text-[#E7CB73] transition-colors duration-200"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-block py-1.5 sm:py-0 hover:text-[#E7CB73] transition-colors duration-200"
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

        <div className="border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-[12px]">
            &copy; {new Date().getFullYear()} {copyright}
          </p>
          <div className="flex items-center gap-2 sm:gap-3">
            {social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
              >
                {getSocialIcon(item.icon)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
