import React, {
  useEffect,
  useRef,
  useCallback,
  useMemo,
  useState,
} from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { practiceTexts } from "../data/texts";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  setSelectedPhrase,
  setCurrentAudioSrc,
  setSeekToTimestamp,
  toggleAudioPlayer,
  changeFontSize,
  toggleTranslation,
  setDisplayMode,
  setInteractionMode,
  toggleLightMode,
  toggleBreakdownPosition,
} from "../store/uiSlice";
import type { DisplayMode, InteractionMode } from "../types";
import PhraseBreakdown from "../components/PhraseBreakdown";
import "./TextPage.css";

const TARA_COUNT_KEY = "lt.recitations";

// La journée de récitation commence à 4h du matin
function recitationDay(): string {
  const d = new Date(Date.now() - 4 * 3600 * 1000);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function loadTaraCount(): number {
  try {
    const v = JSON.parse(localStorage.getItem(TARA_COUNT_KEY) ?? "null");
    return v && v.day === recitationDay() ? v.count : 0;
  } catch {
    return 0;
  }
}

const VIDEO_PLAYER_IDS = new Set([
  "ch-vis-anim", "ch-en-visu-anim", "ch-kibi-en-visu-anim",
  "ch-pk-img", "ch-en-pk-img", "ch-kibi-en-mantra-img",
]);
const VISU_ANIM_IDS = new Set(["ch-vis-anim", "ch-en-visu-anim", "ch-kibi-en-visu-anim"]);
const SIZE_CTRL_IDS = new Set([
  "ch-vis-anim", "ch-en-visu-anim", "ch-kibi-en-visu-anim",
  "ch-pk-img", "ch-en-pk-img", "ch-kibi-en-mantra-img",
]);

function useIsPortrait() {
  const mq = "(orientation: portrait)";
  const [portrait, setPortrait] = useState(() => window.matchMedia(mq).matches);
  useEffect(() => {
    const m = window.matchMedia(mq);
    const handler = (e: MediaQueryListEvent) => setPortrait(e.matches);
    m.addEventListener("change", handler);
    return () => m.removeEventListener("change", handler);
  }, []);
  return portrait;
}

function LoopingVideo({ src, className, style, phraseId }: { src: string; className?: string; style?: React.CSSProperties; phraseId?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [looping, setLooping] = useState(false);
  const [sizePercent, setSizePercent] = useState(90);
  const showControls = phraseId !== undefined && VIDEO_PLAYER_IDS.has(phraseId);
  const isPortrait = useIsPortrait();
  const isVisuAnim = phraseId !== undefined && VISU_ANIM_IDS.has(phraseId);
  const isSizeCtrl = phraseId !== undefined && SIZE_CTRL_IDS.has(phraseId);
  const activeSrc = isVisuAnim && !isPortrait
    ? src.replace("visuChenrezik.mp4", "visuChenrezikWide.mp4")
    : src;

  useEffect(() => {
    if (!ref.current) return;
    const wasPlaying = playing;
    ref.current.load();
    if (wasPlaying) ref.current.play().catch(() => {});
  }, [activeSrc]);

  const handleEnded = () => {
    if (looping) { ref.current?.play(); }
    else { setPlaying(false); }
  };

  const togglePlay = () => {
    if (!ref.current) return;
    if (playing) { ref.current.pause(); setPlaying(false); }
    else { ref.current.play(); setPlaying(true); }
  };

  const stop = () => {
    if (!ref.current) return;
    ref.current.pause();
    ref.current.currentTime = 0;
    setPlaying(false);
  };

  const toggleLoop = () => {
    const next = !looping;
    setLooping(next);
    if (next && !playing) { ref.current?.play(); setPlaying(true); }
  };

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    padding: "0.3rem 0.9rem",
    background: active ? "#c9a84c" : "transparent",
    border: "1px solid #c9a84c",
    borderRadius: "1rem",
    fontSize: "0.95rem",
    cursor: "pointer",
    color: active ? "#000" : "#c9a84c",
  });

  const showSizeControls = showControls && isSizeCtrl && !isPortrait;
  const videoSizeStyle: React.CSSProperties = showSizeControls
    ? { width: `${sizePercent}%`, height: "auto", maxWidth: "none", maxHeight: "none" }
    : {};

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <video ref={ref} src={activeSrc} className={className} style={{ ...style, ...videoSizeStyle }} autoPlay muted playsInline onEnded={handleEnded} />
      {showControls && (
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
          <button onClick={togglePlay} style={btnStyle()}>{playing ? "⏸" : "▶"}</button>
          <button onClick={stop} style={btnStyle()}>⏹</button>
          <button onClick={toggleLoop} title={looping ? "Arrêter la boucle" : "Lecture en boucle"} style={btnStyle(looping)}>↺</button>
          {showSizeControls && <>
            <button onClick={() => setSizePercent(p => Math.max(20, p - 20))} style={btnStyle()}>−</button>
            <button onClick={() => setSizePercent(p => Math.min(200, p + 20))} style={btnStyle()}>+</button>
          </>}
        </div>
      )}
    </div>
  );
}

const WHEEL_TICKS_PER_PHRASE = 3;

const stripParens = (s: string) => s.replace(/ \([^)]*\)/g, "");
const renderTranslation = (s: string) => ({ __html: stripParens(s) });
const renderMantraTib = (s: string, phraseId?: string) =>
  phraseId === "ch-gr-8" ||
  phraseId === "ch-gr-13" ||
  phraseId === "ch-gr-14" ||
  phraseId === "ch-en-gr-13" ||
  phraseId === "ch-en-gr-14" ||
  phraseId === "gy-5-1" ||
  phraseId === "cp-2-34" ||
  phraseId === "sj-dd-5" ||
  phraseId === "sj-dd-5b" ||
  phraseId === "sj-dd-7" ||
  phraseId === "sl-0-30" ||
  phraseId === "sl-0-36" ||
  phraseId === "ch-en-sl-dharani" ||
  phraseId === "sl-0-38b" ||
  phraseId === "sl-0-41" ||
  phraseId === "sl-0-44" ||
  phraseId === "sl-0-47" ||
  phraseId === "sl-0-50" ||
  phraseId === "sl-0-53" ||
  phraseId === "sl-0-56" ||
  phraseId === "sl-0-59" ||
  phraseId === "sl-0-62" ||
  phraseId === "sl-0-66" ||
  phraseId === "sl-0-70" ||
  phraseId === "sl-0-73" ||
  phraseId === "sl-0-76" ||
  phraseId === "sl-0-79" ||
  phraseId === "sl-0-82" ||
  phraseId === "sl-0-85" ||
  phraseId === "sl-0-90" ||
  phraseId === "sl-0-94" ||
  phraseId === "sl-0-97" ||
  phraseId === "sl-0-102" ||
  phraseId === "sl-0-105" ||
  phraseId === "sl-0-108" ||
  phraseId === "sl-0-110" ||
  phraseId === "sl-0-113a" ||
  phraseId === "sl-0-114" ||
  phraseId === "sl-0-117" ||
  phraseId === "sl-0-117e" ||
  phraseId === "sl-0-140" ||
  phraseId === "vvd-33" ||
  phraseId === "vvd-33-mantra" ||
  phraseId === "vvd-en-33" ||
  phraseId === "vvd-en-33-mantra" ||
  phraseId === "sv-109" ||
  phraseId === "sv-111" ||
  phraseId === "sv-148" ||
  phraseId === "sv-149" ||
  phraseId === "sv-150" ||
  phraseId === "sv-151" ||
  phraseId === "sv-156" ||
  phraseId === "sv-157" ||
  phraseId === "sv-158" ||
  phraseId === "sv-159" ||
  phraseId === "sv-160" ||
  phraseId === "sv-161" ||
  phraseId === "sv-162" ||
  phraseId === "sv-163" ||
  phraseId === "sv-178" ||
  phraseId === "sv-179" ||
  phraseId === "sv-180" ||
  phraseId === "sv-181" ||
  phraseId === "sv-182" ||
  phraseId === "sv-184" ||
  phraseId === "sv-186" ||
  phraseId === "sv-197" ||
  phraseId === "sv-198" ||
  phraseId === "sv-199" ||
  phraseId === "sv-200" ||
  phraseId === "sv-201" ||
  phraseId === "sv-202" ||
  phraseId === "sv-203" ||
  phraseId === "sv-204" ||
  phraseId === "gys-s3-mantra" ||
  phraseId === "gys-s6-mantra" ||
  phraseId === "suk-s1-mantra" ||
  phraseId === "ch-kibi-en-suk-mantra" ||
  phraseId === "dw-mantra" ||
  phraseId === "gy-3-0"
    ? s
    : s.replace(/་/g, " ").replace(/།/g, "");

export default function TextPage() {
  const { textId } = useParams<{ textId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const displayMode = useAppSelector((state) => state.ui.displayMode);
  const interactionMode = useAppSelector((state) => state.ui.interactionMode);
  const selectedPhraseId = useAppSelector((state) => state.ui.selectedPhraseId);
  const showTranslation = useAppSelector((state) => state.ui.showTranslation);
  const breakdownTranslationAbove = useAppSelector(
    (state) => state.ui.breakdownTranslationAbove,
  );
  const lightMode = useAppSelector((state) => state.ui.lightMode);
  const currentAudioSrc = useAppSelector((state) => state.ui.currentAudioSrc);
  const audioPlayerVisible = useAppSelector(
    (state) => state.ui.audioPlayerVisible,
  );
  const audioPlayerCollapsed = useAppSelector(
    (state) => state.ui.audioPlayerCollapsed,
  );
  const [taraCount, setTaraCount] = useState(loadTaraCount);

  useEffect(() => {
    const refresh = () => setTaraCount(loadTaraCount());
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, []);

  const saveTaraCount = (count: number) => {
    localStorage.setItem(TARA_COUNT_KEY, JSON.stringify({ day: recitationDay(), count }));
    setTaraCount(count);
  };
  const [counterBump, setCounterBump] = useState(false);
  const counterBumpTimer = useRef<number | null>(null);
  const incrementTaraCount = () => {
    saveTaraCount(loadTaraCount() + 1);
    // Petit grossissement de la bulle pour confirmer le +1
    if (counterBumpTimer.current !== null) clearTimeout(counterBumpTimer.current);
    setCounterBump(true);
    counterBumpTimer.current = window.setTimeout(() => {
      counterBumpTimer.current = null;
      setCounterBump(false);
    }, 300);
  };

  const counterPressTimer = useRef<number | null>(null);
  const [counterPressing, setCounterPressing] = useState(false);
  const startCounterPress = () => {
    setCounterPressing(true);
    counterPressTimer.current = window.setTimeout(() => {
      counterPressTimer.current = null;
      setCounterPressing(false);
      saveTaraCount(Math.max(0, loadTaraCount() - 1));
      navigator.vibrate?.(30);
    }, 600);
  };
  const cancelCounterPress = () => {
    if (counterPressTimer.current !== null) {
      clearTimeout(counterPressTimer.current);
      counterPressTimer.current = null;
    }
    setCounterPressing(false);
  };
  const tibetanFontSize = useAppSelector((state) => state.ui.tibetanFontSize);

  const [pemaKarpoCollapsed, setPemaKarpoCollapsed] = useState(false);
  const [visuCollapsed, setVisuCollapsed] = useState(false);
  const [rfIntroCollapsed, setRfIntroCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [scrollingMantraId, setScrollingMantraId] = useState<string | null>(
    null,
  );
  const mantraWrapperRef = useRef<HTMLDivElement>(null);
  const phraseRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const wheelAccum = useRef(0);
  const lastClickedId = useRef<string | null>(null);
  const isProgrammaticScroll = useRef(false);
  const centerPhraseRef = useRef<Element | null>(null);
  const prevInteractionMode = useRef<string | null>(null);

  const text = practiceTexts.find((t) => t.id === textId);

  useEffect(() => {
    dispatch(setCurrentAudioSrc(text?.audioSrc ?? null));
    return () => {
      dispatch(setCurrentAudioSrc(null));
    };
  }, [text?.audioSrc, dispatch]);

  useEffect(() => {
    const seekTo = (location.state as { seekTo?: number } | null)?.seekTo;
    if (seekTo !== undefined) {
      dispatch(setSeekToTimestamp(seekTo));
    }
  }, [location.state, dispatch]);

  useEffect(() => {
    const scrollToId = (location.state as { scrollToId?: string } | null)?.scrollToId;
    if (!scrollToId) return;
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(scrollToId);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
      } else if (attempts < 20) {
        attempts++;
        setTimeout(tryScroll, 100);
      }
    };
    setTimeout(tryScroll, 50);
  }, [location.state]);

  useEffect(() => {
    let anchor: Element | null = null;

    const captureAnchor = () => {
      const phrases = document.querySelectorAll("[data-phrase-id]");
      let best: Element | null = null;
      let minDist = Infinity;
      phrases.forEach((el) => {
        const dist = Math.abs(el.getBoundingClientRect().top);
        if (dist < minDist) {
          minDist = dist;
          best = el;
        }
      });
      anchor = best;
    };

    const restoreAnchor = () => {
      if (!anchor) return;
      anchor.scrollIntoView({ block: "start" });
      anchor = null;
    };

    const onOrientationChange = () => {
      captureAnchor();
      const onResize = () => {
        restoreAnchor();
        window.removeEventListener("resize", onResize);
      };
      window.addEventListener("resize", onResize);
      setTimeout(() => {
        window.removeEventListener("resize", onResize);
        restoreAnchor();
      }, 500);
    };

    window.addEventListener("orientationchange", onOrientationChange);
    return () =>
      window.removeEventListener("orientationchange", onOrientationChange);
  }, []);

  useEffect(() => {
    const wrapper = mantraWrapperRef.current;
    if (!scrollingMantraId || !wrapper) return;
    const rafId = requestAnimationFrame(() => {
      const spans = wrapper.querySelectorAll<HTMLSpanElement>(".phrase-text");
      if (!spans[0]) return;
      const spanWidth =
        spans[0].getBoundingClientRect().width || wrapper.scrollWidth / 2;
      if (!spanWidth) return;
      wrapper.style.width = `${2 * spanWidth + 30}px`;
    });
    return () => {
      cancelAnimationFrame(rafId);
      if (wrapper) wrapper.style.width = "";
    };
  }, [scrollingMantraId]);

  const hasSidebar =
    textId === "pratique-chenrezik" ||
    textId === "pratique-chenrezik-en" ||
    textId === "pratique-chenrezik-thoungma" ||
    textId === "pratique-chenrezik-kibi-en" ||
    textId === "refuge" ||
    textId === "sojong" ||
    textId === "prieres-longue-vie" ||
    textId === "long-life-prayers-en" ||
    textId === "sauver-des-vies";
  const isTibetanOnly = text?.tibetanOnly ?? false;
  const navSections = useMemo(() => {
    if (!text || !hasSidebar) return [];
    return text.sections.filter((s) => s.title !== "" && !s.subtitle);
  }, [text, hasSidebar]);

  const scrollToSection = (section: {
    id: string;
    audioTimestamp?: number;
  }) => {
    document
      .getElementById(section.id)
      ?.scrollIntoView({ behavior: "instant", block: "start" });
    if (section.audioTimestamp !== undefined) {
      dispatch(setSeekToTimestamp(section.audioTimestamp));
    }
    setSidebarOpen(false);
  };

  const allPhraseIds = useMemo(() => {
    if (!text) return [];
    return text.sections.flatMap((s) => s.phrases.map((p) => p.id));
  }, [text]);

  const setPhraseRef = useCallback(
    (phraseId: string, el: HTMLDivElement | null) => {
      if (el) {
        phraseRefs.current.set(phraseId, el);
      } else {
        phraseRefs.current.delete(phraseId);
      }
    },
    [],
  );

  const scrollToPhrase = useCallback((id: string) => {
    isProgrammaticScroll.current = true;
    phraseRefs.current
      .get(id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 600);
  }, []);

  const updateCenterPhrase = useCallback(() => {
    const phrases = document.querySelectorAll("[data-phrase-id]");
    const viewportCenter = window.innerHeight / 2;
    let best: Element | null = null;
    let minDist = Infinity;
    phrases.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(rect.top + rect.height / 2 - viewportCenter);
      if (dist < minDist) {
        minDist = dist;
        best = el;
      }
    });
    centerPhraseRef.current = best;
  }, []);

  useEffect(() => {
    updateCenterPhrase();
    window.addEventListener("scroll", updateCenterPhrase, { passive: true });
    return () => window.removeEventListener("scroll", updateCenterPhrase);
  }, [updateCenterPhrase]);

  useEffect(() => {
    if (prevInteractionMode.current === null) {
      prevInteractionMode.current = interactionMode;
      return;
    }
    if (prevInteractionMode.current === interactionMode) return;
    prevInteractionMode.current = interactionMode;
    const anchor = centerPhraseRef.current;
    if (!anchor) return;
    requestAnimationFrame(() => {
      anchor.scrollIntoView({ block: "center" });
    });
  }, [interactionMode]);

  useEffect(() => {
    if (interactionMode !== "scroll") return;

    // Start from last clicked phrase, or first phrase if none
    if (!selectedPhraseId && allPhraseIds.length > 0) {
      const startId =
        lastClickedId.current && allPhraseIds.includes(lastClickedId.current)
          ? lastClickedId.current
          : allPhraseIds[0];
      dispatch(setSelectedPhrase(startId));
      setTimeout(() => scrollToPhrase(startId), 50);
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      const direction = e.deltaY > 0 ? 1 : -1;
      wheelAccum.current += direction;

      if (Math.abs(wheelAccum.current) >= WHEEL_TICKS_PER_PHRASE) {
        const step = wheelAccum.current > 0 ? 1 : -1;
        wheelAccum.current = 0;

        const currentIndex = allPhraseIds.indexOf(selectedPhraseId ?? "");
        const nextIndex = Math.max(
          0,
          Math.min(allPhraseIds.length - 1, currentIndex + step),
        );
        const nextId = allPhraseIds[nextIndex];

        if (nextId && nextId !== selectedPhraseId) {
          dispatch(setSelectedPhrase(nextId));
          scrollToPhrase(nextId);
        }
      }
    };

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;
      const viewportCenter = window.innerHeight * 0.4;
      let closestId: string | null = null;
      let closestDistance = Infinity;
      for (const [id, el] of phraseRefs.current) {
        const rect = el.getBoundingClientRect();
        const distance = Math.abs(
          rect.top + Math.min(rect.height / 2, 40) - viewportCenter,
        );
        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = id;
        }
      }
      if (closestId && closestId !== selectedPhraseId) {
        dispatch(setSelectedPhrase(closestId));
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [
    interactionMode,
    selectedPhraseId,
    allPhraseIds,
    dispatch,
    scrollToPhrase,
  ]);

  if (!text) {
    return (
      <div className="text-page">
        <p>Texte introuvable.</p>
        <button onClick={() => navigate("/")}>Retour</button>
      </div>
    );
  }

  const handlePhraseClick = (phraseId: string) => {
    if (interactionMode !== "click") return;
    lastClickedId.current = phraseId;
    dispatch(
      setSelectedPhrase(selectedPhraseId === phraseId ? null : phraseId),
    );
  };

  const handleScrollNext = useCallback(() => {
    const viewportHeight = window.innerHeight;
    const playerH = audioPlayerVisible && !audioPlayerCollapsed
      ? document.querySelector<HTMLElement>(".audio-player")?.offsetHeight ?? 0
      : 0;

    // Louanges à Tara : avancer stance par stance (mantra racine + 21 stances)
    const taraPairs = Array.from(
      document.querySelectorAll<HTMLElement>(".lt-tara-pair"),
    );
    if (taraPairs.length > 0) {
      const headerHeight = (document.querySelector<HTMLElement>(".header") ?? document.querySelector<HTMLElement>("header"))?.offsetHeight ?? 0;
      const topLine = headerHeight + 4;
      const margin = 30;

      const current = taraPairs.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= topLine && r.bottom > topLine;
      });
      if (current) {
        // Un défilement vers le bas de plus de 8px replie le lecteur audio
        const bottom = current.getBoundingClientRect().bottom;
        const visibleBottom = window.innerHeight - playerH;
        const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (bottom > visibleBottom + 2 && !atPageEnd) {
          let delta = bottom - (window.innerHeight - margin);
          if (delta <= 8) delta = bottom - (visibleBottom - margin);
          window.scrollBy({ top: delta, behavior: "smooth" });
          return;
        }
      }

      const next = taraPairs.find((el) => el.getBoundingClientRect().top > topLine);
      if (next) {
        window.scrollBy({ top: next.getBoundingClientRect().top - headerHeight, behavior: "smooth" });
        return;
      }
    }

    // hommageEls en ordre document (index = position dans la section)
    const hommageEls = Array.from(
      document.querySelectorAll<HTMLElement>(".ta-hommage-pair"),
    );
    const currentHommageIdx = hommageEls.findIndex(
      (el) => el.getBoundingClientRect().top >= -4,
    );
    const inHommage =
      currentHommageIdx >= 0 &&
      hommageEls[currentHommageIdx].getBoundingClientRect().bottom > 0;

    // Avancement pair par pair jusqu'à Mipham Chökyi Lodreu (ch-lg-42) inclus
    const miphamEl = document.querySelector<HTMLElement>(
      '[data-phrase-id="ch-lg-42"]',
    );
    const miphamIdx = miphamEl ? hommageEls.indexOf(miphamEl) : -1;
    if (inHommage && miphamIdx >= 0 && currentHommageIdx <= miphamIdx) {
      // Smartphone portrait : le bloc coupé en bas de l'écran remonte en haut
      if (window.matchMedia("(max-width: 600px) and (orientation: portrait)").matches) {
        const visibleBottom = viewportHeight - playerH;
        const cut = hommageEls.find((el) => {
          const r = el.getBoundingClientRect();
          return r.bottom > visibleBottom + 2 && r.top > 4;
        });
        if (cut) {
          window.scrollBy({ top: cut.getBoundingClientRect().top, behavior: "smooth" });
          return;
        }
      }
      const next =
        hommageEls[currentHommageIdx + 1] ?? hommageEls[hommageEls.length - 1];
      window.scrollBy({
        top: next.getBoundingClientRect().top,
        behavior: "smooth",
      });
      return;
    }

    // Comportement par défaut : dernière phrase visible → top
    // Si elle est dans une nouvelle section, scroller au début de cette section
    const getSectionEl = (el: HTMLElement): HTMLElement | null => {
      let cur: HTMLElement | null = el;
      while (cur) {
        if (cur.classList.contains("section")) return cur;
        cur = cur.parentElement;
      }
      return null;
    };
    const phrases = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".phrase-container, .tibetan-pair-row",
      ),
    );
    phrases.sort(
      (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
    );
    let topPhrase: HTMLElement | null = null;
    let bottomPhrase: HTMLElement | null = null;
    for (const el of phrases) {
      const top = el.getBoundingClientRect().top;
      if (top >= 0 && topPhrase === null) topPhrase = el;
      if (top < viewportHeight) bottomPhrase = el;
    }
    if (!bottomPhrase) return;
    const topSection = topPhrase ? getSectionEl(topPhrase) : null;
    const bottomSection = getSectionEl(bottomPhrase);
    if (bottomSection && bottomSection !== topSection) {
      window.scrollBy({
        top: bottomSection.getBoundingClientRect().top,
        behavior: "smooth",
      });
    } else {
      window.scrollBy({
        top: bottomPhrase.getBoundingClientRect().top,
        behavior: "smooth",
      });
    }
  }, [audioPlayerVisible, audioPlayerCollapsed]);

  return (
    <div className={hasSidebar ? "text-page-layout" : ""}>
      <nav className="mobile-strip">
        <button className="mobile-strip-btn" onClick={() => navigate("/")}>
          <svg
            viewBox="0 0 24 24"
            width="1.1em"
            height="1.1em"
            fill="currentColor"
          >
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
        </button>
        {hasSidebar && (
          <button
            className={`mobile-strip-btn${sidebarOpen ? " active" : ""}`}
            onClick={() => {
              setSidebarOpen((o) => !o);
              setMobileSettingsOpen(false);
            }}
          >
            {sidebarOpen ? "✕" : (
              <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="currentColor">
                <text x="2" y="8" fontSize="5" fontFamily="monospace">1</text>
                <rect x="7" y="5" width="15" height="2" rx="1"/>
                <text x="2" y="14" fontSize="5" fontFamily="monospace">2</text>
                <rect x="7" y="11" width="15" height="2" rx="1"/>
                <text x="2" y="20" fontSize="5" fontFamily="monospace">3</text>
                <rect x="7" y="17" width="15" height="2" rx="1"/>
              </svg>
            )}
          </button>
        )}
        {currentAudioSrc && (
          <button
            className={`mobile-strip-btn${audioPlayerVisible ? " active" : ""}`}
            onClick={() => dispatch(toggleAudioPlayer())}
          >
            <svg
              viewBox="0 0 24 24"
              width="1.1em"
              height="1.1em"
              fill="currentColor"
            >
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          </button>
        )}
        {!isTibetanOnly && (
          <button
            className={`mobile-strip-btn${interactionMode === "fixed" ? " active" : ""}`}
            onClick={() => dispatch(setInteractionMode(interactionMode === "fixed" ? "click" : "fixed" as InteractionMode))}
            aria-label="Mot à mot"
            title="Mot à mot"
          >
            <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="currentColor">
              <rect x="3" y="4" width="18" height="2" rx="1"/>
              <polygon points="12,7 9,11 15,11"/>
              <polygon points="12,17 9,13 15,13"/>
              <rect x="3" y="18" width="18" height="2" rx="1"/>
            </svg>
          </button>
        )}
        <button
          className={`mobile-strip-btn${displayMode === "tibetan" ? " active" : ""}`}
          onClick={() =>
            dispatch(
              setDisplayMode(
                displayMode === "tibetan"
                  ? ("phonetics" as DisplayMode)
                  : ("tibetan" as DisplayMode),
              ),
            )
          }
          aria-label="Tibétain"
          title="Tibétain"
        >
          <span className="tibetan" style={{ fontSize: "1rem" }}>ཀ</span>
        </button>
        {!isTibetanOnly && (
          <button
            className={`mobile-strip-btn${showTranslation ? " active" : ""}`}
            onClick={() => dispatch(toggleTranslation())}
            aria-label="Traduction"
            title="Traduction"
          >
            <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.02em" }}>{(text?.lang ?? "fr").toUpperCase()}</span>
          </button>
        )}
        <button
          className={`mobile-strip-btn${mobileSettingsOpen ? " active" : ""}`}
          onClick={() => {
            setMobileSettingsOpen((o) => !o);
            setSidebarOpen(false);
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="1.1em"
            height="1.1em"
            fill="currentColor"
          >
            <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />
          </svg>
        </button>
        {sidebarOpen && hasSidebar && (
          <>
            <div
              className="mobile-strip-overlay"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="mobile-strip-panel">
              <ul className="sidebar-nav-list">
                {navSections.map((s) => (
                  <li key={s.id}>
                    <button
                      className="sidebar-nav-item"
                      onClick={() => scrollToSection(s)}
                    >
                      {s.title}
                      {s.audioTimestamp !== undefined && (
                        <span className="sidebar-audio-icon">♪</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
        {mobileSettingsOpen && (
          <>
            <div
              className="mobile-strip-overlay"
              onClick={() => setMobileSettingsOpen(false)}
            />
            <div className="mobile-strip-panel">
              <div className="settings-row settings-row-inline">
                <span className="settings-label">Taille</span>
                <div className="font-size-control">
                  <button
                    className="font-size-btn"
                    onClick={() => dispatch(changeFontSize(-3))}
                  >
                    −
                  </button>
                  <span className="font-size-icon">{tibetanFontSize}</span>
                  <button
                    className="font-size-btn"
                    onClick={() => dispatch(changeFontSize(3))}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="settings-row settings-row-inline">
                <span className="settings-label">Sombre</span>
                <button
                  className={`toggle-switch${!lightMode ? " on" : ""}`}
                  onClick={() => dispatch(toggleLightMode())}
                  aria-label="Mode sombre"
                />
              </div>
              <div className="settings-row settings-row-inline">
                <span className="settings-label">Tibétain</span>
                <button
                  className={`toggle-switch${displayMode === "tibetan" ? " on" : ""}`}
                  onClick={() =>
                    dispatch(
                      setDisplayMode(
                        displayMode === "tibetan"
                          ? ("phonetics" as DisplayMode)
                          : ("tibetan" as DisplayMode),
                      ),
                    )
                  }
                  aria-label="Tibétain"
                />
              </div>
              {!isTibetanOnly && (
                <>
                  <div className="settings-row settings-row-inline">
                    <span className="settings-label">Traduction</span>
                    <button
                      className={`toggle-switch${showTranslation ? " on" : ""}`}
                      onClick={() => dispatch(toggleTranslation())}
                      aria-label="Traduction"
                    />
                  </div>
                  <div className="settings-row settings-row-inline">
                    <span className="settings-label">Mot à mot</span>
                    <div className="radio-group">
                      <label
                        className={`radio-label ${!breakdownTranslationAbove ? "active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="mobileBreakdownPos"
                          checked={!breakdownTranslationAbove}
                          onChange={() =>
                            breakdownTranslationAbove &&
                            dispatch(toggleBreakdownPosition())
                          }
                        />
                        ↓
                      </label>
                      <label
                        className={`radio-label ${breakdownTranslationAbove ? "active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="mobileBreakdownPos"
                          checked={breakdownTranslationAbove}
                          onChange={() =>
                            !breakdownTranslationAbove &&
                            dispatch(toggleBreakdownPosition())
                          }
                        />
                        ↑
                      </label>
                    </div>
                  </div>
                  <div className="settings-row settings-row-inline">
                    <span className="settings-label">Mode</span>
                    <div className="radio-group">
                      <label
                        className={`radio-label ${interactionMode === "click" ? "active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="mobileInteractionMode"
                          value="click"
                          checked={interactionMode === "click"}
                          onChange={() =>
                            dispatch(
                              setInteractionMode("click" as InteractionMode),
                            )
                          }
                        />
                        Clic
                      </label>
                      <label
                        className={`radio-label ${interactionMode === "fixed" ? "active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="mobileInteractionMode"
                          value="fixed"
                          checked={interactionMode === "fixed"}
                          onChange={() =>
                            dispatch(
                              setInteractionMode("fixed" as InteractionMode),
                            )
                          }
                        />
                        Fixe
                      </label>
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </nav>
      {hasSidebar && (
        <nav
          className={`text-sidebar ${sidebarOpen ? "text-sidebar-open" : ""}`}
        >
          <div className="text-sidebar-sticky">
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label={
                sidebarOpen ? "Fermer la navigation" : "Ouvrir la navigation"
              }
            >
              {sidebarOpen ? "✕" : "☰"}
            </button>
            <ul className="sidebar-nav-list">
              {navSections.map((s) => (
                <li key={s.id}>
                  <button
                    className="sidebar-nav-item"
                    onClick={() => scrollToSection(s)}
                  >
                    {s.title}
                    {s.audioTimestamp !== undefined && (
                      <span className="sidebar-audio-icon">♪</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
      <div
        className={`text-page text-${text.id} ${interactionMode === "scroll" ? "text-page-scroll" : ""}`}
      >
        <button className="back-button" onClick={() => navigate("/")}>
          ← Retour aux textes
        </button>
        <h2 className="text-page-title">
          <span className="text-page-title-tibetan tibetan">
            {text.tibetanTitle}
          </span>
          {text.longTitle ?? text.title}
        </h2>
        {text.tibetanOnly &&
          text.sections.map((section) => {
            const regularPhrases = section.phrases.filter(
              (p) => p.type !== "nav-btn",
            );
            const navPhrases = section.phrases.filter(
              (p) => p.type === "nav-btn",
            );
            const rows: {
              left: (typeof regularPhrases)[0];
              right?: (typeof regularPhrases)[0];
            }[] = [];
            for (let i = 0; i < regularPhrases.length; i += 2) {
              rows.push({
                left: regularPhrases[i],
                right: regularPhrases[i + 1],
              });
            }
            const makeNavClick = (p: (typeof navPhrases)[0]) => () => {
              dispatch(setSelectedPhrase(null));
              const from = (location.state as { from?: string } | null)?.from;
              const target =
                p.altTargetFrom && from === p.altTargetFrom && p.altTargetId
                  ? p.altTargetId
                  : (p.targetId ?? "/");
              const [path, hash] = target.split("#");
              const navState: { from: string; seekTo?: number; scrollToId?: string } = {
                from: text.id,
              };
              if (p.audioTimestamp !== undefined)
                navState.seekTo = p.audioTimestamp;
              if (hash) {
                navState.scrollToId = hash;
                navigate(path, { state: navState });
              } else {
                window.scrollTo(0, 0);
                navigate(target, { state: navState });
              }
            };
            return (
              <div key={section.id} className="section">
                {section.title && (
                  <h3 className="section-title">{section.title}</h3>
                )}
                <div className="tibetan-pairs">
                  {rows.map(({ left, right }) => (
                    <div key={left.id} className="tibetan-pair-row">
                      <span
                        className={
                          displayMode === "tibetan"
                            ? "tibetan"
                            : "phrase-text-phonetics"
                        }
                      >
                        {displayMode === "tibetan"
                          ? left.tibetan
                          : left.phonetics}
                      </span>
                      {right ? (
                        <span
                          className={
                            displayMode === "tibetan"
                              ? "tibetan"
                              : "phrase-text-phonetics"
                          }
                        >
                          {displayMode === "tibetan"
                            ? right.tibetan
                            : right.phonetics}
                        </span>
                      ) : (
                        <span />
                      )}
                    </div>
                  ))}
                </div>
                {navPhrases.length === 2 &&
                  (navPhrases.every((p) => p.navBack) ? (
                    <>
                      <div className="phrase-container phrase-no-interact nav-btn-container nav-btn-container-left">
                        <button
                          className="nav-btn"
                          onClick={makeNavClick(navPhrases[0])}
                        >{`← ${navPhrases[0].translation}`}</button>
                      </div>
                      <div className="phrase-container phrase-no-interact nav-btn-container nav-btn-container-left">
                        <button
                          className="nav-btn"
                          onClick={makeNavClick(navPhrases[1])}
                        >{`← ${navPhrases[1].translation}`}</button>
                      </div>
                    </>
                  ) : (
                    <div className="nav-btn-row">
                      <button
                        className="nav-btn"
                        onClick={makeNavClick(navPhrases[0])}
                      >
                        {navPhrases[0].navBack
                          ? `← ${navPhrases[0].translation}`
                          : `${navPhrases[0].translation} →`}
                      </button>
                      <button
                        className="nav-btn"
                        onClick={makeNavClick(navPhrases[1])}
                      >
                        {navPhrases[1].navBack
                          ? `← ${navPhrases[1].translation}`
                          : `${navPhrases[1].translation} →`}
                      </button>
                    </div>
                  ))}
                {navPhrases.length === 1 && (
                  <div
                    className={`nav-btn-container${navPhrases[0].navBack ? " nav-btn-container-left" : ""}`}
                  >
                    <button
                      className="nav-btn"
                      onClick={makeNavClick(navPhrases[0])}
                    >
                      {navPhrases[0].navBack
                        ? `← ${navPhrases[0].translation}`
                        : `${navPhrases[0].translation} →`}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        {!text.tibetanOnly &&
          text.sections.map((section) => {
            let normalCount = 0;

            // Build pairs [label?, normal, image?] for ta-hommage
            type PhrasePair = {
              label?: (typeof section.phrases)[0];
              normal: (typeof section.phrases)[0];
              image?: (typeof section.phrases)[0];
            };
            const pairs: PhrasePair[] = [];
            const isHommageSection =
              section.id === "ta-hommage" || section.id === "ta-en-hommage" || section.id === "ch-priere-lignee" || section.id === "ch-en-priere-lignee" || section.id === "ch-kibi-en-priere-lignee";
            if (isHommageSection) {
              let i = 0;
              while (i < section.phrases.length) {
                const p = section.phrases[i];
                if (
                  p.type === "instructions" &&
                  !p.tibetan &&
                  section.phrases[i + 1]?.type === "normal"
                ) {
                  const label = p;
                  const normal = section.phrases[i + 1];
                  const image =
                    section.phrases[i + 2]?.type === "image"
                      ? section.phrases[i + 2]
                      : undefined;
                  pairs.push({ label, normal, image });
                  i += image ? 3 : 2;
                } else if (
                  p.type === "normal" &&
                  section.phrases[i + 1]?.type === "image"
                ) {
                  pairs.push({ normal: p, image: section.phrases[i + 1] });
                  i += 2;
                } else if (p.type === "image-row") {
                  pairs.push({ normal: p });
                  i++;
                } else {
                  pairs.push({ normal: p });
                  i++;
                }
              }
            }

            return (
              <div
                key={section.id}
                id={section.id}
                className={`section section-${section.id}`}
              >
                {section.title && (
                  <>
                    <div className="section-title-row">
                      <h3
                        className={
                          section.subtitle
                            ? "section-subtitle"
                            : "section-title"
                        }
                      >
                        {section.title}
                      </h3>
                      {section.id === "ch-pema-karpo" && (
                        <button
                          className="collapse-btn"
                          onClick={() => setPemaKarpoCollapsed((c) => !c)}
                        >
                          {pemaKarpoCollapsed ? "▶" : "▼"}
                        </button>
                      )}
                      {(section.id === "ch-visualisation" || section.id === "ch-en-visu" || section.id === "ch-kibi-en-visu") && (
                        <button
                          className="collapse-btn"
                          onClick={() => setVisuCollapsed((c) => !c)}
                        >
                          {visuCollapsed ? "▶" : "▼"}
                        </button>
                      )}
                      {section.id === "rf-intro" && (
                        <button
                          className="collapse-btn"
                          onClick={() => setRfIntroCollapsed((c) => !c)}
                        >
                          {rfIntroCollapsed ? "▶" : "▼"}
                        </button>
                      )}
                    </div>
                  </>
                )}
                <div className="phrases">
                  {(section.id === "ch-pema-karpo" && pemaKarpoCollapsed) ||
                   ((section.id === "ch-visualisation" || section.id === "ch-en-visu" || section.id === "ch-kibi-en-visu") && visuCollapsed) ||
                   (section.id === "rf-intro" && rfIntroCollapsed)
                    ? null
                    : isHommageSection
                      ? pairs.map(({ label, normal, image }) => {
                          normalCount++;
                          const buddhaName =
                            image && (section.id === "ta-hommage" || section.id === "ta-en-hommage")
                              ? normalCount === 1
                                ? section.id === "ta-en-hommage" ? "Śākyamuni" : "Bouddha Shakyamuni"
                                : (normal.translation.match(
                                    /\(([^)]+)\)/,
                                  )?.[1] ?? "")
                              : null;
                          const prefix = buddhaName
                            ? `[${normalCount}. ${buddhaName}] `
                            : undefined;
                          const isSelected =
                            interactionMode === "fixed" ||
                            selectedPhraseId === normal.id;
                          const isLastPrayer = !image;
                          return (
                            <div
                              key={normal.id}
                              data-phrase-id={normal.id}
                              className={`ta-hommage-pair ${isLastPrayer ? "ta-hommage-pair-solo" : ""}`}
                            >
                              {image && (
                                <div className="ta-hommage-image">
                                  <img
                                    src={image.src}
                                    alt=""
                                    className="phrase-image"
                                  />
                                </div>
                              )}
                              <div className="ta-hommage-right">
                                {label && (
                                  <div className="phrase phrase-special ta-hommage-label">
                                    <span
                                      className="phrase-special-translation"
                                      dangerouslySetInnerHTML={{
                                        __html: label.translation,
                                      }}
                                    />
                                  </div>
                                )}
                                {normal.type === "image-row" ? (
                                  (() => {
                                    const srcs = normal.srcs ?? [];
                                    const single = srcs.length === 1;
                                    return (
                                      <div
                                        className="phrase-image-row"
                                        style={
                                          single
                                            ? { justifyContent: "center" }
                                            : undefined
                                        }
                                      >
                                        {srcs.map((src, idx) => (
                                          <img
                                            key={idx}
                                            src={src}
                                            alt=""
                                            className="phrase-image-row-item"
                                            style={
                                              single
                                                ? { flex: "none", width: "30%" }
                                                : undefined
                                            }
                                          />
                                        ))}
                                      </div>
                                    );
                                  })()
                                ) : normal.type === "instructions" ? (
                                  <div className="phrase phrase-special">
                                    <span className="phrase-text tibetan">
                                      {normal.tibetan}
                                    </span>
                                    {normal.translation && (
                                      <span
                                        className="phrase-special-translation"
                                        dangerouslySetInnerHTML={{
                                          __html: normal.translation,
                                        }}
                                      />
                                    )}
                                  </div>
                                ) : (
                                  <div
                                    ref={(el) => setPhraseRef(normal.id, el)}
                                    data-phrase-id={normal.id}
                                    className={`phrase-container ${interactionMode === "fixed" ? "phrase-no-interact" : ""}`}
                                    onClick={() =>
                                      interactionMode !== "fixed" &&
                                      handlePhraseClick(normal.id)
                                    }
                                  >
                                    {isSelected ? (
                                      <PhraseBreakdown
                                        phrase={normal}
                                        displayMode={displayMode}
                                        showTranslation={showTranslation}
                                        prefix={prefix}
                                        translationAbove={
                                          breakdownTranslationAbove
                                        }
                                      />
                                    ) : (
                                      <div className="phrase">
                                        {prefix && (
                                          <span className="breakdown-prefix">
                                            {prefix}
                                          </span>
                                        )}
                                        <span
                                          className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                        >
                                          {displayMode === "tibetan"
                                            ? normal.tibetan
                                            : normal.phonetics}
                                        </span>
                                        {showTranslation &&
                                          normal.translation && (
                                            <span
                                              className="phrase-inline-translation"
                                              dangerouslySetInnerHTML={renderTranslation(
                                                normal.translation,
                                              )}
                                            />
                                          )}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })
                      : section.id === "ch-refuge" || section.id === "ch-en-refuge" || section.id === "ch-kibi-en-refuge"
                        ? (() => {
                            const imgId = section.id === "ch-en-refuge" ? "ch-en-ref-img" : section.id === "ch-kibi-en-refuge" ? "ch-kibi-en-ref-img" : "ch-ref-img";
                            const img = section.phrases.find((p) => p.id === imgId);
                            const rest = section.phrases.filter((p) => p.id !== imgId);
                            return (
                              <div className="ch-supplique-layout">
                                <div className="ch-supplique-verses">
                                  {rest.map((phrase) => {
                                    const isSelected =
                                      interactionMode === "fixed" ||
                                      selectedPhraseId === phrase.id;
                                    if (phrase.type === "instructions" || phrase.type === "colophon") {
                                      return (
                                        <div key={phrase.id} className="phrase-container phrase-no-interact">
                                          <div className="phrase phrase-special">
                                            <span className="phrase-text tibetan">{phrase.tibetan}</span>
                                            {phrase.translation && (
                                              <span className="phrase-special-translation" dangerouslySetInnerHTML={{ __html: phrase.translation }} />
                                            )}
                                          </div>
                                        </div>
                                      );
                                    }
                                    return (
                                      <div
                                        key={phrase.id}
                                        ref={(el) => setPhraseRef(phrase.id, el)}
                                        data-phrase-id={phrase.id}
                                        className={`phrase-container ${interactionMode === "fixed" ? "phrase-no-interact" : ""}`}
                                        onClick={() => interactionMode !== "fixed" && handlePhraseClick(phrase.id)}
                                      >
                                        {isSelected ? (
                                          <PhraseBreakdown
                                            phrase={phrase}
                                            displayMode={displayMode}
                                            showTranslation={showTranslation}
                                            translationAbove={breakdownTranslationAbove}
                                          />
                                        ) : (
                                          <div className="phrase">
                                            <span className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}>
                                              {displayMode === "tibetan" ? phrase.tibetan : phrase.phonetics}
                                            </span>
                                            {showTranslation && phrase.translation && (
                                              <span className="phrase-inline-translation" dangerouslySetInnerHTML={renderTranslation(phrase.translation)} />
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                                {img && (
                                  <div className="ch-supplique-image">
                                    <img src={img.src} alt="" className="phrase-image" style={{ width: "100%" }} />
                                  </div>
                                )}
                              </div>
                            );
                          })()
                        : section.id === "ch-supplique" || section.id === "ch-en-supplique" || section.id === "ch-kibi-en-supplique"
                        ? (() => {
                            const renderInstr = (
                              p: (typeof section.phrases)[0],
                            ) => (
                              <div
                                key={p.id}
                                className="phrase-container phrase-no-interact"
                              >
                                <div className="phrase phrase-special">
                                  <span className="phrase-text tibetan">
                                    {p.tibetan}
                                  </span>
                                  {p.translation && (
                                    <span
                                      className="phrase-special-translation"
                                      dangerouslySetInnerHTML={{
                                        __html: p.translation,
                                      }}
                                    />
                                  )}
                                </div>
                              </div>
                            );
                            const renderVerse = (
                              p: (typeof section.phrases)[0],
                            ) => {
                              const isSelected =
                                interactionMode === "fixed" ||
                                selectedPhraseId === p.id;
                              return (
                                <div
                                  key={p.id}
                                  ref={(el) => setPhraseRef(p.id, el)}
                                  data-phrase-id={p.id}
                                  className={`phrase-container ${interactionMode === "fixed" ? "phrase-no-interact" : ""}`}
                                  onClick={() =>
                                    interactionMode !== "fixed" &&
                                    handlePhraseClick(p.id)
                                  }
                                >
                                  {isSelected ? (
                                    <PhraseBreakdown
                                      phrase={p}
                                      displayMode={displayMode}
                                      showTranslation={showTranslation}
                                      translationAbove={
                                        breakdownTranslationAbove
                                      }
                                    />
                                  ) : (
                                    <div className="phrase">
                                      <span
                                        className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                      >
                                        {displayMode === "tibetan"
                                          ? p.tibetan
                                          : p.phonetics}
                                      </span>
                                      {showTranslation && p.translation && (
                                        <span
                                          className="phrase-inline-translation"
                                          dangerouslySetInnerHTML={renderTranslation(
                                            p.translation,
                                          )}
                                        />
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            };
                            const isEn = section.id === "ch-en-supplique";
                            const isKibi = section.id === "ch-kibi-en-supplique";
                            const instr1 = section.phrases.find(
                              (p) => p.id === (isKibi ? "ch-kibi-en-sup-instr-1" : isEn ? "ch-en-supplique-instr" : "ch-sup-instr-1"),
                            );
                            const verses = section.phrases.filter((p) =>
                              isKibi
                                ? ["ch-kibi-en-sup-1", "ch-kibi-en-sup-2", "ch-kibi-en-sup-3", "ch-kibi-en-sup-4"].includes(p.id)
                                : isEn
                                ? ["ch-en-sup-1", "ch-en-sup-2", "ch-en-sup-3", "ch-en-sup-4"].includes(p.id)
                                : ["ch-sup-1", "ch-sup-2", "ch-sup-3", "ch-sup-4"].includes(p.id),
                            );
                            const img = section.phrases.find(
                              (p) => p.id === (isKibi ? "ch-kibi-en-sup-img" : isEn ? "ch-en-sup-img" : "ch-sup-img"),
                            );
                            const instr2 = section.phrases.find(
                              (p) => p.id === (isKibi ? "ch-kibi-en-sup-instr-2" : isEn ? "ch-en-sup-instr-2" : "ch-sup-instr-2"),
                            );
                            return (
                              <>
                                {instr1 && renderInstr(instr1)}
                                <div className="ch-supplique-layout">
                                  <div className="ch-supplique-verses">
                                    {verses.map(renderVerse)}
                                  </div>
                                  {img && (
                                    <div className="ch-supplique-image">
                                      <img
                                        src={img.src}
                                        alt=""
                                        className="phrase-image"
                                        style={{ width: "100%" }}
                                      />
                                    </div>
                                  )}
                                </div>
                                {instr2 && renderInstr(instr2)}
                              </>
                            );
                          })()
                        : section.phrases.map(
                            (phrase, idx, filteredPhrases) => {
                              const isNormal = phrase.type === "normal";
                              const isMantra = phrase.type === "mantra";
                              const isMantraMain =
                                phrase.type === "mantra-main";
                              const isSpecial =
                                phrase.type === "instructions" ||
                                phrase.type === "colophon";
                              const isNoTranslation =
                                phrase.type === "no-translation";
                              const isImage = phrase.type === "image";
                              const isImageRow = phrase.type === "image-row";
                              const isRepeatBtn = phrase.type === "repeat-btn";

                              if (phrase.type === "space") {
                                return <div key={phrase.id} style={{ height: "1rem" }} />;
                              }

                              if (phrase.type === "stance-title") {
                                return (
                                  <h3 key={phrase.id} className="lt-tara-title stance-title">[{phrase.translation}]</h3>
                                );
                              }

                              if (phrase.type === "tara-stance-header") {
                                const verses = filteredPhrases.slice(idx + 1, idx + 5).filter(v => v.type === "normal");
                                return (
                                  <div key={phrase.id} className="lt-tara-pair">
                                    {phrase.src && (
                                      <div className="lt-tara-image">
                                        <img src={phrase.src} alt="" className="phrase-image" />
                                      </div>
                                    )}
                                    <div className="lt-tara-right">
                                      {phrase.translation && (
                                        <h3 className="lt-tara-title">{(() => {
                                          const parts = phrase.translation.split(" - ");
                                          return parts.length === 2
                                            ? <>[{parts[0]} - <span className="tibetan" style={{ fontSize: "calc(var(--tibetan-font-size, 20px) * 0.72 + 2px)" }}>{parts[1]}</span>]</>
                                            : <>[{phrase.translation}]</>;
                                        })()}</h3>
                                      )}
                                      {verses.map(v => {
                                        const isSelected = interactionMode === "fixed" || selectedPhraseId === v.id;
                                        return (
                                          <div
                                            key={v.id}
                                            ref={(el) => setPhraseRef(v.id, el)}
                                            data-phrase-id={v.id}
                                            className={`phrase-container ${interactionMode === "fixed" ? "phrase-no-interact" : ""}`}
                                            onClick={() => interactionMode !== "fixed" && handlePhraseClick(v.id)}
                                          >
                                            {isSelected ? (
                                              <PhraseBreakdown
                                                phrase={v}
                                                displayMode={displayMode}
                                                showTranslation={showTranslation}
                                                translationAbove={breakdownTranslationAbove}
                                              />
                                            ) : (
                                              <div className="phrase">
                                                <span className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}>
                                                  {displayMode === "tibetan" ? v.tibetan : v.phonetics}
                                                </span>
                                                {showTranslation && v.translation && (
                                                  <span className="phrase-inline-translation" dangerouslySetInnerHTML={renderTranslation(v.translation)} />
                                                )}
                                              </div>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              }

                              // Skip normal phrases already rendered inside a tara-stance-header group
                              if (phrase.type === "normal") {
                                for (let back = 1; back <= 4; back++) {
                                  if (filteredPhrases[idx - back]?.type === "tara-stance-header") return null;
                                }
                              }

                              if (isRepeatBtn) {
                                return (
                                  <div
                                    key={phrase.id}
                                    className="phrase-container phrase-no-interact"
                                  >
                                    <button
                                      className="scroll-top-btn"
                                      onClick={() => {
                                        const target = document.querySelector(
                                          `[data-phrase-id="${phrase.targetId}"]`,
                                        );
                                        const sectionEl = target?.closest(".section");
                                        if (sectionEl && sectionEl.querySelector("[data-phrase-id]") === target) {
                                          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
                                        } else {
                                          target?.scrollIntoView({ behavior: "smooth", block: "center" });
                                        }
                                      }}
                                    >
                                      ↑
                                    </button>
                                    {phrase.translation && (
                                      <div className="repeat-btn-label">{phrase.translation}</div>
                                    )}
                                  </div>
                                );
                              }

                              if (phrase.type === "nav-btn") {
                                if (phrase.navBack) return null;
                                const prevPhrase = filteredPhrases[idx - 1];
                                if (prevPhrase?.type === "nav-btn") return null;
                                const nextPhrase = filteredPhrases[idx + 1];
                                const makeNavClick =
                                  (p: typeof phrase) => () => {
                                    dispatch(setSelectedPhrase(null));
                                    const from = (
                                      location.state as { from?: string } | null
                                    )?.from;
                                    const target =
                                      p.altTargetFrom &&
                                      from === p.altTargetFrom &&
                                      p.altTargetId
                                        ? p.altTargetId
                                        : (p.targetId ?? "/");
                                    const [path, hash] = target.split("#");
                                    const navState: {
                                      from: string;
                                      seekTo?: number;
                                      scrollToId?: string;
                                    } = { from: text.id };
                                    if (p.audioTimestamp !== undefined)
                                      navState.seekTo = p.audioTimestamp;
                                    if (hash) {
                                      navState.scrollToId = hash;
                                      navigate(path, { state: navState });
                                    } else {
                                      window.scrollTo(0, 0);
                                      navigate(target, { state: navState });
                                    }
                                  };
                                if (nextPhrase?.type === "nav-btn") {
                                  return (
                                    <div
                                      key={phrase.id}
                                      className="phrase-container phrase-no-interact nav-btn-row"
                                    >
                                      <button
                                        className="nav-btn"
                                        onClick={makeNavClick(phrase)}
                                      >
                                        {phrase.navBack
                                          ? `← ${phrase.translation}`
                                          : `${phrase.translation} →`}
                                      </button>
                                      <button
                                        className="nav-btn"
                                        onClick={makeNavClick(nextPhrase)}
                                      >
                                        {nextPhrase.navBack
                                          ? `← ${nextPhrase.translation}`
                                          : `${nextPhrase.translation} →`}
                                      </button>
                                    </div>
                                  );
                                }
                                return (
                                  <div
                                    key={phrase.id}
                                    className={`phrase-container phrase-no-interact nav-btn-container${phrase.navBack ? " nav-btn-container-left" : ""}`}
                                  >
                                    <button
                                      className="nav-btn"
                                      onClick={makeNavClick(phrase)}
                                    >
                                      {phrase.navBack
                                        ? `← ${phrase.translation}`
                                        : `${phrase.translation} →`}
                                    </button>
                                  </div>
                                );
                              }

                              if (isImageRow) {
                                const srcs = phrase.srcs ?? [];
                                const single = srcs.length === 1;
                                return (
                                  <div
                                    key={phrase.id}
                                    className="phrase-image-row"
                                    style={
                                      single
                                        ? { justifyContent: "center" }
                                        : undefined
                                    }
                                  >
                                    {srcs.map((src, i) => (
                                      <img
                                        key={i}
                                        src={src}
                                        alt=""
                                        className="phrase-image-row-item"
                                        style={
                                          single
                                            ? { flex: "none", width: "30%" }
                                            : undefined
                                        }
                                      />
                                    ))}
                                  </div>
                                );
                              }

                              return (
                                <React.Fragment key={phrase.id}>
                                  <div
                                    ref={(el) => setPhraseRef(phrase.id, el)}
                                    data-phrase-id={phrase.id}
                                    className={`phrase-container ${!isNormal || interactionMode === "fixed" ? "phrase-no-interact" : ""}${phrase.stanceNumber !== undefined ? " has-stance-number" : ""}${phrase.type === "colophon" ? " phrase-colophon" : ""}`}
                                    onClick={() =>
                                      isNormal &&
                                      interactionMode !== "fixed" &&
                                      handlePhraseClick(phrase.id)
                                    }
                                  >
                                    {phrase.stanceNumber !== undefined && (
                                      <span className="stance-number">
                                        [S.{phrase.stanceNumber}]
                                      </span>
                                    )}
                                    {isImage ? (
                                      <div className="phrase-image-wrapper phrase-image-mantra">
                                        {phrase.src?.endsWith(".mp4") ? (
                                          <LoopingVideo src={phrase.src} className="phrase-image" phraseId={phrase.id} />
                                        ) : (
                                          <img
                                            src={phrase.src}
                                            alt=""
                                            className="phrase-image"
                                          />
                                        )}
                                      </div>
                                    ) : isNormal &&
                                      (interactionMode === "fixed" ||
                                        selectedPhraseId === phrase.id) ? (
                                      <PhraseBreakdown
                                        phrase={phrase}
                                        displayMode={displayMode}
                                        showTranslation={showTranslation}
                                        translationAbove={
                                          breakdownTranslationAbove
                                        }
                                      />
                                    ) : isMantra ? (
                                      <div
                                        className={`phrase phrase-mantra${scrollingMantraId === phrase.id ? " phrase-mantra-scrolling-active" : ""}`}
                                      >
                                        {scrollingMantraId === phrase.id ? (
                                          <div className="phrase-mantra-scroll-outer">
                                            <span className="mantra-hung-bg tibetan">
                                              ཧཱུྃ
                                            </span>
                                            <div className="phrase-mantra-scroll-clip">
                                              <div
                                                className="phrase-mantra-scroll-wrapper"
                                                ref={mantraWrapperRef}
                                              >
                                                <span
                                                  className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                                >
                                                  {displayMode === "tibetan"
                                                    ? renderMantraTib(
                                                        phrase.tibetan,
                                                        phrase.id,
                                                      )
                                                    : phrase.phonetics}
                                                </span>
                                                <span
                                                  className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                                  aria-hidden="true"
                                                >
                                                  {displayMode === "tibetan"
                                                    ? renderMantraTib(
                                                        phrase.tibetan,
                                                        phrase.id,
                                                      )
                                                    : phrase.phonetics}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        ) : (
                                          <span
                                            className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                          >
                                            {displayMode === "tibetan"
                                              ? renderMantraTib(
                                                  phrase.tibetan,
                                                  phrase.id,
                                                )
                                              : phrase.phonetics}
                                          </span>
                                        )}
                                      </div>
                                    ) : isMantraMain ? (
                                      (() => {
                                        const syllablesTib = [
                                          { text: "ཨོཾ", color: "#ffffff" },
                                          { text: "མ", color: "#2da44e" },
                                          { text: "ཎི", color: "#f0c000" },
                                          { text: "པད", color: "#1a56c4" },
                                          { text: "མེ", color: "#d73a3a" },
                                          { text: "ཧཱུྃ", color: "#111111" },
                                        ];
                                        const syllablesPho = [
                                          { text: "om", color: "#ffffff" },
                                          { text: " ma", color: "#2da44e" },
                                          { text: "ni", color: "#f0c000" },
                                          { text: " pad", color: "#1a56c4" },
                                          { text: "mé", color: "#d73a3a" },
                                          { text: " houng", color: "#111111" },
                                        ];
                                        const syllables =
                                          displayMode === "tibetan"
                                            ? syllablesTib
                                            : syllablesPho;
                                        return (
                                          <div className="phrase phrase-mantra phrase-mantra-main">
                                            <span
                                              className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                            >
                                              {syllables.map((s, i) => (
                                                <span
                                                  key={i}
                                                  className={
                                                    s.color === "#ffffff"
                                                      ? "mantra-syllable-om"
                                                      : s.color === "#111111"
                                                        ? "mantra-syllable-houng"
                                                        : ""
                                                  }
                                                  style={
                                                    s.color === "#111111"
                                                      ? {
                                                          display:
                                                            "inline-block",
                                                          verticalAlign:
                                                            "baseline",
                                                          color: s.color,
                                                          textShadow:
                                                            "-0.5px -0.5px 0 white, 0.5px -0.5px 0 white, -0.5px 0.5px 0 white, 0.5px 0.5px 0 white",
                                                        }
                                                      : {
                                                          display:
                                                            "inline-block",
                                                          verticalAlign:
                                                            "baseline",
                                                          color: s.color,
                                                        }
                                                  }
                                                >
                                                  {s.text}
                                                </span>
                                              ))}
                                            </span>
                                          </div>
                                        );
                                      })()
                                    ) : isNoTranslation ? (
                                      <div className="phrase phrase-no-translation">
                                        <span
                                          className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                        >
                                          {displayMode === "tibetan"
                                            ? phrase.tibetan
                                            : phrase.phonetics}
                                        </span>
                                      </div>
                                    ) : isSpecial ? (
                                      <div
                                        className={`phrase phrase-special${["sj-dd-6", "sj-dd-8"].includes(phrase.id) ? " phrase-special-right" : ""}`}
                                      >
                                        <span className="phrase-text tibetan">
                                          {phrase.tibetan}
                                        </span>
                                        {phrase.translation && (
                                          <span className="phrase-special-translation">
                                            <span
                                              dangerouslySetInnerHTML={{
                                                __html: phrase.translation,
                                              }}
                                            />
                                            {phrase.id === "vs-3-4" && (
                                              <button
                                                className="mantra-scroll-btn"
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  setScrollingMantraId(
                                                    scrollingMantraId ===
                                                      "vs-3-3"
                                                      ? null
                                                      : "vs-3-3",
                                                  );
                                                }}
                                              >
                                                {scrollingMantraId === "vs-3-3"
                                                  ? "⏹"
                                                  : "▶"}
                                              </button>
                                            )}
                                          </span>
                                        )}
                                      </div>
                                    ) : (
                                      <div className="phrase">
                                        <span
                                          className={`phrase-text ${displayMode === "tibetan" ? "tibetan" : "phrase-text-phonetics"}`}
                                        >
                                          {displayMode === "tibetan"
                                            ? phrase.tibetan
                                            : phrase.phonetics}
                                        </span>
                                        {showTranslation &&
                                          phrase.translation && (
                                            <span
                                              className="phrase-inline-translation"
                                              dangerouslySetInnerHTML={renderTranslation(
                                                phrase.translation,
                                              )}
                                            />
                                          )}
                                      </div>
                                    )}
                                  </div>
                                  {phrase.id === "ch-gr-8" && (
                                    <button
                                      className="scroll-top-btn"
                                      onClick={() => scrollToPhrase("ch-gr-1")}
                                    >
                                      ↑
                                    </button>
                                  )}
                                  {(phrase.id === "dw-mantra" || phrase.id === "sv-dw-mantra") && (
                                    <button
                                      className="scroll-top-btn"
                                      onClick={() => {
                                        const firstNormal =
                                          section.phrases.find(
                                            (p) => p.type === "normal",
                                          );
                                        if (!firstNormal) return;
                                        scrollToPhrase(firstNormal.id);
                                      }}
                                    >
                                      ↑
                                    </button>
                                  )}
                                </React.Fragment>
                              );
                            },
                          )}
                </div>
                {(section.id === "refuge" ||
                  section.id === "supplique" ||
                  section.id === "ch-refuge" ||
                  section.id === "suk-s1") && (
                  <button
                    className="scroll-top-btn"
                    onClick={() => {
                      const firstNormal = section.phrases.find(
                        (p) => p.type === "normal",
                      );
                      if (!firstNormal) return;
                      scrollToPhrase(firstNormal.id);
                    }}
                  >
                    ↑
                  </button>
                )}
                {section.id === "lt-conclusion" && (
                  <button
                    className="scroll-top-btn"
                    onClick={() => {
                      incrementTaraCount();
                      phraseRefs.current
                        .get("lt-intro-1")
                        ?.scrollIntoView({ behavior: "instant", block: "center" });
                    }}
                  >
                    ↑
                  </button>
                )}
                {section.id === "lt-bienfaits" && (
                  <button
                    className="scroll-top-btn"
                    aria-label="Dernière récitation : ajouter 1 au compteur"
                    onClick={incrementTaraCount}
                  >
                    ✓
                  </button>
                )}
              </div>
            );
          })}
        <div className="bottom-nav">
          {(() => {
            const allNavBack = isTibetanOnly ? [] : text.sections
              .flatMap((s) => s.phrases)
              .filter((p) => p.type === "nav-btn" && p.navBack);
            if (allNavBack.length === 0) return null;
            return allNavBack.map((p) => {
              const makeClick = () => {
                dispatch(setSelectedPhrase(null));
                const from = (location.state as { from?: string } | null)?.from;
                const target =
                  p.altTargetFrom && from === p.altTargetFrom && p.altTargetId
                    ? p.altTargetId
                    : (p.targetId ?? "/");
                const [path, hash] = target.split("#");
                const navState: { from: string; seekTo?: number; scrollToId?: string } = { from: text.id };
                if (p.audioTimestamp !== undefined) navState.seekTo = p.audioTimestamp;
                if (hash) {
                  navState.scrollToId = hash;
                  navigate(path, { state: navState });
                } else {
                  window.scrollTo(0, 0);
                  navigate(target, { state: navState });
                }
              };
              return (
                <button key={p.id} className="nav-btn" onClick={makeClick}>
                  {`← ${p.translation}`}
                </button>
              );
            });
          })()}
          {!isTibetanOnly && (
            <button className="nav-btn" onClick={() => navigate("/")}>
              ← Retour aux textes
            </button>
          )}
          {(textId === "trois-amoncellements" || textId === "refuge") && (
            <button
              className="nav-btn"
              onClick={() => {
                dispatch(setSelectedPhrase(null));
                window.scrollTo(0, 0);
                navigate("/text/vajrasattva");
              }}
            >
              Vajrasattva →
            </button>
          )}
          {textId === "aspirations-conduite-excellente" && (
            <button
              className="nav-btn"
              onClick={() => {
                dispatch(setSelectedPhrase(null));
                window.scrollTo(0, 0);
                navigate("/text/vajravidharana");
              }}
            >
              Vajravidharana →
            </button>
          )}
          {textId === "vajravidharana" && (
            <button
              className="nav-btn"
              onClick={() => {
                dispatch(setSelectedPhrase(null));
                window.scrollTo(0, 0);
                navigate("/text/coeur-prajnaparamita");
              }}
            >
              Coeur de la Prajnaparamita →
            </button>
          )}
          {textId === "coeur-prajnaparamita" && (
            <button
              className="nav-btn"
              onClick={() => {
                dispatch(setSelectedPhrase(null));
                window.scrollTo(0, 0);
                navigate("/text/daka-yeshe");
              }}
            >
              Soutra de la sagesse du moment de la mort →
            </button>
          )}
          {textId === "daka-yeshe" && (
            <button
              className="nav-btn"
              onClick={() => {
                dispatch(setSelectedPhrase(null));
                window.scrollTo(0, 0);
                navigate("/text/trois-amoncellements");
              }}
            >
              Soutra des trois amoncellements →
            </button>
          )}
          {textId === "vajrasattva" && (
            <button
              className="nav-btn"
              onClick={() => {
                dispatch(setSelectedPhrase(null));
                window.scrollTo(0, 0);
                navigate("/text/louange-manjushri");
              }}
            >
              Louange à Manjushri →
            </button>
          )}
        </div>
      </div>
      {textId === "louange-tara" && (
        <div
          className={`recitation-counter${counterPressing ? " recitation-counter--pressing" : ""}${counterBump ? " recitation-counter--bump" : ""}`}
          aria-label={`${taraCount} récitations aujourd'hui (appui long pour retirer 1)`}
          title="Appui long pour retirer 1"
          onPointerDown={startCounterPress}
          onPointerUp={cancelCounterPress}
          onPointerLeave={cancelCounterPress}
          onPointerCancel={cancelCounterPress}
          onContextMenu={(e) => e.preventDefault()}
        >
          {taraCount}
        </div>
      )}
      {interactionMode !== "scroll" && (
        <button
          className={`phrase-scroll-btn${audioPlayerVisible && !audioPlayerCollapsed ? " phrase-scroll-btn--audio" : ""}`}
          onClick={handleScrollNext}
          aria-label="Phrase suivante"
        >
          <svg
            viewBox="0 0 24 24"
            width="1.1em"
            height="1.1em"
            fill="currentColor"
          >
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
          </svg>
        </button>
      )}
    </div>
  );
}
