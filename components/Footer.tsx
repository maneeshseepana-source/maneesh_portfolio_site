import Link from "next/link";
import { FaLinkedin, FaInstagram, FaEnvelope, FaYoutube } from "react-icons/fa";
import { siteContent } from "../data/siteContent";

export default function Footer() {
  const { biography, columns, social, disclosures, copyright } =
    siteContent.footer;

  const getSocialIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "linkedin":
        return <FaLinkedin className="w-4 h-4" />;
      case "instagram":
        return <FaInstagram className="w-4 h-4" />;
      case "gmail":
        return <FaEnvelope className="w-4 h-4" />;
      case "youtube":
        return <FaYoutube className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#08080A] border-t border-white/[0.08] pt-16 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-block font-serif text-[24px] tracking-[-0.03em] text-white hover:text-[#E7CB73] transition-colors duration-200 mb-3"
            >
              {biography.name}
            </Link>
            <p className="text-zinc-500 text-[12px] leading-relaxed font-light max-w-[200px]">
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

        <div className="border-t border-white/[0.08] pt-6 pb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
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
                className="text-zinc-400 hover:text-[#E7CB73] hover:-translate-y-0.5 transition-all duration-200"
              >
                {getSocialIcon(item.icon)}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 space-y-2.5">
          {disclosures.map((line) => (
            <p key={line} className="text-[11px] text-zinc-600 leading-relaxed">
              {line}
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
