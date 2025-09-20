document.addEventListener("DOMContentLoaded", function () {
  // console.log("🚀 YouTube Clean Embed Popup Loaded!");
  // console.log("⏰ Load time:", new Date().toISOString());

  // DOM 요소 참조
  const pauseOverlaySwitch = document.getElementById("pause-overlay");
  const endscreenSwitch = document.getElementById("endscreen");
  const ceElementSwitch = document.getElementById("ce-element");
  const toggleAllSwitch = document.getElementById("toggle-all");

  // console.log("🔍 DOM Elements found:", {
  //   pauseOverlay: !!pauseOverlaySwitch,
  //   endscreen: !!endscreenSwitch,
  //   ceElement: !!ceElementSwitch,
  //   toggleAll: !!toggleAllSwitch,
  // });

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

  // 설정 로드
  function loadSettings() {
    chrome.storage.sync.get(defaultSettings, function (result) {
      document.getElementById("pause-overlay").checked =
        result[SETTINGS_KEYS.pauseOverlay];
      document.getElementById("endscreen").checked =
        result[SETTINGS_KEYS.endscreen];
      document.getElementById("ce-element").checked =
        result[SETTINGS_KEYS.ceElement];
      updateToggleTextSimple();
    });
  }

  // 토글 상태 업데이트 (패턴 1: 현재 상태 표시형)
  function updateToggleAllState() {
    const pauseOverlayElement = document.getElementById("pause-overlay");
    const endscreenElement = document.getElementById("endscreen");
    const ceElementElement = document.getElementById("ce-element");
    const toggleAllElement = document.getElementById("toggle-all");

    const allEnabled =
      pauseOverlayElement.checked &&
      endscreenElement.checked &&
      ceElementElement.checked;

    if (allEnabled) {
      // 모든 것이 켜져있음 → 모두 끄기
      toggleAllElement.checked = true;
      toggleAllElement.indeterminate = false;
      updateToggleText("Turn Off All<br><span class='korean'>모두 끄기</span>");
    } else {
      // 하나라도 꺼져있음 → 모두 켜기
      toggleAllElement.checked = false;
      toggleAllElement.indeterminate = false;
      updateToggleText("Turn On All<br><span class='korean'>모두 켜기</span>");
    }
  }

  // 토글 텍스트 업데이트
  function updateToggleText(text) {
    const toggleAllElement = document.getElementById("toggle-all");
    const toggleText =
      toggleAllElement?.parentElement?.querySelector(".switch-text");
    if (toggleText) {
      toggleText.innerHTML = text;
    }
  }

  // 설정 저장
  function saveSettings() {
    const settings = {
      [SETTINGS_KEYS.pauseOverlay]:
        document.getElementById("pause-overlay").checked,
      [SETTINGS_KEYS.endscreen]: document.getElementById("endscreen").checked,
      [SETTINGS_KEYS.ceElement]: document.getElementById("ce-element").checked,
    };

    chrome.storage.sync.set(settings, function () {
      notifyContentScript();
    });
  }

  // 모든 토글 기능
  function toggleAll() {
    const pauseOverlay = document.getElementById("pause-overlay");
    const endscreen = document.getElementById("endscreen");
    const ceElement = document.getElementById("ce-element");

    const allEnabled =
      pauseOverlay.checked && endscreen.checked && ceElement.checked;
    const shouldEnable = !allEnabled;

    pauseOverlay.checked = shouldEnable;
    endscreen.checked = shouldEnable;
    ceElement.checked = shouldEnable;

    updateToggleTextSimple();
    saveSettings();
  }

  // Content Script에 설정 변경 알림
  function notifyContentScript() {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (tabs[0]) {
        // console.log("📤 Sending message to tab:", tabs[0].url);

        if (tabs[0].url && tabs[0].url.startsWith("http")) {
          chrome.tabs.sendMessage(tabs[0].id, {
            action: "settingsUpdated",
            settings: {
              [SETTINGS_KEYS.pauseOverlay]:
                document.getElementById("pause-overlay").checked,
              [SETTINGS_KEYS.endscreen]:
                document.getElementById("endscreen").checked,
              [SETTINGS_KEYS.ceElement]:
                document.getElementById("ce-element").checked,
            },
          });
        }
      }
    });
  }

  // 토글 텍스트 및 상태 업데이트 함수
  function updateToggleTextSimple() {
    const pauseOverlay = document.getElementById("pause-overlay").checked;
    const endscreen = document.getElementById("endscreen").checked;
    const ceElement = document.getElementById("ce-element").checked;
    const toggleAllElement = document.getElementById("toggle-all");
    const toggleText =
      toggleAllElement.parentElement.querySelector(".switch-text");

    // console.log("🔄 Toggle state update:", {
    //   pauseOverlay,
    //   endscreen,
    //   ceElement,
    //   allEnabled: pauseOverlay && endscreen && ceElement,
    // });

    if (pauseOverlay && endscreen && ceElement) {
      // 모든 것이 켜져있음 → 모두 끄기 (토글도 체크됨)
      // console.log("✅ Setting to: Turn Off All");
      toggleAllElement.checked = true;
      toggleAllElement.indeterminate = false;
      toggleText.innerHTML =
        "Turn Off All<br><span class='korean'>모두 끄기</span>";
    } else {
      // 하나라도 꺼져있음 → 모두 켜기 (토글은 체크 안됨)
      // console.log("✅ Setting to: Turn On All");
      toggleAllElement.checked = false;
      toggleAllElement.indeterminate = false;
      toggleText.innerHTML =
        "Turn On All<br><span class='korean'>모두 켜기</span>";
    }
  }

  // 이벤트 리스너 등록
  document
    .getElementById("pause-overlay")
    .addEventListener("change", function () {
      updateToggleTextSimple();
      saveSettings();
    });

  document.getElementById("endscreen").addEventListener("change", function () {
    updateToggleTextSimple();
    saveSettings();
  });

  document.getElementById("ce-element").addEventListener("change", function () {
    updateToggleTextSimple();
    saveSettings();
  });

  document.getElementById("toggle-all").addEventListener("change", function () {
    toggleAll();
  });

  // 초기 설정 로드
  loadSettings();
});
