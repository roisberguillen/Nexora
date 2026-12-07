import { NavIcon } from "./NavIcon";
import type { NavigationRoute } from "./SidebarNavigation";

const mobileItems: readonly {
  readonly icon: "overview" | "transactions" | "accounts" | "budget" | "profile";
  readonly label: string;
  readonly route: NavigationRoute;
}[] = [
  { icon: "overview", label: "Home", route: "overview" },
  { icon: "transactions", label: "Movimenti", route: "transactions" },
  { icon: "overview", label: "Analisi", route: "analytics" },
  { icon: "overview", label: "Diario", route: "journal" },
];

export function MobileBottomNavigation({
  activeRoute,
  onCreate,
}: {
  readonly activeRoute: NavigationRoute;
  readonly onCreate: () => void;
}) {
  return (
    <nav aria-label="Navigazione mobile" className="mobile-bottom-navigation">
      {mobileItems.slice(0, 2).map((item) => (
        <a
          aria-current={activeRoute === item.route ? "page" : undefined}
          className={`mobile-nav-item${activeRoute === item.route ? " is-active" : ""}`}
          href={`./#${item.route}`}
          key={item.route}
        >
          <NavIcon name={item.icon} />
          <span>{item.label}</span>
        </a>
      ))}
      <button
        aria-label="Nuovo movimento"
        className="mobile-nav-item mobile-nav-create"
        onClick={onCreate}
        type="button"
      >
        <NavIcon name="plus" />
        <span>Nuovo</span>
      </button>
      {mobileItems.slice(2).map((item) => (
        <a
          aria-current={activeRoute === item.route ? "page" : undefined}
          className={`mobile-nav-item${activeRoute === item.route ? " is-active" : ""}`}
          href={`./#${item.route}`}
          key={item.route}
        >
          <NavIcon name={item.icon} />
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
