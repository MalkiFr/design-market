import { useContext, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Board, BoardService } from "../../features/boards";
import { BoardNavigation } from "../../features/boards";
import type { Pin, PinService } from "../../features/pins";
import { PinGallery } from "../../features/pins";
import type { ConversationMessage } from "../../features/design-sessions";
import { GALLERY_COPY } from "../../shared/config/gallery-copy";
import { ConversationSection } from "./ConversationSection";
import styles from "./DesignWorkspacePage.module.css";
import { AnalysisAuthContext } from "../../features/auth/AnalysisAuthContext";
import type { DesignAnalysisService } from "../../features/design-analysis";
import type { DesignResult } from "../../features/design-result";

interface DesignWorkspacePageProps {
  readonly onSessionStart?: () => void;
  readonly onSessionDecline?: () => void;
  readonly active?: boolean;
  readonly boardService: BoardService;
  readonly pinService: PinService;
  readonly analysisService: DesignAnalysisService;
}

type BoardState =
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly boards: readonly Board[] }
  | { readonly status: "error" };

type PinState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly pins: readonly Pin[] }
  | { readonly status: "empty" }
  | { readonly status: "error" };

export function DesignWorkspacePage({
  active = true,
  onSessionStart,
  onSessionDecline,
  boardService,
  pinService,
  analysisService,
}: DesignWorkspacePageProps) {
  const auth = useContext(AnalysisAuthContext);
  const requiresAuth = auth?.requiresAuthentication ?? false;
  const authenticated = auth?.authenticated ?? false;
  const requestAuthentication = auth?.requestAuthentication;
  const [analysis, setAnalysis] = useState<
    | { status: "idle" | "loading" | "error" }
    | { status: "success"; result: DesignResult }
  >({ status: "idle" });
  const [confirmed, setConfirmed] = useState(false);
  const [analysisRetry, setAnalysisRetry] = useState(0);
  const { boardId } = useParams<{ boardId: string }>();
  const [boardState, setBoardState] = useState<BoardState>({
    status: "loading",
  });
  const [pinState, setPinState] = useState<PinState>({
    status: "idle",
  });
  const [selectedPinId, setSelectedPinId] = useState<string>();
  const [pinRetryVersion, setPinRetryVersion] = useState(0);
  const [boardRetryVersion, setBoardRetryVersion] = useState(0);
  const pinRequestSequence = useRef(0);
  const conversationRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const conversationFrameRef = useRef<number | undefined>(undefined);
  const [conversationMessage, setConversationMessage] =
    useState<ConversationMessage>();

  useEffect(() => {
    const controller = new AbortController();

    boardService
      .getBoards(controller.signal)
      .then((boards) => {
        if (!controller.signal.aborted) {
          setBoardState({ status: "success", boards });
        }
      })
      .catch((error: unknown) => {
        if (
          !controller.signal.aborted &&
          !(error instanceof DOMException && error.name === "AbortError")
        ) {
          setBoardState({ status: "error" });
        }
      });

    return () => controller.abort();
  }, [boardRetryVersion, boardService]);

  useEffect(() => {
    if (boardState.status !== "success") {
      return;
    }

    const activeBoard = boardState.boards.find((board) => board.id === boardId);
    if (!activeBoard || !boardId) {
      return;
    }

    const controller = new AbortController();
    const requestId = ++pinRequestSequence.current;
    queueMicrotask(() => {
      if (pinRequestSequence.current === requestId) {
        setPinState({ status: "loading" });
        setConfirmed(false);
        setAnalysis({ status: "idle" });
        setSelectedPinId(undefined);
        setConversationMessage(undefined);
      }
    });

    pinService
      .getPins(boardId, controller.signal)
      .then((pins) => {
        if (
          pinRequestSequence.current !== requestId ||
          controller.signal.aborted
        ) {
          return;
        }

        setPinState(
          pins.length > 0 ? { status: "success", pins } : { status: "empty" },
        );
      })
      .catch((error: unknown) => {
        if (
          pinRequestSequence.current === requestId &&
          !controller.signal.aborted &&
          !(error instanceof DOMException && error.name === "AbortError")
        ) {
          setPinState({ status: "error" });
        }
      });

    return () => controller.abort();
  }, [boardId, boardState, pinRetryVersion, pinService]);

  const handlePinSelect = (pin: Pin) => {
    if (selectedPinId === pin.id) {
      return;
    }

    onSessionStart?.();
    setConfirmed(false);
    setAnalysis({ status: "idle" });
    setSelectedPinId(pin.id);
    setConversationMessage({
      id: `${pin.boardId}-${pin.id}-selected-inspiration`,
      kind: "selected-inspiration",
      boardId: pin.boardId,
      pinId: pin.id,
    });
  };

  const activeBoardExists =
    boardState.status === "success" &&
    boardState.boards.some((board) => board.id === boardId);

  const selectedPin =
    pinState.status === "success" && conversationMessage
      ? pinState.pins.find(
          (pin) =>
            pin.id === conversationMessage.pinId &&
            pin.boardId === conversationMessage.boardId,
        )
      : undefined;

  useEffect(() => {
    if (
      !selectedPin ||
      selectedPin.boardId !== boardId ||
      !confirmed ||
      (requiresAuth && !authenticated)
    )
      return;
    const controller = new AbortController();
    queueMicrotask(() => {
      if (controller.signal.aborted) return;
      setAnalysis({ status: "loading" });
      void analysisService
        .analyzePin(selectedPin.id, controller.signal)
        .then((result) => {
          if (!controller.signal.aborted)
            setAnalysis({ status: "success", result });
        })
        .catch(() => {
          if (!controller.signal.aborted) setAnalysis({ status: "error" });
        });
    });
    return () => controller.abort();
  }, [
    selectedPin,
    boardId,
    analysisService,
    analysisRetry,
    confirmed,
    requiresAuth,
    authenticated,
  ]);

  const currentResult =
    analysis.status === "success" &&
    selectedPin &&
    selectedPin.boardId === boardId &&
    analysis.result.pinId === selectedPin.id;
  const awaitingAuth = Boolean(
    selectedPin &&
    selectedPin.boardId === boardId &&
    confirmed &&
    requiresAuth &&
    !authenticated,
  );

  useEffect(() => {
    if (!active || !awaitingAuth || !requestAuthentication) return;
    return requestAuthentication(() => {
      setConfirmed(false);
      setAnalysis({ status: "idle" });
    });
  }, [active, awaitingAuth, requestAuthentication, selectedPin, boardId]);

  const handleDecline = () => {
    const container = conversationRef.current?.closest<HTMLElement>("main");
    setConfirmed(false);
    setSelectedPinId(undefined);
    setConversationMessage(undefined);
    setAnalysis({ status: "idle" });
    onSessionDecline?.();
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      container?.scrollTo?.({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    });
  };

  useEffect(() => {
    if (!active || !conversationMessage || !selectedPin) {
      return;
    }

    if (conversationFrameRef.current !== undefined) {
      window.cancelAnimationFrame(conversationFrameRef.current);
    }

    conversationFrameRef.current = window.requestAnimationFrame(() => {
      const target = conversationRef.current;
      if (!target) {
        return;
      }

      const reducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const container = target.closest<HTMLElement>("main");
      if (!container || typeof container.scrollTo !== "function") {
        return;
      }

      const offset =
        Number.parseFloat(getComputedStyle(target).scrollMarginBlockStart) || 0;
      const top =
        container.scrollTop +
        target.getBoundingClientRect().top -
        container.getBoundingClientRect().top -
        container.clientTop -
        offset;

      container.scrollTo({
        top: Math.max(
          0,
          Math.min(top, container.scrollHeight - container.clientHeight),
        ),
        behavior: reducedMotion ? "instant" : "smooth",
      });
    });

    return () => {
      if (conversationFrameRef.current !== undefined) {
        window.cancelAnimationFrame(conversationFrameRef.current);
      }
    };
  }, [active, conversationMessage, selectedPin]);

  const visibleResult =
    confirmed && currentResult && !awaitingAuth && analysis.status === "success"
      ? analysis.result
      : undefined;

  useEffect(() => {
    if (!active || !visibleResult) return;
    const frame = window.requestAnimationFrame(() => {
      const target = resultRef.current;
      const container = target?.closest<HTMLElement>("main");
      if (!target || !container || typeof container.scrollTo !== "function")
        return;
      const bounds = container.getBoundingClientRect();
      const targetBounds = target.getBoundingClientRect();
      if (
        targetBounds.top >= bounds.top &&
        targetBounds.top + Math.min(targetBounds.height, 240) <= bounds.bottom
      )
        return;
      if (targetBounds.top < bounds.top) return;
      const offset = 24;
      const top =
        container.scrollTop +
        target.getBoundingClientRect().top -
        container.getBoundingClientRect().top -
        container.clientTop -
        offset;
      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      container.scrollTo({
        top: Math.max(
          0,
          Math.min(top, container.scrollHeight - container.clientHeight),
        ),
        behavior: reducedMotion ? "instant" : "smooth",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [active, visibleResult]);

  return (
    <div className={styles.page}>
      <Link className={styles.returnLink} to="/">
        <ArrowRight aria-hidden="true" strokeWidth={1.5} />
        {GALLERY_COPY.returnToRooms}
      </Link>

      <header className={styles.header}>
        <h1 className={styles.heading}>{GALLERY_COPY.heading}</h1>
        <p className={styles.supportingText}>{GALLERY_COPY.supportingText}</p>
      </header>

      {boardState.status === "loading" && (
        <p className={styles.status} role="status" aria-live="polite">
          {GALLERY_COPY.pinLoading}
        </p>
      )}

      {boardState.status === "error" && (
        <div className={styles.errorState} role="alert">
          <p>{GALLERY_COPY.pinError}</p>
          <button
            type="button"
            className={styles.retryAction}
            onClick={() => setBoardRetryVersion((version) => version + 1)}
          >
            {GALLERY_COPY.retry}
          </button>
        </div>
      )}

      {boardState.status === "success" && (
        <>
          <BoardNavigation
            boards={boardState.boards}
            activeBoardId={boardId ?? ""}
          />

          {activeBoardExists && pinState.status === "loading" && (
            <div
              className={styles.loadingGrid}
              aria-label={GALLERY_COPY.pinLoading}
              role="status"
            >
              {Array.from({ length: 6 }, (_, index) => (
                <div className={styles.loadingCard} key={index} />
              ))}
              <span className={styles.visuallyHidden}>
                {GALLERY_COPY.pinLoading}
              </span>
            </div>
          )}

          {activeBoardExists && pinState.status === "empty" && (
            <div className={styles.emptyState} role="status">
              {GALLERY_COPY.pinEmpty}
            </div>
          )}

          {!activeBoardExists && (
            <div className={styles.emptyState} role="alert">
              {GALLERY_COPY.invalidBoard}
            </div>
          )}

          {activeBoardExists && pinState.status === "error" && (
            <div className={styles.errorState} role="alert">
              <p>{GALLERY_COPY.pinError}</p>
              <button
                type="button"
                className={styles.retryAction}
                onClick={() => setPinRetryVersion((version) => version + 1)}
              >
                {GALLERY_COPY.retry}
              </button>
            </div>
          )}

          {activeBoardExists && pinState.status === "success" && (
            <PinGallery
              pins={pinState.pins}
              selectedPinId={selectedPinId}
              onSelect={handlePinSelect}
            />
          )}

          {activeBoardExists && pinState.status === "success" && (
            <footer className={styles.attribution}>
              <p>{GALLERY_COPY.pinterestAttribution}</p>
              <p>{GALLERY_COPY.demoNotice}</p>
            </footer>
          )}
        </>
      )}

      <p className={styles.visuallyHidden} aria-live="polite">
        {selectedPinId ? `נבחר פין ${selectedPinId}` : ""}
      </p>

      {selectedPin && (
        <ConversationSection
          key={selectedPin.id}
          pin={selectedPin}
          confirmed={confirmed}
          onConfirm={() => setConfirmed(true)}
          onDecline={handleDecline}
          sectionRef={conversationRef}
          analysisStatus={
            awaitingAuth
              ? "awaiting-auth"
              : analysis.status === "success" && !currentResult
                ? "idle"
                : analysis.status
          }
          result={visibleResult}
          resultRef={resultRef}
          onRetry={() => setAnalysisRetry((value) => value + 1)}
        />
      )}
    </div>
  );
}
