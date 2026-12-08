import Link from "next/link";
import { FaLinkedin, FaInstagram, FaEnvelope, FaYoutube } from "react-icons/fa";
import { siteContent } from "../data/siteContent";

export default function Footer() {
  const { biography, columns, social, copyright } = siteContent.footer;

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
    <footer className="bg-[#050507] border-t border-white/[0.08] pt-20 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="font-medium text-[#FAFAFA] text-[17px] tracking-[-0.02em]">
                {biography.name}
              </span>
            </div>
            <p className="text-zinc-400 text-[14px] leading-relaxed font-light max-w-xs">
              {biography.role}
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-mono text-zinc-500 uppercase tracking-[0.18em] text-[11px] mb-5">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-3.5 text-[14px] text-zinc-400">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.07] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-[13px]">
            &copy; {new Date().getFullYear()} {copyright}
          </p>
          <div className="flex items-center gap-3">
            {social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-zinc-400 hover:text-[#E7CB73] hover:border-[#D4AF37]/40 transition-colors"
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
