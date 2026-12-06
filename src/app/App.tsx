import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { AppShell } from "../layouts/AppShell";
import { HomePage } from "../pages/HomePage";
import { DesignWorkspacePage } from "../pages/DesignWorkspacePage";
import {
  createMockApplicationServices,
  type MockApplicationServices,
} from "./services";
import styles from "./App.module.css";

interface Session {
  readonly id: string;
  readonly workspaceKey: string;
  readonly boardPath: string;
}

function ApplicationRoutes({
  services,
}: {
  readonly services: MockApplicationServices;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [lastSession, setLastSession] = useState<Session>();
  const gallery = /^\/design\/[^/]+$/.test(location.pathname);
  const chatPath = lastSession ? `/chat/${lastSession.id}` : undefined;
  const chat = Boolean(chatPath && location.pathname === chatPath);
  const draftKey = `gallery-${location.key}`;
  const workspaces = [
    ...(lastSession
      ? [
          {
            key: lastSession.workspaceKey,
            path: lastSession.boardPath,
            active: chat,
          },
        ]
      : []),
    ...(gallery
      ? [{ key: draftKey, path: location.pathname, active: true }]
      : []),
  ];

  useEffect(() => {
    if (!gallery && !chat) {
      document
        .querySelector("main")
        ?.scrollTo?.({ top: 0, behavior: "instant" });
    }
  }, [gallery, chat, location.key]);

  return (
    <AppShell authService={services.auth} workspacePath={chatPath}>
      {!gallery && !chat && (
        <Routes>
          <Route
            path="/"
            element={<HomePage boardService={services.boards} />}
          />
          <Route
            path="*"
            element={
              <section aria-label="דף לא נמצא">
                <h1 className={styles.temporaryHeading}>השיחה אינה זמינה</h1>
                <button type="button" onClick={() => navigate("/")}>
                  למרחבי השראה
                </button>
              </section>
            }
          />
        </Routes>
      )}
      {workspaces.map((workspace) => (
        <div key={workspace.key} hidden={!workspace.active}>
          <Routes location={workspace.path}>
            <Route
              path="/design/:boardId"
              element={
                <DesignWorkspacePage
                  active={workspace.active}
                  boardService={services.boards}
                  pinService={services.pins}
                  analysisService={services.analysis}
                  onSessionStart={() => {
                    const id = crypto.randomUUID();
                    setLastSession({
                      id,
                      workspaceKey: workspace.key,
                      boardPath: workspace.path,
                    });
                    navigate(`/chat/${id}`, { replace: true });
                  }}
                  onSessionDecline={() => {
                    if (lastSession?.workspaceKey === workspace.key) {
                      setLastSession(undefined);
                      navigate(workspace.path, { replace: true });
                    }
                  }}
                />
              }
            />
          </Routes>
        </div>
      ))}
    </AppShell>
  );
}

export function App() {
  const [services] = useState(() =>
    createMockApplicationServices({
      requiresAuthentication: !(
        import.meta.env.DEV && import.meta.env.VITE_DESIGN_PREVIEW === "true"
      ),
    }),
  );

  useEffect(() => {
    document.documentElement.lang = "he";
    document.documentElement.dir = "rtl";
  }, []);

  return (
    <BrowserRouter>
      <ApplicationRoutes services={services} />
    </BrowserRouter>
  );
}
