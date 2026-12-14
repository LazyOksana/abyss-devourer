// ============================================================================
// 《突襲：暗影傳說》深淵吞噬者三人組隊協調器 - 核心邏輯 (Supabase 雲端同步與 28 天排行榜)
// ============================================================================

const STORAGE_IMPORTED_HEROES_KEY = 'abyss_devourer_imported_heroes_v1';
const STORAGE_OWNED_ROSTER_KEY = 'abyss_devourer_owned_roster_v1';
const STORAGE_LOCKED_POOLS_KEY = 'abyss_devourer_locked_pools_v1';
const STORAGE_PICK_STATS_KEY = 'abyss_devourer_pick_stats_v1';
const CYCLE_BASE_MS = Date.parse('2026-12-08T18:30:00+08:00');
const CYCLE_DURATION_MS = 28 * 24 * 60 * 60 * 1000;

const state = {
  roomCode: 'AB12',
  difficulty: 'brutal',
  plannedTime: '',
  activeEyeTab: 'force',
  modalTarget: null, // { playerIdx, slotIdx }
  customHeroes: [],
  ownedHeroIds: new Set(),
  onlyOwnedInPicker: false,
  lockedModalPlayerIdx: null,
  recommendPlayerIdx: null,
  players: [
    {
      seat: 1,
      roleLabel: '玩家 1（房主 / 第 1 順位）',
      nickname: '房主玩家',
      playerCode: '',
      slots: [null, null],
      auraOverride: 'auto',
      lockedIds: [],
      recommendations: []
    },
    {
      seat: 2,
      roleLabel: '玩家 2（第 2 順位選角）',
      nickname: '',
      playerCode: '',
      slots: [null, null],
      auraOverride: 'auto',
      lockedIds: [],
      recommendations: []
    },
    {
      seat: 3,
      roleLabel: '玩家 3（第 3 順位選角）',
      nickname: '',
      playerCode: '',
      slots: [null, null],
      auraOverride: 'auto',
      lockedIds: [],
      recommendations: []
    }
  ]
};

function loadSavedCustomHeroes() {
  try {
    const raw = localStorage.getItem(STORAGE_IMPORTED_HEROES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) state.customHeroes = parsed;
    }
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
}

function saveCustomHeroes() {
  try {
    localStorage.setItem(STORAGE_IMPORTED_HEROES_KEY, JSON.stringify(state.customHeroes));
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
}


function loadSavedOwnedRoster() {
  try {
    const raw = localStorage.getItem(STORAGE_OWNED_ROSTER_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.ownedHeroIds = new Set(parsed.map(String));
      }
    }
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
}

function saveOwnedRoster() {
  try {
    localStorage.setItem(STORAGE_OWNED_ROSTER_KEY, JSON.stringify(Array.from(state.ownedHeroIds)));
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
}


function getRotationInfo(nowMs = Date.now()) {
  let cycleIndex = 1;
  let weekIndex = 1;
  let startMs = CYCLE_BASE_MS;
  let resetMs = CYCLE_BASE_MS + CYCLE_DURATION_MS;
  if (nowMs >= CYCLE_BASE_MS) {
    cycleIndex = Math.floor((nowMs - CYCLE_BASE_MS) / CYCLE_DURATION_MS) + 1;
    startMs = CYCLE_BASE_MS + (cycleIndex - 1) * CYCLE_DURATION_MS;
    resetMs = startMs + CYCLE_DURATION_MS;
    weekIndex = Math.min(4, Math.floor((nowMs - startMs) / (7 * 24 * 60 * 60 * 1000)) + 1);
  } else {
    cycleIndex = 0;
    weekIndex = 0;
    startMs = nowMs;
    resetMs = CYCLE_BASE_MS;
  }
  const remainingMs = Math.max(0, resetMs - nowMs);
  return { cycleIndex, weekIndex, startMs, resetMs, remainingMs };
}

function formatTaipeiDateTime(ms) {
  try {
    const d = new Date(ms);
    const fmt = new Intl.DateTimeFormat('zh-TW', {
      timeZone: 'Asia/Taipei',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return fmt.format(d);
  } catch (e) {
    return new Date(ms).toISOString().slice(0, 16).replace('T', ' ');
  }
}

function formatCountdown(ms) {
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = n => String(n).padStart(2, '0');
  return `${days}天 ${pad(hours)}時 ${pad(mins)}分 ${pad(secs)}秒`;
}

function updateCycleBanner() {
  const info = getRotationInfo();
  const badgeEl = document.getElementById('cycleIndexBadge');
  const winEl = document.getElementById('cycleWindowText');
  const cdEl = document.getElementById('cycleCountdownText');
  if (!badgeEl || !winEl || !cdEl) return;

  if (info.cycleIndex === 0) {
    badgeEl.textContent = '尚未開季';
    winEl.textContent = `第 1 輪開始時間：${formatTaipeiDateTime(info.resetMs)} (維護重置：週二 18:30～21:00 UTC+8)`;
  } else {
    badgeEl.textContent = `第 ${info.cycleIndex} 輪 · 第 ${info.weekIndex} 週`;
    winEl.textContent = `本輪區間：${formatTaipeiDateTime(info.startMs)} ～ ${formatTaipeiDateTime(info.resetMs)} (重置維護：週二 18:30～21:00 UTC+8)`;
  }
  cdEl.textContent = formatCountdown(info.remainingMs);
}

function getPlayerLockStorageKey(player) {
  const { cycleIndex } = getRotationInfo();
  const code = (player.playerCode || '').trim().toLowerCase();
  const identity = code ? `code_${code}` : `seat_${player.seat}`;
  return `${cycleIndex}::${identity}`;
}

function readAllLockedPoolsMap() {
  try {
    const raw = localStorage.getItem(STORAGE_LOCKED_POOLS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
  return {};
}

function savePlayerLockedPool(player) {
  const map = readAllLockedPoolsMap();
  const key = getPlayerLockStorageKey(player);
  map[key] = Array.from(new Set(player.lockedIds || []));
  try {
    localStorage.setItem(STORAGE_LOCKED_POOLS_KEY, JSON.stringify(map));
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
}

function loadPlayerLockedPool(player) {
  const map = readAllLockedPoolsMap();
  const key = getPlayerLockStorageKey(player);
  player.lockedIds = Array.isArray(map[key]) ? map[key].slice() : [];
}

function loadAllPlayersLockedPools() {
  state.players.forEach(loadPlayerLockedPool);
}

function getAllHeroes() {
  const byId = new Map();
  HEROES_DB.forEach(h => byId.set(h.id, h));
  state.customHeroes.forEach(h => {
    const existing = byId.get(h.id);
    if (existing) {
      // 保留內建靈氣與警告，僅補充中文名/暱稱
      byId.set(h.id, {
        ...existing,
        nameZh: h.nameZh || existing.nameZh,
        tags: Array.from(new Set([...(existing.tags || []), ...(h.tags || [])]))
      });
    } else {
      byId.set(h.id, h);
    }
  });
  return Array.from(byId.values());
}

function getHeroById(id) {
  if (!id) return null;
  return getAllHeroes().find(h => h.id === id) || null;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast('複製失敗，請手動複製');
  }
  document.body.removeChild(ta);
}

function resolvePlayerAura(player) {
  if (player.auraOverride === 'none') {
    return { type: null, value: 0, scope: 'none', sourceName: '無靈氣' };
  }
  if (player.auraOverride !== 'auto') {
    const meta = AURA_TYPE_META[player.auraOverride];
    return {
      type: player.auraOverride,
      value: null,
      scope: 'all_battles',
      sourceName: `手動指定：${meta ? meta.nameZh : player.auraOverride}`
    };
  }
  const h1 = getHeroById(player.slots[0]);
  const h2 = getHeroById(player.slots[1]);
  const candidate = (h1 && h1.aura) ? h1 : (h2 && h2.aura ? h2 : null);
  if (!candidate || !candidate.aura) {
    return { type: null, value: 0, scope: 'none', sourceName: '尚未帶靈氣角' };
  }
  return {
    type: candidate.aura.type,
    value: candidate.aura.value,
    scope: candidate.aura.scope,
    sourceName: `${candidate.nameZh} (${candidate.aura.labelZh})`
  };
}

function getDuplicateHeroIds() {
  const counts = {};
  state.players.forEach(p => {
    p.slots.forEach(id => {
      if (id) counts[id] = (counts[id] || 0) + 1;
    });
  });
  return new Set(Object.keys(counts).filter(id => counts[id] > 1));
}

function renderPlayers() {
  const container = document.getElementById('playersStack');
  const dupIds = getDuplicateHeroIds();

  container.innerHTML = state.players.map((player, pIdx) => {
    const resolvedAura = resolvePlayerAura(player);
    const auraSelectHtml = `
      <select class="select player-aura-select" data-player="${pIdx}" aria-label="玩家 ${player.seat} 隊長靈氣設定">
        <option value="auto" ${player.auraOverride === 'auto' ? 'selected' : ''}>自動偵測英雄靈氣</option>
        <option value="SPD" ${player.auraOverride === 'SPD' ? 'selected' : ''}>指定：速度 (SPD)</option>
        <option value="DEF" ${player.auraOverride === 'DEF' ? 'selected' : ''}>指定：防禦 (DEF)</option>
        <option value="HP" ${player.auraOverride === 'HP' ? 'selected' : ''}>指定：生命 (HP)</option>
        <option value="ACC" ${player.auraOverride === 'ACC' ? 'selected' : ''}>指定：命中 (ACC)</option>
        <option value="RES" ${player.auraOverride === 'RES' ? 'selected' : ''}>指定：抗性 (RES)</option>
        <option value="ATK" ${player.auraOverride === 'ATK' ? 'selected' : ''}>指定：攻擊 (ATK)</option>
        <option value="C_RATE" ${player.auraOverride === 'C_RATE' ? 'selected' : ''}>指定：暴率 (C.RATE)</option>
        <option value="none" ${player.auraOverride === 'none' ? 'selected' : ''}>不使用靈氣</option>
      </select>
    `;

    const slotsHtml = player.slots.map((heroId, sIdx) => {
      const hero = getHeroById(heroId);
      if (!hero) {
        return `
          <div class="hero-slot" data-action="open-picker" data-player="${pIdx}" data-slot="${sIdx}" tabindex="0" role="button" aria-label="為玩家 ${player.seat} 選擇第 ${sIdx + 1} 隻英雄">
            <div class="slot-empty-text">＋ 點擊選擇第 ${sIdx + 1} 位英雄${sIdx === 0 ? '（隊長位）' : ''}</div>
          </div>
        `;
      }
      const aff = AFFINITY_META[hero.affinity] || AFFINITY_META.void;
      const rar = RARITY_META[hero.rarity] || RARITY_META.legendary;
      const isDup = dupIds.has(hero.id);
      const isSelfLocked = (player.lockedIds || []).includes(hero.id);
      const hasHealWarn = (hero.warnings || []).includes('heal_passive');
      const hasMaxHpWarn = (hero.warnings || []).includes('max_hp');
      const hasInvalidAura = hero.aura && hero.aura.scope !== 'all_battles';

      return `
        <div class="hero-slot filled ${isDup || isSelfLocked ? 'has-duplicate' : ''}" data-action="open-picker" data-player="${pIdx}" data-slot="${sIdx}" tabindex="0" role="button">
          <div class="slot-top">
            <div>
              <div class="slot-hero-name">
                <span class="aff-badge aff-${hero.affinity}">${aff.badge}</span>
                <span>${escapeHtml(hero.nameZh)}</span>
                <span style="font-size:0.68rem; color:${rar.color}; font-weight:600;">[${rar.nameZh}]</span>
              </div>
              <div class="slot-hero-en">${escapeHtml(hero.nameEn)} · ${escapeHtml(hero.role || '英雄')}</div>
            </div>
            <button class="slot-clear-btn" type="button" data-action="clear-slot" data-player="${pIdx}" data-slot="${sIdx}" title="移除此英雄" aria-label="移除 ${escapeHtml(hero.nameZh)}">✕</button>
          </div>
          <div class="slot-tags">
            ${hero.affinity === 'unknown' ? `
              <select class="slot-aff-select" data-action="set-affinity" data-hero-id="${hero.id}" aria-label="設定 ${escapeHtml(hero.nameZh)} 親和力">
                <option value="unknown" selected>選擇親和力…</option>
                <option value="force">🔴 力量</option>
                <option value="magic">🔵 魔法</option>
                <option value="spirit">🟢 精神</option>
                <option value="void">🟣 虛空</option>
              </select>
            ` : ''}
            ${hero.aura ? `<span class="tag ${hasInvalidAura ? 'aura-invalid' : ''}">靈氣：${hero.aura.labelZh}</span>` : ''}
            ${hasHealWarn ? `<span class="tag warn">⚠️ 補血反傷慎用</span>` : ''}
            ${hasMaxHpWarn ? `<span class="tag warn">⚠️ 最大生命傷受限</span>` : ''}
            ${isSelfLocked ? `<span class="tag aura-invalid">🔒 本輪已鎖定</span>` : ''}
            ${isDup ? `<span class="tag aura-invalid">🚨 重複出戰</span>` : ''}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="player-card">
        <div class="player-card-header">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="player-seat-badge">${player.roleLabel}</span>
            <span class="seat-status-badge ${(player.slots[0] || player.slots[1] || player.playerCode || (player.nickname && player.nickname !== '房主玩家')) ? 'occupied' : 'empty'}">
              ${(player.slots[0] || player.slots[1] || player.playerCode || (player.nickname && player.nickname !== '房主玩家')) ? '🟢 已入座' : '⚪ 待入座'}
            </span>
          </div>
          <div class="player-inputs">
            <input class="input player-nick-input" data-player="${pIdx}" type="text" value="${escapeHtml(player.nickname)}" placeholder="遊戲暱稱" />
            <div style="display:flex; gap:4px; align-items:center;">
              <input class="input player-code-input" data-player="${pIdx}" type="text" value="${escapeHtml(player.playerCode)}" placeholder="Discord 專屬代號" style="width:155px;" />
              <button class="btn btn-xs" type="button" data-action="sync-bot-code" data-player="${pIdx}" title="從 Supabase / 本機載入此代號的角色與鎖定池">🔄 同步</button>
            </div>
          </div>
        </div>
        <div class="slots-row">${slotsHtml}</div>
        <div class="player-aura-bar">
          <span style="font-size:0.78rem; color: var(--text-secondary);">
            生效靈氣：<strong style="color: var(--text-primary);">${escapeHtml(resolvedAura.sourceName)}</strong>
          </span>
          ${auraSelectHtml}
        </div>
        <div class="player-locked-section">
          <div class="player-locked-header">
            <span style="font-size:0.77rem; color:var(--text-secondary);">
              🔒 第 ${getRotationInfo().cycleIndex} 輪已鎖定：<strong style="color:#fde68a;">${(player.lockedIds || []).length} 位</strong>
            </span>
            <div class="player-locked-actions">
              <button class="btn btn-xs" type="button" data-action="lock-current-slots" data-player="${pIdx}" title="將目前出戰的 2 格英雄標記為本輪已鎖定">📌 鎖定目前出戰</button>
              <button class="btn btn-xs" type="button" data-action="open-locked-modal" data-player="${pIdx}">🔒 編輯鎖定池</button>
            </div>
          </div>
          <div class="locked-chips-wrap">
            ${(player.lockedIds || []).length === 0
              ? '<span style="font-size:0.74rem; color:var(--text-muted);">尚未標記本輪已鎖定角色（僅本人可透過「編輯鎖定池」變更）</span>'
              : (player.lockedIds || []).map(hid => {
                  const lh = getHeroById(hid);
                  if (!lh) return '';
                  const laff = AFFINITY_META[lh.affinity] || AFFINITY_META.void;
                  return `<span class="locked-chip-readonly" title="本輪已鎖定（僅本人可編輯）">
                    <span class="aff-badge aff-${lh.affinity}" style="padding:1px 5px; font-size:0.65rem;">${laff.badge}</span>
                    <span>${escapeHtml(lh.nameZh)}</span>
                  </span>`;
                }).join('')
            }
          </div>
        </div>
        <div class="player-rec-section">
          <div class="player-locked-header" style="margin-bottom:6px;">
            <span style="font-size:0.77rem; color:var(--text-secondary);">
              💬 隊友建議 / 推薦標籤：
            </span>
            <button class="btn btn-xs" type="button" data-action="open-recommend" data-player="${pIdx}">＋ 推薦角色 / 技能標籤</button>
          </div>
          <div class="locked-chips-wrap">
            ${(player.recommendations || []).length === 0
              ? '<span style="font-size:0.74rem; color:var(--text-muted);">尚無推薦（可點右上角推薦缺少屬性、復活角或指定英雄）</span>'
              : (player.recommendations || []).map((rec, rIdx) => `
                <span class="rec-chip">
                  <span>${escapeHtml(rec)}</span>
                  <button type="button" class="rec-chip-remove" data-action="remove-recommend" data-player="${pIdx}" data-rec-idx="${rIdx}" title="移除此推薦">✕</button>
                </span>
              `).join('')
            }
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderCheckup() {
  const allSlots = [];
  state.players.forEach(p => {
    p.slots.forEach(id => {
      if (id) allSlots.push({ player: p, hero: getHeroById(id) });
    });
  });

  const totalPicked = allSlots.length;
  document.getElementById('teamScorePill').textContent = `${totalPicked} / 6 已選角`;

  const affCounts = { force: 0, magic: 0, spirit: 0, void: 0 };
  allSlots.forEach(item => {
    if (item.hero && affCounts[item.hero.affinity] !== undefined) {
      affCounts[item.hero.affinity]++;
    }
  });

  const radarEl = document.getElementById('affinityRadar');
  radarEl.innerHTML = ['force', 'magic', 'spirit', 'void'].map(key => {
    const meta = AFFINITY_META[key];
    const count = affCounts[key];
    return `
      <div class="radar-cell ${count === 0 ? 'missing' : ''}">
        <span class="aff-badge aff-${key}">${meta.nameZh}</span>
        <div class="radar-count" style="color:${count === 0 ? '#fbbf24' : meta.color}">${count}</div>
      </div>
    `;
  }).join('');

  const checks = [];
  const unknownAffHeroes = allSlots.filter(x => x.hero && x.hero.affinity === 'unknown').map(x => x.hero.nameZh);
  if (unknownAffHeroes.length > 0) {
    checks.push({
      level: 'warn',
      title: `🏷️ 尚有 ${unknownAffHeroes.length} 位英雄未標註親和力`,
      desc: `${unknownAffHeroes.join('、')} 來自全圖鑑對照表，請直接在左側英雄槽位下拉選單標註其親和力，以確保覆蓋率計算準確。`
    });
  }

  const dupIds = getDuplicateHeroIds();
  if (dupIds.size > 0) {
    const dupNames = Array.from(dupIds).map(id => getHeroById(id)?.nameZh || id).join('、');
    checks.push({
      level: 'err',
      title: '🚨 同角重複警告（禁止進場）',
      desc: `偵測到重複英雄：${dupNames}。深淵吞噬者規定 6 格陣容不可出現相同英雄，請其中一位隊友更換角色。`
    });
  } else {
    checks.push({
      level: 'ok',
      title: '✅ 同角重複檢查通過',
      desc: totalPicked > 0 ? '目前 6 格內無重複英雄。' : '尚未選擇英雄，選角後將自動檢查重複。'
    });
  }

  const lockConflicts = [];
  state.players.forEach(p => {
    const lockedSet = new Set(p.lockedIds || []);
    p.slots.forEach(hid => {
      if (hid && lockedSet.has(hid)) {
        const h = getHeroById(hid);
        lockConflicts.push(`${p.nickname || `玩家 ${p.seat}`} 的「${h ? h.nameZh : hid}」`);
      }
    });
  });
  if (lockConflicts.length > 0) {
    checks.push({
      level: 'err',
      title: '🔒 本輪 28 天已鎖定角色衝突',
      desc: `${lockConflicts.join('、')} 在第 ${getRotationInfo().cycleIndex} 輪已使用並鎖定，遊戲內將無法再次出戰，請更換其他英雄。`
    });
  } else {
    checks.push({
      level: 'ok',
      title: '✅ 28 天角色鎖定檢查通過',
      desc: `目前 6 格選角均未與各玩家第 ${getRotationInfo().cycleIndex} 輪已鎖定名單衝突。`
    });
  }

  const missingAffs = Object.keys(affCounts)
    .filter(k => affCounts[k] === 0)
    .map(k => AFFINITY_META[k].nameZh);

  if (totalPicked === 0) {
    checks.push({
      level: 'warn',
      title: '⚠️ 親和力覆蓋尚未配置',
      desc: 'BOSS 護盾會隨機切換為力量 / 魔法 / 精神 / 虛空，建議 6 隻英雄盡量涵蓋四種親和力。'
    });
  } else if (missingAffs.length > 0) {
    checks.push({
      level: 'warn',
      title: `⚠️ 缺少親和力：${missingAffs.join('、')}`,
      desc: '未涵蓋該親和力時，遇到對應護盾將承受 50% 減傷、治療反傷與減益反轉懲罰，且每次開盾會額外強化護盾厚度。'
    });
  } else {
    checks.push({
      level: 'ok',
      title: '✅ 四色親和力全覆蓋',
      desc: '隊伍已同時具備力量、魔法、精神與虛空英雄，可從容應對任何顏色的親和護盾。'
    });
  }

  const auras = state.players.map(p => ({
    seat: p.seat,
    ...resolvePlayerAura(p)
  }));

  const invalidScopeAuras = auras.filter(a => a.type && a.scope !== 'all_battles');
  const validAuras = auras.filter(a => a.type && a.scope === 'all_battles');
  const auraTypeCounts = {};
  validAuras.forEach(a => {
    auraTypeCounts[a.type] = (auraTypeCounts[a.type] || 0) + 1;
  });
  const conflictedTypes = Object.keys(auraTypeCounts).filter(t => auraTypeCounts[t] > 1);

  if (invalidScopeAuras.length > 0) {
    const names = invalidScopeAuras.map(a => `玩家 ${a.seat} (${a.sourceName})`).join('、');
    checks.push({
      level: 'err',
      title: '🚨 隊長靈氣場景不適用',
      desc: `${names} 的靈氣僅限競技場、地城或陣營戰，在深淵吞噬者不會生效！請改用「全戰鬥 (All Battles)」靈氣角。`
    });
  }

  if (conflictedTypes.length > 0) {
    const conflictText = conflictedTypes
      .map(t => AURA_TYPE_META[t]?.nameZh || t)
      .join('、');
    const unusedSuggestions = ['SPD', 'DEF', 'HP', 'ACC', 'RES']
      .filter(t => !auraTypeCounts[t])
      .map(t => AURA_TYPE_META[t].shortZh)
      .slice(0, 3)
      .join(' / ');
    checks.push({
      level: 'err',
      title: `🚨 隊長靈氣衝突：${conflictText}`,
      desc: `遊戲規則為 3 位靈氣同時生效，但同類型不疊加（僅取最高值）。建議重複的一方改選：${unusedSuggestions || '其他不重複屬性'}。`
    });
  } else if (invalidScopeAuras.length === 0) {
    if (validAuras.length === 3) {
      checks.push({
        level: 'ok',
        title: '✅ 三人靈氣完美互補（無衝突）',
        desc: `目前生效靈氣：${validAuras.map(a => AURA_TYPE_META[a.type]?.shortZh || a.type).join(' + ')}。`
      });
    } else {
      checks.push({
        level: 'warn',
        title: `⚠️ 尚餘 ${3 - validAuras.length} 個靈氣槽位未配置`,
        desc: '深淵可同時享受 3 位不同類型的「全戰鬥」隊長靈氣（推薦組合：速度 + 命中/抗性 + 防禦/生命）。'
      });
    }
  }

  const healWarnHeroes = allSlots.filter(x => (x.hero?.warnings || []).includes('heal_passive')).map(x => x.hero.nameZh);
  const maxHpWarnHeroes = allSlots.filter(x => (x.hero?.warnings || []).includes('max_hp')).map(x => x.hero.nameZh);
  const allyAtkHeroes = allSlots.filter(x => (x.hero?.warnings || []).includes('ally_attack')).map(x => x.hero.nameZh);

  if (healWarnHeroes.length > 0) {
    checks.push({
      level: 'warn',
      title: `⚠️ 治療反傷地雷提醒：${healWarnHeroes.join('、')}`,
      desc: '非匹配親和力英雄在 BOSS 護盾期間「受到治療會轉化為傷害」！請務必手動控制補血與持續治療技能，切勿自動掛機。'
    });
  }

  if (maxHpWarnHeroes.length > 0) {
    checks.push({
      level: 'warn',
      title: `⚠️ 最大生命值傷害受限：${maxHpWarnHeroes.join('、')}`,
      desc: 'BOSS 護盾期間完全免疫敵方最大生命值傷害，破盾後單次上限也僅 5% BOSS 血量，請把握破盾空窗再輸出。'
    });
  }

  if (allyAtkHeroes.length > 0) {
    checks.push({
      level: 'warn',
      title: `⚠️ 聯合攻擊注意隊友 A1：${allyAtkHeroes.join('、')}`,
      desc: '護盾期間若與非匹配親和力隊友聯合攻擊本體，隊友 A1 附帶的減益會反轉成 BOSS 增益；護盾期間請改點觸手眼睛！'
    });
  }

  document.getElementById('checkupList').innerHTML = checks.map(c => `
    <div class="check-item ${c.level}">
      <div class="check-title">${c.title}</div>
      <div class="check-desc">${c.desc}</div>
    </div>
  `).join('');
}

function renderDifficultyPanel() {
  const diff = ABYSS_DIFFICULTIES[state.difficulty] || ABYSS_DIFFICULTIES.brutal;
  document.getElementById('diffBadgePill').textContent = diff.nameZh;

  const chestsHtml = diff.chests.map(c => `
    <div class="chest-chip">
      <span style="color:var(--text-secondary);">${c.tier}</span>
      <strong>${c.dmg}</strong>
    </div>
  `).join('');

  document.getElementById('difficultyPanelBody').innerHTML = `
    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-label">BOSS 血量 (Lv.${diff.bossLevel})</div>
        <div class="stat-val" style="font-size:0.86rem;">${diff.hp}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">BOSS 攻 / 防</div>
        <div class="stat-val" style="font-size:0.84rem;">${diff.bossAtk} / ${diff.bossDef}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">懲擊 (Smite) 上限</div>
        <div class="stat-val">${diff.smiteCap}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">建議速度 (BOSS ${diff.bossSpd})</div>
        <div class="stat-val" style="color:#93c5fd;">${diff.recSpd}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">建議命中 (BOSS抗 ${diff.bossRes})</div>
        <div class="stat-val" style="color:#6ee7b7;">${diff.recAcc}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">建議抗性 (BOSS命 ${diff.bossAcc})</div>
        <div class="stat-val" style="color:#d8b4fe;">${diff.recRes}</div>
      </div>
    </div>
    <div class="chests-grid">${chestsHtml}</div>
    <p style="font-size:0.78rem; color:var(--text-secondary); margin-top:10px;">💡 ${diff.note}</p>
  `;
}

function renderEyeSkills() {
  const group = EYE_BATTLE_SKILLS[state.activeEyeTab];
  if (!group) return;

  document.querySelectorAll('.eye-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.eye === state.activeEyeTab);
  });

  document.getElementById('eyeSkillList').innerHTML = group.skills.map(sk => `
    <div class="eye-skill-row">
      <div class="eye-skill-top">
        <span>${sk.nameZh} <span style="color:var(--text-muted); font-weight:400;">(${sk.nameEn})</span></span>
        <span class="hits-badge">需擊打 ${sk.hits} 次</span>
      </div>
      <div style="color:var(--text-secondary);">${sk.effect}</div>
    </div>
  `).join('');
}

function openHeroModal(playerIdx, slotIdx) {
  state.modalTarget = { playerIdx, slotIdx };
  const player = state.players[playerIdx];
  document.getElementById('heroModalTitle').textContent = `為「${player.nickname || `玩家 ${player.seat}`}」第 ${slotIdx + 1} 格選擇英雄`;
  document.getElementById('heroSearchInput').value = '';
  document.getElementById('heroRarityFilter').value = 'all';
  document.getElementById('heroAffinityFilter').value = 'all';
  document.getElementById('heroAuraFilter').value = 'all';
  document.getElementById('customHeroName').value = '';
  const ownedCountEl = document.getElementById('modalOwnedCount');
  if (ownedCountEl) ownedCountEl.textContent = String(state.ownedHeroIds.size);
  const onlyOwnedEl = document.getElementById('onlyOwnedToggle');
  if (onlyOwnedEl) {
    onlyOwnedEl.checked = state.onlyOwnedInPicker && state.ownedHeroIds.size > 0;
  }
  renderHeroPickerGrid();
  document.getElementById('heroModal').classList.add('open');
  document.getElementById('heroSearchInput').focus();
}

function closeHeroModal() {
  document.getElementById('heroModal').classList.remove('open');
  state.modalTarget = null;
}

function renderHeroPickerGrid() {
  const q = document.getElementById('heroSearchInput').value.trim().toLowerCase();
  const rarFilter = document.getElementById('heroRarityFilter').value;
  const affFilter = document.getElementById('heroAffinityFilter').value;
  const auraFilter = document.getElementById('heroAuraFilter').value;
  const onlyOwnedEl = document.getElementById('onlyOwnedToggle');
  const onlyOwned = Boolean(onlyOwnedEl && onlyOwnedEl.checked);
  state.onlyOwnedInPicker = onlyOwned;

  const pickedIds = new Set();
  state.players.forEach(p => p.slots.forEach(id => { if (id) pickedIds.add(id); }));

  const filtered = getAllHeroes().filter(h => {
    if (onlyOwned && !state.ownedHeroIds.has(h.id)) return false;
    if (rarFilter !== 'all' && h.rarity !== rarFilter) return false;
    if (affFilter !== 'all' && h.affinity !== affFilter) return false;
    if (auraFilter !== 'all' && (!h.aura || h.aura.type !== auraFilter)) return false;
    if (q) {
      const hay = `${h.nameZh} ${h.nameEn} ${h.faction || ''} ${h.role || ''} ${(h.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const grid = document.getElementById('heroPickerGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:var(--text-muted);">找不到符合條件的英雄；若勾選了「只顯示我的角色池」，請先取消勾選或前往「圖鑑編輯我的角色池」。</div>`;
    return;
  }

  grid.innerHTML = filtered.slice(0, 150).map(h => {
    const aff = AFFINITY_META[h.affinity] || AFFINITY_META.void;
    const rar = RARITY_META[h.rarity] || RARITY_META.legendary;
    const isPicked = pickedIds.has(h.id);
    const isOwned = state.ownedHeroIds.has(h.id);
    const targetLockedSet = state.modalTarget ? new Set(state.players[state.modalTarget.playerIdx].lockedIds || []) : new Set();
    const isLockedSelf = targetLockedSet.has(h.id);
    const warnings = h.warnings || [];
    return `
      <button type="button" class="hero-card-pick ${isPicked ? 'already-picked' : ''} ${isOwned ? 'is-owned' : ''} ${isLockedSelf ? 'is-locked-self' : ''}" data-pick-hero="${h.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
          <strong style="font-size:0.9rem;">${escapeHtml(h.nameZh)} <span style="font-size:0.68rem; color:${rar.color};">[${rar.nameZh}]</span></strong>
          <span class="aff-badge aff-${h.affinity}">${aff.nameZh}</span>
        </div>
        <div style="font-size:0.74rem; color:var(--text-secondary); margin-bottom:6px;">${escapeHtml(h.nameEn)} · ${escapeHtml(h.role || '英雄')}${h.faction ? ` · ${escapeHtml(h.faction)}` : ''}</div>
        <div style="display:flex; flex-wrap:wrap; gap:4px;">
          ${h.aura ? `<span class="tag ${h.aura.scope !== 'all_battles' ? 'aura-invalid' : ''}">${h.aura.labelZh}</span>` : '<span class="tag">無靈氣</span>'}
          ${warnings.includes('heal_passive') ? '<span class="tag warn">⚠️補血慎用</span>' : ''}
          ${warnings.includes('max_hp') ? '<span class="tag warn">⚠️MAX HP受限</span>' : ''}
          ${isLockedSelf ? '<span class="tag lock-tag">🔒 本輪已用</span>' : ''}
          ${isOwned ? '<span class="tag owned-tag">★ 已擁有</span>' : ''}
          ${isPicked ? '<span class="tag aura-invalid">隊伍已選</span>' : ''}
        </div>
      </button>
    `;
  }).join('');
}

function addCustomHero() {
  const name = document.getElementById('customHeroName').value.trim();
  if (!name || !state.modalTarget) {
    showToast('請輸入要補登的英雄名稱');
    return;
  }
  const affinity = document.getElementById('customHeroAffinity').value;
  const rarity = document.getElementById('customHeroRarity').value;
  const newHero = {
    id: 'custom_' + Date.now(),
    nameZh: name,
    nameEn: name,
    affinity,
    rarity,
    role: '自訂角色',
    aura: null,
    warnings: [],
    tags: ['自訂補登'],
    noteZh: '手動補登角色。'
  };
  state.customHeroes.push(newHero);
  saveCustomHeroes();
  const { playerIdx, slotIdx } = state.modalTarget;
  state.players[playerIdx].slots[slotIdx] = newHero.id;
  closeHeroModal();
  renderAll();
  showToast(`✅ 已新增並選用「${name}」`);
}

// 解析 CSV / JSON 匯入（相容巴哈姆特工具匯出的 CSV）
function normalizeAffinity(val) {
  const v = String(val || '').trim().toLowerCase();
  if (v.includes('force') || v.includes('力') || v === 'f' || v === 'red') return 'force';
  if (v.includes('magic') || v.includes('魔') || v === 'm' || v === 'blue') return 'magic';
  if (v.includes('spirit') || v.includes('精') || v === 's' || v === 'green') return 'spirit';
  if (v.includes('void') || v.includes('虛') || v === 'v' || v === 'purple') return 'void';
  return 'void';
}

function normalizeRarity(val) {
  const v = String(val || '').trim().toLowerCase();
  if (v.includes('myth') || v.includes('神話')) return 'mythical';
  if (v.includes('leg') || v.includes('傳說')) return 'legendary';
  if (v.includes('epic') || v.includes('史詩')) return 'epic';
  if (v.includes('rare') || v.includes('稀有')) return 'rare';
  return 'epic';
}

function parseCsvLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function buildHeroLookupMaps() {
  const byId = new Map();
  const byIgid = new Map();
  const byEn = new Map();
  const byZh = new Map();
  getAllHeroes().forEach(h => {
    byId.set(String(h.id).toLowerCase(), h);
    if (h.igid) {
      const ig = String(h.igid).toLowerCase();
      byIgid.set(ig, h);
      const baseIg = ig.replace(/_f[12]$/, '');
      if (!byIgid.has(baseIg)) byIgid.set(baseIg, h);
    }
    if (h.nameEn) byEn.set(String(h.nameEn).trim().toLowerCase(), h);
    if (h.nameZh) byZh.set(String(h.nameZh).trim().toLowerCase(), h);
  });
  return { byId, byIgid, byEn, byZh };
}

function matchHeroToken(token, maps) {
  if (token === null || token === undefined) return null;
  const raw = String(token).trim();
  if (!raw) return null;
  const low = raw.toLowerCase();
  const baseIg = low.replace(/_f[12]$/, '');
  return (
    maps.byId.get(low) ||
    maps.byIgid.get(low) ||
    maps.byIgid.get(baseIg) ||
    maps.byEn.get(low) ||
    maps.byZh.get(low) ||
    null
  );
}

function importOwnedRosterFromText(rawText, mode = 'replace') {
  const text = (rawText || '').trim();
  if (!text) {
    showToast('請先選擇檔案或貼上 CSV / JSON 內容');
    return;
  }

  let tokens = [];
  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        tokens = parsed;
      } else if (parsed && parsed.keys && parsed.keys['raid-personal-roaster'] && Array.isArray(parsed.keys['raid-personal-roaster'].ids)) {
        // 相容 raid-spa-tools-backup.json 格式
        tokens = parsed.keys['raid-personal-roaster'].ids;
      } else if (parsed && Array.isArray(parsed.ids)) {
        tokens = parsed.ids;
      } else if (parsed && Array.isArray(parsed.ownedIds)) {
        tokens = parsed.ownedIds;
      } else if (parsed && Array.isArray(parsed.champions)) {
        tokens = parsed.champions;
      } else if (parsed && Array.isArray(parsed.heroes)) {
        tokens = parsed.heroes;
      }
    } catch (e) {
      showToast('JSON 格式解析失敗，請檢查內容');
      return;
    }
  } else {
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) {
      showToast('未偵測到任何內容');
      return;
    }
    const firstCols = parseCsvLine(lines[0]).map(h => h.toLowerCase().replace(/\s+/g, ''));
    const hasHeader = lines.length > 1 && firstCols.some(c =>
      ['id', 'igid', 'name', 'nameen', 'name_en', 'namezh', 'name_zh_tw', 'englishname', '英文名稱', '中文名稱'].includes(c)
    );
    if (hasHeader) {
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        const obj = {};
        firstCols.forEach((h, idx) => { obj[h] = cols[idx] || ''; });
        tokens.push(obj);
      }
    } else {
      lines.forEach(line => {
        parseCsvLine(line).forEach(cell => {
          if (cell) tokens.push(cell);
        });
      });
    }
  }

  const maps = buildHeroLookupMaps();
  const matchedIds = new Set();
  let unmatchedCount = 0;

  tokens.forEach(item => {
    let candidate = null;
    if (typeof item === 'string' || typeof item === 'number') {
      candidate = matchHeroToken(item, maps);
    } else if (item && typeof item === 'object') {
      const tries = [
        item.id, item.igid, item.heroId,
        item.nameEn, item.name_en, item.nameen, item.englishname, item['英文名稱'], item['英文名'],
        item.nameZh, item.name_zh_tw, item.shortname_zh_tw, item.namezh, item['中文名稱'], item['中文名'],
        item.name
      ];
      for (const t of tries) {
        candidate = matchHeroToken(t, maps);
        if (candidate) break;
      }
    }
    if (candidate) {
      matchedIds.add(candidate.id);
    } else {
      unmatchedCount++;
    }
  });

  if (matchedIds.size === 0) {
    showToast('未能對應到任何內建英雄，請確認 ID 或中英文名稱格式');
    return;
  }

  if (mode === 'replace') {
    state.ownedHeroIds = matchedIds;
  } else {
    matchedIds.forEach(id => state.ownedHeroIds.add(id));
  }

  saveOwnedRoster();
  document.getElementById('importModal').classList.remove('open');
  renderAll();
  const suffix = unmatchedCount > 0 ? `（另有 ${unmatchedCount} 筆未對應）` : '';
  showToast(`✅ 成功匯入 ${matchedIds.size} 位角色到「我的角色池」！目前共 ${state.ownedHeroIds.size} 位${suffix}`);
}

function exportOwnedRosterJson() {
  const payload = {
    format: 'abyss-devourer-owned-roster',
    version: 1,
    exportedAt: new Date().toISOString(),
    ownedIds: Array.from(state.ownedHeroIds),
    ownedIgids: Array.from(state.ownedHeroIds)
      .map(id => getHeroById(id))
      .filter(Boolean)
      .map(h => h.igid || h.id)
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'my-raid-roster.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`📤 已匯出 ${state.ownedHeroIds.size} 位角色池備份 (my-raid-roster.json)`);
}

function getFilteredRosterHeroes() {
  const q = document.getElementById('rosterSearchInput').value.trim().toLowerCase();
  const rarFilter = document.getElementById('rosterRarityFilter').value;
  const affFilter = document.getElementById('rosterAffinityFilter').value;
  const statusFilter = document.getElementById('rosterStatusFilter').value;

  return getAllHeroes().filter(h => {
    const owned = state.ownedHeroIds.has(h.id);
    if (statusFilter === 'owned' && !owned) return false;
    if (statusFilter === 'unowned' && owned) return false;
    if (rarFilter !== 'all' && h.rarity !== rarFilter) return false;
    if (affFilter !== 'all' && h.affinity !== affFilter) return false;
    if (q) {
      const hay = `${h.nameZh} ${h.nameEn} ${h.faction || ''} ${h.role || ''} ${(h.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function openRosterModal() {
  document.getElementById('rosterSearchInput').value = '';
  document.getElementById('rosterRarityFilter').value = 'all';
  document.getElementById('rosterAffinityFilter').value = 'all';
  document.getElementById('rosterStatusFilter').value = 'all';
  renderRosterEditorGrid();
  document.getElementById('rosterModal').classList.add('open');
  document.getElementById('rosterSearchInput').focus();
}

function closeRosterModal() {
  document.getElementById('rosterModal').classList.remove('open');
  // Supabase 設定 Modal 事件
  document.getElementById('syncStatusPill').addEventListener('click', openSupabaseModal);
  document.getElementById('openSupabaseBtn').addEventListener('click', openSupabaseModal);
  document.getElementById('closeSupabaseBtn').addEventListener('click', closeSupabaseModal);
  document.getElementById('supabaseModal').addEventListener('click', e => {
    if (e.target.id === 'supabaseModal') closeSupabaseModal();
  });
  document.getElementById('copySbSqlBtn').addEventListener('click', () => {
    const sql = document.getElementById('sbSqlSnippet').textContent;
    copyText(sql, '📋 已複製 Supabase 建表與 Realtime SQL！');
  });
  document.getElementById('saveSupabaseBtn').addEventListener('click', () => {
    const url = document.getElementById('sbUrlInput').value.trim().replace(/\/+$/, '');
    const anonKey = document.getElementById('sbAnonKeyInput').value.trim();
    if (!url || !anonKey) {
      showToast('請填入有效的 Supabase Project URL 與 anon key');
      return;
    }
    SupabaseSync.saveConfig({ enabled: true, url, anonKey });
    const homeBtn = document.getElementById('portalHomeBtn');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      const target = APP_CONFIG.portalHomeUrl || '../';
      if (window.location.protocol.startsWith('http')) {
        window.location.href = target;
      } else {
        showToast(`🏠 部署至 GitHub Pages 後，將導向工具首頁 (${target})`);
      }
    });
  }
  SupabaseSync.init(updateSyncStatusPill);
    switchToRoom(state.roomCode, true);
    closeSupabaseModal();
    if (SupabaseSync.mode === 'supabase') {
      showToast('🚀 已連線至 Supabase Realtime！');
    } else {
      showToast('⚠️ 設定已儲存，但無法載入 Supabase SDK（請確認網路連線）');
    }
  });
  document.getElementById('clearSupabaseBtn').addEventListener('click', () => {
    SupabaseSync.clearConfig();
    const homeBtn = document.getElementById('portalHomeBtn');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      const target = APP_CONFIG.portalHomeUrl || '../';
      if (window.location.protocol.startsWith('http')) {
        window.location.href = target;
      } else {
        showToast(`🏠 部署至 GitHub Pages 後，將導向工具首頁 (${target})`);
      }
    });
  }
  SupabaseSync.init(updateSyncStatusPill);
    switchToRoom(state.roomCode, false);
    closeSupabaseModal();
    showToast('🔌 已切回本機離線同步模式');
  });

  // 任務 4：主分頁切換與排行榜事件
  document.querySelectorAll('.main-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchMainTab(btn.dataset.mainTab));
  });
  document.getElementById('commitLineupBtn').addEventListener('click', commitTeamLineup);
  document.getElementById('lbCycleSelect').addEventListener('change', renderLeaderboard);
  document.getElementById('lbAffinityFilter').addEventListener('change', renderLeaderboard);
  document.getElementById('refreshLbBtn').addEventListener('click', renderLeaderboard);

  switchToRoom(initialRoom, true);
}

document.addEventListener('DOMContentLoaded', initApp);
