// ============================================================================
// 《突襲：暗影傳說》深淵吞噬者 - Supabase 雲端資料庫與即時同步模組
// 支援：1) 三人房間即時同步 (abyss_rooms)
//       2) 專屬代號角色池與 28 天鎖定紀錄 (abyss_players)
//       3) 28 天週期熱門選角統計 (abyss_pick_logs)
//       未設定 Supabase 時自動降級為瀏覽器 localStorage + BroadcastChannel 離線模式
// ============================================================================

const APP_CONFIG = {
  portalHomeUrl: 'https://lazyoksana.github.io/', // 預設自動返回 GitHub Pages 主頁 (https://帳號.github.io/)
  avatarBaseUrl: './avatars/{igid}.webp', // 頭像圖庫路徑範本（支援 {igid} 自動降級 {igid} 主編號）
  supabase: {
    enabled: true,
    url: 'https://jnbrxivhvttviffzgihl.supabase.co',     // 例：https://xxxxxxxxxxxx.supabase.co
    anonKey: 'sb_publishable_S-YCTDN26fVqi8s6heFvqA_fjKVVDij'  // Publishable key (sb_publishable_...) 或 anon public key
  }
};

const STORAGE_SB_CONFIG_KEY = 'abyss_devourer_sb_config_v1';

const SupabaseSync = {
  mode: 'local', // 'local' | 'supabase'
  clientId: (() => {
    try {
      const k = 'abyss_devourer_client_id_v1';
      let id = localStorage.getItem(k);
      if (!id) {
        id = 'cli_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(k, id);
      }
      return id;
    } catch (e) {
      return 'cli_' + Math.random().toString(36).slice(2, 10);
    }
  })(),
  client: null,
  channel: null,
  currentRoomCode: null,
  onRemoteUpdate: null,
  onStatusChange: null,
  broadcastChannel: null,
  _isApplyingRemote: false,

  getEffectiveConfig() {
    if (APP_CONFIG.supabase.enabled && APP_CONFIG.supabase.url && APP_CONFIG.supabase.anonKey) {
      return {
        enabled: true,
        url: APP_CONFIG.supabase.url.replace(/\/+$/, ''),
        anonKey: APP_CONFIG.supabase.anonKey.trim()
      };
    }
    try {
      const raw = localStorage.getItem(STORAGE_SB_CONFIG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.enabled && parsed.url && parsed.anonKey) {
          return {
            enabled: true,
            url: String(parsed.url).replace(/\/+$/, ''),
            anonKey: String(parsed.anonKey).trim()
          };
        }
      }
    } catch (e) {}
    return null;
  },

  saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_SB_CONFIG_KEY, JSON.stringify(cfg));
    } catch (e) {}
  },

  clearConfig() {
    try {
      localStorage.removeItem(STORAGE_SB_CONFIG_KEY);
    } catch (e) {}
  },

  init(onStatusChange) {
    if (onStatusChange) this.onStatusChange = onStatusChange;
    const sbCfg = this.getEffectiveConfig();

    if (sbCfg && typeof supabase !== 'undefined' && typeof supabase.createClient === 'function') {
      try {
        this.client = supabase.createClient(sbCfg.url, sbCfg.anonKey);
        this.mode = 'supabase';
      } catch (e) {
        this.client = null;
        this.mode = 'local';
      }
    } else {
      this.client = null;
      this.mode = 'local';
    }

    if (this.onStatusChange) this.onStatusChange(this.mode, this.currentRoomCode);
    return this.mode;
  },

  generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  },

  detachRoom() {
    if (this.channel && this.client) {
      try {
        this.client.removeChannel(this.channel);
      } catch (e) {}
      this.channel = null;
    }
    if (this.broadcastChannel) {
      try {
        this.broadcastChannel.close();
      } catch (e) {}
      this.broadcastChannel = null;
    }
  },

  subscribeRoom(roomCode, onRemoteUpdate, initialPayloadBuilder) {
    this.detachRoom();
    this.currentRoomCode = roomCode;
    this.onRemoteUpdate = onRemoteUpdate;

    // 本機多分頁同步備援 (BroadcastChannel)
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.broadcastChannel = new BroadcastChannel(`abyss_room_${roomCode}`);
        this.broadcastChannel.onmessage = ev => {
          const data = ev.data;
          if (!data || data.lastUpdatedBy === this.clientId) return;
          if (this.onRemoteUpdate) {
            this._isApplyingRemote = true;
            try {
              this.onRemoteUpdate(data);
            } finally {
              this._isApplyingRemote = false;
            }
          }
        };
      } catch (e) {}
    }

    if (this.mode === 'supabase' && this.client) {
      this.client
        .from('abyss_rooms')
        .select('payload')
        .eq('room_code', roomCode)
        .maybeSingle()
        .then(({ data, error }) => {
          if (error) return;
          if (data && data.payload && Object.keys(data.payload).length > 0) {
            if (this.onRemoteUpdate) {
              this._isApplyingRemote = true;
              try {
                this.onRemoteUpdate(data.payload);
              } finally {
                this._isApplyingRemote = false;
              }
            }
          } else if (initialPayloadBuilder) {
            const initPayload = {
              ...initialPayloadBuilder(),
              lastUpdatedBy: this.clientId,
              createdAt: Date.now(),
              updatedAt: Date.now()
            };
            this.client
              .from('abyss_rooms')
              .upsert(
                { room_code: roomCode, payload: initPayload, updated_at: new Date().toISOString() },
                { onConflict: 'room_code' }
              )
              .then(() => {})
              .catch(() => {});
          }
        })
        .catch(() => {});

      this.channel = this.client
        .channel(`abyss_room_${roomCode}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'abyss_rooms',
            filter: `room_code=eq.${roomCode}`
          },
          change => {
            const remotePayload = change.new && change.new.payload;
            if (!remotePayload || remotePayload.lastUpdatedBy === this.clientId) return;
            if (this.onRemoteUpdate) {
              this._isApplyingRemote = true;
              try {
                this.onRemoteUpdate(remotePayload);
              } finally {
                this._isApplyingRemote = false;
              }
            }
          }
        )
        .subscribe();
    }

    if (this.onStatusChange) this.onStatusChange(this.mode, this.currentRoomCode);
  },

  pushRoomState(payload) {
    if (this._isApplyingRemote || !this.currentRoomCode) return;
    const envelope = {
      ...payload,
      lastUpdatedBy: this.clientId,
      updatedAt: Date.now()
    };

    if (this.broadcastChannel) {
      try {
        this.broadcastChannel.postMessage(envelope);
      } catch (e) {}
    }

    if (this.mode === 'supabase' && this.client) {
      this.client
        .from('abyss_rooms')
        .upsert(
          {
            room_code: this.currentRoomCode,
            payload: envelope,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'room_code' }
        )
        .then(() => {})
        .catch(() => {});
    }
  },

  // 讀取專屬代號的玩家擁有角色與 28 天鎖定紀錄 (abyss_players)
  async fetchPlayerProfile(playerCode) {
    const code = String(playerCode || '').trim();
    if (this.mode !== 'supabase' || !this.client || !code) {
      return { ok: false, fallback: true };
    }
    try {
      const { data, error } = await this.client
        .from('abyss_players')
        .select('player_code, nickname, owned_ids, locked_by_cycle')
        .eq('player_code', code)
        .maybeSingle();
      if (error) throw error;
      return { ok: true, fallback: false, data: data || null };
    } catch (e) {
      return { ok: false, fallback: true, error: e.message };
    }
  },

  // 更新專屬代號的 28 天鎖定紀錄 / 擁有角色 (abyss_players)
  async upsertPlayerProfile({ playerCode, nickname, ownedIds, cycleIndex, lockedIds }) {
    const code = String(playerCode || '').trim();
    if (this.mode !== 'supabase' || !this.client || !code) {
      return { ok: false, fallback: true };
    }
    try {
      const { data: existing } = await this.client
        .from('abyss_players')
        .select('nickname, owned_ids, locked_by_cycle')
        .eq('player_code', code)
        .maybeSingle();

      const mergedLockedByCycle = { ...((existing && existing.locked_by_cycle) || {}) };
      if (cycleIndex !== undefined && Array.isArray(lockedIds)) {
        mergedLockedByCycle[String(cycleIndex)] = lockedIds;
      }

      const row = {
        player_code: code,
        nickname: nickname || (existing && existing.nickname) || '',
        owned_ids: Array.isArray(ownedIds) ? ownedIds : ((existing && existing.owned_ids) || []),
        locked_by_cycle: mergedLockedByCycle,
        updated_at: new Date().toISOString()
      };

      const { error } = await this.client
        .from('abyss_players')
        .upsert(row, { onConflict: 'player_code' });
      if (error) throw error;
      return { ok: true, fallback: false };
    } catch (e) {
      return { ok: false, fallback: true, error: e.message };
    }
  },

  // 寫入 28 天熱門選角紀錄 (abyss_pick_logs)
  async logCommittedPicks(rows) {
    if (this.mode !== 'supabase' || !this.client || !Array.isArray(rows) || rows.length === 0) {
      return { ok: false, fallback: true };
    }
    try {
      const { error } = await this.client.from('abyss_pick_logs').insert(rows);
      if (error) throw error;
      return { ok: true, fallback: false };
    } catch (e) {
      return { ok: false, fallback: true, error: e.message };
    }
  },

  // 讀取 28 天熱門選角統計 (abyss_pick_logs)
  async fetchPopularStats(cycleParam) {
    if (this.mode !== 'supabase' || !this.client) {
      return { ok: false, fallback: true };
    }
    try {
      let query = this.client.from('abyss_pick_logs').select('hero_id');
      if (cycleParam !== 'all') {
        query = query.eq('cycle_index', Number(cycleParam));
      }
      const { data, error } = await query;
      if (error) throw error;

      const counts = {};
      (data || []).forEach(r => {
        if (r && r.hero_id) counts[r.hero_id] = (counts[r.hero_id] || 0) + 1;
      });
      return { ok: true, fallback: false, counts };
    } catch (e) {
      return { ok: false, fallback: true, error: e.message };
    }
  },

  // 讀取所有玩家鎖定池統計 (abyss_players.locked_by_cycle)
  async fetchLockedPoolStats(cycleParam) {
    if (this.mode !== 'supabase' || !this.client) {
      return { ok: false, fallback: true };
    }
    try {
      const { data, error } = await this.client
        .from('abyss_players')
        .select('locked_by_cycle');
      if (error) throw error;

      const counts = {};
      (data || []).forEach(row => {
        const byCycle = (row && row.locked_by_cycle) || {};
        if (cycleParam === 'all') {
          Object.values(byCycle).forEach(arr => {
            if (!Array.isArray(arr)) return;
            arr.forEach(hid => {
              if (hid) counts[hid] = (counts[hid] || 0) + 1;
            });
          });
        } else {
          const arr = byCycle[String(cycleParam)];
          if (Array.isArray(arr)) {
            arr.forEach(hid => {
              if (hid) counts[hid] = (counts[hid] || 0) + 1;
            });
          }
        }
      });
      return { ok: true, fallback: false, counts };
    } catch (e) {
      return { ok: false, fallback: true, error: e.message };
    }
  }
};
