import { useState, useRef, useEffect } from "react";
import { ChevronDown, House, ListCheck } from "lucide-react";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { NavLink } from "react-router";
import { PATHS } from "../../paths";
import "./Navbar.css";

function RegularMenuItem({ item, handleKeyDown, tabStopId, setTabStopId }) {
  return (
    <NavLink
      data-item-id={item.id}
      to={item.href}
      className="navbar-link"
      role="menuitem"
      tabIndex={tabStopId === item.id ? 0 : -1}
      onFocus={() => setTabStopId(item.id)}
      onKeyDown={(e) => handleKeyDown(e, item.id, false)}
    >
      <item.icon className="navbar-icon" />
      {item.label}
    </NavLink>
  );
}

function DropdownMenuItem({
  handleSubmenuKeyDown,
  handleKeyDown,
  activeDropdown,
  setActiveDropdown,
  tabStopId,
  setTabStopId,
  closeSubmenu,
  item,
}) {
  return (
    <>
      <button
        id={`menu-button-${item.id}`}
        data-item-id={item.id}
        type="button"
        className="navbar-button"
        role="menuitem"
        aria-haspopup="true"
        aria-expanded={activeDropdown === item.id}
        tabIndex={tabStopId === item.id ? 0 : -1}
        onFocus={() => setTabStopId(item.id)}
        onKeyDown={(e) => handleKeyDown(e, item.id, true)}
        onClick={() =>
          setActiveDropdown(activeDropdown === item.id ? null : item.id)
        }
        onPointerEnter={(e) =>
          e.pointerType === "mouse" && setActiveDropdown(item.id)
        }
      >
        <item.icon className="navbar-icon" />
        {item.label}
        <ChevronDown
          className={`navbar-chevron ${activeDropdown === item.id ? "navbar-chevron--rotated" : ""}`}
        />
      </button>

      {activeDropdown === item.id && (
        <DropDownMenu
          handleSubmenuKeyDown={handleSubmenuKeyDown}
          setActiveDropdown={setActiveDropdown}
          closeSubmenu={closeSubmenu}
          item={item}
        />
      )}
    </>
  );
}

function DropDownMenu({
  handleSubmenuKeyDown,
  setActiveDropdown,
  closeSubmenu,
  item,
}) {
  return (
    <div
      data-submenu={item.id}
      className="navbar-dropdown"
      role="menu"
      aria-orientation="vertical"
      aria-labelledby={`menu-button-${item.id}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="navbar-dropdown-content">
        {item.children.map((child, index) => (
          <NavLink
            key={child.id}
            data-submenu-index={index}
            to={child.href}
            className="navbar-dropdown-item"
            role="menuitem"
            tabIndex={-1}
            onClick={() => closeSubmenu(item.id)}
            onKeyDown={(e) =>
              handleSubmenuKeyDown(e, item.id, item.children, index)
            }
          >
            {child.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [tabStopId, setTabStopId] = useState(PATHS.HOME.id);
  const menubarRef = useRef(null);
  const { _ } = useLingui();

  const navItems = [
    {
      ...PATHS.HOME,
      icon: House,
      label: _(msg`Accueil`),
    },
    {
      ...PATHS.TODOS,
      icon: ListCheck,
      label: _(msg`Tâches`),
      children: [
        {
          ...PATHS.TODOS,
          label: _(msg`Tâches`),
        },
        {
          ...PATHS.ARCHIVES,
          label: _(msg`Tâches archivées`),
        },
      ],
    },
  ];

  const focusMenuItem = (itemId) => {
    const menuItem = menubarRef.current?.querySelector(
      `[data-item-id="${itemId}"]`,
    );
    menuItem?.focus();
  };

  const closeSubmenu = (parentId) => {
    setActiveDropdown(null);
    focusMenuItem(parentId);
  };

  const focusSubmenuItem = (parentId, index) => {
    const submenuItem = menubarRef.current?.querySelector(
    `[data-submenu="${parentId}"] [data-submenu-index="${index}"]`,
    );
    submenuItem?.focus();
   };

  const handleKeyDown = (event, itemId, hasChildren = false) => {
    const currentIndex = navItems.findIndex((item) => item.id === itemId);

    switch (event.key) {
        case "ArrowRight": {
            event.preventDefault();
            const nextIndex =
            currentIndex < navItems.length - 1 ? currentIndex + 1 : 0;
            setActiveDropdown(null);
            focusMenuItem(navItems[nextIndex].id);
            break;
        }

        case "ArrowLeft": {
            event.preventDefault();
            const previousIndex =
            currentIndex > 0 ? currentIndex - 1 : navItems.length - 1;
            setActiveDropdown(null);
            focusMenuItem(navItems[previousIndex].id);
            break;
        }

        case "ArrowDown":
        if (hasChildren) {
            event.preventDefault();
            setActiveDropdown(itemId);
            setTimeout(() => focusSubmenuItem(itemId, 0), 0);
        }
        break;

        case "Enter":
        case " ":
        if (hasChildren) {
            event.preventDefault();
            setActiveDropdown(activeDropdown === itemId ? null : itemId);
        }
        break;

        case "Escape":
        case "Tab":
        setActiveDropdown(null);
        break;
        }
    };

  const handleSubmenuKeyDown = (event, parentId, children, currentIndex) => {
    switch (event.key) {
        case "ArrowDown": {
            event.preventDefault();
            const nextIndex =
            currentIndex < children.length - 1 ? currentIndex + 1 : 0;
            focusSubmenuItem(parentId, nextIndex);
            break;
        }

        case "ArrowUp": {
            event.preventDefault();
            const previousIndex =
            currentIndex > 0 ? currentIndex - 1 : children.length - 1;
            focusSubmenuItem(parentId, previousIndex);
            break;
        }

        case "ArrowLeft":
        case "Escape":
        event.preventDefault();
        closeSubmenu(parentId);
        break;

        case "Tab":
        setActiveDropdown(null);
        break;
    }
};

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menubarRef.current && !menubarRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar" aria-label={_(msg`Navigation principale`)}>
      <div
        ref={menubarRef}
        className="navbar-menubar"
        role="menubar"
        aria-label={_(msg`Menu principal`)}
      >
        {navItems.map((item) => (
          <div key={item.id} className="navbar-item" role="none">
            {item.children ? (
              <DropdownMenuItem
                handleKeyDown={handleKeyDown}
                handleSubmenuKeyDown={handleSubmenuKeyDown}
                item={item}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                tabStopId={tabStopId}
                setTabStopId={setTabStopId}
                closeSubmenu={closeSubmenu}
              />
            ) : (
              <RegularMenuItem
                item={item}
                handleKeyDown={handleKeyDown}
                tabStopId={tabStopId}
                setTabStopId={setTabStopId}
              />
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}