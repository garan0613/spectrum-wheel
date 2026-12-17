(function (global, doc) {
  "use strict";

  var STORAGE_KEY = "spectrum-wheel-web:spectrum_wheel_asdq_v1";

  var DATA = global.ASDQ_DATA;
  var Renderer = global.SpectrumWheelRenderer;

  var state = {
    view: "welcome",
    currentIndex: 0,
    answers: {},
    selectedItemId: null,
    posterNote: "",
    posterDataUrl: "",
    wheelLayout: null,
    storageStatus: "checking",
    advanceTimer: null,
    toastTimer: null,
    busyAction: false
  };

  var dom = {};

  function byId(id) {
    return doc.getElementById(id);
  }

  function supportsFlexGap() {
    if (!doc.body) return false;
    var flex = doc.createElement("div");
    flex.style.position = "absolute";
    flex.style.visibility = "hidden";
    flex.style.display = "flex";
    flex.style.flexDirection = "column";
    flex.style.rowGap = "1px";
    flex.appendChild(doc.createElement("div"));
    flex.appendChild(doc.createElement("div"));
    doc.body.appendChild(flex);
    var supported = flex.scrollHeight === 1;
    if (flex.parentNode) {
      flex.parentNode.removeChild(flex);
    }
    return supported;
  }

  function syncViewportHeight() {
    var vh = global.innerHeight;
    if (global.visualViewport && typeof global.visualViewport.height === "number") {
      vh = global.visualViewport.height;
    }
    if (vh && vh > 200) {
      doc.documentElement.style.setProperty("--app-height", Math.round(vh) + "px");
    }
  }

  function getBrowserStorage() {
    try {
      return global.localStorage || null;
    } catch (error) {
      return null;
    }
  }

  async function loadSavedProgress() {
    var storage = getBrowserStorage();
    if (!storage) {
      state.storageStatus = "unsupported";
      return null;
    }
    try {
      var serialized = storage.getItem(STORAGE_KEY);
      if (serialized === null || serialized === "") {
        state.storageStatus = "supported";
        return null;
      }
      var parsed = JSON.parse(serialized);
      if (!parsed || typeof parsed !== "object" || !parsed.answers) {
        state.storageStatus = "read_failed";
        return null;
      }
      state.storageStatus = "supported";
      return sanitizeSavedState(parsed);
    } catch (error) {
      state.storageStatus = "read_failed";
      return null;
    }
  }

  function sanitizeSavedState(raw) {
    var cleanAnswers = {};
    var items = DATA.items || [];
    for (var i = 0; i < items.length; i += 1) {
      var id = items[i].id;
      var key = String(id);
      if (Object.prototype.hasOwnProperty.call(raw.answers, key)) {
        var val = raw.answers[key];
        if (typeof val === "number" && val >= 1 && val <= 5 && Math.floor(val) === val) {
          cleanAnswers[id] = val;
        }
      }
    }
    var idx = typeof raw.currentIndex === "number" ? Math.floor(raw.currentIndex) : 0;
    if (idx < 0 || idx >= items.length) idx = 0;
    var note = typeof raw.posterNote === "string" ? raw.posterNote.slice(0, 12) : "";
    return {
      answers: cleanAnswers,
      currentIndex: idx,
      posterNote: note
    };
  }

  async function saveProgress() {
    var storage = getBrowserStorage();
    if (!storage) {
      state.storageStatus = "unsupported";
      renderStorageHint();
      return false;
    }
    /* 完整答卷只保留在当前内存；改题后仍答满 39 题时也继续清稿 */
    if (getAnsweredCount() >= DATA.items.length) {
      return clearSavedProgress();
    }
    var payload = {
      schemaVersion: 1,
      contentVersion: DATA.contentVersion,
      currentIndex: state.currentIndex,
      posterNote: state.posterNote,
      answers: state.answers
    };
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(payload));
      state.storageStatus = "supported";
      renderStorageHint();
      return true;
    } catch (error) {
      state.storageStatus = "write_failed";
      renderStorageHint();
      return false;
    }
  }

  async function clearSavedProgress() {
    var storage = getBrowserStorage();
    if (!storage) return false;
    try {
      storage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      /* 清理失败不影响当前内存状态 */
      return false;
    }
  }

  function triggerLightHaptic() {
    if (global.navigator && typeof global.navigator.vibrate === "function") {
      try {
        global.navigator.vibrate(8);
      } catch (error) {
        /* 忽略触感失败 */
      }
    }
  }

  function showToast(message) {
    if (!dom.toast) return;
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
      state.toastTimer = null;
    }
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    state.toastTimer = setTimeout(function () {
      dom.toast.hidden = true;
      state.toastTimer = null;
    }, 2400);
  }

  function getAnsweredCount() {
    var count = 0;
    var items = DATA.items || [];
    for (var i = 0; i < items.length; i += 1) {
      if (Object.prototype.hasOwnProperty.call(state.answers, items[i].id)) {
        count += 1;
      }
    }
    return count;
  }

  function findFirstUnansweredIndex() {
    var items = DATA.items || [];
    for (var i = 0; i < items.length; i += 1) {
      if (!Object.prototype.hasOwnProperty.call(state.answers, items[i].id)) {
        return i;
      }
    }
    return items.length - 1;
  }

  function getGroupDisplayForItem(item) {
    if (!item.groupId) {
      return {
        name: DATA.ungrouped.displayName,
        palette: Renderer.getGroupPalette("ungrouped"),
        isUngrouped: true
      };
    }
    var groups = DATA.groups || [];
    for (var i = 0; i < groups.length; i += 1) {
      if (groups[i].id === item.groupId) {
        return {
          name: groups[i].displayName,
          palette: Renderer.getGroupPalette(groups[i].id),
          isUngrouped: false
        };
      }
    }
    return {
      name: item.groupLabel || DATA.ungrouped.displayName,
      palette: Renderer.getGroupPalette(item.groupId),
      isUngrouped: !item.groupId
    };
  }

  function getOptionLabel(rawScore) {
    var options = DATA.options || [];
    for (var i = 0; i < options.length; i += 1) {
      if (options[i].value === rawScore) {
        return options[i].label;
      }
    }
    return "未作答";
  }

  function renderWelcomeDraftNotice() {
    if (!dom.welcomeDraftNotice) return;
    if (state.storageStatus === "checking" || state.storageStatus === "supported") {
      dom.welcomeDraftNotice.hidden = true;
      dom.welcomeDraftNotice.textContent = "";
      return;
    }
    dom.welcomeDraftNotice.hidden = false;
    dom.welcomeDraftNotice.className = "draft-notice";
    if (state.storageStatus === "read_failed") {
      dom.welcomeDraftNotice.textContent = "读取进度失败，可照常作答";
    } else if (state.storageStatus === "write_failed") {
      dom.welcomeDraftNotice.textContent = "进度暂未保存，退出后可能清空";
    } else {
      dom.welcomeDraftNotice.textContent = "当前版本退出不留进度";
    }
  }

  function renderStorageHint() {
    renderWelcomeDraftNotice();
    if (!dom.quizStorageHint) return;
    if (
      state.storageStatus === "supported" ||
      state.storageStatus === "checking" ||
      state.storageStatus === "read_failed"
    ) {
      dom.quizStorageHint.hidden = true;
      dom.quizStorageHint.textContent = "";
    } else if (state.storageStatus === "write_failed") {
      dom.quizStorageHint.hidden = false;
      dom.quizStorageHint.textContent = "进度暂未保存，退出后可能清空";
    } else {
      dom.quizStorageHint.hidden = false;
      dom.quizStorageHint.textContent = "当前版本退出不留进度";
    }
  }

  function setView(nextView) {
    if (state.advanceTimer) {
      clearTimeout(state.advanceTimer);
      state.advanceTimer = null;
    }
    state.view = nextView;

    dom.viewWelcome.hidden = nextView !== "welcome";
    dom.viewQuiz.hidden = nextView !== "quiz";
    dom.viewResult.hidden = nextView !== "result";

    if (nextView === "welcome") {
      dom.btnNavBack.hidden = true;
      dom.topBarTitle.textContent = "谱系色环";
      renderWelcomeState();
    } else if (nextView === "quiz") {
      dom.btnNavBack.hidden = false;
      dom.navBackLabel.textContent = "首页";
      dom.topBarTitle.textContent = "逐题观察";
      renderQuizQuestion();
    } else if (nextView === "result") {
      dom.btnNavBack.hidden = false;
      dom.navBackLabel.textContent = "首页";
      dom.topBarTitle.textContent = "我的谱系色环";
      renderResultView();
      if (getAnsweredCount() === DATA.items.length) {
        clearSavedProgress();
      }
    }

    if (typeof global.scrollTo === "function") {
      global.scrollTo(0, 0);
    }
  }

  function renderWelcomeState() {
    var answered = getAnsweredCount();
    var total = DATA.items.length;

    dom.btnStart.disabled = false;
    if (answered === 0) {
      dom.welcomeResumeBanner.hidden = true;
      dom.welcomeSecondaryActions.hidden = true;
      dom.btnStart.textContent = "开始绘制我的色环";
    } else if (answered < total) {
      dom.welcomeResumeBanner.hidden = false;
      dom.resumeTitle.textContent = "继续上次未完成的观察";
      dom.resumeDesc.textContent = "已作答 " + answered + " / " + total + " 题";
      dom.welcomeSecondaryActions.hidden = false;
      dom.btnStart.textContent = "继续作答（剩余 " + (total - answered) + " 题）";
    } else {
      dom.welcomeResumeBanner.hidden = false;
      dom.resumeTitle.textContent = "全部 39 题已作答完成";
      dom.resumeDesc.textContent = "可直接查看色环并导出 3:4 分享海报";
      dom.welcomeSecondaryActions.hidden = false;
      dom.btnStart.textContent = "查看我的谱系色环";
    }
  }

  function renderQuizQuestion() {
    var items = DATA.items;
    var item = items[state.currentIndex];
    var total = items.length;
    var answered = getAnsweredCount();
    var groupInfo = getGroupDisplayForItem(item);
    var hasAns = Object.prototype.hasOwnProperty.call(state.answers, item.id);
    var currentVal = hasAns ? state.answers[item.id] : undefined;

    dom.quizProgressText.textContent = "已答 " + answered + " / " + total;
    dom.quizProgressFill.style.width = Math.round((answered / total) * 100) + "%";
    renderStorageHint();

    dom.questionGroupDot.style.backgroundColor = groupInfo.palette.main;
    dom.questionGroupName.textContent = groupInfo.name;
    dom.questionNumber.textContent = "第 " + item.id + " / " + total + " 题";
    dom.questionText.textContent = item.adultSelfReportZh;

    var frag = doc.createDocumentFragment();
    var options = DATA.options || [];
    for (var i = 0; i < options.length; i += 1) {
      var opt = options[i];
      var btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("data-option-index", String(i));

      var selected = hasAns && currentVal === opt.value;
      if (selected) {
        btn.className += " is-selected";
      }
      btn.setAttribute("aria-checked", selected ? "true" : "false");

      var mainSpan = doc.createElement("span");
      mainSpan.className = "option-main";

      var dot = doc.createElement("span");
      dot.className = "option-dot";
      dot.setAttribute("aria-hidden", "true");

      var labelSpan = doc.createElement("span");
      labelSpan.className = "option-label";
      labelSpan.textContent = opt.label;

      mainSpan.appendChild(dot);
      mainSpan.appendChild(labelSpan);
      btn.appendChild(mainSpan);

      var scaleSpan = doc.createElement("span");
      scaleSpan.className = "option-scale-tag";
      scaleSpan.textContent = String(opt.value);
      btn.appendChild(scaleSpan);

      frag.appendChild(btn);
    }

    dom.optionsList.textContent = "";
    dom.optionsList.appendChild(frag);

    dom.btnPrevQuestion.disabled = state.currentIndex === 0;
    if (state.currentIndex === total - 1) {
      dom.btnNextQuestion.textContent = "查看色环";
    } else {
      dom.btnNextQuestion.textContent = "下一题";
    }
    dom.btnJumpResult.disabled = answered === 0;
    dom.btnJumpResult.textContent = answered === total ? "生成色环" : "预览色环";
  }

  function handleOptionSelect(optionIndex) {
    var opt = DATA.options[optionIndex];
    if (!opt) return;
    var item = DATA.items[state.currentIndex];
    state.answers[item.id] = opt.value;
    triggerLightHaptic();
    renderQuizQuestion();
    saveProgress();

    if (state.advanceTimer) {
      clearTimeout(state.advanceTimer);
      state.advanceTimer = null;
    }

    var isLast = state.currentIndex >= DATA.items.length - 1;
    state.advanceTimer = setTimeout(function () {
      state.advanceTimer = null;
      if (state.view !== "quiz") return;
      if (!isLast) {
        state.currentIndex += 1;
        renderQuizQuestion();
        saveProgress();
      } else if (getAnsweredCount() === DATA.items.length) {
        setView("result");
      } else {
        showToast("已到最后一题，可点题号总览补答或直接查看色环");
      }
    }, 180);
  }

  function renderResultView() {
    var summary = Renderer.computeSummary(DATA, state.answers);
    if (summary.answeredCount === summary.totalItems) {
      dom.resultCompletionText.textContent = "已完成全部 " + summary.totalItems + " 题";
    } else {
      dom.resultCompletionText.textContent = "已作答 " + summary.answeredCount + " / " + summary.totalItems + " 题";
    }

    state.wheelLayout = Renderer.renderInteractiveWheel(
      dom.wheelCanvas,
      DATA,
      state.answers,
      state.selectedItemId
    );

    renderPetalInspector();
    renderDimensionList(summary);
    renderUngroupedList(summary);
    dom.inputPosterNote.value = state.posterNote;
  }

  function renderPetalInspector() {
    if (!state.selectedItemId) {
      dom.petalInspector.hidden = true;
      return;
    }
    var item = null;
    for (var i = 0; i < DATA.items.length; i += 1) {
      if (DATA.items[i].id === state.selectedItemId) {
        item = DATA.items[i];
        break;
      }
    }
    if (!item) {
      dom.petalInspector.hidden = true;
      return;
    }

    var groupInfo = getGroupDisplayForItem(item);
    var hasAns = Object.prototype.hasOwnProperty.call(state.answers, item.id);
    var rawScore = hasAns ? state.answers[item.id] : undefined;
    var plotScore = hasAns ? Renderer.computePlotScore(item, rawScore) : null;

    dom.inspectorBadge.textContent = "";
    var dot = doc.createElement("span");
    dot.className = "group-dot";
    dot.style.backgroundColor = groupInfo.palette.main;
    dom.inspectorBadge.appendChild(dot);
    dom.inspectorBadge.appendChild(doc.createTextNode("第 " + item.id + " 题 · " + groupInfo.name));

    dom.inspectorQuestion.textContent = item.adultSelfReportZh;
    dom.inspectorAnswer.textContent = "你的选择：" + (hasAns ? getOptionLabel(rawScore) : "尚未作答");

    if (!hasAns || plotScore === null) {
      dom.inspectorPlot.textContent = "色环状态：未作答";
    } else {
      dom.inspectorPlot.textContent = "色环刻度：" + plotScore + " / 5";
    }

    dom.petalInspector.hidden = false;
  }

  function renderDimensionList(summary) {
    var frag = doc.createDocumentFragment();
    for (var i = 0; i < summary.groups.length; i += 1) {
      var g = summary.groups[i];
      var row = doc.createElement("div");
      row.className = "dimension-item";

      var top = doc.createElement("div");
      top.className = "dimension-top";

      var nameWrap = doc.createElement("div");
      nameWrap.className = "dimension-name-wrap";

      var dot = doc.createElement("span");
      dot.className = "group-dot";
      dot.style.backgroundColor = g.palette.main;

      var nameEl = doc.createElement("span");
      nameEl.className = "dimension-name";
      nameEl.textContent = g.displayName;

      var countEl = doc.createElement("span");
      countEl.className = "dimension-count";
      countEl.textContent = g.total + " 题";

      nameWrap.appendChild(dot);
      nameWrap.appendChild(nameEl);
      nameWrap.appendChild(countEl);
      top.appendChild(nameWrap);

      var scoreEl = doc.createElement("span");
      if (g.isComplete) {
        scoreEl.className = "dimension-score";
        scoreEl.style.color = g.palette.deep;
        scoreEl.textContent = g.average.toFixed(1) + " / 5";
      } else {
        scoreEl.className = "dimension-score dimension-score-incomplete";
        scoreEl.textContent = Renderer.formatIncompleteText(DATA.incompleteGroupMessage, g.validCount, g.total);
      }
      top.appendChild(scoreEl);
      row.appendChild(top);

      var track = doc.createElement("div");
      track.className = "dimension-bar-track";
      var fill = doc.createElement("div");
      if (g.isComplete) {
        fill.className = "dimension-bar-fill";
        fill.style.width = Math.round((g.average / 5) * 100) + "%";
        fill.style.backgroundColor = g.palette.main;
      } else {
        fill.className = "dimension-bar-fill dimension-bar-incomplete";
        fill.style.width = Math.round((g.validCount / g.total) * 100) + "%";
      }
      track.appendChild(fill);
      row.appendChild(track);

      frag.appendChild(row);
    }

    dom.resultGroupsList.textContent = "";
    dom.resultGroupsList.appendChild(frag);
  }

  function renderUngroupedList(summary) {
    var frag = doc.createDocumentFragment();
    var list = summary.ungrouped.items;
    for (var i = 0; i < list.length; i += 1) {
      var entry = list[i];
      var card = doc.createElement("div");
      card.className = "ungrouped-item";

      var left = doc.createElement("div");
      left.className = "ungrouped-left";

      var idEl = doc.createElement("div");
      idEl.className = "ungrouped-id";
      idEl.textContent = "第 " + entry.item.id + " 题";

      var textEl = doc.createElement("div");
      textEl.className = "ungrouped-text";
      textEl.textContent = entry.item.adultSelfReportZh;

      left.appendChild(idEl);
      left.appendChild(textEl);
      card.appendChild(left);

      var pill = doc.createElement("span");
      if (entry.plotScore !== null) {
        pill.className = "ungrouped-pill";
        pill.textContent = getOptionLabel(entry.rawScore) + " · " + entry.plotScore;
      } else {
        pill.className = "ungrouped-pill ungrouped-pill-blank";
        pill.textContent = "未答";
      }
      card.appendChild(pill);
      frag.appendChild(card);
    }

    dom.resultUngroupedList.textContent = "";
    dom.resultUngroupedList.appendChild(frag);
  }

  function handleWheelPointerDown(event) {
    if (!state.wheelLayout) return;
    var rect = dom.wheelCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var scaleX = dom.wheelCanvas.width / rect.width;
    var scaleY = dom.wheelCanvas.height / rect.height;
    var x = (event.clientX - rect.left) * scaleX;
    var y = (event.clientY - rect.top) * scaleY;

    var hitId = Renderer.hitTestWheel(state.wheelLayout, x, y);
    if (hitId !== null) {
      state.selectedItemId = hitId;
      triggerLightHaptic();
      state.wheelLayout = Renderer.renderInteractiveWheel(
        dom.wheelCanvas,
        DATA,
        state.answers,
        state.selectedItemId
      );
      renderPetalInspector();
    }
  }

  function openOverviewModal() {
    var frag = doc.createDocumentFragment();
    var sections = [];
    for (var i = 0; i < DATA.groups.length; i += 1) {
      sections.push({
        id: DATA.groups[i].id,
        title: DATA.groups[i].displayName,
        itemIds: DATA.groups[i].itemIds,
        palette: Renderer.getGroupPalette(DATA.groups[i].id)
      });
    }
    sections.push({
      id: "ungrouped",
      title: DATA.ungrouped.displayName,
      itemIds: DATA.ungrouped.itemIds,
      palette: Renderer.getGroupPalette("ungrouped")
    });

    for (var s = 0; s < sections.length; s += 1) {
      var sec = sections[s];
      var groupWrap = doc.createElement("div");
      groupWrap.className = "overview-group";

      var titleEl = doc.createElement("div");
      titleEl.className = "overview-group-title";
      var dot = doc.createElement("span");
      dot.className = "group-dot";
      dot.style.backgroundColor = sec.palette.main;
      titleEl.appendChild(dot);
      titleEl.appendChild(doc.createTextNode(sec.title));
      groupWrap.appendChild(titleEl);

      var grid = doc.createElement("div");
      grid.className = "overview-grid";

      for (var k = 0; k < sec.itemIds.length; k += 1) {
        var id = sec.itemIds[k];
        var cell = doc.createElement("button");
        cell.type = "button";
        cell.className = "overview-cell";
        cell.textContent = String(id);
        cell.setAttribute("data-jump-item-id", String(id));

        var hasAns = Object.prototype.hasOwnProperty.call(state.answers, id);
        if (hasAns && typeof state.answers[id] === "number") {
          cell.className += " is-answered";
          cell.style.backgroundColor = sec.palette.main;
        }
        if (DATA.items[state.currentIndex] && DATA.items[state.currentIndex].id === id) {
          cell.className += " is-current";
        }
        grid.appendChild(cell);
      }

      groupWrap.appendChild(grid);
      frag.appendChild(groupWrap);
    }

    dom.overviewBody.textContent = "";
    dom.overviewBody.appendChild(frag);
    dom.modalOverview.hidden = false;
  }

  function closeModal(modalEl) {
    if (modalEl) {
      modalEl.hidden = true;
    }
  }

  function openPosterModal() {
    state.posterNote = dom.inputPosterNote.value.trim().slice(0, 12);
    saveProgress();

    try {
      state.posterDataUrl = Renderer.renderPosterDataUrl(DATA, state.answers, state.posterNote);
    } catch (error) {
      showToast("生成海报失败，请稍后重试");
      return;
    }

    dom.posterPreviewImg.src = state.posterDataUrl;
    setPosterStatus("", "");
    updatePosterDownloadButton();
    dom.modalPoster.hidden = false;
  }

  function setPosterStatus(text, tone) {
    dom.posterStatusMsg.textContent = text || "";
    dom.posterStatusMsg.className = "poster-status-msg" + (tone ? " is-" + tone : "");
  }

  function updatePosterDownloadButton() {
    dom.btnSaveAlbum.textContent = "下载高清 PNG";
  }

  function padTwo(value) {
    return value < 10 ? "0" + value : String(value);
  }

  function buildPosterFileName() {
    var now = new Date();
    return (
      "spectrum-wheel-" +
      now.getFullYear() +
      "-" +
      padTwo(now.getMonth() + 1) +
      "-" +
      padTwo(now.getDate()) +
      ".png"
    );
  }

  function downloadPoster(dataUrl) {
    if (typeof dataUrl !== "string" || dataUrl.indexOf("data:image/png") !== 0) {
      throw new Error("INVALID_POSTER_IMAGE");
    }
    var link = doc.createElement("a");
    link.href = dataUrl;
    link.download = buildPosterFileName();
    link.rel = "noopener";
    link.style.display = "none";
    doc.body.appendChild(link);
    link.click();
    doc.body.removeChild(link);
  }

  function renderAboutModalContent() {
    var attr = DATA.attribution || {};
    var frag = doc.createDocumentFragment();

    function addSection(heading, builder) {
      var sec = doc.createElement("div");
      sec.className = "about-section";
      var h = doc.createElement("h4");
      h.className = "about-heading";
      h.textContent = heading;
      sec.appendChild(h);
      builder(sec);
      frag.appendChild(sec);
    }

    addSection("使用边界与非临床声明", function (sec) {
      var p1 = doc.createElement("p");
      p1.className = "about-p";
      p1.textContent = DATA.usageBoundary;
      sec.appendChild(p1);

      var p2 = doc.createElement("p");
      p2.className = "about-p";
      p2.textContent = "本工具不提供 ASDQ 总分、筛查阈值、标准分或任何临床诊断结论。若你正在寻求专业评估，请咨询正规医疗机构的精神心理专科医生。";
      sec.appendChild(p2);
    });

    addSection("原量表署名与开源协议（CC BY 4.0）", function (sec) {
      var p = doc.createElement("p");
      p.className = "about-p";
      p.textContent = "题目改编自 " + attr.instrument + "（" + attr.authors + "，" + attr.year + "，DOI: " + attr.doi + "），原文依据 " + attr.license + " 协议公开。";
      sec.appendChild(p);

      var refBox = doc.createElement("div");
      refBox.className = "selectable-ref";
      refBox.textContent =
        "原表来源：" + attr.sourceUrl + "\n" +
        "协议原文：" + attr.licenseUrl;
      sec.appendChild(refBox);
    });

    addSection("改编与说明", function (sec) {
      var ul = doc.createElement("ul");
      ul.className = "about-list";
      var changes = attr.changes || [];
      for (var i = 0; i < changes.length; i += 1) {
        var li = doc.createElement("li");
        li.textContent = changes[i];
        ul.appendChild(li);
      }
      var extraLi = doc.createElement("li");
      extraLi.textContent = "第 1 至 17 题按原表反向计分规则由程序自动换算绘图刻度；第 36 至 39 题为补充条目，不归入九个分量表，也不计入维度均分。";
      ul.appendChild(extraLi);
      sec.appendChild(ul);
    });

    dom.aboutBody.textContent = "";
    dom.aboutBody.appendChild(frag);
  }

  async function handleResetAll() {
    var answered = getAnsweredCount();
    if (answered > 0 && typeof global.confirm === "function") {
      var ok = global.confirm("确定清空当前全部 " + answered + " 题的作答记录并重新开始吗？");
      if (!ok) return;
    }
    state.answers = {};
    state.currentIndex = 0;
    state.selectedItemId = null;
    state.posterNote = "";
    state.posterDataUrl = "";
    await clearSavedProgress();
    showToast("已清空作答记录");
    setView("quiz");
  }

  function jumpToItemById(itemId) {
    for (var i = 0; i < DATA.items.length; i += 1) {
      if (DATA.items[i].id === itemId) {
        state.currentIndex = i;
        setView("quiz");
        return;
      }
    }
  }

  function bindEvents() {
    dom.btnNavBack.addEventListener("click", function () {
      setView("welcome");
    });

    dom.btnNavAbout.addEventListener("click", function () {
      dom.modalAbout.hidden = false;
    });

    dom.btnResultAbout.addEventListener("click", function () {
      dom.modalAbout.hidden = false;
    });

    dom.btnStart.addEventListener("click", function () {
      var answered = getAnsweredCount();
      if (answered === DATA.items.length) {
        setView("result");
      } else {
        state.currentIndex = findFirstUnansweredIndex();
        setView("quiz");
      }
    });

    dom.btnViewCurrentWheel.addEventListener("click", function () {
      setView("result");
    });

    dom.btnRestartFresh.addEventListener("click", handleResetAll);
    dom.btnResultReset.addEventListener("click", handleResetAll);

    dom.optionsList.addEventListener("click", function (event) {
      var node = event.target;
      while (node && node !== dom.optionsList) {
        if (node.hasAttribute && node.hasAttribute("data-option-index")) {
          var idx = parseInt(node.getAttribute("data-option-index"), 10);
          if (!isNaN(idx)) {
            handleOptionSelect(idx);
          }
          return;
        }
        node = node.parentNode;
      }
    });

    dom.btnPrevQuestion.addEventListener("click", function () {
      if (state.advanceTimer) {
        clearTimeout(state.advanceTimer);
        state.advanceTimer = null;
      }
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuizQuestion();
        saveProgress();
      }
    });

    dom.btnNextQuestion.addEventListener("click", function () {
      if (state.advanceTimer) {
        clearTimeout(state.advanceTimer);
        state.advanceTimer = null;
      }
      if (state.currentIndex < DATA.items.length - 1) {
        state.currentIndex += 1;
        renderQuizQuestion();
        saveProgress();
      } else {
        setView("result");
      }
    });

    dom.btnJumpResult.addEventListener("click", function () {
      setView("result");
    });

    dom.btnOpenOverview.addEventListener("click", openOverviewModal);
    dom.btnCloseOverview.addEventListener("click", function () {
      closeModal(dom.modalOverview);
    });
    dom.modalOverview.addEventListener("click", function (event) {
      if (event.target === dom.modalOverview) {
        closeModal(dom.modalOverview);
      }
    });
    dom.overviewBody.addEventListener("click", function (event) {
      var node = event.target;
      while (node && node !== dom.overviewBody) {
        if (node.hasAttribute && node.hasAttribute("data-jump-item-id")) {
          var id = parseInt(node.getAttribute("data-jump-item-id"), 10);
          closeModal(dom.modalOverview);
          if (!isNaN(id)) {
            jumpToItemById(id);
          }
          return;
        }
        node = node.parentNode;
      }
    });

    dom.btnEditAnswers.addEventListener("click", function () {
      setView("quiz");
    });

    dom.btnInspectorEdit.addEventListener("click", function () {
      if (state.selectedItemId) {
        jumpToItemById(state.selectedItemId);
      }
    });

    if (global.PointerEvent) {
      dom.wheelCanvas.addEventListener("pointerdown", handleWheelPointerDown);
    } else {
      dom.wheelCanvas.addEventListener("click", handleWheelPointerDown);
    }

    dom.inputPosterNote.addEventListener("input", function () {
      state.posterNote = dom.inputPosterNote.value.slice(0, 12);
    });

    dom.btnOpenPoster.addEventListener("click", openPosterModal);
    dom.btnClosePoster.addEventListener("click", function () {
      closeModal(dom.modalPoster);
    });
    dom.modalPoster.addEventListener("click", function (event) {
      if (event.target === dom.modalPoster) {
        closeModal(dom.modalPoster);
      }
    });

    dom.btnSaveAlbum.addEventListener("click", function () {
      if (state.busyAction || !state.posterDataUrl) return;
      state.busyAction = true;
      dom.btnSaveAlbum.disabled = true;
      setPosterStatus("正在生成 PNG 下载…", "");

      try {
        downloadPoster(state.posterDataUrl);
        setPosterStatus("PNG 海报已开始下载。", "success");
        showToast("海报已下载");
      } catch (error) {
        setPosterStatus("下载未完成，可长按海报或截屏留存。", "error");
      } finally {
        state.busyAction = false;
        dom.btnSaveAlbum.disabled = false;
      }
    });

    dom.btnCloseAbout.addEventListener("click", function () {
      closeModal(dom.modalAbout);
    });
    dom.modalAbout.addEventListener("click", function (event) {
      if (event.target === dom.modalAbout) {
        closeModal(dom.modalAbout);
      }
    });

    global.addEventListener("resize", syncViewportHeight);
    if (global.visualViewport && typeof global.visualViewport.addEventListener === "function") {
      global.visualViewport.addEventListener("resize", syncViewportHeight);
    }
  }

  function cacheDom() {
    dom.btnNavBack = byId("btn-nav-back");
    dom.navBackLabel = byId("nav-back-label");
    dom.topBarTitle = byId("top-bar-title");
    dom.btnNavAbout = byId("btn-nav-about");

    dom.viewWelcome = byId("view-welcome");
    dom.viewQuiz = byId("view-quiz");
    dom.viewResult = byId("view-result");

    dom.welcomeResumeBanner = byId("welcome-resume-banner");
    dom.resumeTitle = byId("resume-title");
    dom.resumeDesc = byId("resume-desc");
    dom.welcomeDraftNotice = byId("welcome-draft-notice");
    dom.btnStart = byId("btn-start");
    dom.welcomeSecondaryActions = byId("welcome-secondary-actions");
    dom.btnViewCurrentWheel = byId("btn-view-current-wheel");
    dom.btnRestartFresh = byId("btn-restart-fresh");
    dom.startupStatus = byId("startup-status");

    dom.quizProgressText = byId("quiz-progress-text");
    dom.quizProgressFill = byId("quiz-progress-fill");
    dom.quizStorageHint = byId("quiz-storage-hint");
    dom.btnOpenOverview = byId("btn-open-overview");
    dom.questionGroupDot = byId("question-group-dot");
    dom.questionGroupName = byId("question-group-name");
    dom.questionNumber = byId("question-number");
    dom.questionText = byId("question-text");
    dom.optionsList = byId("options-list");
    dom.btnPrevQuestion = byId("btn-prev-question");
    dom.btnJumpResult = byId("btn-jump-result");
    dom.btnNextQuestion = byId("btn-next-question");

    dom.resultCompletionText = byId("result-completion-text");
    dom.btnEditAnswers = byId("btn-edit-answers");
    dom.wheelCanvas = byId("wheel-canvas");
    dom.petalInspector = byId("petal-inspector");
    dom.inspectorBadge = byId("inspector-badge");
    dom.btnInspectorEdit = byId("btn-inspector-edit");
    dom.inspectorQuestion = byId("inspector-question");
    dom.inspectorAnswer = byId("inspector-answer");
    dom.inspectorPlot = byId("inspector-plot");
    dom.inputPosterNote = byId("input-poster-note");
    dom.btnOpenPoster = byId("btn-open-poster");
    dom.resultGroupsList = byId("result-groups-list");
    dom.resultUngroupedList = byId("result-ungrouped-list");
    dom.btnResultAbout = byId("btn-result-about");
    dom.btnResultReset = byId("btn-result-reset");

    dom.modalOverview = byId("modal-overview");
    dom.btnCloseOverview = byId("btn-close-overview");
    dom.overviewBody = byId("overview-body");

    dom.modalPoster = byId("modal-poster");
    dom.btnClosePoster = byId("btn-close-poster");
    dom.posterPreviewImg = byId("poster-preview-img");
    dom.posterStatusMsg = byId("poster-status-msg");
    dom.btnSaveAlbum = byId("btn-save-album");

    dom.modalAbout = byId("modal-about");
    dom.btnCloseAbout = byId("btn-close-about");
    dom.aboutBody = byId("about-body");

    dom.toast = byId("toast");
  }

  async function boot() {
    cacheDom();
    syncViewportHeight();

    if (supportsFlexGap()) {
      doc.documentElement.classList.add("supports-flex-gap");
    }

    if (!DATA || !DATA.items || !Renderer) {
      dom.startupStatus.textContent = "题表数据加载异常，请退出后重新打开。";
      return;
    }

    renderAboutModalContent();
    bindEvents();

    /* 先恢复浏览器本地草稿，确保用户开答前看到真实保存状态 */
    var saved = await loadSavedProgress();
    if (saved) {
      state.answers = saved.answers;
      state.currentIndex = saved.currentIndex;
      state.posterNote = saved.posterNote;
    }
    dom.startupStatus.hidden = true;
    renderStorageHint();
    renderWelcomeState();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
}(window, document));
