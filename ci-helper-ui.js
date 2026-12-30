// ci-helper-ui.js
// UI-ENGINE: Sticky pill bars (BAR-S3 / BAR-S4), PICKER-POP (48 items),
// Collapsed-by-default helper trays (Q1/Q4/Q6 collapsed, Q5 open on active CI),
// Chip-toggles-only workflow, Live Preview, CONFLICT-PROMPT (Append / Replace),
// SNAPSHOT-LS (localStorage sync + 1-click REVERT), Q5-LOCK (dims/disables testDiagnosis_No),
// CANCER-CASCADE (Q4 subtype -> Q5 priority swap), CASING-RULE (uppercase enforcement).

(function () {
  const LS_KEYS = {
    condId: "ciHelper_conditionId",
    subtype: "ciHelper_cancerSubtype",
    stageNote: "ciHelper_cancerStageNote",
    prevPrefix: "ciHelper_prev_",
    draftedPrefix: "ciHelper_drafted_"
  };

  const FIELD_MAP = {
    q1: "CIClm_Symptoms",
    q4: "CIClm_Nature_Describe",
    q5: "CIClm_Test",
    q6: "CIClm_Treatment"
  };

  const state = {
    conditionId: localStorage.getItem(LS_KEYS.condId) || "",
    cancerSubtype: localStorage.getItem(LS_KEYS.subtype) || "",
    cancerStageNote: localStorage.getItem(LS_KEYS.stageNote) || "",
    q5ShowAllCancer: false,
    q5Expanded: false,
    trayOpen: {
      q1: false,
      q4: false,
      q5: true,
      q6: false
    },
    selected: {
      q1: new Set(),
      q4: new Set(),
      q5: new Set(),
      q6: new Set()
    },
    conflictZone: null // 'q1' | 'q4' | 'q5' | 'q6' | null
  };

  function getPresets() {
    return window.CI_HELPER_PRESETS || [];
  }

  function getCurrentPreset() {
    return getPresets().find(p => p.id === state.conditionId) || null;
  }

  function formatUpper(str) {
    return String(str || "").trim().toUpperCase();
  }

  function triggerFieldPersist(el) {
    if (!el) return;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // --- Q5-YESNO & Q5-LOCK ---
  function setQ5YesLock(locked) {
    const yesCb = document.getElementById("testDiagnosis_Yes");
    const noCb = document.getElementById("testDiagnosis_No");
    const noWrap = document.getElementById("q5-no-wrap");
    if (!yesCb || !noCb) return;

    if (locked) {
      yesCb.checked = true;
      noCb.checked = false;
      noCb.disabled = true;
      if (noWrap) noWrap.classList.add("ci-dimmed-lock");
      triggerFieldPersist(yesCb);
      triggerFieldPersist(noCb);
    } else {
      noCb.disabled = false;
      if (noWrap) noWrap.classList.remove("ci-dimmed-lock");
      triggerFieldPersist(noCb);
    }
  }

  // --- COMPOSE PREVIEW TEXT PER ZONE ---
  function getComposedText(zone) {
    const preset = getCurrentPreset();
    if (!preset) return "";

    const items = Array.from(state.selected[zone]);

    if (zone === "q4" && preset.isCancer) {
      const subObj = preset.subtypes && preset.subtypes[state.cancerSubtype];
      const parts = [];
      if (subObj) {
        let base = subObj.q4Text;
        const note = state.cancerStageNote.trim();
        if (note) base += ` (${note})`;
        parts.push(base);
      }
      items.forEach(t => {
        if (!parts.includes(t)) parts.push(t);
      });
      return formatUpper(parts.join("; "));
    }

    return formatUpper(items.join("; "));
  }

  // --- BUILD CHIPS LIST PER ZONE ---
  function getZoneChipDescriptors(zone) {
    const preset = getCurrentPreset();
    if (!preset) return [];

    if (zone === "q1") {
      const subObj = preset.isCancer && preset.subtypes ? preset.subtypes[state.cancerSubtype] : null;
      const condChips = (subObj && subObj.q1Priority) ? subObj.q1Priority : (preset.q1 || []);
      const univChips = window.CI_HELPER_UNIVERSAL_Q1 || [];
      return [
        ...condChips.map(label => ({ label, tier: "primary" })),
        ...univChips.map(label => ({ label, tier: "universal" }))
      ];
    }

    if (zone === "q4") {
      return (preset.q4 || []).map(label => ({ label, tier: "primary" }));
    }

    if (zone === "q5") {
      const subObj = preset.isCancer && preset.subtypes ? preset.subtypes[state.cancerSubtype] : null;
      if (preset.isCancer && subObj && !state.q5ShowAllCancer) {
        return (subObj.q5Priority || []).map(label => ({ label, tier: "q610" }));
      }
      const q610 = (preset.q5 && preset.q5.q610) || [];
      const contract = (preset.q5 && preset.q5.contract) || [];
      const ref = (preset.q5 && preset.q5.ref) || [];
      return [
        ...q610.map(label => ({ label, tier: "q610" })),
        ...contract.map(label => ({ label, tier: "contract" })),
        ...ref.map(label => ({ label, tier: "ref" }))
      ];
    }

    if (zone === "q6") {
      return (preset.q6 || []).map(label => ({ label, tier: "primary" }));
    }

    return [];
  }

  // --- SNAPSHOT & INSERT / APPEND / REPLACE / REVERT ---
  function saveSnapshotIfNeeded(fieldId, currentVal) {
    const key = LS_KEYS.prevPrefix + fieldId;
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, currentVal);
    }
  }

  function applyTextToField(zone, mode) {
    const fieldId = FIELD_MAP[zone];
    const el = document.getElementById(fieldId);
    if (!el) return;

    const draft = getComposedText(zone);
    if (!draft) return;

    const existing = el.value.trim();
    saveSnapshotIfNeeded(fieldId, el.value);

    if (!existing || mode === "replace") {
      el.value = draft;
    } else if (mode === "append") {
      const sep = existing.endsWith(";") || existing.endsWith(".") ? " " : "; ";
      el.value = formatUpper(existing + sep + draft);
    }

    localStorage.setItem(LS_KEYS.draftedPrefix + fieldId, "1");
    state.conflictZone = null;

    if (zone === "q5") {
      setQ5YesLock(true);
    }

    triggerFieldPersist(el);
    renderAll();
  }

  function handleInsertClick(zone) {
    const draft = getComposedText(zone);
    if (!draft) return;

    const fieldId = FIELD_MAP[zone];
    const el = document.getElementById(fieldId);
    if (!el) return;

    if (el.value.trim().length > 0) {
      state.conflictZone = zone;
      renderZone(zone);
    } else {
      applyTextToField(zone, "replace");
    }
  }

  function handleRevertClick(zone) {
    const fieldId = FIELD_MAP[zone];
    const el = document.getElementById(fieldId);
    if (!el) return;

    const prevKey = LS_KEYS.prevPrefix + fieldId;
    const prevVal = localStorage.getItem(prevKey);
    el.value = prevVal !== null ? prevVal : "";
    localStorage.removeItem(prevKey);
    localStorage.removeItem(LS_KEYS.draftedPrefix + fieldId);
    state.conflictZone = null;

    if (zone === "q5" && !el.value.trim()) {
      setQ5YesLock(false);
    }

    triggerFieldPersist(el);
    renderAll();
  }

  // --- CONDITION & SUBTYPE SELECTION ---
  function selectCondition(id) {
    state.conditionId = id;
    state.cancerSubtype = "";
    state.cancerStageNote = "";
    state.q5ShowAllCancer = false;
    state.q5Expanded = false;
    state.trayOpen = { q1: false, q4: false, q5: true, q6: false };
    state.conflictZone = null;
    ["q1", "q4", "q5", "q6"].forEach(z => state.selected[z].clear());

    if (id) {
      localStorage.setItem(LS_KEYS.condId, id);
    } else {
      localStorage.removeItem(LS_KEYS.condId);
    }
    localStorage.removeItem(LS_KEYS.subtype);
    localStorage.removeItem(LS_KEYS.stageNote);

    closeAllPickers();
    renderAll();
  }

  function selectCancerSubtype(subKey) {
    state.cancerSubtype = subKey;
    state.q5ShowAllCancer = false;
    state.q5Expanded = false;
    state.selected.q5.clear();
    state.conflictZone = null;

    if (subKey) {
      localStorage.setItem(LS_KEYS.subtype, subKey);
    } else {
      localStorage.removeItem(LS_KEYS.subtype);
    }
    renderAll();
  }

  // --- PICKER POPOVER ---
  function closeAllPickers() {
    document.querySelectorAll(".ci-picker-pop").forEach(pop => {
      pop.classList.remove("open");
    });
  }

  function renderPickerList(popEl) {
    const searchInput = popEl.querySelector(".ci-picker-search");
    const activeCatBtn = popEl.querySelector(".ci-cat-tab.active");
    const listWrap = popEl.querySelector(".ci-picker-list");
    if (!listWrap) return;

    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const cats = activeCatBtn ? activeCatBtn.dataset.cat.split(",") : ["ALL"];

    const filtered = getPresets().filter(p => {
      const catMatch = cats.includes("ALL") || cats.includes(p.category);
      if (!catMatch) return false;
      if (!query) return true;
      const hay = `${p.num} ${p.label} ${p.category} ${p.keywords || ""}`.toLowerCase();
      return hay.includes(query);
    });

    if (!filtered.length) {
      listWrap.innerHTML = `<div class="ci-picker-empty">No matching covered event found.</div>`;
      return;
    }

    listWrap.innerHTML = filtered.map(p => {
      const active = p.id === state.conditionId ? "active" : "";
      const schedTag = p.schedule === "II" ? "Sched II" : `#${p.num}`;
      const assessTag = p.assessmentPeriod ? `<span class="ci-mini-assess">${p.assessmentPeriod}</span>` : "";
      return `
        <button type="button" class="ci-picker-item ${active}" data-id="${p.id}">
          <span class="ci-item-num">${schedTag}</span>
          <span class="ci-item-label">
            <div>${p.label}</div>
            <div class="ci-item-sub">${p.category}</div>
          </span>
          <span class="ci-item-meta">${assessTag}</span>
        </button>
      `;
    }).join("");

    listWrap.querySelectorAll(".ci-picker-item").forEach(btn => {
      btn.addEventListener("click", () => selectCondition(btn.dataset.id));
    });
  }

  function initPickers() {
    // Trimmed 6-group tab bar for visual cleanliness
    const tabMap = [
      { label: "All (48)", cat: "ALL" },
      { label: "Cancer", cat: "Oncology" },
      { label: "Cardiac", cat: "Cardiac" },
      { label: "Neuro", cat: "Neurological" },
      { label: "Organs", cat: "Organ Failure" },
      { label: "Other", cat: "Surgery & Transplant,Hematology & Autoimmune,Infectious & Immune,Sensory & Trauma,Functional & Systemic,Schedule II (Advance)" }
    ];

    document.querySelectorAll(".ci-bar-wrap").forEach(wrap => {
      const pop = wrap.querySelector(".ci-picker-pop");
      const openBtn = wrap.querySelector(".ci-open-picker-btn");
      if (!pop || !openBtn) return;

      pop.innerHTML = `
        <div class="ci-picker-head">
          <input type="text" class="ci-picker-search" placeholder="Search 48 events (stroke, bypass, leukemia, lupus)..." />
        </div>
        <div class="ci-cat-tabs">
          ${tabMap.map((t, idx) => `<button type="button" class="ci-cat-tab ${idx === 0 ? "active" : ""}" data-cat="${t.cat}">${t.label}</button>`).join("")}
        </div>
        <div class="ci-picker-list"></div>
      `;

      const searchInput = pop.querySelector(".ci-picker-search");
      searchInput.addEventListener("input", () => renderPickerList(pop));

      pop.querySelectorAll(".ci-cat-tab").forEach(tab => {
        tab.addEventListener("click", () => {
          pop.querySelectorAll(".ci-cat-tab").forEach(t => t.classList.remove("active"));
          tab.classList.add("active");
          renderPickerList(pop);
        });
      });

      openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const wasOpen = pop.classList.contains("open");
        closeAllPickers();
        if (!wasOpen) {
          pop.classList.add("open");
          renderPickerList(pop);
          setTimeout(() => searchInput.focus(), 30);
        }
      });

      pop.addEventListener("click", (e) => e.stopPropagation());
    });

    document.addEventListener("click", closeAllPickers);
  }

  // --- RENDER STICKY BARS (BAR-S3 / BAR-S4) ---
  function renderBars() {
    const preset = getCurrentPreset();
    document.querySelectorAll(".ci-bar-wrap").forEach(wrap => {
      const statusEl = wrap.querySelector(".ci-bar-status");
      const assessEl = wrap.querySelector(".ci-bar-assess");
      const clearBtn = wrap.querySelector(".ci-clear-cond-btn");
      const openBtn = wrap.querySelector(".ci-open-picker-btn");

      if (preset) {
        const prefix = preset.schedule === "II" ? "Sched II" : `#${preset.num}`;
        statusEl.innerHTML = `<strong>${prefix} ${preset.label}</strong>`;
        openBtn.textContent = "Change";
        clearBtn.style.display = "inline-flex";
        if (preset.assessmentPeriod) {
          assessEl.textContent = `${preset.assessmentPeriod}`;
          assessEl.style.display = "inline-flex";
        } else {
          assessEl.style.display = "none";
        }
      } else {
        statusEl.innerHTML = `<span class="ci-muted">No CI selected</span>`;
        openBtn.textContent = "Select CI (48)";
        clearBtn.style.display = "none";
        assessEl.style.display = "none";
      }
    });
  }

  // --- RENDER PER-QUESTION HELPER ZONES ---
  function renderZone(zone) {
    const tray = document.getElementById(`${zone}-helper-tray`);
    const badgeWrap = document.getElementById(`${zone}-badge-wrap`);
    const fieldId = FIELD_MAP[zone];
    const isDrafted = localStorage.getItem(LS_KEYS.draftedPrefix + fieldId) === "1";

    if (badgeWrap) {
      if (isDrafted) {
        badgeWrap.innerHTML = `
          <span class="ci-drafted-badge">Inserted</span>
          <button type="button" class="ci-revert-btn" data-zone="${zone}">Revert</button>
        `;
        badgeWrap.querySelector(".ci-revert-btn").addEventListener("click", () => handleRevertClick(zone));
      } else {
        badgeWrap.innerHTML = "";
      }
    }

    if (!tray) return;
    const preset = getCurrentPreset();
    if (!preset) {
      tray.style.display = "none";
      tray.innerHTML = "";
      return;
    }

    tray.style.display = "block";
    const descriptors = getZoneChipDescriptors(zone);
    const selectedCount = state.selected[zone].size;
    const isOpen = !!state.trayOpen[zone];

    // Collapsed-by-default compact strip
    if (!isOpen) {
      const subTag = (zone === "q4" && preset.isCancer && state.cancerSubtype && preset.subtypes[state.cancerSubtype])
        ? ` · ${preset.subtypes[state.cancerSubtype].label}`
        : "";
      const selTag = selectedCount > 0 ? ` · ${selectedCount} selected` : "";
      tray.innerHTML = `
        <button type="button" class="ci-collapsed-bar" data-zone="${zone}">
          <span>Helper · ${descriptors.length} chips${subTag}${selTag}</span>
          <span class="ci-collapsed-cta">Expand</span>
        </button>
      `;
      tray.querySelector(".ci-collapsed-bar").addEventListener("click", () => {
        state.trayOpen[zone] = true;
        renderZone(zone);
      });
      return;
    }

    const limit = (zone === "q5" && !state.q5Expanded) ? 6 : descriptors.length;
    const visibleChips = descriptors.slice(0, limit);
    const hiddenCount = descriptors.length - visibleChips.length;
    const composed = getComposedText(zone);

    // Cancer subtype bar in Q4 (5 quick pills + select for the rest; stage input shown once subtype chosen)
    let cancerSubHtml = "";
    if (zone === "q4" && preset.isCancer && preset.subtypes) {
      const allKeys = Object.keys(preset.subtypes);
      const quickKeys = ["breast", "colon", "lung", "leukemia", "lymphoma"];
      const moreKeys = allKeys.filter(k => !quickKeys.includes(k));
      const selectedInMore = moreKeys.includes(state.cancerSubtype) ? state.cancerSubtype : "";
      const stageFieldHtml = state.cancerSubtype
        ? `<input type="text" class="ci-stage-input" placeholder="Optional stage / histology note (e.g. Stage II)..." value="${state.cancerStageNote.replace(/"/g, "&quot;")}" />`
        : "";

      cancerSubHtml = `
        <div class="ci-sub-row" id="Q4-SUBTYPE">
          <div class="ci-chip-list">
            ${quickKeys.map(k => {
              const active = state.cancerSubtype === k ? "selected" : "";
              return `<button type="button" class="ci-chip ci-chip-sub ${active}" data-sub="${k}">${preset.subtypes[k].label}</button>`;
            }).join("")}
            <select class="ci-sub-select" aria-label="More cancer types">
              <option value="">More types...</option>
              ${moreKeys.map(k => `<option value="${k}" ${selectedInMore === k ? "selected" : ""}>${preset.subtypes[k].label}</option>`).join("")}
            </select>
          </div>
          ${stageFieldHtml}
        </div>
      `;
    }

    // Q5 Cancer cascade cue
    let q5CueHtml = "";
    if (zone === "q5" && preset.isCancer && state.cancerSubtype && preset.subtypes[state.cancerSubtype]) {
      const subLabel = preset.subtypes[state.cancerSubtype].label;
      q5CueHtml = `
        <div class="ci-cascade-cue">
          ${state.q5ShowAllCancer
            ? `All Cancer tests · <button type="button" class="ci-link-btn" id="q5-toggle-sub">Use ${subLabel}</button>`
            : `${subLabel} chips · <button type="button" class="ci-link-btn" id="q5-toggle-sub">All Cancer tests</button>`
          }
        </div>
      `;
    }

    // Conflict prompt (inline on action strip)
    const conflictActive = state.conflictZone === zone;
    const actionHtml = conflictActive
      ? `
        <div class="ci-conflict-inline" id="CONFLICT-PROMPT">
          <button type="button" class="ci-btn-sm ci-btn-primary" data-mode="append">Append</button>
          <button type="button" class="ci-btn-sm ci-btn-warn" data-mode="replace">Replace</button>
          <button type="button" class="ci-btn-sm ci-btn-ghost" data-mode="cancel">Cancel</button>
        </div>
      `
      : `
        <div class="ci-action-btns">
          ${composed ? `<button type="button" class="ci-btn-sm ci-btn-ghost" data-act="clear">Clear</button>` : ""}
          <button type="button" class="ci-btn-sm ci-btn-primary" data-act="insert" ${composed ? "" : "disabled"}>Insert</button>
        </div>
      `;

    const refTitle = zone === "q5" ? `title="Dashed chips are reference suggestions; verify with treating doctor"` : "";

    tray.innerHTML = `
      <div class="ci-tray-topbar">
        <span class="ci-tray-label" ${refTitle}>Select chips to insert</span>
        <button type="button" class="ci-collapse-btn" data-zone="${zone}">Collapse</button>
      </div>
      ${cancerSubHtml}
      <div class="ci-chip-list">
        ${visibleChips.map(c => {
          const isSel = state.selected[zone].has(c.label) ? "selected" : "";
          const tierClass = c.tier === "ref" ? "ci-chip-ref" : "";
          const titleAttr = c.tier === "ref" ? `title="Reference suggestion — verify with treating doctor"` : "";
          return `<button type="button" class="ci-chip ${tierClass} ${isSel}" data-val="${c.label.replace(/"/g, "&quot;")}" ${titleAttr}>${c.label}</button>`;
        }).join("")}
        ${hiddenCount > 0 ? `<button type="button" class="ci-chip ci-chip-more" id="${zone}-more-btn">+${hiddenCount} more</button>` : ""}
      </div>
      ${q5CueHtml}
      <div class="ci-preview-row">
        <div class="ci-preview-box">${composed || "No chips selected"}</div>
        ${actionHtml}
      </div>
    `;

    // Collapse button
    tray.querySelector(".ci-collapse-btn").addEventListener("click", () => {
      state.trayOpen[zone] = false;
      state.conflictZone = null;
      renderZone(zone);
    });

    // Chip toggles
    tray.querySelectorAll(".ci-chip[data-val]").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.val;
        if (state.selected[zone].has(val)) {
          state.selected[zone].delete(val);
        } else {
          state.selected[zone].add(val);
        }
        state.conflictZone = null;
        renderZone(zone);
      });
    });

    // +More toggle in Q5
    const moreBtn = tray.querySelector(`#${zone}-more-btn`);
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        state.q5Expanded = true;
        renderZone(zone);
      });
    }

    // Cancer subtype pills, dropdown & stage note
    if (zone === "q4" && preset.isCancer) {
      tray.querySelectorAll(".ci-chip-sub").forEach(btn => {
        btn.addEventListener("click", () => {
          const nextSub = state.cancerSubtype === btn.dataset.sub ? "" : btn.dataset.sub;
          selectCancerSubtype(nextSub);
        });
      });
      const subSel = tray.querySelector(".ci-sub-select");
      if (subSel) {
        subSel.addEventListener("change", () => {
          selectCancerSubtype(subSel.value);
        });
      }
      const stageInp = tray.querySelector(".ci-stage-input");
      if (stageInp) {
        stageInp.addEventListener("input", () => {
          state.cancerStageNote = stageInp.value;
          localStorage.setItem(LS_KEYS.stageNote, state.cancerStageNote);
          const prevBox = tray.querySelector(".ci-preview-box");
          const insBtn = tray.querySelector('[data-act="insert"]');
          const newComp = getComposedText("q4");
          if (prevBox) prevBox.textContent = newComp || "No chips selected";
          if (insBtn) insBtn.disabled = !newComp;
        });
      }
    }

    // Q5 cancer cascade toggle
    const toggleSubBtn = tray.querySelector("#q5-toggle-sub");
    if (toggleSubBtn) {
      toggleSubBtn.addEventListener("click", () => {
        state.q5ShowAllCancer = !state.q5ShowAllCancer;
        state.q5Expanded = false;
        renderZone("q5");
      });
    }

    // Insert / Clear actions
    const insBtn = tray.querySelector('[data-act="insert"]');
    if (insBtn) insBtn.addEventListener("click", () => handleInsertClick(zone));

    const clrBtn = tray.querySelector('[data-act="clear"]');
    if (clrBtn) {
      clrBtn.addEventListener("click", () => {
        state.selected[zone].clear();
        if (zone === "q4") {
          state.cancerSubtype = "";
          state.cancerStageNote = "";
          localStorage.removeItem(LS_KEYS.subtype);
          localStorage.removeItem(LS_KEYS.stageNote);
        }
        state.conflictZone = null;
        renderAll();
      });
    }

    // Conflict Prompt buttons
    tray.querySelectorAll("#CONFLICT-PROMPT button").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;
        if (mode === "cancel") {
          state.conflictZone = null;
          renderZone(zone);
        } else {
          applyTextToField(zone, mode);
        }
      });
    });
  }

  function renderAll() {
    renderBars();
    ["q1", "q4", "q5", "q6"].forEach(renderZone);
  }

  // --- BOOTSTRAP ---
  document.addEventListener("DOMContentLoaded", () => {
    initPickers();

    document.querySelectorAll(".ci-clear-cond-btn").forEach(btn => {
      btn.addEventListener("click", () => selectCondition(""));
    });

    // Enforce CASING-RULE on manual typing in narrative boxes
    Object.values(FIELD_MAP).forEach(fieldId => {
      const el = document.getElementById(fieldId);
      if (!el) return;
      el.addEventListener("input", () => {
        const start = el.selectionStart;
        const end = el.selectionEnd;
        const upper = el.value.toUpperCase();
        if (el.value !== upper) {
          el.value = upper;
          el.setSelectionRange(start, end);
        }
        if (fieldId === "CIClm_Test" && !el.value.trim()) {
          setQ5YesLock(false);
        }
      });
    });

    const q5El = document.getElementById("CIClm_Test");
    if (q5El && q5El.value.trim() && localStorage.getItem(LS_KEYS.draftedPrefix + "CIClm_Test") === "1") {
      setQ5YesLock(true);
    }

    renderAll();
  });
})();
