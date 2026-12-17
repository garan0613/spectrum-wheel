(function (global) {
  "use strict";

  var PALETTE_BY_GROUP = {
    "basic-social-communication": {
      main: "#D8705B",
      soft: "#F5DDD6",
      deep: "#A84E3C",
      shortLabel: "基础社交沟通"
    },
    "affiliation": {
      main: "#DE9543",
      soft: "#F8E7CE",
      deep: "#A86A22",
      shortLabel: "亲近与联结"
    },
    "perspective-taking": {
      main: "#C6A732",
      soft: "#F3EBCA",
      deep: "#8E7416",
      shortLabel: "换位理解"
    },
    "peer-relationships": {
      main: "#5F9E72",
      soft: "#D8EAD9",
      deep: "#3B704B",
      shortLabel: "同伴关系"
    },
    "repetitive-motor": {
      main: "#439A98",
      soft: "#D2EBEB",
      deep: "#276C6B",
      shortLabel: "重复动作"
    },
    "insistence-on-sameness": {
      main: "#4D86B8",
      soft: "#D5E5F3",
      deep: "#2D5F8B",
      shortLabel: "坚持一致与常规"
    },
    "sensory-sensitivities": {
      main: "#6671B8",
      soft: "#DCE0F4",
      deep: "#454E8E",
      shortLabel: "感官敏感"
    },
    "sensory-interests": {
      main: "#8D6BB0",
      soft: "#E6DCF2",
      deep: "#644585",
      shortLabel: "感官兴趣"
    },
    "restricted-interests": {
      main: "#B8698B",
      soft: "#F2DCE6",
      deep: "#884361",
      shortLabel: "局限兴趣"
    },
    "ungrouped": {
      main: "#8E95A0",
      soft: "#E7E9ED",
      deep: "#5C636E",
      shortLabel: "补充条目"
    }
  };

  function getGroupPalette(groupId) {
    if (groupId && PALETTE_BY_GROUP[groupId]) {
      return PALETTE_BY_GROUP[groupId];
    }
    return PALETTE_BY_GROUP.ungrouped;
  }

  function hexToRgba(hex, alpha) {
    var clean = hex.replace("#", "");
    var r = parseInt(clean.slice(0, 2), 16);
    var g = parseInt(clean.slice(2, 4), 16);
    var b = parseInt(clean.slice(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function computePlotScore(item, rawScore) {
    if (rawScore === null || typeof rawScore === "undefined") {
      return null;
    }
    var n = Number(rawScore);
    if (!Number.isFinite(n) || n < 1 || n > 5) {
      return null;
    }
    return item.reverseScored ? (6 - n) : n;
  }

  function buildItemMap(data) {
    var map = {};
    var items = data.items || [];
    for (var i = 0; i < items.length; i += 1) {
      map[items[i].id] = items[i];
    }
    return map;
  }

  function computeSummary(data, answers) {
    var itemMap = buildItemMap(data);
    var groups = data.groups || [];
    var groupStats = [];
    var answeredCount = 0;
    var validScoredCount = 0;
    var items = data.items || [];

    for (var k = 0; k < items.length; k += 1) {
      var id = items[k].id;
      if (Object.prototype.hasOwnProperty.call(answers, id)) {
        var scoreVal = computePlotScore(items[k], answers[id]);
        if (scoreVal !== null) {
          answeredCount += 1;
          validScoredCount += 1;
        }
      }
    }

    for (var i = 0; i < groups.length; i += 1) {
      var g = groups[i];
      var total = g.itemIds.length;
      var valid = 0;
      var sum = 0;
      for (var j = 0; j < total; j += 1) {
        var itemId = g.itemIds[j];
        var item = itemMap[itemId];
        var hasAns = Object.prototype.hasOwnProperty.call(answers, itemId);
        if (!hasAns) continue;
        var p = computePlotScore(item, answers[itemId]);
        if (p !== null) {
          valid += 1;
          sum += p;
        }
      }
      var isComplete = valid === total;
      groupStats.push({
        id: g.id,
        displayName: g.displayName,
        total: total,
        validCount: valid,
        isComplete: isComplete,
        average: isComplete ? (sum / total) : null,
        palette: getGroupPalette(g.id),
        itemIds: g.itemIds.slice()
      });
    }

    var ungroupedIds = (data.ungrouped && data.ungrouped.itemIds) ? data.ungrouped.itemIds : [];
    var ungroupedItems = [];
    for (var u = 0; u < ungroupedIds.length; u += 1) {
      var uId = ungroupedIds[u];
      var uItem = itemMap[uId];
      var uHas = Object.prototype.hasOwnProperty.call(answers, uId);
      var uRaw = uHas ? answers[uId] : undefined;
      var uPlot = uHas ? computePlotScore(uItem, uRaw) : null;
      ungroupedItems.push({
        item: uItem,
        answered: uPlot !== null,
        rawScore: uPlot !== null ? uRaw : undefined,
        plotScore: uPlot
      });
    }

    return {
      totalItems: items.length,
      answeredCount: answeredCount,
      validScoredCount: validScoredCount,
      groups: groupStats,
      ungrouped: {
        displayName: (data.ungrouped && data.ungrouped.displayName) ? data.ungrouped.displayName : "补充条目",
        items: ungroupedItems,
        palette: getGroupPalette("ungrouped")
      }
    };
  }

  function buildClusters(data) {
    var clusters = [];
    var groups = data.groups || [];
    for (var i = 0; i < groups.length; i += 1) {
      clusters.push({
        id: groups[i].id,
        displayName: groups[i].displayName,
        isUngrouped: false,
        itemIds: groups[i].itemIds.slice(),
        palette: getGroupPalette(groups[i].id)
      });
    }
    if (data.ungrouped && data.ungrouped.itemIds && data.ungrouped.itemIds.length) {
      clusters.push({
        id: "ungrouped",
        displayName: data.ungrouped.displayName,
        isUngrouped: true,
        itemIds: data.ungrouped.itemIds.slice(),
        palette: getGroupPalette("ungrouped")
      });
    }
    return clusters;
  }

  /* Chrome 61 安全圆角矩形路径（不使用 ctx.roundRect） */
  function traceRoundedRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  /* 绘制单枚琉璃阶梯梯形瓣（圆弧内外边 + 柔和倒角） */
  function tracePetalTile(ctx, cx, cy, rInner, rOuter, aStart, aEnd) {
    var pad = Math.min((aEnd - aStart) * 0.14, 0.012);
    var s = aStart + pad;
    var e = aEnd - pad;
    if (e <= s) {
      s = aStart;
      e = aEnd;
    }
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, s, e, false);
    ctx.arc(cx, cy, rInner, e, s, true);
    ctx.closePath();
  }

  function normalizeAngle(angle) {
    var twoPi = Math.PI * 2;
    var a = angle % twoPi;
    return a < 0 ? a + twoPi : a;
  }

  function isAngleBetween(angle, start, end) {
    var a = normalizeAngle(angle);
    var s = normalizeAngle(start);
    var e = normalizeAngle(end);
    if (s <= e) {
      return a >= s && a <= e;
    }
    return a >= s || a <= e;
  }

  function drawWheel(ctx, options) {
    var cx = options.cx;
    var cy = options.cy;
    var radius = options.radius;
    var data = options.data;
    var answers = options.answers || {};
    var selectedItemId = options.selectedItemId || null;
    var compactLabels = !!options.compactLabels;

    var itemMap = buildItemMap(data);
    var clusters = buildClusters(data);
    var summary = computeSummary(data, answers);

    var totalPetals = 0;
    for (var c = 0; c < clusters.length; c += 1) {
      totalPetals += clusters[c].itemIds.length;
    }

    var clusterGap = (3.4 * Math.PI) / 180;
    var totalGap = clusterGap * clusters.length;
    var petalStep = (Math.PI * 2 - totalGap) / totalPetals;

    var innerBaseR = radius * 0.24;
    var outerMaxR = radius * 0.67;
    var ringSpan = outerMaxR - innerBaseR;
    var levelGap = radius * 0.011;
    var levelThick = (ringSpan - levelGap * 4) / 5;

    /* 柔和底盘星轨圆环 */
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerMaxR + radius * 0.036, 0, Math.PI * 2);
    ctx.fillStyle = "#FAF8F3";
    ctx.fill();
    ctx.lineWidth = Math.max(1, radius * 0.0028);
    ctx.strokeStyle = "#E8E1D4";
    ctx.stroke();

    /* 5 条极细实线参考轨道（非虚线，区分原图） */
    for (var ringIdx = 1; ringIdx <= 5; ringIdx += 1) {
      var ringR = innerBaseR + ringIdx * levelThick + (ringIdx - 1) * levelGap;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.lineWidth = Math.max(0.75, radius * 0.0018);
      ctx.strokeStyle = ringIdx === 5 ? "rgba(182, 173, 158, 0.45)" : "rgba(182, 173, 158, 0.22)";
      ctx.stroke();
    }

    var hitRegions = [];
    var currentAngle = -Math.PI / 2 + clusterGap * 0.5;
    var levelAlphas = [0.46, 0.58, 0.72, 0.85, 0.96];

    for (var ci = 0; ci < clusters.length; ci += 1) {
      var cluster = clusters[ci];
      var clusterStart = currentAngle;
      var count = cluster.itemIds.length;
      var palette = cluster.palette;

      for (var pi = 0; pi < count; pi += 1) {
        var itemId = cluster.itemIds[pi];
        var item = itemMap[itemId];
        var aStart = currentAngle;
        var aEnd = currentAngle + petalStep;

        var hasAnswer = Object.prototype.hasOwnProperty.call(answers, itemId);
        var rawScore = hasAnswer ? answers[itemId] : undefined;
        var plotScore = hasAnswer ? computePlotScore(item, rawScore) : null;
        var isSelected = selectedItemId === itemId;

        /* 逐层绘制 5 级琉璃阶梯槽/花瓣 */
        for (var lv = 1; lv <= 5; lv += 1) {
          var r0 = innerBaseR + (lv - 1) * (levelThick + levelGap);
          var r1 = r0 + levelThick;

          tracePetalTile(ctx, cx, cy, r0, r1, aStart, aEnd);

          if (plotScore !== null && lv <= plotScore) {
            ctx.fillStyle = hexToRgba(palette.main, levelAlphas[lv - 1]);
            ctx.fill();
            if (lv === plotScore) {
              ctx.lineWidth = Math.max(1, radius * 0.0028);
              ctx.strokeStyle = hexToRgba(palette.deep, 0.65);
              ctx.stroke();
            }
          } else {
            ctx.fillStyle = "rgba(205, 197, 184, 0.16)";
            ctx.fill();
          }
        }

        /* 选中高亮包边 */
        if (isSelected) {
          tracePetalTile(ctx, cx, cy, innerBaseR - radius * 0.008, outerMaxR + radius * 0.012, aStart, aEnd);
          ctx.lineWidth = Math.max(2, radius * 0.006);
          ctx.strokeStyle = "#23262E";
          ctx.stroke();
        }

        hitRegions.push({
          itemId: itemId,
          startAngle: aStart,
          endAngle: aEnd,
          innerR: innerBaseR * 0.88,
          outerR: outerMaxR + radius * 0.05
        });

        currentAngle = aEnd;
      }

      var clusterEnd = currentAngle;
      var clusterMid = (clusterStart + clusterEnd) / 2;

      /* 原创外周纤细定位弧 + 径向短引线 + 水平组名 */
      var guideArcR = outerMaxR + radius * 0.052;
      ctx.save();
      ctx.beginPath();
      if (cluster.isUngrouped) {
        ctx.setLineDash([Math.max(4, radius * 0.012), Math.max(3, radius * 0.009)]);
      }
      ctx.arc(cx, cy, guideArcR, clusterStart + 0.012, clusterEnd - 0.012, false);
      ctx.lineWidth = Math.max(2.2, radius * 0.0075);
      ctx.lineCap = "round";
      ctx.strokeStyle = cluster.isUngrouped ? "#9BA1AD" : palette.main;
      ctx.stroke();
      ctx.restore();

      /* 短引线与水平标注 */
      var tickStartR = guideArcR + radius * 0.012;
      var tickEndR = guideArcR + radius * 0.056;
      var sx = cx + Math.cos(clusterMid) * tickStartR;
      var sy = cy + Math.sin(clusterMid) * tickStartR;
      var ex = cx + Math.cos(clusterMid) * tickEndR;
      var ey = cy + Math.sin(clusterMid) * tickEndR;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.lineWidth = Math.max(1, radius * 0.0028);
      ctx.strokeStyle = hexToRgba(palette.main, 0.72);
      ctx.stroke();

      /* 端点彩珠 */
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(2.6, radius * 0.0082), 0, Math.PI * 2);
      ctx.fillStyle = palette.main;
      ctx.fill();

      var labelR = tickEndR + radius * 0.026;
      var lx = cx + Math.cos(clusterMid) * labelR;
      var ly = cy + Math.sin(clusterMid) * labelR;
      var cosA = Math.cos(clusterMid);
      var sinA = Math.sin(clusterMid);

      var fontSize = Math.round(radius * (compactLabels ? 0.048 : 0.048));
      ctx.font = "600 " + fontSize + "px -apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
      ctx.fillStyle = cluster.isUngrouped ? "#6A707C" : "#2D313B";

      if (Math.abs(cosA) < 0.24) {
        ctx.textAlign = "center";
        ctx.textBaseline = sinA < 0 ? "bottom" : "top";
        ly += sinA < 0 ? -radius * 0.008 : radius * 0.008;
      } else if (cosA > 0) {
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        lx += radius * 0.008;
      } else {
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        lx -= radius * 0.008;
      }

      var labelText = cluster.isUngrouped ? "补充条目" : palette.shortLabel;
      ctx.fillText(labelText, lx, ly);

      currentAngle += clusterGap;
    }

    /* 中央星盘双环印章 */
    var centerR = innerBaseR - radius * 0.044;
    ctx.beginPath();
    ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFDF9";
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, radius * 0.0036);
    ctx.strokeStyle = "#E2DACB";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, centerR - radius * 0.016, 0, Math.PI * 2);
    ctx.lineWidth = Math.max(0.8, radius * 0.0022);
    ctx.strokeStyle = "#EFE9DD";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#23262E";
    ctx.font = "700 " + Math.round(radius * 0.068) + "px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText(summary.answeredCount + " / " + summary.totalItems, cx, cy - radius * 0.022);

    ctx.fillStyle = "#7B808C";
    ctx.font = "500 " + Math.round(radius * 0.032) + "px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText("ASDQ 观察轮廓", cx, cy + radius * 0.044);

    ctx.restore();

    return {
      cx: cx,
      cy: cy,
      hitRegions: hitRegions,
      summary: summary
    };
  }

  function renderInteractiveWheel(canvas, data, answers, selectedItemId) {
    var ctx = canvas.getContext("2d");
    var size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    /* 背景暖纸色 */
    ctx.fillStyle = "#FCFBF7";
    ctx.fillRect(0, 0, size, size);

    return drawWheel(ctx, {
      cx: size / 2,
      cy: size / 2,
      radius: size * 0.45,
      data: data,
      answers: answers,
      selectedItemId: selectedItemId,
      compactLabels: true
    });
  }

  function hitTestWheel(layout, x, y) {
    if (!layout || !layout.hitRegions) return null;
    var dx = x - layout.cx;
    var dy = y - layout.cy;
    var dist = Math.sqrt(dx * dx + dy * dy);
    var angle = Math.atan2(dy, dx);

    for (var i = 0; i < layout.hitRegions.length; i += 1) {
      var region = layout.hitRegions[i];
      if (dist >= region.innerR && dist <= region.outerR && isAngleBetween(angle, region.startAngle, region.endAngle)) {
        return region.itemId;
      }
    }
    return null;
  }

  function formatDateLabel() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    return y + "." + m + "." + d;
  }

  function formatIncompleteText(template, answered, total) {
    var text = template || "未完整（已答 {answered}/{total}）";
    return text.split("{answered}").join(String(answered)).split("{total}").join(String(total));
  }

  /* 导出 3:4 竖版高清分享海报（1200 x 1600 px） */
  function renderPosterDataUrl(data, answers, noteText) {
    var width = 1200;
    var height = 1600;
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d");

    var summary = computeSummary(data, answers);
    var safeNote = typeof noteText === "string" ? noteText.trim().slice(0, 12) : "";

    /* 1. 宣纸底色与精细手账装裱框 */
    ctx.fillStyle = "#F7F4EE";
    ctx.fillRect(0, 0, width, height);

    traceRoundedRect(ctx, 34, 34, width - 68, height - 68, 36);
    ctx.fillStyle = "#FFFDF9";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#E6DFD2";
    ctx.stroke();

    /* 2. 顶部博物志标题区 */
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#23262E";
    ctx.font = "700 48px -apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
    ctx.fillText("谱系色环", 76, 76);

    ctx.fillStyle = "#6B707C";
    ctx.font = "500 23px -apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
    ctx.fillText("成人特征自我观察 · ASDQ 39 项", 76, 138);

    /* 右上角日期与可选角标胶囊 */
    ctx.textAlign = "right";
    ctx.fillStyle = "#8C8272";
    ctx.font = "600 22px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText(formatDateLabel(), width - 76, 84);

    if (safeNote) {
      ctx.fillStyle = "#5B5346";
      ctx.font = "500 22px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
      ctx.fillText(safeNote, width - 76, 122);
    } else {
      ctx.fillStyle = "#8A8F9B";
      ctx.font = "500 20px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
      ctx.fillText("已作答 " + summary.answeredCount + " / " + summary.totalItems + " 题", width - 76, 122);
    }

    /* 细分隔线 */
    ctx.beginPath();
    ctx.moveTo(76, 184);
    ctx.lineTo(width - 76, 184);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#EFE9DD";
    ctx.stroke();

    /* 3. 中部超大视觉焦点：原创星盘棱镜色环 */
    drawWheel(ctx, {
      cx: width / 2,
      cy: 612,
      radius: 436,
      data: data,
      answers: answers,
      selectedItemId: null,
      compactLabels: false
    });

    /* 4. 下部九个分量表双列矩阵 + 独立补充条目卡 */
    ctx.beginPath();
    ctx.moveTo(76, 1036);
    ctx.lineTo(width - 76, 1036);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#EFE9DD";
    ctx.stroke();

    var gridLeft = 76;
    var colGap = 28;
    var cardW = (width - 152 - colGap) / 2;
    var cardH = 62;
    var rowGap = 14;
    var gridTop = 1058;

    for (var gi = 0; gi < summary.groups.length; gi += 1) {
      var stat = summary.groups[gi];
      var col = gi % 2;
      var row = Math.floor(gi / 2);
      var x = gridLeft + col * (cardW + colGap);
      var y = gridTop + row * (cardH + rowGap);

      traceRoundedRect(ctx, x, y, cardW, cardH, 14);
      ctx.fillStyle = "#FAF8F3";
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "#ECE5D9";
      ctx.stroke();

      /* 彩点 */
      ctx.beginPath();
      ctx.arc(x + 22, y + 24, 6, 0, Math.PI * 2);
      ctx.fillStyle = stat.palette.main;
      ctx.fill();

      /* 组名 */
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#262A34";
      ctx.font = "600 22px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
      ctx.fillText(stat.displayName, x + 36, y + 24);

      /* 右侧分值或未完整文案 */
      ctx.textAlign = "right";
      if (stat.isComplete) {
        ctx.fillStyle = stat.palette.deep;
        ctx.font = "700 23px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
        ctx.fillText(stat.average.toFixed(1) + " / 5", x + cardW - 18, y + 24);
      } else {
        ctx.fillStyle = "#858B97";
        ctx.font = "500 18px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
        ctx.fillText(formatIncompleteText(data.incompleteGroupMessage, stat.validCount, stat.total), x + cardW - 18, y + 24);
      }

      /* 底部迷你条 */
      var barX = x + 20;
      var barY = y + 44;
      var barW = cardW - 38;
      var barH = 7;
      traceRoundedRect(ctx, barX, barY, barW, barH, 4);
      ctx.fillStyle = "#ECE7DD";
      ctx.fill();

      if (stat.isComplete) {
        var fillW = Math.max(10, barW * (stat.average / 5));
        traceRoundedRect(ctx, barX, barY, fillW, barH, 4);
        ctx.fillStyle = stat.palette.main;
        ctx.fill();
      }
    }

    /* 第 10 格（右下角）：补充条目（未归入分量表）单列，不显示组均分 */
    var ugX = gridLeft + (cardW + colGap);
    var ugY = gridTop + 4 * (cardH + rowGap);
    ctx.save();
    traceRoundedRect(ctx, ugX, ugY, cardW, cardH, 14);
    ctx.fillStyle = "#F6F6F4";
    ctx.fill();
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "#CFD3DA";
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#5F6571";
    ctx.font = "600 19px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText("补充条目", ugX + 18, ugY + 21);

    var ugList = summary.ungrouped.items;
    var ugParts = [];
    for (var ui = 0; ui < ugList.length; ui += 1) {
      var uEntry = ugList[ui];
      var scoreText = uEntry.plotScore !== null ? String(uEntry.plotScore) : "未答";
      ugParts.push("#" + uEntry.item.id + " " + scoreText);
    }
    ctx.fillStyle = "#7D8390";
    ctx.font = "500 17px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText(ugParts.join("  ·  "), ugX + 18, ugY + 45);

    /* 5. 页脚：非临床声明与 CC BY 4.0 署名 */
    ctx.beginPath();
    ctx.moveTo(76, 1456);
    ctx.lineTo(width - 76, 1456);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#EFE9DD";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#6C6355";
    ctx.font = "600 20px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText("仅供个人自我观察，不作筛查结论或医学诊断", width / 2, 1492);

    var attr = data.attribution || {};
    var creditLine = "Adapted from " + (attr.instrument || "ASDQ") + " (" + (attr.authors || "Thomas W. Frazier et al.") + ", " + (attr.year || 2023) + "; DOI " + (attr.doi || "10.1111/dmcn.15497") + ") · " + (attr.license || "CC BY 4.0");
    ctx.fillStyle = "#9196A1";
    ctx.font = "500 17px -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif";
    ctx.fillText(creditLine, width / 2, 1528);

    return canvas.toDataURL("image/png");
  }

  global.SpectrumWheelRenderer = {
    computePlotScore: computePlotScore,
    computeSummary: computeSummary,
    formatIncompleteText: formatIncompleteText,
    getGroupPalette: getGroupPalette,
    hitTestWheel: hitTestWheel,
    renderInteractiveWheel: renderInteractiveWheel,
    renderPosterDataUrl: renderPosterDataUrl
  };
}(window));
