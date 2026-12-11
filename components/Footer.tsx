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
    <footer className="bg-[#050506] border-t border-white/[0.08] pt-12 pb-10 sm:pt-12 sm:pb-9 px-5 sm:px-6">
      <div className="max-w-[1120px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12 mb-8 sm:mb-10">
          <div className="lg:max-w-[270px] shrink-0">
            <Link
              href="/"
              className="inline-block font-serif text-[23px] leading-none tracking-[-0.02em] text-slash-silver hover:opacity-90 transition-opacity duration-200 mb-3"
            >
              {biography.name}
            </Link>
            <p className="font-serif italic text-[16px] text-zinc-400 leading-[1.48] max-w-[270px]">
              &ldquo;{biography.quote}&rdquo;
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
