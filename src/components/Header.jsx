import icon from "../../assets/icon.png";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { detailPages } from "../detailPages";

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

export default function Header({ home = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <a className="brand" href={`${home}#top`} onClick={closeMenu}>
        <img src={icon} alt="" />
        <span>TES</span>
      </a>
      <button
        className="header-menu-toggle"
        type="button"
        ref={menuButton}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        菜单
      </button>
      <nav id="site-navigation" aria-label="主要导航" data-open={menuOpen}>
        <a href={`${home}#product`} onClick={closeMenu}>工作台</a>
        <a href={`${home}#workflow`} onClick={closeMenu}>工作流</a>
        <a href={`${home}#features`} onClick={closeMenu}>能力</a>
        {!home && Object.entries(detailPages).map(([key, page]) => (
          <a key={key} href={`./${key}/`} onClick={closeMenu}>{page.title}</a>
        ))}
      </nav>
      <ContactLink className="header-contact" />
    </header>
  );
}
