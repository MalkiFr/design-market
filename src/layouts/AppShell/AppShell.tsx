import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  CircleHelp,
  FolderPlus,
  LayoutGrid,
  Menu,
  MessageCircle,
  Plus,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "../../shared/ui/Button/Button";
import { IconButton } from "../../shared/ui/IconButton/IconButton";
import { HowItWorksDialog } from "../../shared/ui/HowItWorksDialog";
import { SHELL_COPY } from "../../shared/config/shell-copy";
import type { AuthService } from "../../features/auth";
import { AuthDialog } from "../../features/boards/components/AuthDialog";
import { AnalysisAuthContext } from "../../features/auth/AnalysisAuthContext";
import styles from "./AppShell.module.css";

interface AppShellProps {
  readonly children: ReactNode;
  readonly authService: AuthService;
  readonly workspacePath?: string | undefined;
}

interface SidebarContentProps {
  readonly onNavigate?: () => void;
  readonly isDrawer?: boolean;
  readonly authenticated: boolean;
  readonly onAuth: () => void;
  readonly workspacePath?: string | undefined;
}

function SidebarContent({
  onNavigate,
  isDrawer = false,
  authenticated,
  onAuth,
  workspacePath,
}: SidebarContentProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isWorkspace = Boolean(
    workspacePath && location.pathname === workspacePath,
  );
  const isHome =
    location.pathname === "/" || location.pathname.startsWith("/design/");

  return (
    <div
      className={`${styles.drawerBody} ${
        isDrawer ? styles.drawerBodyInDrawer : ""
      }`}
    >
      <Link
        className={styles.brand}
        to="/"
        onClick={onNavigate}
        aria-label="design market."
      >
        <span dir="ltr" className={styles.brandName}>
          design market<span className={styles.brandPeriod}>.</span>
        </span>
      </Link>

      <Button
        className={styles.primaryAction}
        onClick={() => {
          navigate("/", { state: { newDesign: true } });
          onNavigate?.();
        }}
      >
        <Plus
          className={styles.primaryActionIcon}
          aria-hidden="true"
          strokeWidth={1.5}
        />
        {SHELL_COPY.newDesign}
      </Button>

      <p className={styles.workspaceSection}>{SHELL_COPY.workspaceSection}</p>

      <nav
        className={styles.navigation}
        aria-label={SHELL_COPY.primaryNavigationLabel}
      >
        <Link
          className={`${styles.navigationItem} ${isHome ? styles.navigationItemActive : ""}`}
          to="/"
          aria-current={isHome ? "page" : undefined}
          onClick={onNavigate}
        >
          <LayoutGrid aria-hidden="true" strokeWidth={1.5} />
          {SHELL_COPY.inspirationBoards}
        </Link>
        <button
          type="button"
          className={styles.navigationItem}
          disabled
          title="בקרוב"
        >
          <FolderPlus aria-hidden="true" strokeWidth={1.5} />
          {SHELL_COPY.personalSpace}
        </button>
      </nav>

      <section
        className={styles.conversations}
        aria-label={SHELL_COPY.conversationsSection}
      >
        <p className={styles.workspaceSection}>
          {SHELL_COPY.conversationsSection}
        </p>
        {workspacePath ? (
          <Link
            className={`${styles.navigationItem} ${isWorkspace ? styles.navigationItemActive : ""}`}
            to={workspacePath}
            aria-current={isWorkspace ? "page" : undefined}
            onClick={onNavigate}
          >
            <MessageCircle aria-hidden="true" strokeWidth={1.5} />
            {SHELL_COPY.workspace}
          </Link>
        ) : (
          <button type="button" className={styles.navigationItem} disabled>
            <MessageCircle aria-hidden="true" strokeWidth={1.5} />
            {SHELL_COPY.workspace}
          </button>
        )}
      </section>

      <div className={styles.authSection}>
        <button
          className={styles.authAction}
          type="button"
          onClick={onAuth}
          aria-haspopup={authenticated ? undefined : "dialog"}
        >
          <span className={styles.accountAvatar} aria-hidden="true">
            <UserRound size={20} strokeWidth={1.5} />
          </span>
          <span>{authenticated ? "התנתקות" : SHELL_COPY.signIn}</span>
          <ChevronLeft
            className={styles.authChevron}
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

export function AppShell({
  children,
  authService,
  workspacePath,
}: AppShellProps) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(() =>
    authService.isAuthenticated(),
  );
  const [authError, setAuthError] = useState(false);
  const pendingAuth = useRef<(() => void) | null>(null);
  const requestAuthentication = useCallback((onCancel: () => void) => {
    pendingAuth.current = onCancel;
    setAuthOpen(true);
    return () => {
      if (pendingAuth.current === onCancel) {
        pendingAuth.current = null;
        setAuthOpen(false);
      }
    };
  }, []);
  const closeAuth = () => {
    const cancel = pendingAuth.current;
    pendingAuth.current = null;
    setAuthOpen(false);
    cancel?.();
  };
  const completeAuth = () => {
    pendingAuth.current = null;
    setAuthenticated(true);
    setAuthOpen(false);
  };
  const handleAuth = () => {
    setAuthError(false);
    if (authenticated) {
      void authService
        .signOut()
        .then(() => setAuthenticated(false))
        .catch(() => setAuthError(true));
    } else {
      setIsDrawerOpen(false);
      setAuthOpen(true);
    }
  };
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const howItWorksRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const dialogScrollRef = useRef({ x: 0, y: 0 });
  const pendingBoardFocusRef = useRef(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeHowItWorks = () => {
    setIsHowItWorksOpen(false);
    window.requestAnimationFrame(() => {
      window.scrollTo(dialogScrollRef.current.x, dialogScrollRef.current.y);
      howItWorksRef.current?.focus();
    });
  };

  const openHowItWorks = () => {
    dialogScrollRef.current = {
      x: window.scrollX,
      y: window.scrollY,
    };
    setIsHowItWorksOpen(true);
  };

  const chooseFromHowItWorks = () => {
    setIsHowItWorksOpen(false);

    if (location.pathname === "/") {
      window.requestAnimationFrame(() => {
        const target = document.getElementById("board-discovery");
        if (target) {
          const rect = target.getBoundingClientRect();
          if (rect.top < 0 || rect.bottom > window.innerHeight) {
            target.scrollIntoView({
              behavior:
                typeof window.matchMedia === "function" &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "auto"
                  : "smooth",
              block: "start",
            });
          }
          target.focus({ preventScroll: true });
        }
      });
      return;
    }

    pendingBoardFocusRef.current = true;
    navigate("/");
  };
  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusableElements = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements.at(-1);

        if (!firstElement || !lastElement) {
          return;
        }

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) {
      menuTriggerRef.current?.focus();
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isHowItWorksOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isHowItWorksOpen]);

  useEffect(() => {
    if (pendingBoardFocusRef.current && location.pathname === "/") {
      pendingBoardFocusRef.current = false;
      window.requestAnimationFrame(() => {
        const target = document.getElementById("board-discovery");
        target?.scrollIntoView({
          behavior:
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          block: "start",
        });
        target?.focus({ preventScroll: true });
      });
    }
  }, [location.pathname]);

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} ${styles.desktopOnly}`}>
        <SidebarContent
          authenticated={authenticated}
          onAuth={handleAuth}
          workspacePath={workspacePath}
        />
      </aside>

      <main className={styles.main}>
        <header className={styles.utilityHeader}>
          <IconButton
            ref={menuTriggerRef}
            label={SHELL_COPY.openNavigation}
            className={styles.menuTrigger}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsDrawerOpen(true)}
          >
            <Menu aria-hidden="true" strokeWidth={1.5} />
          </IconButton>
          <button
            ref={howItWorksRef}
            type="button"
            className={styles.utilityLink}
            onClick={openHowItWorks}
            aria-haspopup="dialog"
          >
            <CircleHelp
              aria-hidden="true"
              width={18}
              height={18}
              strokeWidth={1.5}
            />
            {SHELL_COPY.howItWorks}
          </button>
        </header>

        <div className={styles.content}>
          <AnalysisAuthContext.Provider
            value={{
              requiresAuthentication:
                authService.getPolicy().requiresAuthentication,
              authenticated,
              requestAuthentication,
            }}
          >
            {children}
          </AnalysisAuthContext.Provider>
        </div>
      </main>

      {isDrawerOpen && (
        <>
          <button
            className={styles.backdrop}
            type="button"
            tabIndex={-1}
            aria-label={SHELL_COPY.closeNavigation}
            onClick={closeDrawer}
          />
          <aside
            ref={drawerRef}
            id="mobile-navigation"
            className={styles.drawer}
            aria-label={SHELL_COPY.mobileNavigationLabel}
            role="dialog"
            aria-modal="true"
          >
            <div className={styles.drawerHeader}>
              <span aria-hidden="true" />
              <IconButton
                ref={drawerCloseRef}
                label={SHELL_COPY.closeNavigation}
                onClick={closeDrawer}
              >
                <X aria-hidden="true" strokeWidth={1.5} />
              </IconButton>
            </div>
            <SidebarContent
              isDrawer
              onNavigate={closeDrawer}
              authenticated={authenticated}
              onAuth={handleAuth}
              workspacePath={workspacePath}
            />
          </aside>
        </>
      )}

      {authError && <p role="alert">לא ניתן להתנתק כרגע. אפשר לנסות שוב.</p>}
      {authOpen && (
        <AuthDialog
          service={authService}
          onClose={closeAuth}
          onSuccess={completeAuth}
        />
      )}
      <HowItWorksDialog
        open={isHowItWorksOpen}
        onClose={closeHowItWorks}
        onChoose={chooseFromHowItWorks}
      />
    </div>
  );
}
