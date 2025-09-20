// YouTube Clean Embed - Content Script

// console.log("🚀🚀🚀 YouTube Clean Embed Content Script loaded 🚀🚀🚀");
// console.log("📍 URL:", window.location.href);
// console.log("📍 Hostname:", window.location.hostname);
// console.log("📍 Document ready state:", document.readyState);
// console.log("📍 Script execution time:", new Date().toISOString());
// console.log("📍 Window object exists:", typeof window !== "undefined");
// console.log("📍 Document object exists:", typeof document !== "undefined");

// YouTube iframe 내부인지 확인 (manifest.json에서 이미 필터링되지만 추가 안전장치)
const isYouTubeFrame = window.location.hostname.includes("youtube.com");

if (!isYouTubeFrame) {
  // YouTube iframe이 아닌 곳에서는 초기화하지 않음
  // (이제 manifest.json에서 필터링되므로 실행되지 않을 것임)
}

// 설정 키
const SETTINGS_KEYS = {
  pauseOverlay: "hidePauseOverlay",
  endscreen: "hideEndscreen",
  ceElement: "hideCeElement",
};

// 기본 설정값
const defaultSettings = {
  [SETTINGS_KEYS.pauseOverlay]: false,
  [SETTINGS_KEYS.endscreen]: false,
  [SETTINGS_KEYS.ceElement]: false,
};

// 현재 설정
let currentSettings = { ...defaultSettings };

// DOM 요소 선택자 (uBlock Origin 필터와 동일)
const SELECTORS = {
  pauseOverlay: ".ytp-pause-overlay",
  endscreen: ".ytp-endscreen-content",
  ceElement: ".ytp-ce-element",
};

// 처리된 요소 추적 (중복 처리 방지)
const processedElements = new Set();

// 설정 적용 함수
function applySettings() {
  let totalHidden = 0;

  Object.keys(SELECTORS).forEach((key) => {
    const selector = SELECTORS[key];
    const settingKey = SETTINGS_KEYS[key];
    const elements = document.querySelectorAll(selector);

    elements.forEach((element) => {
      const elementId = element.outerHTML.slice(0, 100);

      if (!processedElements.has(elementId)) {
        processedElements.add(elementId);

        if (currentSettings[settingKey]) {
          // 요소 숨기기
          element.style.setProperty("display", "none", "important");
          element.style.setProperty("visibility", "hidden", "important");
          element.style.setProperty("opacity", "0", "important");
          element.style.setProperty("pointer-events", "none", "important");
          element.style.setProperty("position", "absolute", "important");
          element.style.setProperty("left", "-9999px", "important");
          element.style.setProperty("top", "-9999px", "important");
          element.style.setProperty("width", "0", "important");
          element.style.setProperty("height", "0", "important");
          totalHidden++;
        } else {
          // 스타일 제거
          element.style.removeProperty("display");
          element.style.removeProperty("visibility");
          element.style.removeProperty("opacity");
          element.style.removeProperty("pointer-events");
          element.style.removeProperty("position");
          element.style.removeProperty("left");
          element.style.removeProperty("top");
          element.style.removeProperty("width");
          element.style.removeProperty("height");
        }
      }
    });
  });

  // if (totalHidden > 0) {
  //   console.log(`✅ Hidden ${totalHidden} elements`);
  // }
}

// 설정 로드
function loadSettings() {
  chrome.storage.sync.get(defaultSettings, function (result) {
    currentSettings = result;
    applySettings();
  });
}

// MutationObserver 설정
function setupObserver() {
  const observer = new MutationObserver(function (mutations) {
    let shouldUpdate = false;

    mutations.forEach(function (mutation) {
      // 새로 추가된 노드 확인
      if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // 직접 매칭되는 요소인지 확인
            Object.values(SELECTORS).forEach((selector) => {
              if (node.matches && node.matches(selector)) {
                shouldUpdate = true;
              }
            });

            // 하위에 관심 있는 요소가 있는지 확인
            Object.values(SELECTORS).forEach((selector) => {
              if (node.querySelector && node.querySelector(selector)) {
                shouldUpdate = true;
              }
            });
          }
        });
      }
    });

    if (shouldUpdate) {
      // 디바운스 처리
      clearTimeout(observer.timeoutId);
      observer.timeoutId = setTimeout(() => {
        applySettings();
      }, 100);
    }
  });

  // body 하위 전체 감시
  const targetNode = document.body || document.documentElement;
  if (targetNode) {
    observer.observe(targetNode, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style"],
    });
  }

  return observer;
}

// 메시지 리스너
function setupMessageListener() {
  chrome.runtime.onMessage.addListener(function (
    request,
    sender,
    sendResponse
  ) {
    if (request.action === "settingsUpdated") {
      currentSettings = request.settings;
      processedElements.clear();
      applySettings();
      sendResponse({ success: true });
    }
    return false;
  });
}

// 초기화
function initialize() {
  loadSettings();
  setupObserver();
  setupMessageListener();

  // 초기 적용 (YouTube 플레이어 로딩 대기)
  setTimeout(applySettings, 1000);
}

// YouTube iframe에서만 초기화
if (isYouTubeFrame) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
}
