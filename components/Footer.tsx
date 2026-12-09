import Link from "next/link";
import { Mail } from "runeicons-react";
import { BrandLogo } from "runeicons-react/brands";
import { siteContent } from "../data/siteContent";

export default function Footer() {
  const { biography, columns, social, copyright } =
    siteContent.footer;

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
    <footer className="bg-[#050506] border-t border-white/[0.08] pt-16 pb-12 px-6">
      <div className="max-w-[1120px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-block font-serif text-[24px] tracking-[-0.03em] text-white hover:text-[#E7CB73] transition-colors duration-200 mb-3"
            >
              {biography.name}
            </Link>
            <p className="text-zinc-500 text-[12px] leading-relaxed max-w-[200px]">
              {biography.role}
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-zinc-200 font-medium text-[12px] mb-4 tracking-[-0.01em]">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-2.5 text-[12px] text-zinc-500">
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
                          className="hover:text-[#E7CB73] transition-colors duration-200"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="hover:text-[#E7CB73] transition-colors duration-200"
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
          <div className="flex items-center gap-4">
            {social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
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
