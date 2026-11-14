// Extra: React highlights the selected section in each visible index.
if (typeof React !== "undefined" && typeof ReactDOM !== "undefined") {
  const { createElement, useState } = React;

  function SectionIndex({ label, links }) {
    const [active, setActive] = useState(window.location.hash);

    return createElement(React.Fragment, null,
      createElement("h2", { className: "index-heading" }, label),
      createElement("ul", { className: "jump-links" },
        links.map(({ href, text }) => createElement("li", { key: href },
          createElement("a", {
            href,
            "aria-current": active === href ? "location" : undefined,
            onClick: () => setActive(href),
          }, text)
        ))
      )
    );
  }

  for (const menu of document.querySelectorAll("[data-section-menu]")) {
    const links = Array.from(menu.querySelectorAll("a"), (link) => ({
      href: link.getAttribute("href"),
      text: link.textContent.trim(),
    }));
    ReactDOM.createRoot(menu).render(createElement(SectionIndex, {
      label: menu.dataset.label,
      links,
    }));
  }
}
