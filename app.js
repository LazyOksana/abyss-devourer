// ============================================================================
// 《突襲：暗影傳說》深淵吞噬者三人組隊協調器 - 核心邏輯 (Supabase 雲端同步與 28 天排行榜)
// ============================================================================

const STORAGE_IMPORTED_HEROES_KEY = 'abyss_devourer_imported_heroes_v1';
const STORAGE_OWNED_ROSTER_KEY = 'abyss_devourer_owned_roster_v1';
const STORAGE_LOCKED_POOLS_KEY = 'abyss_devourer_locked_pools_v1';
const STORAGE_PICK_STATS_KEY = 'abyss_devourer_pick_stats_v1';
const CYCLE_BASE_MS = Date.parse('2026-12-08T18:30:00+08:00');
const CYCLE_DURATION_MS = 28 * 24 * 60 * 60 * 1000;

const STORAGE_MY_CODE_KEY = 'abyss_devourer_my_code_v1';

const state = {
  roomCode: 'AB12',
  myPlayerCode: '',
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
      claimedBy: '',
      ownedIds: [],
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
      claimedBy: '',
      ownedIds: [],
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
      claimedBy: '',
      ownedIds: [],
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

let ownedSyncTimer = null;
function syncOwnedRosterToSupabase(immediate = false) {
  const arr = Array.from(state.ownedHeroIds);
  const mySeat = state.players.find(p => isMySeat(p) && (p.playerCode || '').trim());
  if (!mySeat) return;
  mySeat.ownedIds = arr;

  const doSync = () => {
    scheduleRoomSync(true);
    SupabaseSync.upsertPlayerProfile({
      playerCode: mySeat.playerCode.trim(),
      nickname: mySeat.nickname,
      ownedIds: arr
    });
  };

  if (ownedSyncTimer) clearTimeout(ownedSyncTimer);
  if (immediate) {
    doSync();
  } else {
    ownedSyncTimer = setTimeout(doSync, 800);
  }
}

function saveOwnedRoster(immediateCloud = false) {
  try {
    localStorage.setItem(STORAGE_OWNED_ROSTER_KEY, JSON.stringify(Array.from(state.ownedHeroIds)));
  } catch (e) {
    // 忽略沙盒或無痕模式 localStorage 限制
  }
  syncOwnedRosterToSupabase(immediateCloud);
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
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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

function isMySeat(player) {
  if (!player) return false;
  if (player.claimedBy && player.claimedBy === SupabaseSync.clientId) return true;
  if (state.myPlayerCode && player.playerCode && player.playerCode.trim().toUpperCase() === state.myPlayerCode.trim().toUpperCase()) {
    return true;
  }
  return false;
}

function canEditSeat(player) {
  return isMySeat(player);
}

function isSeatLockedForMe(player) {
  return !canEditSeat(player);
}

function getMyClaimedSeatIdx() {
  return state.players.findIndex(p => isMySeat(p));
}

function autoJoinNextSeat() {
  const existingIdx = getMyClaimedSeatIdx();
  if (existingIdx !== -1) {
    showToast(`✅ 你目前已經在「玩家 ${state.players[existingIdx].seat}」座位中`);
    return;
  }
  const order = [1, 2, 0];
  let targetIdx = order.find(idx => {
    const p = state.players[idx];
    return !p.claimedBy && !p.playerCode && !p.slots[0] && !p.slots[1];
  });
  if (targetIdx === undefined) {
    targetIdx = order.find(idx => !state.players[idx].claimedBy);
  }
  if (targetIdx === undefined) {
    showToast('⚠️ 目前 3 個座位都已被認領額滿了');
    return;
  }
  const p = state.players[targetIdx];
  p.claimedBy = SupabaseSync.clientId;
  if (state.myPlayerCode && !p.playerCode) {
    p.playerCode = state.myPlayerCode;
  }
  renderAll();
  if (p.playerCode) {
    syncPlayerFromCode(targetIdx);
  }
  showToast(`✅ 已自動加入「玩家 ${p.seat}」座位並鎖定為本人！`);
}

function getTargetOwnedSet(player) {
  if (player && Array.isArray(player.ownedIds) && player.ownedIds.length > 0) {
    return new Set(player.ownedIds);
  }
  return state.ownedHeroIds;
}

function renderPlayers() {
  const container = document.getElementById('playersStack');
  const dupIds = getDuplicateHeroIds();
  const myClaimedIdx = getMyClaimedSeatIdx();

  container.innerHTML = state.players.map((player, pIdx) => {
    const resolvedAura = resolvePlayerAura(player);
    const lockedForMe = isSeatLockedForMe(player);
    const claimedByMe = isMySeat(player);
    const auraSelectHtml = `
      <select class="select player-aura-select" data-player="${pIdx}" aria-label="玩家 ${player.seat} 隊長靈氣設定" ${lockedForMe ? 'disabled' : ''}>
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
          <div class="hero-slot ${lockedForMe ? 'slot-locked' : ''}" data-action="open-picker" data-player="${pIdx}" data-slot="${sIdx}" tabindex="0" role="button" aria-label="為玩家 ${player.seat} 選擇第 ${sIdx + 1} 隻英雄">
            <div class="slot-empty-text">${lockedForMe ? (player.claimedBy ? '🔒 隊友已認領此座位' : '🔒 請先認領此座位再選角') : `＋ 點擊選擇第 ${sIdx + 1} 位英雄${sIdx === 0 ? '（隊長位）' : ''}`}</div>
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
        <div class="hero-slot filled ${isDup || isSelfLocked ? 'has-duplicate' : ''} ${lockedForMe ? 'slot-locked' : ''}" data-action="open-picker" data-player="${pIdx}" data-slot="${sIdx}" tabindex="0" role="button">
          <div class="slot-top">
            <div>
              <div class="slot-hero-name">
                <span class="aff-badge aff-${hero.affinity}">${aff.badge}</span>
                <span>${escapeHtml(hero.nameZh)}</span>
                <span style="font-size:0.68rem; color:${rar.color}; font-weight:600;">[${rar.nameZh}]</span>
              </div>
              <div class="slot-hero-en">${escapeHtml(hero.nameEn)} · ${escapeHtml(hero.role || '英雄')}</div>
            </div>
            ${lockedForMe ? '' : `<button class="slot-clear-btn" type="button" data-action="clear-slot" data-player="${pIdx}" data-slot="${sIdx}" title="移除此英雄" aria-label="移除 ${escapeHtml(hero.nameZh)}">✕</button>`}
          </div>
          <div class="slot-tags">
            ${hero.affinity === 'unknown' ? `
              <select class="slot-aff-select" data-action="set-affinity" data-hero-id="${hero.id}" aria-label="設定 ${escapeHtml(hero.nameZh)} 屬性">
                <option value="unknown" selected>選擇屬性…</option>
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
            ${claimedByMe
              ? `<button class="btn btn-xs btn-claimed-me" type="button" data-action="release-seat" data-player="${pIdx}" title="目前已鎖定為你的座位，點此釋放">✅ 本人已鎖定（釋放）</button>`
              : (lockedForMe
                  ? `<span class="seat-locked-pill" title="已由其他玩家認領，僅限本人編輯與選角">🔒 隊友已認領</span>`
                  : (myClaimedIdx !== -1
                      ? `<span style="font-size:0.72rem; color:var(--text-muted);">（你已認領玩家 ${state.players[myClaimedIdx].seat}）</span>`
                      : `<button class="btn btn-xs" type="button" data-action="claim-seat" data-player="${pIdx}" title="認領並鎖定此座位，避免其他人誤改你的選角">🪑 認領此座位</button>`))}
            ${(Array.isArray(player.ownedIds) && player.ownedIds.length > 0)
              ? `<span class="tag owned-tag" title="已綁定專屬角色池">📦 專屬池 ${player.ownedIds.length} 位</span>`
              : ''}
          </div>
          <div class="player-inputs">
            <input class="input player-nick-input" data-player="${pIdx}" type="text" value="${escapeHtml(player.nickname)}" placeholder="DC / 遊戲暱稱" ${lockedForMe ? 'disabled' : ''} />
            ${player.playerCode
              ? `<span class="tag owned-tag" title="已由 Discord 自動綁定身分與 Supabase 資料庫">🔗 已綁定 DC 身分</span>`
              : ''}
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
              <button class="btn btn-xs" type="button" data-action="lock-current-slots" data-player="${pIdx}" title="將目前出戰的 2 格英雄標記為本輪已鎖定" ${lockedForMe ? 'disabled' : ''}>📌 鎖定目前出戰</button>
              <button class="btn btn-xs" type="button" data-action="open-locked-modal" data-player="${pIdx}" ${lockedForMe ? 'disabled' : ''}>🔒 編輯鎖定池</button>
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
      title: `🏷️ 尚有 ${unknownAffHeroes.length} 位英雄未標註屬性`,
      desc: `${unknownAffHeroes.join('、')} 來自全圖鑑對照表，請直接在左側英雄槽位下拉選單標註其屬性，以確保覆蓋率計算準確。`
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
      title: '⚠️ 屬性覆蓋尚未配置',
      desc: 'BOSS 護盾會隨機切換為力量 / 魔法 / 精神 / 虛空，建議 6 隻英雄盡量涵蓋四種屬性。'
    });
  } else if (missingAffs.length > 0) {
    checks.push({
      level: 'warn',
      title: `⚠️ 缺少屬性：${missingAffs.join('、')}`,
      desc: '未涵蓋該屬性時，遇到對應護盾將承受 50% 減傷、治療反傷與減益反轉懲罰，且每次開盾會額外強化護盾厚度。'
    });
  } else {
    checks.push({
      level: 'ok',
      title: '✅ 四色屬性全覆蓋',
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
      desc: '非匹配屬性英雄在 BOSS 護盾期間「受到治療會轉化為傷害」！請務必手動控制補血與持續治療技能，切勿自動掛機。'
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
      desc: '護盾期間若與非匹配屬性隊友聯合攻擊本體，隊友 A1 附帶的減益會反轉成 BOSS 增益；護盾期間請改點觸手眼睛！'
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

function getHeroAvatarHtml(hero) {
  if (!hero) return '';
  let url = hero.avatarUrl || '';
  let fallbackUrl = '';
  if (!url && typeof APP_CONFIG !== 'undefined' && APP_CONFIG.avatarBaseUrl && hero.igid) {
    url = APP_CONFIG.avatarBaseUrl.replace('{igid}', hero.igid).replace('{id}', hero.id);
    if (hero.igid.includes('_')) {
      const baseIgid = hero.igid.split('_')[0];
      fallbackUrl = APP_CONFIG.avatarBaseUrl.replace('{igid}', baseIgid).replace('{id}', hero.id);
    }
  }
  if (!url) return '';
  const onErr = fallbackUrl
    ? `if(!this.dataset.retried){this.dataset.retried='1';this.src='${escapeHtml(fallbackUrl)}';}else{this.style.display='none';}`
    : `this.style.display='none'`;
  return `<img class="hero-avatar" src="${escapeHtml(url)}" alt="${escapeHtml(hero.nameZh)}" loading="lazy" onerror="${onErr}" />`;
}

function getFactionKey(factionStr) {
  if (!factionStr) return '';
  const m = String(factionStr).match(/\(([^)]+)\)/);
  return m ? m[1].trim() : String(factionStr).trim();
}

function populateFactionFilter() {
  const map = new Map();
  getAllHeroes().forEach(h => {
    if (!h.faction) return;
    const key = getFactionKey(h.faction);
    if (!key) return;
    if (!map.has(key) || String(h.faction).includes('旗幟領主') || String(h.faction).includes('神聖秩序')) {
      map.set(key, h.faction);
    }
  });
  const entries = Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1], 'zh-Hant'));
  const optsHtml = '<option value="all">全部陣營</option>' +
    entries.map(([key, label]) => `<option value="${escapeHtml(key)}">${escapeHtml(label)}</option>`).join('');
  ['heroFactionFilter', 'rosterFactionFilter', 'lockedFactionFilter'].forEach(id => {
    const sel = document.getElementById(id);
    if (sel) sel.innerHTML = optsHtml;
  });
}

function openHeroModal(playerIdx, slotIdx) {
  state.modalTarget = { playerIdx, slotIdx };
  populateFactionFilter();
  const player = state.players[playerIdx];
  document.getElementById('heroModalTitle').textContent = `為「${player.nickname || `玩家 ${player.seat}`}」第 ${slotIdx + 1} 格選擇英雄`;
  document.getElementById('heroSearchInput').value = '';
  document.getElementById('heroRarityFilter').value = 'all';
  document.getElementById('heroAffinityFilter').value = 'all';
  const facSel = document.getElementById('heroFactionFilter');
  if (facSel) facSel.value = 'all';
  document.getElementById('heroAuraFilter').value = 'all';
  document.getElementById('customHeroName').value = '';
  const targetOwnedSet = getTargetOwnedSet(player);
  const ownedCountEl = document.getElementById('modalOwnedCount');
  if (ownedCountEl) ownedCountEl.textContent = String(targetOwnedSet.size);
  const onlyOwnedEl = document.getElementById('onlyOwnedToggle');
  if (onlyOwnedEl) {
    onlyOwnedEl.checked = targetOwnedSet.size > 0;
    state.onlyOwnedInPicker = onlyOwnedEl.checked;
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
  const facEl = document.getElementById('heroFactionFilter');
  const facFilter = facEl ? facEl.value : 'all';
  const auraFilter = document.getElementById('heroAuraFilter').value;
  const onlyOwnedEl = document.getElementById('onlyOwnedToggle');
  const onlyOwned = Boolean(onlyOwnedEl && onlyOwnedEl.checked);
  state.onlyOwnedInPicker = onlyOwned;

  const targetPlayer = state.modalTarget ? state.players[state.modalTarget.playerIdx] : null;
  const targetOwnedSet = getTargetOwnedSet(targetPlayer);

  const pickedIds = new Set();
  state.players.forEach(p => p.slots.forEach(id => { if (id) pickedIds.add(id); }));

  const filtered = getAllHeroes().filter(h => {
    if (onlyOwned && !targetOwnedSet.has(h.id)) return false;
    if (rarFilter !== 'all' && h.rarity !== rarFilter) return false;
    if (affFilter !== 'all' && h.affinity !== affFilter) return false;
    if (facFilter !== 'all' && getFactionKey(h.faction) !== facFilter) return false;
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
    const isOwned = targetOwnedSet.has(h.id);
    const targetLockedSet = state.modalTarget ? new Set(state.players[state.modalTarget.playerIdx].lockedIds || []) : new Set();
    const isLockedSelf = targetLockedSet.has(h.id);
    const warnings = h.warnings || [];
    return `
      <button type="button" class="hero-card-pick ${isPicked ? 'already-picked' : ''} ${isOwned ? 'is-owned' : ''} ${isLockedSelf ? 'is-locked-self' : ''}" data-pick-hero="${h.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="display:flex; align-items:center; gap:8px; min-width:0;">
            ${getHeroAvatarHtml(h)}
            <strong style="font-size:0.9rem;">${escapeHtml(h.nameZh)} <span style="font-size:0.68rem; color:${rar.color};">[${rar.nameZh}]</span></strong>
          </div>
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
  const rfEl = document.getElementById('rosterFactionFilter');
  const facFilter = rfEl ? rfEl.value : 'all';
  const statusFilter = document.getElementById('rosterStatusFilter').value;

  return getAllHeroes().filter(h => {
    const owned = state.ownedHeroIds.has(h.id);
    if (statusFilter === 'owned' && !owned) return false;
    if (statusFilter === 'unowned' && owned) return false;
    if (rarFilter !== 'all' && h.rarity !== rarFilter) return false;
    if (affFilter !== 'all' && h.affinity !== affFilter) return false;
    if (facFilter !== 'all' && getFactionKey(h.faction) !== facFilter) return false;
    if (q) {
      const hay = `${h.nameZh} ${h.nameEn} ${h.faction || ''} ${h.role || ''} ${(h.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function openRosterModal() {
  document.getElementById('rosterSearchInput').value = '';
  populateFactionFilter();
  document.getElementById('rosterRarityFilter').value = 'all';
  document.getElementById('rosterAffinityFilter').value = 'all';
  const rf = document.getElementById('rosterFactionFilter');
  if (rf) rf.value = 'all';
  document.getElementById('rosterStatusFilter').value = 'all';
  renderRosterEditorGrid();
  document.getElementById('rosterModal').classList.add('open');
  document.getElementById('rosterSearchInput').focus();
}


function closeRosterModal() {
  document.getElementById('rosterModal').classList.remove('open');
  saveOwnedRoster(true);
  renderAll();
}

function renderRosterEditorGrid() {
  const allTotal = getAllHeroes().length;
  document.getElementById('rosterModalCountPill').textContent = `已擁有：${state.ownedHeroIds.size} / ${allTotal}`;
  const filtered = getFilteredRosterHeroes();
  const grid = document.getElementById('rosterEditorGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:var(--text-muted);">找不到符合篩選條件的英雄。</div>`;
    return;
  }

  grid.innerHTML = filtered.slice(0, 180).map(h => {
    const aff = AFFINITY_META[h.affinity] || AFFINITY_META.void;
    const rar = RARITY_META[h.rarity] || RARITY_META.legendary;
    const isOwned = state.ownedHeroIds.has(h.id);
    return `
      <button type="button" class="roster-card ${isOwned ? 'is-owned' : ''}" data-toggle-owned="${h.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="display:flex; align-items:center; gap:8px; min-width:0;">
            ${getHeroAvatarHtml(h)}
            <div style="min-width:0;">
              <strong style="font-size:0.88rem; display:block;">${isOwned ? '✅ ' : ''}${escapeHtml(h.nameZh)} <span style="font-size:0.68rem; color:${rar.color};">[${rar.nameZh}]</span></strong>
              <div style="font-size:0.74rem; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(h.nameEn)}${h.faction ? ` · ${escapeHtml(h.faction)}` : ''}</div>
            </div>
          </div>
          <span class="aff-badge aff-${h.affinity}">${aff.nameZh}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:4px;">
          <span class="tag ${isOwned ? 'owned-tag' : ''}">${isOwned ? '已擁有' : '點擊加入'}</span>
          ${h.aura ? `<span class="tag ${h.aura.scope !== 'all_battles' ? 'aura-invalid' : ''}">${h.aura.labelZh}</span>` : ''}
        </div>
      </button>
    `;
  }).join('');
}

function openLockedModal(playerIdx) {
  state.lockedModalPlayerIdx = playerIdx;
  populateFactionFilter();
  const player = state.players[playerIdx];
  document.getElementById('lockedModalTitle').textContent = `🔒 管理「${player.nickname || `玩家 ${player.seat}`}」第 ${getRotationInfo().cycleIndex} 輪已鎖定角色`;
  document.getElementById('lockedSearchInput').value = '';
  document.getElementById('lockedRarityFilter').value = 'all';
  document.getElementById('lockedAffinityFilter').value = 'all';
  const lf = document.getElementById('lockedFactionFilter');
  if (lf) lf.value = 'all';
  document.getElementById('lockedStatusFilter').value = 'all';
  document.getElementById('lockShareBox').style.display = 'none';
  document.getElementById('lockShareInput').value = '';
  const onlyOwnedEl = document.getElementById('lockedOnlyOwnedToggle');
  if (onlyOwnedEl) onlyOwnedEl.checked = false;
  renderLockedEditorGrid();
  document.getElementById('lockedModal').classList.add('open');
  document.getElementById('lockedSearchInput').focus();
}

function closeLockedModal() {
  document.getElementById('lockedModal').classList.remove('open');
  state.lockedModalPlayerIdx = null;
  renderAll();
}

function renderLockedEditorGrid() {
  if (state.lockedModalPlayerIdx === null) return;
  const player = state.players[state.lockedModalPlayerIdx];
  const lockedSet = new Set(player.lockedIds || []);
  document.getElementById('lockedModalCountPill').textContent = `已鎖定：${lockedSet.size} 位`;

  const q = document.getElementById('lockedSearchInput').value.trim().toLowerCase();
  const rarFilter = document.getElementById('lockedRarityFilter').value;
  const affFilter = document.getElementById('lockedAffinityFilter').value;
  const lfEl = document.getElementById('lockedFactionFilter');
  const facFilter = lfEl ? lfEl.value : 'all';
  const statusFilter = document.getElementById('lockedStatusFilter').value;
  const onlyOwned = Boolean(document.getElementById('lockedOnlyOwnedToggle')?.checked);

  const filtered = getAllHeroes().filter(h => {
    const isLocked = lockedSet.has(h.id);
    if (statusFilter === 'locked' && !isLocked) return false;
    if (statusFilter === 'unlocked' && isLocked) return false;
    const targetOwned = getTargetOwnedSet(player);
    if (onlyOwned && !targetOwned.has(h.id)) return false;
    if (rarFilter !== 'all' && h.rarity !== rarFilter) return false;
    if (affFilter !== 'all' && h.affinity !== affFilter) return false;
    if (facFilter !== 'all' && getFactionKey(h.faction) !== facFilter) return false;
    if (q) {
      const hay = `${h.nameZh} ${h.nameEn} ${h.faction || ''} ${h.role || ''} ${(h.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const grid = document.getElementById('lockedEditorGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:var(--text-muted);">找不到符合條件的英雄。</div>`;
    return;
  }

  grid.innerHTML = filtered.slice(0, 180).map(h => {
    const aff = AFFINITY_META[h.affinity] || AFFINITY_META.void;
    const rar = RARITY_META[h.rarity] || RARITY_META.legendary;
    const isLocked = lockedSet.has(h.id);
    return `
      <button type="button" class="roster-card ${isLocked ? 'is-locked' : ''}" data-toggle-locked="${h.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="display:flex; align-items:center; gap:8px; min-width:0;">
            ${getHeroAvatarHtml(h)}
            <div style="min-width:0;">
              <strong style="font-size:0.88rem; display:block;">${isLocked ? '🔒 ' : ''}${escapeHtml(h.nameZh)} <span style="font-size:0.68rem; color:${rar.color};">[${rar.nameZh}]</span></strong>
              <div style="font-size:0.74rem; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(h.nameEn)}${h.faction ? ` · ${escapeHtml(h.faction)}` : ''}</div>
            </div>
          </div>
          <span class="aff-badge aff-${h.affinity}">${aff.nameZh}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:4px;">
          <span class="tag ${isLocked ? 'lock-tag' : ''}">${isLocked ? '本輪已鎖定' : '點擊標記已用'}</span>
          ${h.aura ? `<span class="tag ${h.aura.scope !== 'all_battles' ? 'aura-invalid' : ''}">${h.aura.labelZh}</span>` : ''}
        </div>
      </button>
    `;
  }).join('');
}

const RECOMMEND_PRESETS = [
  '🟣 補虛空親和',
  '🔴 補力量親和',
  '🔵 補魔法親和',
  '🟢 補精神親和',
  '✨ 需要復活角',
  '🛡️ 護盾 / 減傷保護',
  '🧹 驅散 / 免疫 (Block Debuffs)',
  '⚔️ 破防 / 降攻',
  '⚡ 拉條 / 加速輔助',
  '🔥 HP 灼燒 / 毒傷',
  '🎯 多段攻擊破盾手',
  '💨 建議改帶速度靈氣',
  '🛡️ 建議改帶防禦靈氣',
  '🎯 建議改帶命中靈氣'
];

function openRecommendModal(playerIdx) {
  state.recommendPlayerIdx = playerIdx;
  const player = state.players[playerIdx];
  document.getElementById('recommendModalTitle').textContent = `💬 推薦給「${player.nickname || `玩家 ${player.seat}`}」的角色或技能標籤`;
  document.getElementById('recommendHeroSearch').value = '';
  renderRecommendPresets();
  renderRecommendHeroResults();
  document.getElementById('recommendModal').classList.add('open');
  document.getElementById('recommendHeroSearch').focus();
}

function closeRecommendModal() {
  document.getElementById('recommendModal').classList.remove('open');
  state.recommendPlayerIdx = null;
}

function addRecommendationToTarget(label) {
  if (state.recommendPlayerIdx === null) return;
  const player = state.players[state.recommendPlayerIdx];
  if (!Array.isArray(player.recommendations)) player.recommendations = [];
  if (!player.recommendations.includes(label)) {
    player.recommendations.push(label);
  }
  renderPlayers();
  scheduleRoomSync(true);
  showToast(`💬 已推薦「${label}」給 ${player.nickname || `玩家 ${player.seat}`}`);
}

function renderRecommendPresets() {
  const wrap = document.getElementById('recommendPresetsWrap');
  wrap.innerHTML = RECOMMEND_PRESETS.map(tag => `
    <button type="button" class="rec-preset-btn" data-rec-preset="${escapeHtml(tag)}">＋ ${escapeHtml(tag)}</button>
  `).join('');
}

function renderRecommendHeroResults() {
  if (state.recommendPlayerIdx === null) return;
  const player = state.players[state.recommendPlayerIdx];
  const lockedSet = new Set(player.lockedIds || []);
  const q = document.getElementById('recommendHeroSearch').value.trim().toLowerCase();

  const list = getAllHeroes().filter(h => {
    if (!q) return ['duchess', 'lady_mikage', 'arbiter', 'mithrala', 'gnut', 'ninja', 'thor', 'krateion', 'brogni', 'geomancer', 'demytha', 'cardiel'].includes(h.id);
    const hay = `${h.nameZh} ${h.nameEn} ${h.faction || ''} ${h.role || ''} ${(h.tags || []).join(' ')}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 24);

  const container = document.getElementById('recommendHeroResults');
  if (list.length === 0) {
    container.innerHTML = '<div style="grid-column:1/-1; color:var(--text-muted); font-size:0.8rem; padding:12px 0;">找不到符合的英雄</div>';
    return;
  }

  container.innerHTML = list.map(h => {
    const isLocked = lockedSet.has(h.id);
    const aff = AFFINITY_META[h.affinity] || AFFINITY_META.void;
    return `
      <button type="button" class="sim-slot-btn" data-rec-hero="${h.id}" style="${isLocked ? 'opacity:0.55;' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <strong style="font-size:0.8rem;">${escapeHtml(h.nameZh)}</strong>
          <span class="aff-badge aff-${h.affinity}" style="padding:1px 5px; font-size:0.65rem;">${aff.badge}</span>
        </div>
        <div style="font-size:0.7rem; color:${isLocked ? '#fbbf24' : 'var(--text-secondary)'}; margin-top:2px;">
          ${isLocked ? '🔒 對方本輪已鎖定' : escapeHtml(h.nameEn)}
        </div>
      </button>
    `;
  }).join('');
}

function copyDiscordInvite() {
  const diff = ABYSS_DIFFICULTIES[state.difficulty] || ABYSS_DIFFICULTIES.brutal;
  const filledSeats = state.players.filter(p => p.slots[0] || p.slots[1] || (p.nickname && p.nickname !== '房主玩家')).length;
  const seatedCount = Math.max(1, filledSeats);
  const missingCount = Math.max(0, 3 - seatedCount);
  const timeText = state.plannedTime.trim() || '人齊即開';

  const rosterLines = state.players.map(p => {
    const h1 = getHeroById(p.slots[0])?.nameZh || '待定';
    const h2 = getHeroById(p.slots[1])?.nameZh || '待定';
    const aura = resolvePlayerAura(p);
    const auraStr = aura.type ? `｜靈氣: ${AURA_TYPE_META[aura.type]?.shortZh || aura.type}` : '';
    return `• P${p.seat} (${p.nickname || '空位'}): ${h1} + ${h2}${auraStr}`;
  }).join('\n');

  const url = `${window.location.origin}${window.location.pathname}?room=${state.roomCode}`;
  const msg = [
    `👁️ **【深淵吞噬者】揪團協調（房間碼：${state.roomCode}）**`,
    `📌 難度：**${diff.nameZh}**｜缺額：**${missingCount > 0 ? `缺 ${missingCount} 人` : '已滿 3 人'}**｜時間：${timeText}`,
    `🎯 建議門檻：SPD ${diff.recSpd} / ACC ${diff.recAcc} / RES ${diff.recRes}`,
    rosterLines,
    `🔗 協調連結：${url}`
  ].join('\n');

  copyText(msg, '✅ 已複製 Discord 揪團文案到剪貼簿！');
}

function resetTeam() {
  state.players.forEach(p => {
    p.slots = [null, null];
    p.auraOverride = 'auto';
  });
  renderAll();
  showToast('已清空 6 格出戰陣容');
}

let syncTimer = null;

function serializeRoomState() {
  return {
    difficulty: state.difficulty,
    plannedTime: state.plannedTime,
    players: state.players.map(p => ({
      seat: p.seat,
      nickname: p.nickname || '',
      playerCode: p.playerCode || '',
      slots: [p.slots[0] || null, p.slots[1] || null],
      claimedBy: p.claimedBy || '',
      ownedIds: Array.isArray(p.ownedIds) ? p.ownedIds : [],
      auraOverride: p.auraOverride || 'auto',
      lockedIds: Array.isArray(p.lockedIds) ? p.lockedIds : [],
      recommendations: Array.isArray(p.recommendations) ? p.recommendations : []
    }))
  };
}

function applyRemoteRoomState(remote) {
  if (!remote || typeof remote !== 'object') return;
  if (remote.difficulty && ABYSS_DIFFICULTIES[remote.difficulty]) {
    state.difficulty = remote.difficulty;
  }
  if (typeof remote.plannedTime === 'string') {
    state.plannedTime = remote.plannedTime;
  }
  if (Array.isArray(remote.players)) {
    remote.players.forEach((rp, idx) => {
      if (!state.players[idx] || !rp) return;
      state.players[idx].nickname = rp.nickname || '';
      state.players[idx].playerCode = rp.playerCode || '';
      state.players[idx].slots = Array.isArray(rp.slots) ? [rp.slots[0] || null, rp.slots[1] || null] : [null, null];
      state.players[idx].claimedBy = rp.claimedBy || '';
      state.players[idx].ownedIds = Array.isArray(rp.ownedIds) ? rp.ownedIds : [];
      state.players[idx].auraOverride = rp.auraOverride || 'auto';
      state.players[idx].lockedIds = Array.isArray(rp.lockedIds) ? rp.lockedIds : [];
      state.players[idx].recommendations = Array.isArray(rp.recommendations) ? rp.recommendations : [];
    });
  }
  let autoSyncIdx = -1;
  if (state.myPlayerCode) {
    const mIdx = state.players.findIndex(p => p.playerCode && p.playerCode.trim().toUpperCase() === state.myPlayerCode.trim().toUpperCase());
    if (mIdx !== -1) {
      if (state.players[mIdx].claimedBy !== SupabaseSync.clientId) {
        state.players[mIdx].claimedBy = SupabaseSync.clientId;
        setTimeout(() => scheduleRoomSync(true), 80);
      }
      if (!state.players[mIdx].ownedIds || state.players[mIdx].ownedIds.length === 0) {
        autoSyncIdx = mIdx;
      }
    }
  }
  renderAll(true);
  if (autoSyncIdx !== -1) {
    syncPlayerFromCode(autoSyncIdx);
  }
}

function scheduleRoomSync(immediate = false) {
  if (SupabaseSync._isApplyingRemote) return;
  if (syncTimer) clearTimeout(syncTimer);
  if (immediate) {
    SupabaseSync.pushRoomState(serializeRoomState());
    return;
  }
  syncTimer = setTimeout(() => {
    SupabaseSync.pushRoomState(serializeRoomState());
  }, 150);
}

function updateSyncStatusPill(mode, roomCode) {
  const pill = document.getElementById('syncStatusPill');
  if (!pill) return;
  if (mode === 'supabase') {
    pill.classList.remove('live-local');
    pill.classList.add('live-online');
    pill.textContent = `🟢 Supabase 即時同步中（${roomCode || state.roomCode}）`;
  } else {
    pill.classList.remove('live-online');
    pill.classList.add('live-local');
    pill.textContent = `🟡 本機離線同步`;
  }
}

function switchToRoom(rawCode, pushInitial = true) {
  const code = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || SupabaseSync.generateRoomCode();
  state.roomCode = code;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('room', code);
    window.history.replaceState({}, '', url.toString());
  } catch (e) {}
  SupabaseSync.subscribeRoom(code, applyRemoteRoomState, pushInitial ? serializeRoomState : null);
  renderAll(true);
}

async function syncPlayerFromCode(pIdx) {
  const player = state.players[pIdx];
  const code = (player.playerCode || '').trim();
  if (!code) {
    showToast('請先輸入 Discord Bot 核發的專屬代號');
    return;
  }
  const { cycleIndex } = getRotationInfo();
  const res = await SupabaseSync.fetchPlayerProfile(code);

  if (res.ok) {
    if (res.data) {
      const d = res.data;
      if (d.nickname && !player.nickname) player.nickname = String(d.nickname);
      const cycleLocks = (d.locked_by_cycle && d.locked_by_cycle[String(cycleIndex)]) || [];
      if (Array.isArray(cycleLocks)) {
        player.lockedIds = cycleLocks.filter(id => Boolean(getHeroById(id)));
        savePlayerLockedPool(player);
      }
      if (Array.isArray(d.owned_ids) && d.owned_ids.length > 0) {
        player.ownedIds = Array.from(new Set(d.owned_ids.filter(id => Boolean(getHeroById(id)))));
        if (!player.claimedBy || player.claimedBy === SupabaseSync.clientId) {
          player.ownedIds.forEach(id => state.ownedHeroIds.add(id));
          saveOwnedRoster();
        }
      }
      renderAll();
      showToast(`🟢 已從 Supabase 同步「${code}」第 ${cycleIndex} 輪資料（鎖定 ${player.lockedIds.length} 位）`);
    } else {
      await SupabaseSync.upsertPlayerProfile({
        playerCode: code,
        nickname: player.nickname,
        ownedIds: Array.from(state.ownedHeroIds),
        cycleIndex,
        lockedIds: player.lockedIds || []
      });
      showToast(`🟢 已在 Supabase 為「${code}」建立本輪檔案`);
    }
  } else {
    loadPlayerLockedPool(player);
    renderPlayers();
    renderCheckup();
    showToast('🟡 Supabase 未連線，已自動降級讀取本機離線紀錄');
  }
}

function readLocalPickStats() {
  try {
    const raw = localStorage.getItem(STORAGE_PICK_STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {}
  return { byCycle: {} };
}

function recordLocalPickStats(cycleIndex, heroIds) {
  const stats = readLocalPickStats();
  if (!stats.byCycle) stats.byCycle = {};
  const cKey = String(cycleIndex);
  if (!stats.byCycle[cKey]) stats.byCycle[cKey] = {};
  heroIds.forEach(id => {
    stats.byCycle[cKey][id] = (stats.byCycle[cKey][id] || 0) + 1;
  });
  try {
    localStorage.setItem(STORAGE_PICK_STATS_KEY, JSON.stringify(stats));
  } catch (e) {}
}

async function commitTeamLineup() {
  const allHeroIds = [];
  state.players.forEach(p => p.slots.forEach(id => { if (id) allHeroIds.push(id); }));
  if (allHeroIds.length === 0) {
    showToast('請先為隊伍選擇至少 1 位出戰英雄');
    return;
  }

  const dupIds = getDuplicateHeroIds();
  if (dupIds.size > 0) {
    showToast('🚨 陣容內有重複英雄，請先排除重複後再確認鎖定');
    return;
  }

  const lockConflicts = [];
  state.players.forEach(p => {
    const lockedSet = new Set(p.lockedIds || []);
    p.slots.forEach(id => {
      if (id && lockedSet.has(id)) lockConflicts.push(getHeroById(id)?.nameZh || id);
    });
  });
  if (lockConflicts.length > 0) {
    showToast(`🔒 「${lockConflicts.join('、')}」本輪已鎖定，無法重複出戰`);
    return;
  }

  const { cycleIndex } = getRotationInfo();
  const logRows = [];

  for (const p of state.players) {
    const picked = p.slots.filter(Boolean);
    if (picked.length === 0) continue;
    const set = new Set(p.lockedIds || []);
    picked.forEach(id => {
      set.add(id);
      logRows.push({
        cycle_index: cycleIndex,
        room_code: state.roomCode,
        difficulty: state.difficulty,
        hero_id: id,
        player_code: p.playerCode || ''
      });
    });
    p.lockedIds = Array.from(set);
    savePlayerLockedPool(p);
    if ((p.playerCode || '').trim()) {
      SupabaseSync.upsertPlayerProfile({
        playerCode: p.playerCode.trim(),
        nickname: p.nickname,
        cycleIndex,
        lockedIds: p.lockedIds
      });
    }
  }

  recordLocalPickStats(cycleIndex, allHeroIds);
  const cloudRes = await SupabaseSync.logCommittedPicks(logRows);
  renderAll();

  if (cloudRes.ok) {
    showToast(`✅ 已鎖定全隊出戰陣容並寫入 Supabase 雲端紀錄（第 ${cycleIndex} 輪）！`);
  } else {
    showToast(`✅ 已於本機鎖定全隊 ${allHeroIds.length} 位英雄並計入排行（離線模式）`);
  }
}

function switchMainTab(tabName) {
  const plannerEl = document.getElementById('plannerSection');
  const lbEl = document.getElementById('leaderboardSection');
  document.querySelectorAll('.main-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mainTab === tabName);
  });
  if (tabName === 'leaderboard') {
    plannerEl.style.display = 'none';
    lbEl.style.display = 'block';
    renderLeaderboard();
  } else {
    plannerEl.style.display = '';
    lbEl.style.display = 'none';
  }
}

function readLocalLockedStats() {
  const counts = {};
  const seen = new Set();
  state.players.forEach((p, idx) => {
    const key = (p.playerCode || '').trim() || `seat_${idx}`;
    if (seen.has(key)) return;
    seen.add(key);
    (p.lockedIds || []).forEach(hid => {
      if (hid) counts[hid] = (counts[hid] || 0) + 1;
    });
  });
  return counts;
}

async function renderLeaderboard() {
  const { cycleIndex } = getRotationInfo();
  const cycleSel = document.getElementById('lbCycleSelect');
  if (cycleSel && cycleSel.options[0]) {
    cycleSel.options[0].textContent = `本輪（第 ${cycleIndex} 輪）`;
  }
  const lbMode = document.getElementById('lbModeSelect')?.value || 'locked';
  const cycleMode = cycleSel ? cycleSel.value : 'current';
  const cycleParam = cycleMode === 'current' ? String(cycleIndex) : 'all';
  const affFilter = document.getElementById('lbAffinityFilter')?.value || 'all';

  let countsMap = {};
  let fromCloud = false;

  if (lbMode === 'locked') {
    const apiRes = await SupabaseSync.fetchLockedPoolStats(cycleParam);
    if (apiRes.ok && apiRes.counts) {
      fromCloud = true;
      countsMap = apiRes.counts;
    } else {
      countsMap = readLocalLockedStats();
    }
  } else {
    const apiRes = await SupabaseSync.fetchPopularStats(cycleParam);
    if (apiRes.ok && apiRes.counts) {
      fromCloud = true;
      countsMap = apiRes.counts;
    } else {
      const localStats = readLocalPickStats();
      const byCycle = localStats.byCycle || {};
      if (cycleMode === 'current') {
        countsMap = { ...(byCycle[String(cycleIndex)] || {}) };
      } else {
        Object.values(byCycle).forEach(cMap => {
          Object.entries(cMap || {}).forEach(([hid, cnt]) => {
            countsMap[hid] = (countsMap[hid] || 0) + Number(cnt || 0);
          });
        });
      }
    }
  }

  const sourcePill = document.getElementById('lbSourcePill');
  if (sourcePill) {
    sourcePill.className = `pill ${fromCloud ? 'live-online' : 'live-local'}`;
    sourcePill.textContent = fromCloud ? '🟢 來源：Supabase 雲端公會統計' : '🟡 來源：本機累積統計（離線備援）';
  }

  let entries = Object.entries(countsMap)
    .map(([heroId, count]) => ({ hero: getHeroById(heroId), heroId, count }))
    .filter(x => x.hero && x.count > 0);

  if (affFilter !== 'all') {
    entries = entries.filter(x => x.hero.affinity === affFilter);
  }
  entries.sort((a, b) => b.count - a.count);

  const totalPicks = entries.reduce((acc, x) => acc + x.count, 0);
  const maxCount = entries.length > 0 ? entries[0].count : 1;

  document.getElementById('lbKpis').innerHTML = `
    <div class="lb-kpi-card">
      <div class="stat-label">累積出戰人次</div>
      <div class="stat-val">${totalPicks} 次</div>
    </div>
    <div class="lb-kpi-card">
      <div class="stat-label">上榜英雄數</div>
      <div class="stat-val">${entries.length} 位</div>
    </div>
    <div class="lb-kpi-card">
      <div class="stat-label">本統計熱門冠軍</div>
      <div class="stat-val" style="font-size:0.94rem; color:#fde68a;">${entries.length > 0 ? escapeHtml(entries[0].hero.nameZh) : '尚無紀錄'}</div>
    </div>
  `;

  const listEl = document.getElementById('lbList');
  if (entries.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center; padding:36px 16px; color:var(--text-secondary); border:1px dashed var(--border-subtle); border-radius:var(--radius-sm);">
        目前尚未累積選角紀錄。<br />
        請回到「⚔️ 組隊協調與戰前體檢」排好陣容後，點擊 <strong>「✅ 確認開打並鎖定全隊」</strong>，即可開始累積 28 天熱門選角排行榜！
      </div>
    `;
    return;
  }

  listEl.innerHTML = entries.slice(0, 50).map((item, idx) => {
    const rank = idx + 1;
    const rankCls = rank === 1 ? 'top1' : (rank === 2 ? 'top2' : (rank === 3 ? 'top3' : ''));
    const h = item.hero;
    const aff = AFFINITY_META[h.affinity] || AFFINITY_META.void;
    const rar = RARITY_META[h.rarity] || RARITY_META.legendary;
    const pct = totalPicks > 0 ? ((item.count / totalPicks) * 100).toFixed(1) : '0.0';
    const barW = Math.max(6, Math.round((item.count / maxCount) * 100));

    return `
      <div class="lb-row">
        <div class="lb-rank ${rankCls}">#${rank}</div>
        <div style="display:flex; align-items:center; gap:10px;">
          ${getHeroAvatarHtml(h)}
          <div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="aff-badge aff-${h.affinity}" style="padding:1px 6px; font-size:0.68rem;">${aff.badge}</span>
            <strong style="font-size:0.92rem;">${escapeHtml(h.nameZh)}</strong>
            <span style="font-size:0.7rem; color:${rar.color};">[${rar.nameZh}]</span>
          </div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">
            ${escapeHtml(h.nameEn)}${h.aura ? ` · ${escapeHtml(h.aura.labelZh)}` : ''}
          </div>
          </div>
        </div>
        <div class="lb-bar-wrap" title="佔比 ${pct}%">
          <div class="lb-bar-fill" style="width:${barW}%;"></div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:800; font-size:0.92rem;">${item.count} 次</div>
          <div style="font-size:0.72rem; color:var(--text-secondary);">${pct}%</div>
        </div>
      </div>
    `;
  }).join('');
}

function openSupabaseModal() {
  const cfg = SupabaseSync.getEffectiveConfig() || APP_CONFIG.supabase;
  document.getElementById('sbUrlInput').value = cfg.url || '';
  document.getElementById('sbAnonKeyInput').value = cfg.anonKey || '';
  document.getElementById('supabaseModal').classList.add('open');
}

function closeSupabaseModal() {
  document.getElementById('supabaseModal').classList.remove('open');
}

function renderAll(skipSync = false) {
  const joinInput = document.getElementById('joinRoomInput');
  if (joinInput && document.activeElement !== joinInput) {
    joinInput.value = state.roomCode;
  }
  const diffSel = document.getElementById('difficultySelect');
  if (diffSel) diffSel.value = state.difficulty;
  const timeIn = document.getElementById('plannedTimeInput');
  if (timeIn && document.activeElement !== timeIn) timeIn.value = state.plannedTime;

  document.getElementById('roomCodePill').textContent = `房間碼：${state.roomCode}`;
  document.getElementById('heroCountPill').textContent = `圖鑑：${getAllHeroes().length} 位`;
  document.getElementById('ownedCountPill').textContent = `我的角色池：${state.ownedHeroIds.size} 位`;
  renderPlayers();
  renderCheckup();
  renderDifficultyPanel();
  renderEyeSkills();
  if (!skipSync) scheduleRoomSync(true);
}

function initApp() {
  loadSavedCustomHeroes();
  loadSavedOwnedRoster();
  loadAllPlayersLockedPools();
  updateCycleBanner();
  setInterval(updateCycleBanner, 1000);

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
  const params = new URLSearchParams(window.location.search);
  const meParam = params.get('me') || params.get('code');
  if (meParam) {
    state.myPlayerCode = meParam.trim();
    try { localStorage.setItem(STORAGE_MY_CODE_KEY, state.myPlayerCode); } catch (e) {}
  } else {
    try {
      const savedCode = localStorage.getItem(STORAGE_MY_CODE_KEY);
      if (savedCode) state.myPlayerCode = savedCode.trim();
    } catch (e) {}
  }
  const roomParam = params.get('room');
  const initialRoom = roomParam ? roomParam.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) : SupabaseSync.generateRoomCode();
  state.roomCode = initialRoom;
  if (!roomParam) {
    state.players[0].claimedBy = SupabaseSync.clientId;
    if (state.myPlayerCode) state.players[0].playerCode = state.myPlayerCode;
  }

  document.getElementById('difficultySelect').addEventListener('change', e => {
    state.difficulty = e.target.value;
    renderDifficultyPanel();
    scheduleRoomSync(true);
  });

  document.getElementById('plannedTimeInput').addEventListener('input', e => {
    state.plannedTime = e.target.value;
    scheduleRoomSync(false);
  });

  document.getElementById('newRoomBtn')?.addEventListener('click', () => {
    const newCode = SupabaseSync.generateRoomCode();
    state.players.forEach((p, idx) => {
      p.claimedBy = idx === 0 ? SupabaseSync.clientId : '';
      p.slots = [null, null];
      p.recommendations = [];
      if (idx > 0) {
        p.nickname = '';
        p.playerCode = '';
        p.ownedIds = [];
        p.lockedIds = [];
      }
    });
    switchToRoom(newCode, true);
    showToast(`🎲 已建立新房間：${newCode}（已自動鎖定你為 P1 房主）`);
  });

  const autoJoinBtn = document.getElementById('autoJoinSeatBtn');
  if (autoJoinBtn) autoJoinBtn.addEventListener('click', autoJoinNextSeat);

  document.getElementById('joinRoomBtn').addEventListener('click', () => {
    const raw = document.getElementById('joinRoomInput').value;
    if (!raw.trim()) {
      showToast('請輸入要加入的房間代碼');
      return;
    }
    switchToRoom(raw, true);
    showToast(`🚪 已切換至房間：${state.roomCode}`);
  });

  document.getElementById('joinRoomInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('joinRoomBtn').click();
    }
  });

  document.getElementById('copyRoomUrlBtn')?.addEventListener('click', () => {
    const url = `${window.location.origin}${window.location.pathname}?room=${state.roomCode}`;
    copyText(url, `🔗 已複製房間網址（?room=${state.roomCode}）！`);
  });

  document.getElementById('copyDiscordBtn')?.addEventListener('click', copyDiscordInvite);
  document.getElementById('resetTeamBtn').addEventListener('click', resetTeam);

  // 匯入 Modal 事件
  document.getElementById('openImportBtn')?.addEventListener('click', () => {
    document.getElementById('importModal').classList.add('open');
  });
  document.getElementById('closeImportBtn').addEventListener('click', () => {
    document.getElementById('importModal').classList.remove('open');
  });
  document.getElementById('importModal').addEventListener('click', e => {
    if (e.target.id === 'importModal') document.getElementById('importModal').classList.remove('open');
  });
  document.getElementById('importFileInput').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById('importTextArea').value = reader.result || '';
    };
    reader.readAsText(file, 'utf-8');
  });
  document.getElementById('runImportBtn').addEventListener('click', () => {
    const mode = document.getElementById('importModeSelect').value;
    importOwnedRosterFromText(document.getElementById('importTextArea').value, mode);
  });
  document.getElementById('exportRosterBtn').addEventListener('click', exportOwnedRosterJson);
  document.getElementById('clearImportedBtn').addEventListener('click', () => {
    state.ownedHeroIds.clear();
    saveOwnedRoster();
    renderAll();
    showToast('已清空「我的角色池」');
  });

  // 圖鑑編輯我的角色池 Modal 事件
  document.getElementById('openRosterBtn').addEventListener('click', openRosterModal);
  document.getElementById('closeRosterBtn').addEventListener('click', closeRosterModal);
  document.getElementById('rosterModal').addEventListener('click', e => {
    if (e.target.id === 'rosterModal') closeRosterModal();
  });
  document.getElementById('rosterSearchInput').addEventListener('input', renderRosterEditorGrid);
  document.getElementById('rosterRarityFilter').addEventListener('change', renderRosterEditorGrid);
  document.getElementById('rosterAffinityFilter').addEventListener('change', renderRosterEditorGrid);
  const rfBind = document.getElementById('rosterFactionFilter');
  if (rfBind) rfBind.addEventListener('change', renderRosterEditorGrid);
  document.getElementById('rosterStatusFilter').addEventListener('change', renderRosterEditorGrid);
  document.getElementById('rosterEditorGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-toggle-owned]');
    if (!card) return;
    const id = card.dataset.toggleOwned;
    if (state.ownedHeroIds.has(id)) {
      state.ownedHeroIds.delete(id);
    } else {
      state.ownedHeroIds.add(id);
    }
    saveOwnedRoster();
    renderRosterEditorGrid();
    document.getElementById('ownedCountPill').textContent = `我的角色池：${state.ownedHeroIds.size} 位`;
  });
  document.getElementById('rosterSelectFilteredBtn').addEventListener('click', () => {
    const filtered = getFilteredRosterHeroes();
    filtered.forEach(h => state.ownedHeroIds.add(h.id));
    saveOwnedRoster();
    renderRosterEditorGrid();
    document.getElementById('ownedCountPill').textContent = `我的角色池：${state.ownedHeroIds.size} 位`;
    showToast(`✅ 已將目前篩選的 ${filtered.length} 位英雄加入我的角色池`);
  });
  document.getElementById('rosterDeselectFilteredBtn').addEventListener('click', () => {
    const filtered = getFilteredRosterHeroes();
    filtered.forEach(h => state.ownedHeroIds.delete(h.id));
    saveOwnedRoster();
    renderRosterEditorGrid();
    document.getElementById('ownedCountPill').textContent = `我的角色池：${state.ownedHeroIds.size} 位`;
    showToast(`⬜ 已從我的角色池移除 ${filtered.length} 位英雄`);
  });
  document.getElementById('rosterExportBtn').addEventListener('click', exportOwnedRosterJson);

  // 選角器內的「只顯示我的角色池」與跳轉編輯按鈕
  document.getElementById('onlyOwnedToggle').addEventListener('change', renderHeroPickerGrid);
  document.getElementById('jumpToRosterBtn').addEventListener('click', () => {
    closeHeroModal();
    openRosterModal();
  });

  // 玩家卡片區事件
  const playersStack = document.getElementById('playersStack');
  playersStack.addEventListener('click', e => {
    const claimBtn = e.target.closest('[data-action="claim-seat"]');
    if (claimBtn) {
      e.stopPropagation();
      const pIdx = Number(claimBtn.dataset.player);
      const existingIdx = getMyClaimedSeatIdx();
      if (existingIdx !== -1 && existingIdx !== pIdx) {
        showToast(`⚠️ 你已經認領「玩家 ${state.players[existingIdx].seat}」，請先釋放原座位再更換`);
        return;
      }
      state.players[pIdx].claimedBy = SupabaseSync.clientId;
      if (state.myPlayerCode && !state.players[pIdx].playerCode) {
        state.players[pIdx].playerCode = state.myPlayerCode;
      }
      renderAll();
      if (state.players[pIdx].playerCode) {
        syncPlayerFromCode(pIdx);
      }
      showToast(`✅ 已認領並鎖定「玩家 ${state.players[pIdx].seat}」座位，現在只有你能編輯此格！`);
      return;
    }

    const releaseBtn = e.target.closest('[data-action="release-seat"]');
    if (releaseBtn) {
      e.stopPropagation();
      const pIdx = Number(releaseBtn.dataset.player);
      if (state.players[pIdx].claimedBy === SupabaseSync.clientId) {
        state.players[pIdx].claimedBy = '';
        renderAll();
        showToast(`🔓 已釋放「玩家 ${state.players[pIdx].seat}」座位`);
      }
      return;
    }

    const clearBtn = e.target.closest('[data-action="clear-slot"]');
    if (clearBtn) {
      e.stopPropagation();
      const pIdx = Number(clearBtn.dataset.player);
      if (isSeatLockedForMe(state.players[pIdx])) {
        showToast('🔒 此座位已由其他玩家認領，無法清空');
        return;
      }
      const sIdx = Number(clearBtn.dataset.slot);
      state.players[pIdx].slots[sIdx] = null;
      renderAll();
      return;
    }

    const lockCurBtn = e.target.closest('[data-action="lock-current-slots"]');
    if (lockCurBtn) {
      e.stopPropagation();
      const pIdx = Number(lockCurBtn.dataset.player);
      const p = state.players[pIdx];
      if (!canEditSeat(p)) {
        showToast('🔒 僅限固定在此座位的本人才能鎖定角色');
        return;
      }
      const activeIds = p.slots.filter(Boolean);
      if (activeIds.length === 0) {
        showToast('請先為該玩家選擇出戰英雄');
        return;
      }
      const set = new Set(p.lockedIds || []);
      activeIds.forEach(id => set.add(id));
      p.lockedIds = Array.from(set);
      savePlayerLockedPool(p);
      renderAll();
      showToast(`🔒 已將 ${p.nickname || `玩家 ${p.seat}`} 的 ${activeIds.length} 位出戰英雄鎖定至第 ${getRotationInfo().cycleIndex} 輪`);
      return;
    }

    const openLockedBtn = e.target.closest('[data-action="open-locked-modal"]');
    if (openLockedBtn) {
      e.stopPropagation();
      const pIdx = Number(openLockedBtn.dataset.player);
      if (!canEditSeat(state.players[pIdx])) {
        showToast('🔒 僅限固定在此座位的本人才能編輯鎖定池');
        return;
      }
      openLockedModal(pIdx);
      return;
    }

    const syncBotBtn = e.target.closest('[data-action="sync-bot-code"]');
    if (syncBotBtn) {
      e.stopPropagation();
      syncPlayerFromCode(Number(syncBotBtn.dataset.player));
      return;
    }

    const openRecBtn = e.target.closest('[data-action="open-recommend"]');
    if (openRecBtn) {
      e.stopPropagation();
      openRecommendModal(Number(openRecBtn.dataset.player));
      return;
    }

    const removeRecBtn = e.target.closest('[data-action="remove-recommend"]');
    if (removeRecBtn) {
      e.stopPropagation();
      const pIdx = Number(removeRecBtn.dataset.player);
      const rIdx = Number(removeRecBtn.dataset.recIdx);
      state.players[pIdx].recommendations.splice(rIdx, 1);
      renderPlayers();
      scheduleRoomSync(true);
      return;
    }

    if (e.target.closest('[data-action="set-affinity"]')) {
      e.stopPropagation();
      return;
    }
    const slotEl = e.target.closest('[data-action="open-picker"]');
    if (slotEl) {
      const pIdx = Number(slotEl.dataset.player);
      if (isSeatLockedForMe(state.players[pIdx])) {
        showToast(state.players[pIdx].claimedBy ? '🔒 此座位已由隊友認領鎖定，無法代選（可點「推薦角色」給予建議）' : '🔒 請先認領此座位（或點上方「加入隊伍」），固定位置後才能選角！');
        return;
      }
      const sIdx = Number(slotEl.dataset.slot);
      openHeroModal(pIdx, sIdx);
    }
  });

  playersStack.addEventListener('input', e => {
    if (e.target.classList.contains('player-nick-input')) {
      const pIdx = Number(e.target.dataset.player);
      state.players[pIdx].nickname = e.target.value;
      scheduleRoomSync(false);
    } else if (e.target.classList.contains('player-code-input')) {
      const pIdx = Number(e.target.dataset.player);
      state.players[pIdx].playerCode = e.target.value;
      if (isMySeat(state.players[pIdx]) || pIdx === 0) {
        state.myPlayerCode = e.target.value.trim();
        try { localStorage.setItem(STORAGE_MY_CODE_KEY, state.myPlayerCode); } catch (err) {}
      }
      loadPlayerLockedPool(state.players[pIdx]);
      renderCheckup();
      scheduleRoomSync(false);
    }
  });

  playersStack.addEventListener('change', e => {
    if (e.target.dataset.action === 'set-affinity') {
      const h = getHeroById(e.target.dataset.heroId);
      if (h) {
        h.affinity = e.target.value;
        renderAll();
      }
      return;
    }
    if (e.target.classList.contains('player-aura-select')) {
      const pIdx = Number(e.target.dataset.player);
      state.players[pIdx].auraOverride = e.target.value;
      renderAll();
    }
  });

  document.getElementById('eyeTabs').addEventListener('click', e => {
    const tab = e.target.closest('.eye-tab');
    if (!tab) return;
    state.activeEyeTab = tab.dataset.eye;
    renderEyeSkills();
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeHeroModal);
  document.getElementById('heroModal').addEventListener('click', e => {
    if (e.target.id === 'heroModal') closeHeroModal();
  });
  document.getElementById('heroSearchInput').addEventListener('input', renderHeroPickerGrid);
  document.getElementById('heroRarityFilter').addEventListener('change', renderHeroPickerGrid);
  populateFactionFilter();
  document.getElementById('heroAffinityFilter').addEventListener('change', renderHeroPickerGrid);
  const heroFacEl = document.getElementById('heroFactionFilter');
  if (heroFacEl) heroFacEl.addEventListener('change', renderHeroPickerGrid);
  document.getElementById('heroAuraFilter').addEventListener('change', renderHeroPickerGrid);
  document.getElementById('addCustomHeroBtn').addEventListener('click', addCustomHero);

  document.getElementById('heroPickerGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-pick-hero]');
    if (!card || !state.modalTarget) return;
    const heroId = card.dataset.pickHero;
    const { playerIdx, slotIdx } = state.modalTarget;
    state.players[playerIdx].slots[slotIdx] = heroId;
    closeHeroModal();
    renderAll();
  });

  // 管理本輪已鎖定角色 Modal 事件
  document.getElementById('closeLockedBtn').addEventListener('click', closeLockedModal);
  document.getElementById('lockedModal').addEventListener('click', e => {
    if (e.target.id === 'lockedModal') closeLockedModal();
  });
  document.getElementById('lockedSearchInput').addEventListener('input', renderLockedEditorGrid);
  document.getElementById('lockedRarityFilter').addEventListener('change', renderLockedEditorGrid);
  document.getElementById('lockedAffinityFilter').addEventListener('change', renderLockedEditorGrid);
  const lfBind = document.getElementById('lockedFactionFilter');
  if (lfBind) lfBind.addEventListener('change', renderLockedEditorGrid);
  document.getElementById('lockedStatusFilter').addEventListener('change', renderLockedEditorGrid);
  document.getElementById('lockedOnlyOwnedToggle').addEventListener('change', renderLockedEditorGrid);
  document.getElementById('lockedEditorGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-toggle-locked]');
    if (!card || state.lockedModalPlayerIdx === null) return;
    const heroId = card.dataset.toggleLocked;
    const player = state.players[state.lockedModalPlayerIdx];
    const set = new Set(player.lockedIds || []);
    if (set.has(heroId)) set.delete(heroId);
    else set.add(heroId);
    player.lockedIds = Array.from(set);
    savePlayerLockedPool(player);
    renderLockedEditorGrid();
  });
  document.getElementById('clearPlayerLockedBtn').addEventListener('click', () => {
    if (state.lockedModalPlayerIdx === null) return;
    const player = state.players[state.lockedModalPlayerIdx];
    player.lockedIds = [];
    savePlayerLockedPool(player);
    renderLockedEditorGrid();
    showToast('🔓 已清空該玩家本輪鎖定角色');
  });
  document.getElementById('copyLockShareBtn').addEventListener('click', () => {
    if (state.lockedModalPlayerIdx === null) return;
    const player = state.players[state.lockedModalPlayerIdx];
    const { cycleIndex } = getRotationInfo();
    const ident = (player.playerCode || player.nickname || `P${player.seat}`).replace(/:/g, '_');
    const code = `ABYSS_LOCK:${cycleIndex}:${ident}:${(player.lockedIds || []).join(',')}`;
    copyText(code, '📋 已複製本輪鎖定分享碼，可傳給隊友貼上！');
  });
  document.getElementById('pasteLockShareBtn').addEventListener('click', () => {
    const box = document.getElementById('lockShareBox');
    box.style.display = box.style.display === 'none' ? 'flex' : 'none';
    if (box.style.display === 'flex') document.getElementById('lockShareInput').focus();
  });
  document.getElementById('applyLockShareBtn').addEventListener('click', () => {
    if (state.lockedModalPlayerIdx === null) return;
    const raw = document.getElementById('lockShareInput').value.trim();
    if (!raw.startsWith('ABYSS_LOCK:')) {
      showToast('格式錯誤：請貼上 ABYSS_LOCK: 開頭的鎖定分享碼');
      return;
    }
    const parts = raw.split(':');
    const idsPart = parts.slice(3).join(':');
    const validIds = idsPart.split(',').map(s => s.trim()).filter(id => Boolean(getHeroById(id)));
    const player = state.players[state.lockedModalPlayerIdx];
    player.lockedIds = Array.from(new Set(validIds));
    savePlayerLockedPool(player);
    document.getElementById('lockShareBox').style.display = 'none';
    renderLockedEditorGrid();
    showToast(`✅ 已匯入 ${player.lockedIds.length} 位鎖定角色！`);
  });

  // 推薦隊友角色 / 技能標籤 Modal 事件
  document.getElementById('closeRecommendBtn').addEventListener('click', closeRecommendModal);
  document.getElementById('recommendModal').addEventListener('click', e => {
    if (e.target.id === 'recommendModal') closeRecommendModal();
  });
  document.getElementById('recommendHeroSearch').addEventListener('input', renderRecommendHeroResults);
  document.getElementById('recommendPresetsWrap').addEventListener('click', e => {
    const btn = e.target.closest('[data-rec-preset]');
    if (!btn) return;
    addRecommendationToTarget(btn.dataset.recPreset);
  });
  document.getElementById('recommendHeroResults').addEventListener('click', e => {
    const btn = e.target.closest('[data-rec-hero]');
    if (!btn) return;
    const h = getHeroById(btn.dataset.recHero);
    if (!h) return;
    const player = state.players[state.recommendPlayerIdx];
    if ((player.lockedIds || []).includes(h.id)) {
      showToast(`⚠️ ${player.nickname || `玩家 ${player.seat}`} 本輪已鎖定「${h.nameZh}」，建議改推薦其他角色`);
      return;
    }
    addRecommendationToTarget(`建議出戰：${h.nameZh}`);
  });

  // Supabase 設定 Modal 事件
  // syncStatusPill read-only
  document.getElementById('openSupabaseBtn')?.addEventListener('click', openSupabaseModal);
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
    SupabaseSync.init(updateSyncStatusPill);
    switchToRoom(state.roomCode, false);
    closeSupabaseModal();
    showToast('🔌 已切回本機離線同步模式');
  });

  // 主分頁切換與排行榜事件
  document.querySelectorAll('.main-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchMainTab(btn.dataset.mainTab));
  });
  document.getElementById('commitLineupBtn').addEventListener('click', commitTeamLineup);
  document.getElementById('lbModeSelect')?.addEventListener('change', renderLeaderboard);
  document.getElementById('lbCycleSelect').addEventListener('change', renderLeaderboard);
  document.getElementById('lbAffinityFilter').addEventListener('change', renderLeaderboard);
  document.getElementById('refreshLbBtn').addEventListener('click', renderLeaderboard);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeHeroModal();
      document.getElementById('importModal').classList.remove('open');
      if (document.getElementById('rosterModal').classList.contains('open')) closeRosterModal();
      if (document.getElementById('lockedModal').classList.contains('open')) closeLockedModal();
      if (document.getElementById('recommendModal').classList.contains('open')) closeRecommendModal();
      if (document.getElementById('supabaseModal').classList.contains('open')) closeSupabaseModal();
    }
  });

  switchToRoom(initialRoom, true);
}

document.addEventListener('DOMContentLoaded', initApp);
