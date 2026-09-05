import icon from "../../assets/icon.png";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

export const CONTACT_EMAIL = "outfromrest@gmail.com";

async function copyEmail() {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      return;
    } catch {
      // Fall through to the compatibility copy method below.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = CONTACT_EMAIL;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

export function ContactLink({ className = "" }) {
  const handleCopy = async () => {
    await copyEmail();
  };

  return (
    <button
      className={`contact-link ${className}`}
      type="button"
      onClick={handleCopy}
      aria-label="复制作者邮箱"
    >
      {CONTACT_EMAIL}
    </button>
  );
}

export function Arrow() {
  return <ArrowUpRight aria-hidden="true" />;
}

export default function Header({ dark, onToggleTheme }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top">
        <img src={icon} alt="" />
        <span>TES</span>
      </a>
      <nav aria-label="主要导航">
        <a href="#product">工作台</a>
        <a href="#workflow">工作流</a>
        <a href="#features">能力</a>
        <a href="#engineering">工程</a>
      </nav>
      <div className="nav-actions">
        <ContactLink
          className="header-contact"
        />
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="切换主题"
        >
          {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
