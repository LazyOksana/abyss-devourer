// ============================================================================
// 《突襲：暗影傳說》12.00「深淵吞噬者（Abyss Devourer）」資料庫
// 數據來源：Patch 12.00 遊戲檔案與實測（難度門檻、21 種眼睛戰鬥技能、跨稀有度英雄庫）
// ============================================================================

const AFFINITY_META = {
  force:  { id: 'force',  nameZh: '力量', nameEn: 'Force',  color: '#ef4444', badge: '力' },
  magic:  { id: 'magic',  nameZh: '魔法', nameEn: 'Magic',  color: '#3b82f6', badge: '魔' },
  spirit: { id: 'spirit', nameZh: '精神', nameEn: 'Spirit', color: '#10b981', badge: '精' },
  void:    { id: 'void',    nameZh: '虛空', nameEn: 'Void',    color: '#a855f7', badge: '虛' },
  unknown: { id: 'unknown', nameZh: '未標註', nameEn: 'Unset', color: '#94a3b8', badge: '？' }
};

const RARITY_META = {
  mythical:  { id: 'mythical',  nameZh: '神話', color: '#f43f5e' },
  legendary: { id: 'legendary', nameZh: '傳說', color: '#f59e0b' },
  epic:      { id: 'epic',      nameZh: '史詩', color: '#a855f7' },
  rare:         { id: 'rare',         nameZh: '稀有', color: '#3b82f6' },
  uncommon:     { id: 'uncommon',     nameZh: '罕見', color: '#22c55e' },
  common:       { id: 'common',       nameZh: '普通', color: '#9ca3af' },
  unclassified: { id: 'unclassified', nameZh: '圖鑑', color: '#94a3b8' }
};

const AURA_TYPE_META = {
  SPD:    { id: 'SPD',    nameZh: '速度 (SPD)',      shortZh: '速度' },
  ACC:    { id: 'ACC',    nameZh: '命中 (ACC)',      shortZh: '命中' },
  RES:    { id: 'RES',    nameZh: '抗性 (RES)',      shortZh: '抗性' },
  DEF:    { id: 'DEF',    nameZh: '防禦 (DEF)',      shortZh: '防禦' },
  HP:     { id: 'HP',     nameZh: '生命 (HP)',       shortZh: '生命' },
  ATK:    { id: 'ATK',    nameZh: '攻擊 (ATK)',      shortZh: '攻擊' },
  C_RATE: { id: 'C_RATE', nameZh: '暴擊率 (C.RATE)', shortZh: '暴率' }
};

// 難度門檻與寶箱傷害線（依 12.00 遊戲檔案核對：Easy / Normal / Hard / Brutal + 預留 Nightmare）
const ABYSS_DIFFICULTIES = {
  easy: {
    id: 'easy',
    nameZh: '簡單 (Easy)',
    bossLevel: 110,
    hp: '1,284,800 (1.28M)',
    bossAtk: '1,813',
    bossDef: '1,208',
    bossSpd: 120,
    bossAcc: 100,
    bossRes: 130,
    recSpd: '130+',
    recAcc: '150+',
    recRes: '180+',
    smiteCap: '100K',
    chests: [
      { tier: '寶箱 1 (見習)', dmg: '200K' },
      { tier: '寶箱 2 (熟練)', dmg: '500K' },
      { tier: '寶箱 3 (戰士)', dmg: '900K' },
      { tier: '寶箱 4 (騎士)', dmg: '1.20M' }
    ],
    note: '入門難度，適合新手與小號熟悉三色眼睛與破盾機制；達 1.20M 即可解鎖普通。'
  },
  normal: {
    id: 'normal',
    nameZh: '普通 (Normal)',
    bossLevel: 180,
    hp: '3,645,180 (3.65M)',
    bossAtk: '3,159',
    bossDef: '3,629',
    bossSpd: 200,
    bossAcc: 200,
    bossRes: 230,
    recSpd: '210+',
    recAcc: '250+',
    recRes: '300+',
    smiteCap: '150K',
    chests: [
      { tier: '寶箱 1 (騎士)', dmg: '550K' },
      { tier: '寶箱 2 (守護者)', dmg: '1.30M' },
      { tier: '寶箱 3 (大師)', dmg: '2.40M' },
      { tier: '寶箱 4 (宗師)', dmg: '3.30M' }
    ],
    note: '適合中期帳號暖身，團隊總傷害達 3.30M 拿滿宗師寶箱即可解鎖困難。'
  },
  hard: {
    id: 'hard',
    nameZh: '困難 (Hard)',
    bossLevel: 250,
    hp: '9,121,560 (9.12M)',
    bossAtk: '9,578',
    bossDef: '9,122',
    bossSpd: 280,
    bossAcc: 300,
    bossRes: 330,
    recSpd: '290+',
    recAcc: '350+',
    recRes: '400+',
    smiteCap: '200K',
    chests: [
      { tier: '寶箱 1 (宗師)', dmg: '1.30M' },
      { tier: '寶箱 2 (終極)', dmg: '3.20M' },
      { tier: '寶箱 3 (神話)', dmg: '5.50M' },
      { tier: '寶箱 4 (神聖)', dmg: '8.30M' }
    ],
    note: 'BOSS 速度達 280，開局需確保減益手/輔助先手或具備足夠抗性抵抗失明 (Obscure)。'
  },
  brutal: {
    id: 'brutal',
    nameZh: '殘酷 (Brutal)',
    bossLevel: 280,
    hp: '18,069,232 (18.07M)',
    bossAtk: '13,142',
    bossDef: '12,742',
    bossSpd: 340,
    bossAcc: 400,
    bossRes: 430,
    recSpd: '350+',
    recAcc: '450+',
    recRes: '500+',
    smiteCap: '250K',
    chests: [
      { tier: '寶箱 1 (神聖)', dmg: '2.70M' },
      { tier: '寶箱 2 (天界)', dmg: '6.20M' },
      { tier: '寶箱 3 (超越)', dmg: '11.30M' },
      { tier: '寶箱 4 (威望)', dmg: '16.50M' }
    ],
    note: '目前 12.00 版本最高實裝難度，頂箱需 16.50M 傷害；四色親和覆蓋與精準破盾節奏為通關關鍵。'
  },
  nightmare: {
    id: 'nightmare',
    nameZh: '惡夢 (Nightmare · 尚未實裝)',
    bossLevel: 320,
    hp: '34,250,000 (34.25M)',
    bossAtk: '29,103',
    bossDef: '22,826',
    bossSpd: 350,
    bossAcc: 500,
    bossRes: 530,
    recSpd: '360+',
    recAcc: '550+',
    recRes: '600+',
    smiteCap: '尚未開放',
    chests: [
      { tier: '寶箱 1~4', dmg: '12.00 檔案預留階段 (Lv.320 / 350)' }
    ],
    note: '此為 12.00 遊戲檔案中預留之 Lv.320 數據（尚未正式開放），實際寶箱線待官方實裝後更新。'
  }
};

// 三色眼睛對應的 21 種戰鬥技能（打擊對應顏色觸手眼睛充能）
const EYE_BATTLE_SKILLS = {
  force: {
    colorNameZh: '紅眼 · 力量 (Force)',
    affinity: 'force',
    skills: [
      { nameZh: '重錘擊破', nameEn: 'Hammer Down', hits: 12, effect: '直接移除力量或虛空護盾並造成高額傷害（對虛空盾傷害減半）' },
      { nameZh: '力量貫穿', nameEn: 'Forceful Bypass', hits: 6, effect: '無視力量護盾直接對 BOSS 造成傷害（對虛空盾減半）' },
      { nameZh: '鈍牙之擊', nameEn: 'Fang Blunter', hits: 6, effect: '降低 BOSS 額外疊加的暴擊率 10%' },
      { nameZh: '力量箭矢', nameEn: 'Bolt of Force', hits: 3, effect: '對力量親和護盾造成大量護盾傷害（對虛空盾減半）' },
      { nameZh: '專注狂怒', nameEn: 'Focused Fury', hits: 3, effect: '為全體隊友施加【銳利視線 Keen Sight】2 回合（反制失明）' },
      { nameZh: '鋼鐵鍛造', nameEn: 'Forged in Iron', hits: 3, effect: '讓全隊暴擊傷害最高的英雄立即獲得【額外回合】' },
      { nameZh: '命運之手', nameEn: 'Fortune\'s Hand', hits: 3, effect: '減少每位隊友 1 個主動技能的冷卻時間 1 回合' }
    ]
  },
  magic: {
    colorNameZh: '藍眼 · 魔法 (Magic)',
    affinity: 'magic',
    skills: [
      { nameZh: '拆解重築', nameEn: 'Tear Down & Rebuild', hits: 12, effect: '削減魔法護盾 50%（虛空盾 25%），並給予全隊 50% 最大生命護盾 2 回合' },
      { nameZh: '魔法貫穿', nameEn: 'Magical Bypass', hits: 6, effect: '無視魔法護盾直接對 BOSS 造成傷害（對虛空盾減半）' },
      { nameZh: '衰弱打擊', nameEn: 'Weakening Blow', hits: 6, effect: '降低 BOSS 額外疊加的暴擊傷害 10%' },
      { nameZh: '魔法箭矢', nameEn: 'Bolt of Magic', hits: 3, effect: '對魔法親和護盾造成大量護盾傷害（對虛空盾減半）' },
      { nameZh: '專注提升', nameEn: 'Focus Up', hits: 3, effect: '全隊獲得【銳利視線】1 回合並拉條 10% 回合條' },
      { nameZh: '重煥生機', nameEn: 'Revitalization', hits: 3, effect: '增加全體隊友 20% 回合條' },
      { nameZh: '淨化之觸', nameEn: 'Cleansing Touch', hits: 3, effect: '移除每位隊友身上 1 個減益效果（可解失明/破防）' }
    ]
  },
  spirit: {
    colorNameZh: '綠眼 · 精神 (Spirit)',
    affinity: 'spirit',
    skills: [
      { nameZh: '能量汲取', nameEn: 'Energy Drain', hits: 12, effect: '使下一次精神護盾值降低 70%（虛空盾 35%），並治療全隊 30% 最大生命' },
      { nameZh: '精神貫穿', nameEn: 'Spiritual Bypass', hits: 6, effect: '無視精神護盾直接對 BOSS 造成傷害（對虛空盾減半）' },
      { nameZh: '堅毅不屈', nameEn: 'Standing Strong', hits: 6, effect: '降低 BOSS 額外疊加的無視防禦 10%' },
      { nameZh: '精神箭矢', nameEn: 'Bolt of Spirit', hits: 3, effect: '對精神親和護盾造成大量護盾傷害（對虛空盾減半）' },
      { nameZh: '回復突擊', nameEn: 'Recover & Strike', hits: 3, effect: '全隊獲得【銳利視線】1 回合並治療全隊 10% 最大生命' },
      { nameZh: '神聖祝福', nameEn: 'Holy Blessing', hits: 3, effect: '延長每位隊友身上 1 個隨機增益效果 1 回合' },
      { nameZh: '戰場醫療', nameEn: 'Battlefield Medicine', hits: 3, effect: '治療全體隊友 10% 最大生命（注意護盾期親和匹配）' }
    ]
  }
};

// 經查證之跨稀有度英雄資料庫（神話 / 傳說 / 史詩 / 稀有）
const HEROES_DB = [
  {
    "id": "lady_mikage",
    "nameZh": "禦影夫人",
    "nameEn": "Lady Mikage",
    "affinity": "force",
    "rarity": "mythical",
    "role": "輔助 / 聯合攻擊",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [
      "ally_attack"
    ],
    "tags": [
      "全戰鬥命中靈氣",
      "聯合攻擊"
    ],
    "noteZh": "頂尖輔助兼命中靈氣；注意護盾期間若與非匹配親和隊友聯合攻擊，可能觸發 A1 減益反轉。",
    "igid": "8250_f1",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "krateion",
    "nameZh": "墨視者克拉提翁",
    "nameEn": "Krateion the Inkseer",
    "affinity": "force",
    "rarity": "mythical",
    "role": "輔助 / 控場",
    "aura": {
      "type": "DEF",
      "value": 35,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦 +35%"
    },
    "warnings": [],
    "tags": [
      "封鎖增益",
      "全戰鬥防禦靈氣",
      "深淵獎勵角"
    ],
    "noteZh": "12.00 版本深淵專屬碎片神話角，具備封鎖增益與全戰鬥 35% 防禦靈氣。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "starsage_galathir",
    "nameZh": "星賢加拉希爾",
    "nameEn": "Starsage Galathir",
    "affinity": "force",
    "rarity": "mythical",
    "role": "復活 / 淨化 / 輔助",
    "aura": {
      "type": "RES",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性 +80"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "全戰鬥抗性靈氣",
      "淨化復活",
      "⚠️治療注意",
      "加拉提爾",
      "星聖加拉提爾"
    ],
    "noteZh": "雙型態頂級輔助，第二型態提供強大控場與團隊保護。",
    "igid": "8640_f1",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "arbais",
    "nameZh": "阿爾拜斯",
    "nameEn": "Arbais the Stonethorn",
    "affinity": "force",
    "rarity": "mythical",
    "role": "拉條 / 增攻防 / 復活",
    "aura": {
      "type": "SPD",
      "value": 24,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度 +24%"
    },
    "warnings": [],
    "tags": [
      "全戰鬥速度靈氣",
      "拉條復活",
      "石棘阿爾拜斯"
    ],
    "noteZh": "提供稀有的全戰鬥 24% 速度靈氣與全隊增益。",
    "igid": "8230_f1",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "embrys",
    "nameZh": "恩布里斯",
    "nameEn": "Embrys the Anomaly",
    "affinity": "force",
    "rarity": "mythical",
    "role": "輸出 / 輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "全戰鬥速度靈氣",
      "高輸出",
      "英布里斯",
      "異胎英布里斯"
    ],
    "noteZh": "力量親和神話角，兼顧輸出與全戰鬥速度靈氣。",
    "igid": "9200_f1",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "siegfrund",
    "nameZh": "齊格弗倫德",
    "nameEn": "Siegfrund the Nephilim",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "爆發輸出 / 復活輔助",
    "aura": {
      "type": "ATK",
      "value": 35,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊 +35%"
    },
    "warnings": [],
    "tags": [
      "雙型態",
      "高爆發",
      "保命復活",
      "尼非利人齊格弗倫德"
    ],
    "noteZh": "兼具頂級直傷與轉型態全隊復活保底能力。",
    "igid": "8210_f1",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "lazarius",
    "nameZh": "拉札里烏斯",
    "nameEn": "Aphidus / Lazarius",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "輸出 / 拉條輔助",
    "aura": {
      "type": "SPD",
      "value": 24,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度 +24%"
    },
    "warnings": [],
    "tags": [
      "全戰鬥速度靈氣",
      "封鎖增益",
      "拉扎里烏斯",
      "法師拉扎里烏斯"
    ],
    "noteZh": "魔法親和神話角，兼具輔助與輸出雙型態。",
    "igid": "8460_f1",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "toshiro",
    "nameZh": "血刃俊郎",
    "nameEn": "Toshiro the Bloody",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "疊傷輸出",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "超高直傷",
      "吸血注意",
      "血腥俊郎"
    ],
    "noteZh": "魔法親和頂級長線輸出，非魔法盾期間注意吸血與補血反傷。",
    "igid": "8770_f1",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "krixia",
    "nameZh": "夜之女王克里克西亞",
    "nameEn": "Night Queen Krixia",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "冷卻重置 / 輔助",
    "aura": {
      "type": "RES",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性 +80"
    },
    "warnings": [],
    "tags": [
      "減冷卻",
      "全戰鬥抗性靈氣",
      "克里希亞",
      "暗夜女王克里希亞"
    ],
    "noteZh": "精神親和頂級輔助，可重置隊友技能冷卻並提升隊伍抗性。",
    "igid": "8370_f1",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rathalos",
    "nameZh": "雄火龍劍士",
    "nameEn": "Rathalos Blademaster",
    "affinity": "force",
    "rarity": "legendary",
    "role": "主力輸出",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "無視防禦",
      "直接傷害",
      "大劍師火龍"
    ],
    "noteZh": "純粹直接傷害輸出，配合團隊燃燒角可穩定打出高額傷害。",
    "igid": "8580",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "pythion",
    "nameZh": "皮提翁",
    "nameEn": "Pythion",
    "affinity": "force",
    "rarity": "legendary",
    "role": "淨化 / 復活 / 減傷",
    "aura": {
      "type": "RES",
      "value": 50,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性 +50"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "全隊淨化",
      "復活",
      "⚠️治療注意",
      "蛇王派西恩"
    ],
    "noteZh": "極佳的力量親和輔助與復活角，注意 A2 治療在非力量盾期間的時機。",
    "igid": "7590",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "helicath",
    "nameZh": "赫利卡斯",
    "nameEn": "Helicath",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "護盾 / 格擋傷害",
    "aura": {
      "type": "DEF",
      "value": 30,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦 +30%"
    },
    "warnings": [],
    "tags": [
      "厚護盾",
      "全戰鬥防禦靈氣",
      "赫立迦特"
    ],
    "noteZh": "注意 BOSS 在護盾期間會無視「格擋傷害」，但非護盾期間護盾保護依然實用。",
    "igid": "7200",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "vizier_ovelis",
    "nameZh": "維齊爾奧維利斯",
    "nameEn": "Vizier Ovelis",
    "affinity": "force",
    "rarity": "legendary",
    "role": "減益延長 / 封鎖增益",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "A1延長減益",
      "封鎖增益",
      "維奇爾奧夫利斯"
    ],
    "noteZh": "非匹配護盾期間延長減益效果會失效或反縮短，需留意護盾屬性。",
    "igid": "3980",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rhazin",
    "nameZh": "拉辛",
    "nameEn": "Rhazin Scarhide",
    "affinity": "force",
    "rarity": "legendary",
    "role": "破防 / 虛弱",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "免費合成傳說",
      "破防虛弱",
      "紅髮魚人拉津"
    ],
    "noteZh": "A2 提供破防與虛弱，注意在護盾關閉或力量盾時再施放。",
    "igid": "1160",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "ninja",
    "nameZh": "忍者",
    "nameEn": "Ninja",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "主力輸出",
    "aura": null,
    "warnings": [],
    "tags": [
      "直接爆發",
      "破防",
      "燃燒疊傷",
      "Ninja"
    ],
    "noteZh": "魔法親和！不依賴敵方最大生命值的高爆發輸出，魔法盾期間表現極佳。",
    "igid": "6200",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "brogni",
    "nameZh": "大祭司布羅格尼",
    "nameEn": "Underpriest Brogni",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "護盾 / 免疫 / 輸出",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 抗性 (無效)"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "封鎖減益",
      "抗性靈氣",
      "⚠️護盾反傷補血慎用",
      "地底牧師布洛尼",
      "地牧"
    ],
    "noteZh": "全體封鎖減益可防失明；但需注意其被動/A2 治療在非魔法盾期間可能反傷隊友。",
    "igid": "5930",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "thor",
    "nameZh": "雷神索爾",
    "nameEn": "Thor Faehammer",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "主力輸出",
    "aura": {
      "type": "ATK",
      "value": 30,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊 +30%"
    },
    "warnings": [],
    "tags": [
      "高倍率直傷",
      "魔法核心輸出",
      "雷錘仙靈索爾"
    ],
    "noteZh": "魔法親和首選輸出之一，直接傷害不受最大生命值上限限制。",
    "igid": "9170",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "bad_el_kazar",
    "nameZh": "巴德爾卡札爾",
    "nameEn": "Bad-el-Kazar",
    "affinity": "force",
    "rarity": "legendary",
    "role": "淨化 / 持續治療",
    "aura": {
      "type": "C_RATE",
      "value": 25,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率 +25%"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "全隊淨化",
      "⚠️持續治療護盾期極危險",
      "拜爾喀札"
    ],
    "noteZh": "⚠️ 高風險：A2 全體持續治療在非魔法護盾期間會變成高額自傷，務必全程手動！",
    "igid": "960",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rotos",
    "nameZh": "幽魂新郎羅托斯",
    "nameEn": "Rotos the Lost Groom",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "單體爆發輸出",
    "aura": {
      "type": "HP",
      "value": 33,
      "scope": "arena",
      "labelZh": "競技場 生命 +33% (無效)"
    },
    "warnings": [],
    "tags": [
      "無視防禦",
      "額外回合",
      "單體高傷",
      "迷失新郎羅拓思"
    ],
    "noteZh": "純直傷無視防禦單體輸出，注意其競技場靈氣在深淵無效。",
    "igid": "4760",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "armanz",
    "nameZh": "阿爾曼茲",
    "nameEn": "Armanz the Magnificent",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助 / 偷條",
    "aura": {
      "type": "SPD",
      "value": 28,
      "scope": "arena",
      "labelZh": "競技場 速度 +28% (無效)"
    },
    "warnings": [],
    "tags": [
      "競技場靈氣無效",
      "阿曼茲",
      "華麗的阿曼茲"
    ],
    "noteZh": "BOSS 免疫控場且減條減半，且競技場速度靈氣不生效，深淵不推薦。",
    "igid": "8750",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "gnut",
    "nameZh": "努特",
    "nameEn": "Gnut",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "破防 / 降攻 / 輸出",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "dungeons",
      "labelZh": "地城 命中 +80"
    },
    "warnings": [
      "max_hp"
    ],
    "tags": [
      "防禦靈氣",
      "A1降攻",
      "⚠️A3最大生命值護盾期無效",
      "格納特"
    ],
    "noteZh": "A3 最大生命值傷害在非精神盾或護盾未破時無效，請留到破盾後或精神盾時使用！",
    "igid": "8010",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "duchess",
    "nameZh": "莉莉圖公爵夫人",
    "nameEn": "Duchess Lilitu",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "復活 / 減傷 / 增攻",
    "aura": {
      "type": "SPD",
      "value": 19,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度 +19%"
    },
    "warnings": [],
    "tags": [
      "全戰鬥速度靈氣",
      "AOE減傷",
      "封鎖減益",
      "復活",
      "公爵夫人麗麗圖"
    ],
    "noteZh": "提供極穩定的 AOE 減傷、封鎖減益（防失明）與全隊復活，且無失控自動補血地雷。",
    "igid": "4420",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "elva",
    "nameZh": "秋生艾爾瓦",
    "nameEn": "Elva Autumnborn",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "淨化 / 拉條 / 復活",
    "aura": {
      "type": "SPD",
      "value": 19,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度 +19%"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "速度靈氣",
      "淨化",
      "⚠️被動自動補血護盾期慎用",
      "埃爾瓦",
      "秋天後裔埃爾瓦",
      "秋天"
    ],
    "noteZh": "速度靈氣與全隊淨化極強，但被動每回合自動治療在非精神盾期間會反傷隊友。",
    "igid": "7370",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "valkyrie",
    "nameZh": "瓦爾基里",
    "nameEn": "Valkyrie",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "護盾 / 反擊",
    "aura": {
      "type": "DEF",
      "value": 33,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 +33% (無效)"
    },
    "warnings": [],
    "tags": [
      "全隊反擊",
      "厚盾保護",
      "靈氣不適用",
      "女武神"
    ],
    "noteZh": "全隊反擊有助快速消耗眼睛次數，但陣營戰靈氣在深淵無效。",
    "igid": "2160",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "teodor",
    "nameZh": "學者泰奧多爾",
    "nameEn": "Teodor the Savant",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "毒爆 / 加速",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +50"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "全隊加速",
      "抗性靈氣",
      "特奧多爾",
      "魔法師特奧多爾"
    ],
    "noteZh": "BOSS 免疫 90% 毒傷，但泰奧多爾的加速與抗性靈氣仍具輔助價值。",
    "igid": "3600",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "firrol",
    "nameZh": "樹角菲羅爾",
    "nameEn": "Firrol the Barkhorn",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "增傷 / 增抗",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "全隊增傷",
      "全戰鬥命中靈氣",
      "費羅爾",
      "樹角費羅爾"
    ],
    "noteZh": "極佳的團隊增傷與命中靈氣輔助。",
    "igid": "8530",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "marius",
    "nameZh": "勇者馬里烏斯",
    "nameEn": "Marius the Gallant",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輸出 / 增防 / 增命",
    "aura": {
      "type": "DEF",
      "value": 35,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦 +35%"
    },
    "warnings": [
      "max_hp"
    ],
    "tags": [
      "虛空親和",
      "全戰鬥防禦靈氣",
      "⚠️A2最大生命值注意",
      "馬呂斯",
      "勇者馬呂斯"
    ],
    "noteZh": "虛空親和！提供全戰鬥 35% 防禦靈氣與強大輸出，A2 最大生命值傷害注意破盾時機。",
    "igid": "8730",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "marichka",
    "nameZh": "不屈者馬里奇卡",
    "nameEn": "Marichka the Unbreakable",
    "affinity": "void",
    "rarity": "legendary",
    "role": "淨化 / 護盾 / 保底復活",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "抗性靈氣",
      "全隊淨化",
      "⚠️被動治療注意",
      "無敵馬里奇卡"
    ],
    "noteZh": "極強的團隊保底與抗性靈氣；注意被動治療與護盾在非虛空盾期間的機制變化。",
    "igid": "7500",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "taras",
    "nameZh": "狂暴塔拉斯",
    "nameEn": "Taras the Fierce",
    "affinity": "void",
    "rarity": "legendary",
    "role": "主力輸出",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "生命靈氣",
      "極限直傷",
      "悍將塔拉斯"
    ],
    "noteZh": "極高直接傷害與生命靈氣，無最大生命值傷害限制問題。",
    "igid": "7490",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "cardiel",
    "nameZh": "卡迪爾",
    "nameEn": "Cardiel",
    "affinity": "void",
    "rarity": "legendary",
    "role": "聯合攻擊 / 淨化 / 死亡復活",
    "aura": {
      "type": "SPD",
      "value": 19,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度 +19%"
    },
    "warnings": [
      "ally_attack",
      "heal_passive"
    ],
    "tags": [
      "速度靈氣",
      "聯合攻擊",
      "淨化",
      "⚠️補血注意"
    ],
    "noteZh": "兼具速度靈氣、淨化與聯合攻擊；注意被動治療與聯合攻擊時隊友 A1 的減益風險。",
    "igid": "5760",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "lydia",
    "nameZh": "死妖女莉迪亞",
    "nameEn": "Lydia the Deathsiren",
    "affinity": "void",
    "rarity": "legendary",
    "role": "破防 / 虛弱 / 加速",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "免費傳說",
      "破防+虛弱",
      "靈氣不適用",
      "死音．莉迪亞"
    ],
    "noteZh": "極佳的平民深淵輔助與減益角，但注意其競技場靈氣在深淵不會生效。",
    "igid": "4710",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "mithrala",
    "nameZh": "米斯拉拉",
    "nameEn": "Mithrala Lifebane",
    "affinity": "void",
    "rarity": "legendary",
    "role": "淨化 / 護盾 / 增攻防",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [],
    "tags": [
      "免費傳說",
      "命中靈氣",
      "淨化護盾",
      "穩定安全",
      "密瑟拉",
      "密瑟拉．殺生"
    ],
    "noteZh": "幾乎無副作用的頂尖平民輔助，提供全隊淨化、護盾、增攻增防與 80 命中靈氣。",
    "igid": "6740",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "acrizia",
    "nameZh": "阿克里齊亞",
    "nameEn": "Acrizia",
    "affinity": "void",
    "rarity": "legendary",
    "role": "最大生命值輸出",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [
      "max_hp"
    ],
    "tags": [
      "⚠️全技能最大生命值護盾期無效",
      "阿克里加"
    ],
    "noteZh": "因 BOSS 護盾期間免疫敵方最大生命值傷害，且破盾後單次上限 5%，表現大幅受限。",
    "igid": "4720",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "siphi",
    "nameZh": "失落新娘希菲",
    "nameEn": "Siphi the Lost Bride",
    "affinity": "void",
    "rarity": "legendary",
    "role": "加速 / 封鎖減益 / 復活",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "防禦靈氣",
      "封鎖減益",
      "⚠️被動補血護盾期慎用",
      "迷失新娘瑟妃"
    ],
    "noteZh": "提供防禦靈氣、加速與封鎖減益；但被動每回合補血在非虛空盾期間會反傷隊友。",
    "igid": "4750",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "arbiter",
    "nameZh": "審判者",
    "nameEn": "Arbiter",
    "affinity": "void",
    "rarity": "legendary",
    "role": "拉條 / 增攻 / 復活",
    "aura": {
      "type": "SPD",
      "value": 30,
      "scope": "arena",
      "labelZh": "競技場 速度 +30% (無效)"
    },
    "warnings": [],
    "tags": [
      "拉條復活",
      "⚠️競技場靈氣於深淵無效"
    ],
    "noteZh": "可作純拉條與全隊復活使用，但切記其 30% 速度靈氣僅限競技場，在深淵完全無效！",
    "igid": "3560",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "krisk",
    "nameZh": "永恆者克里斯克",
    "nameEn": "Krisk the Ageless",
    "affinity": "void",
    "rarity": "legendary",
    "role": "減傷 / 聯合保護 / 降攻防",
    "aura": {
      "type": "HP",
      "value": 33,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命 +33%"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "全戰鬥生命靈氣",
      "護盾保護",
      "⚠️持續治療注意",
      "不老克萊斯克"
    ],
    "noteZh": "提供全隊護盾、加速與降攻防；注意 A2 持續治療在非虛空盾期間的風險。",
    "igid": "3670",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "geomancer",
    "nameZh": "地卜師",
    "nameEn": "Geomancer",
    "affinity": "force",
    "rarity": "epic",
    "role": "輸出 / 減傷",
    "aura": {
      "type": "HP",
      "value": 25,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命 +25%"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "史詩神角",
      "被動反傷減傷",
      "地底占卜師",
      "地占"
    ],
    "noteZh": "A3 燃燒請在護盾關閉或力量盾時施放，避免非匹配護盾期將減益反轉為 BOSS 增益。",
    "igid": "4880",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rector_drath",
    "nameZh": "女院長德拉斯",
    "nameEn": "Rector Drath",
    "affinity": "force",
    "rarity": "epic",
    "role": "復活 / 治療輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 抗性 (無效)"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "復活",
      "降攻",
      "⚠️自動補血護盾期慎用",
      "德拉斯教母"
    ],
    "noteZh": "擁有強大復活與降攻，但被動補血與持續治療在非力量護盾期間會對隊友造成傷害，務必手動控技！",
    "igid": "4810",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "uugo",
    "nameZh": "烏戈",
    "nameEn": "Uugo",
    "affinity": "magic",
    "rarity": "epic",
    "role": "破防 / 封鎖增益 / 淨化",
    "aura": null,
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "史詩神角",
      "封鎖增益",
      "淨化減益",
      "烏果"
    ],
    "noteZh": "A2 提供破防與封鎖增益，A3 可淨化失明；注意 A3 帶有治療效果，非魔法盾期間慎開。",
    "igid": "5600",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "royal_guard",
    "nameZh": "皇家侍衛",
    "nameEn": "Royal Guard",
    "affinity": "magic",
    "rarity": "epic",
    "role": "最大生命值輸出",
    "aura": {
      "type": "ATK",
      "value": 35,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 +35% (無效)"
    },
    "warnings": [
      "max_hp"
    ],
    "tags": [
      "⚠️最大生命值傷害護盾期無效",
      "靈氣不適用"
    ],
    "noteZh": "護盾期間敵方最大生命值傷害為 0，破盾後單次上限也僅 5% BOSS 血量。",
    "igid": "130",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "seeker",
    "nameZh": "追尋者",
    "nameEn": "Seeker",
    "affinity": "magic",
    "rarity": "epic",
    "role": "拉條 / 增攻",
    "aura": {
      "type": "DEF",
      "value": 30,
      "scope": "arena",
      "labelZh": "競技場 防禦 +30% (無效)"
    },
    "warnings": [],
    "tags": [
      "高速拉條",
      "增攻",
      "死亡獵人"
    ],
    "noteZh": "極佳的拉條與增攻史詩角，可大幅加快全隊出手與打眼睛頻率。",
    "igid": "1120",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "deacon",
    "nameZh": "執事阿姆斯特朗",
    "nameEn": "Deacon Armstrong",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "拉條 / 破防",
    "aura": {
      "type": "SPD",
      "value": 19,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度 +19%"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "史詩神角",
      "全戰鬥速度靈氣",
      "破防拉條",
      "阿姆斯壯執事"
    ],
    "noteZh": "平民最容易取得的全戰鬥 19% 速度靈氣，注意 A2 破防勿在非精神盾期施放。",
    "igid": "3870",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "fahrakin",
    "nameZh": "胖子法拉金",
    "nameEn": "Fahrakin the Fat",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "聯合攻擊 / 破防",
    "aura": null,
    "warnings": [
      "ally_attack",
      "debuff_shield"
    ],
    "tags": [
      "史詩聯合攻擊",
      "暴傷暴率增益",
      "胖子"
    ],
    "noteZh": "平民聯合攻擊神角，護盾期間請將聯合攻擊點在觸手眼睛上。",
    "igid": "5660",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "fayne",
    "nameZh": "費恩",
    "nameEn": "Fayne",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輸出 / 破防 / 降攻",
    "aura": null,
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "史詩輸出",
      "破防虛弱降攻",
      "菲恩"
    ],
    "noteZh": "集齊破防、虛弱、降攻於一身的史詩角，身板較脆需搭配保護角。",
    "igid": "5300",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "demytha",
    "nameZh": "德米莎",
    "nameEn": "Demytha",
    "affinity": "void",
    "rarity": "epic",
    "role": "延長增益 / 格擋傷害",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "延長增益",
      "⚠️A2/A3補血注意"
    ],
    "noteZh": "可延長全隊增益，但注意格擋傷害在護盾期會被無視，且技能含治療效果。",
    "igid": "6510",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "godseeker_aniri",
    "nameZh": "尋神者阿尼莉",
    "nameEn": "Godseeker Aniri",
    "affinity": "void",
    "rarity": "epic",
    "role": "復活 / 延長增益",
    "aura": null,
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "被動保底復活",
      "延長增益",
      "⚠️補血注意",
      "尋神者．阿妮莉"
    ],
    "noteZh": "極穩定的史詩復活輔助，注意主動治療技能需避開非虛空盾期間。",
    "igid": "5790",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "maneater",
    "nameZh": "食人魔",
    "nameEn": "Maneater",
    "affinity": "void",
    "rarity": "epic",
    "role": "封鎖減益 / 降攻",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "封鎖減益",
      "A1降攻",
      "食人獸"
    ],
    "noteZh": "BOSS 護盾期間無視不死 Buff，但 A3 仍可提供封鎖減益防失明。",
    "igid": "1070",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "kael",
    "nameZh": "凱爾",
    "nameEn": "Kael",
    "affinity": "magic",
    "rarity": "rare",
    "role": "初期輸出",
    "aura": {
      "type": "HP",
      "value": 15,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命 +15%"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "開局三傻",
      "簡單難度可用"
    ],
    "noteZh": "BOSS 免疫 90% 毒傷，但初期帳號在簡單/普通難度仍可作為魔法輸出湊數。",
    "igid": "1510",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "apothecary",
    "nameZh": "藥劑師",
    "nameEn": "Apothecary",
    "affinity": "magic",
    "rarity": "rare",
    "role": "加速 / 拉條 / 單補",
    "aura": {
      "type": "DEF",
      "value": 21,
      "scope": "dungeons",
      "labelZh": "地城 防禦 +21% (無效)"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "三段A1打眼快",
      "全隊加速",
      "⚠️A2補血注意",
      "煉金師"
    ],
    "noteZh": "平民稀有神角！A1 三段攻擊配合巨人殺手實用，全隊加速拉條極強；非魔法盾時勿開 A2 治療。",
    "igid": "30",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "heiress",
    "nameZh": "女繼承人",
    "nameEn": "Heiress",
    "affinity": "force",
    "rarity": "rare",
    "role": "全隊淨化 / 加速",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "可刷圖取得",
      "全隊淨化+加速",
      "解失明",
      "嗣女"
    ],
    "noteZh": "可刷關卡取得的稀有神角！A2 提供全隊解除減益與加速，且無補血反傷副作用。",
    "igid": "390",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "coldheart",
    "nameZh": "冷心",
    "nameEn": "Coldheart",
    "affinity": "void",
    "rarity": "rare",
    "role": "四段A1 / 最大生命值",
    "aura": null,
    "warnings": [
      "max_hp"
    ],
    "tags": [
      "四段A1打眼",
      "⚠️A3最大生命值受限",
      "冰冷之心"
    ],
    "noteZh": "A3 最大生命值在護盾期無效且有 5% 上限，但 A1 四段攻擊極適合快速打擊眼睛次數。",
    "igid": "40",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "reliquary_tender",
    "nameZh": "聖物看守者",
    "nameEn": "Reliquary Tender",
    "affinity": "void",
    "rarity": "rare",
    "role": "淨化 / 復活",
    "aura": null,
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "全隊淨化",
      "單體復活",
      "⚠️持續治療注意",
      "聖物之妖精"
    ],
    "noteZh": "平民好用的虛空稀有淨化兼復活角，注意 A2 會在淨化後附加持續治療。",
    "igid": "3620",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "pain_keeper",
    "nameZh": "痛苦守護者",
    "nameEn": "Pain Keeper",
    "affinity": "void",
    "rarity": "rare",
    "role": "減冷卻",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [
      "heal_passive"
    ],
    "tags": [
      "全隊減冷卻",
      "⚠️A2全體補血注意",
      "苦痛守衛者"
    ],
    "noteZh": "A3 可減少全隊技能冷卻 1 回合，但 A2 全體治療需避開非虛空盾期間。",
    "igid": "3140",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "bellower",
    "nameZh": "咆哮者",
    "nameEn": "Bellower",
    "affinity": "void",
    "rarity": "rare",
    "role": "降攻 / 降防",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [
      "debuff_shield"
    ],
    "tags": [
      "AOE降攻防"
    ],
    "noteZh": "全技能皆為群體攻擊，減益技能需避開非虛空盾期間。",
    "igid": "2810",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8360_f1",
    "igid": "8360_f1",
    "nameZh": "機械師弗羅尼",
    "nameEn": "Frolni the Mechanist",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "弗羅尼"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_8470_f1",
    "igid": "8470_f1",
    "nameZh": "蟲巢領主阿非杜斯",
    "nameEn": "Aphidus The Hivelord",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "阿非杜斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_8720_f1",
    "igid": "8720_f1",
    "nameZh": "可怕的吉茲馬克",
    "nameEn": "Gizmak The Terrible",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "吉茲馬克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8840_f1",
    "igid": "8840_f1",
    "nameZh": "暗影盜賊納伊茲",
    "nameEn": "Nais the Shadowthief",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "納伊茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8970_f1",
    "igid": "8970_f1",
    "nameZh": "邪魅劇王科米杜斯",
    "nameEn": "Komidus Darksmile",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [],
    "tags": [
      "科米杜斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9270_f1",
    "igid": "9270_f1",
    "nameZh": "黑牙樹妖內爾",
    "nameEn": "Nell Blackteeth",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 100,
      "scope": "arena",
      "labelZh": "競技場 命中 +100"
    },
    "warnings": [],
    "tags": [
      "內爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9750_f1",
    "igid": "9750_f1",
    "nameZh": "聖女喬安",
    "nameEn": "Joan the Luminant",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "喬安"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10300_f1",
    "igid": "10300_f1",
    "nameZh": "白熊人阿恩",
    "nameEn": "Arne the White",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [],
    "tags": [
      "阿恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_10370_f1",
    "igid": "10370_f1",
    "nameZh": "血腥侯爵夫人米娜",
    "nameEn": "Blood Marchioness Mina",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "米娜"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_10920_f1",
    "igid": "10920_f1",
    "nameZh": "始祖",
    "nameEn": "The Primogenitor",
    "affinity": "magic",
    "rarity": "mythical",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8630_f1",
    "igid": "8630_f1",
    "nameZh": "太陽使者阿拉茲",
    "nameEn": "Alaz The Sunbearer",
    "affinity": "force",
    "rarity": "mythical",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "阿拉茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_8850_f1",
    "igid": "8850_f1",
    "nameZh": "血冠加琉斯",
    "nameEn": "Galleus Bloodcrest",
    "affinity": "force",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "加琉斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_9140_f1",
    "igid": "9140_f1",
    "nameZh": "龍魂阿什納",
    "nameEn": "Ash'nar Dragonsoul",
    "affinity": "force",
    "rarity": "mythical",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "阿什納"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9600_f1",
    "igid": "9600_f1",
    "nameZh": "王室之恥狄奧多西婭",
    "nameEn": "Theodosia the Disgraced",
    "affinity": "force",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "狄奧多西婭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_9680_f1",
    "igid": "9680_f1",
    "nameZh": "火之心．波拉拉",
    "nameEn": "Polara Fireheart",
    "affinity": "force",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "波拉拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9800_f1",
    "igid": "9800_f1",
    "nameZh": "貪婪的庫羅莎",
    "nameEn": "Kurosa The Covetous",
    "affinity": "force",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "庫羅莎"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9870_f1",
    "igid": "9870_f1",
    "nameZh": "紡月者阿拉喬亞",
    "nameEn": "Arachoa Moonspinner",
    "affinity": "force",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [],
    "tags": [
      "阿拉喬亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10490_f1",
    "igid": "10490_f1",
    "nameZh": "熔爐之心辛達",
    "nameEn": "Cinda Forgeheart",
    "affinity": "force",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "辛達"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_8220_f1",
    "igid": "8220_f1",
    "nameZh": "血槌加羅爾",
    "nameEn": "Gharol Bloodmaul",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "加羅爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_8240_f1",
    "igid": "8240_f1",
    "nameZh": "狼牙梅佐梅爾",
    "nameEn": "Mezomel Luperfang",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "梅佐梅爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8520_f1",
    "igid": "8520_f1",
    "nameZh": "不羈者卡內基",
    "nameEn": "Karnage the Anarch",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "卡內基"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_8570_f1",
    "igid": "8570_f1",
    "nameZh": "安德羅克閣下",
    "nameEn": "Androc the Glorious",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "安德羅克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_8710_f1",
    "igid": "8710_f1",
    "nameZh": "卡拉米圖斯",
    "nameEn": "The Calamitus",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_9320_f1",
    "igid": "9320_f1",
    "nameZh": "狼心菲約拉德",
    "nameEn": "Fjorad Wolfheart",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [],
    "tags": [
      "菲約拉德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_9990_f1",
    "igid": "9990_f1",
    "nameZh": "重生者安娜克西亞",
    "nameEn": "Anaxia the Reborn",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "安娜克西亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_10420_f1",
    "igid": "10420_f1",
    "nameZh": "孤傲者薩布蕾爾",
    "nameEn": "Sabrael the Distant",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "薩布蕾爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_10630_f1",
    "igid": "10630_f1",
    "nameZh": "滅魔者海因里克",
    "nameEn": "Heinrik Demondoom",
    "affinity": "spirit",
    "rarity": "mythical",
    "role": "防禦",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "海因里克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_570",
    "igid": "570",
    "nameZh": "瑞伊",
    "nameEn": "Rae",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_910",
    "igid": "910",
    "nameZh": "查普福德勳爵",
    "nameEn": "Lord Champfort",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_970",
    "igid": "970",
    "nameZh": "大個子",
    "nameEn": "Big 'Un",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 90,
      "scope": "dungeons",
      "labelZh": "地城 命中 +90"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_1360",
    "igid": "1360",
    "nameZh": "異形飛龍",
    "nameEn": "Dracomorph",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1440",
    "igid": "1440",
    "nameZh": "凱瑪王子",
    "nameEn": "Prince Kymar",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1790",
    "igid": "1790",
    "nameZh": "諾格",
    "nameEn": "Norog",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2050",
    "igid": "2050",
    "nameZh": "塔的羅切得",
    "nameEn": "Roshcard the Tower",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "羅切得"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2360",
    "igid": "2360",
    "nameZh": "艾倫娜莉雅",
    "nameEn": "Elenaril",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_2390",
    "igid": "2390",
    "nameZh": "賽斯莉雅",
    "nameEn": "Sethallia",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2530",
    "igid": "2530",
    "nameZh": "戰爭之母",
    "nameEn": "War Mother",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 65,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +65"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2550",
    "igid": "2550",
    "nameZh": "阿爾坦",
    "nameEn": "Altan",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2600",
    "igid": "2600",
    "nameZh": "伊格納修",
    "nameEn": "Ignatius",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2710",
    "igid": "2710",
    "nameZh": "長鬍鬥士",
    "nameEn": "Longbeard",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2720",
    "igid": "2720",
    "nameZh": "粉碎爵士哈肯",
    "nameEn": "Hakkorhn Smashlord",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "哈肯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_3190",
    "igid": "3190",
    "nameZh": "墓地之王古拉爾",
    "nameEn": "Crypt-King Graal",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3530",
    "igid": "3530",
    "nameZh": "暴君犀利莫",
    "nameEn": "Tyrant Ixlimor",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3680",
    "igid": "3680",
    "nameZh": "血跡斑斑的古洛哈",
    "nameEn": "Grohak the Bloodied",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "古洛哈"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_3830",
    "igid": "3830",
    "nameZh": "天選者來娜奇",
    "nameEn": "Lanakis the Chosen",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "來娜奇"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3930",
    "igid": "3930",
    "nameZh": "女巫之臂克雷拉",
    "nameEn": "Kreela Witch-Arm",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "克雷拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4040",
    "igid": "4040",
    "nameZh": "弗里",
    "nameEn": "Foli",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_4110",
    "igid": "4110",
    "nameZh": "火鬚提拉",
    "nameEn": "Teela Goremane",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4260",
    "igid": "4260",
    "nameZh": "金錘特蘭達",
    "nameEn": "Trunda Giltmallet",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "特蘭達"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4920",
    "igid": "4920",
    "nameZh": "腐蝕者科維斯",
    "nameEn": "Corvis the Corruptor",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "科維斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_4970",
    "igid": "4970",
    "nameZh": "幸運的基里安",
    "nameEn": "Cillian the Lucky",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4980",
    "igid": "4980",
    "nameZh": "齋藤",
    "nameEn": "Saito",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5010",
    "igid": "5010",
    "nameZh": "德拉克斯的鐮刀",
    "nameEn": "Scyl of the Drakes",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5350",
    "igid": "5350",
    "nameZh": "歸魂納爾瑪",
    "nameEn": "Narma the Returned",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "dungeons",
      "labelZh": "地城 命中 +80"
    },
    "warnings": [],
    "tags": [
      "納爾瑪"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_5370",
    "igid": "5370",
    "nameZh": "伊利蓋亞斯",
    "nameEn": "Elegaius",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5530",
    "igid": "5530",
    "nameZh": "皮克斯妮爾",
    "nameEn": "Pyxniel",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_5550",
    "igid": "5550",
    "nameZh": "麻醉師諾克特",
    "nameEn": "Noct the Paralyzer",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "諾克特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_5560",
    "igid": "5560",
    "nameZh": "洛克斯安姆",
    "nameEn": "Roxam",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_5780",
    "igid": "5780",
    "nameZh": "阿斯特隆",
    "nameEn": "Astralon",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5800",
    "igid": "5800",
    "nameZh": "女伯爵．麗克斯",
    "nameEn": "Countess Lix",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5830",
    "igid": "5830",
    "nameZh": "真太郎",
    "nameEn": "Jintoro",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6080",
    "igid": "6080",
    "nameZh": "赫恩迪格",
    "nameEn": "Hurndig",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_6090",
    "igid": "6090",
    "nameZh": "基米夫人",
    "nameEn": "Lady Kimi",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6260",
    "igid": "6260",
    "nameZh": "巴沙塔",
    "nameEn": "Ba Satha",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_6440",
    "igid": "6440",
    "nameZh": "骷髏死神達納格",
    "nameEn": "Danag Skullreap",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "達納格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_6540",
    "igid": "6540",
    "nameZh": "高盾西格蒙德",
    "nameEn": "Sigmund the Highshield",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "西格蒙德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6550",
    "igid": "6550",
    "nameZh": "幻影射手亞歷山大",
    "nameEn": "Aleksandr the Sharpshooter",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "亞歷山大"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_6830",
    "igid": "6830",
    "nameZh": "歐巴丁族父",
    "nameEn": "Opardin Clanfather",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "歐巴丁"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_6840",
    "igid": "6840",
    "nameZh": "霍爾斯林",
    "nameEn": "Holsring",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_7070",
    "igid": "7070",
    "nameZh": "快活蓋烏斯",
    "nameEn": "Gaius the Gleeful",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "蓋烏斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7080",
    "igid": "7080",
    "nameZh": "特魯瓦特",
    "nameEn": "Truath",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7140",
    "igid": "7140",
    "nameZh": "赫弗拉克",
    "nameEn": "Hephraak",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_7210",
    "igid": "7210",
    "nameZh": "神母納斯",
    "nameEn": "Shemnath",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7230",
    "igid": "7230",
    "nameZh": "亞歷克斯",
    "nameEn": "Arix",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7240",
    "igid": "7240",
    "nameZh": "克羅南",
    "nameEn": "Crohnam",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_7250",
    "igid": "7250",
    "nameZh": "盔甲銅人戈弗雷",
    "nameEn": "Goffred Brassclad",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "戈弗雷"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7330",
    "igid": "7330",
    "nameZh": "摩莉甘",
    "nameEn": "Morrigaine",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_7350",
    "igid": "7350",
    "nameZh": "三智奈木",
    "nameEn": "Michinaki",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_7360",
    "igid": "7360",
    "nameZh": "龍達",
    "nameEn": "Ronda",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_7390",
    "igid": "7390",
    "nameZh": "高爾科巴國王",
    "nameEn": "King Gallcobar",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7680",
    "igid": "7680",
    "nameZh": "奧伊拉",
    "nameEn": "Oella",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7850",
    "igid": "7850",
    "nameZh": "拉澤瓦格",
    "nameEn": "Razelvarg",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_7860",
    "igid": "7860",
    "nameZh": "阿爾塔克",
    "nameEn": "Artak",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_8160",
    "igid": "8160",
    "nameZh": "伊斯林總司令",
    "nameEn": "Strategos Islin",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "伊斯林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8260",
    "igid": "8260",
    "nameZh": "貓熊班布斯",
    "nameEn": "Bambus Fourleaf",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "班布斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8590",
    "igid": "8590",
    "nameZh": "大劍師雷狼龍",
    "nameEn": "Zinogre Blademaster",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_8670",
    "igid": "8670",
    "nameZh": "幽靈女王安科拉",
    "nameEn": "Wight Queen Ankora",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "安科拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8760",
    "igid": "8760",
    "nameZh": "阿拉維亞之刃法伊娜",
    "nameEn": "Fyna, Blade of Aravia",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "法伊娜"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8800",
    "igid": "8800",
    "nameZh": "城牆首領奧索里安",
    "nameEn": "Wallmaster Othorion",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "奧索里安"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8880",
    "igid": "8880",
    "nameZh": "真理之盾吉婭斯",
    "nameEn": "Giath the Truthshield",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "吉婭斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8910",
    "igid": "8910",
    "nameZh": "毒液師維祖格",
    "nameEn": "Vizug the Noxious",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "維祖格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9110",
    "igid": "9110",
    "nameZh": "半身惡魔斯科里德",
    "nameEn": "Skorid the Halfspawn",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "斯科里德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9230",
    "igid": "9230",
    "nameZh": "根腐箭士考爾特",
    "nameEn": "Caoilte the Asharrow",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "考爾特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9300",
    "igid": "9300",
    "nameZh": "獵巫者漢塞爾",
    "nameEn": "Hansel Witchhunter",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "漢塞爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9340",
    "igid": "9340",
    "nameZh": "希曼",
    "nameEn": "He-Man",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9490",
    "igid": "9490",
    "nameZh": "流浪者愛麗絲",
    "nameEn": "Alice the Wanderer",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "愛麗絲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9610",
    "igid": "9610",
    "nameZh": "拯救者哲也",
    "nameEn": "Tetsuya the Deliverer",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "哲也"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_9720",
    "igid": "9720",
    "nameZh": "收割者克林",
    "nameEn": "Kerin the Harvester",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "arena",
      "labelZh": "競技場 命中 +80"
    },
    "warnings": [],
    "tags": [
      "克林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_9880",
    "igid": "9880",
    "nameZh": "褻瀆者奧斯格倫",
    "nameEn": "Osgrun the Defiler",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "奧斯格倫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_9890",
    "igid": "9890",
    "nameZh": "首席總督阿莫可",
    "nameEn": "Amoch the First Satrap",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "阿莫可"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_9910",
    "igid": "9910",
    "nameZh": "斷喉者克羅卡德",
    "nameEn": "Kro'khad the Throatripper",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "克羅卡德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9930",
    "igid": "9930",
    "nameZh": "艾波．歐尼爾",
    "nameEn": "April O'Neil",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "艾波"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9950",
    "igid": "9950",
    "nameZh": "多納太羅",
    "nameEn": "Donatello",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "唐尼"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_10020",
    "igid": "10020",
    "nameZh": "嵌石者希洛科",
    "nameEn": "Xiloco the Encrusted",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "希洛科"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_10120",
    "igid": "10120",
    "nameZh": "異形",
    "nameEn": "Xenomorph",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10250",
    "igid": "10250",
    "nameZh": "卡珊德拉",
    "nameEn": "Kassandra",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10330",
    "igid": "10330",
    "nameZh": "維斯特爾．里弗索恩",
    "nameEn": "Vestele Riverthorn",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "維斯特爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10390",
    "igid": "10390",
    "nameZh": "光榮的帕拉斯",
    "nameEn": "Glorious Pallas",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "帕拉斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10430",
    "igid": "10430",
    "nameZh": "蛛網占卜師瑪瓦拉",
    "nameEn": "Mavara the Web Diviner",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "瑪瓦拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10440",
    "igid": "10440",
    "nameZh": "牧羊人菲莫",
    "nameEn": "Phemo the Shepherd",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "菲莫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10470",
    "igid": "10470",
    "nameZh": "非凡者貝爾德",
    "nameEn": "Baerd the Broad",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "貝爾德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10530",
    "igid": "10530",
    "nameZh": "黑暗先知格魯薩",
    "nameEn": "Grugtha Darkseer",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "格魯薩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_10600",
    "igid": "10600",
    "nameZh": "均衡者瓦拉林",
    "nameEn": "Vallaryn the Equalizer",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "瓦拉林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_10660",
    "igid": "10660",
    "nameZh": "牙魔薩爾蓋茲",
    "nameEn": "Xalgaze Fangwall",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "薩爾蓋茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_10670",
    "igid": "10670",
    "nameZh": "灼眼卡米爾",
    "nameEn": "Khamir Scald-eye",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "卡米爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_10710",
    "igid": "10710",
    "nameZh": "膽小獅",
    "nameEn": "The Cowardly Lion",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_10720",
    "igid": "10720",
    "nameZh": "錫樵夫",
    "nameEn": "The Tin Woodman",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10770",
    "igid": "10770",
    "nameZh": "堅守者瑟拉莉亞",
    "nameEn": "Thralia, She Who Stands",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "瑟拉莉亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_10790",
    "igid": "10790",
    "nameZh": "錘角泰拉",
    "nameEn": "Thayla Hammerhorn",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "泰拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_10840",
    "igid": "10840",
    "nameZh": "心靈爬行者奧瑞尼克斯",
    "nameEn": "Orynyx Mindcrawler",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "奧瑞尼克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10860",
    "igid": "10860",
    "nameZh": "斬首者沃特",
    "nameEn": "Vott Head-lopper",
    "affinity": "magic",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "沃特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_370",
    "igid": "370",
    "nameZh": "黑騎士",
    "nameEn": "Black Knight",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_410",
    "igid": "410",
    "nameZh": "綠焰冥王",
    "nameEn": "Skartorsis",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_920",
    "igid": "920",
    "nameZh": "伏山",
    "nameEn": "Fu-Shan",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_940",
    "igid": "940",
    "nameZh": "戰爭酋長",
    "nameEn": "Warchief",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_980",
    "igid": "980",
    "nameZh": "元素巫妖",
    "nameEn": "Bystophus",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1770",
    "igid": "1770",
    "nameZh": "埃羅爾",
    "nameEn": "Errol",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1820",
    "igid": "1820",
    "nameZh": "嗜血亡靈",
    "nameEn": "Bloodgorged",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_2250",
    "igid": "2250",
    "nameZh": "希瑞曼妮",
    "nameEn": "Shirimani",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_2310",
    "igid": "2310",
    "nameZh": "修道院長",
    "nameEn": "Abbess",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2330",
    "igid": "2330",
    "nameZh": "羅巴",
    "nameEn": "Robar",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +80"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_2750",
    "igid": "2750",
    "nameZh": "洛那沙利",
    "nameEn": "Lonatharil",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_2980",
    "igid": "2980",
    "nameZh": "旋風坎特拉",
    "nameEn": "Kantra the Cyclone",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "坎特拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3170",
    "igid": "3170",
    "nameZh": "德克斯塔爾",
    "nameEn": "Drexthar Bloodtwin",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3480",
    "igid": "3480",
    "nameZh": "澤薇婭",
    "nameEn": "Zavia",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3610",
    "igid": "3610",
    "nameZh": "巴西利斯．洛安那斯",
    "nameEn": "Basileus Roanas",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3860",
    "igid": "3860",
    "nameZh": "斯卡格長老",
    "nameEn": "Elder Skarg",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3890",
    "igid": "3890",
    "nameZh": "曼羅尼斯",
    "nameEn": "Maranix",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3900",
    "igid": "3900",
    "nameZh": "萬能烏哥",
    "nameEn": "Mighty Ukko",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "烏哥"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_3990",
    "igid": "3990",
    "nameZh": "坎德拉奉",
    "nameEn": "Candraphon",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_4270",
    "igid": "4270",
    "nameZh": "山丘之王",
    "nameEn": "Mountain King",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4430",
    "igid": "4430",
    "nameZh": "墳墓天使．西雅",
    "nameEn": "Thea the Tomb Angel",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4460",
    "igid": "4460",
    "nameZh": "龍鬥士斯塔圖思",
    "nameEn": "Staltus Dragonbane",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "斯塔圖思"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4590",
    "igid": "4590",
    "nameZh": "幻形者布拉庫斯",
    "nameEn": "Brakus the Shifter",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_4640",
    "igid": "4640",
    "nameZh": "綠鬍子古普塔克",
    "nameEn": "Gurptuk Moss-Beard",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_4780",
    "igid": "4780",
    "nameZh": "米娜亞",
    "nameEn": "Minaya",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4900",
    "igid": "4900",
    "nameZh": "哈莉瑪",
    "nameEn": "Harima",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_4950",
    "igid": "4950",
    "nameZh": "高洛天幕",
    "nameEn": "Gomlok Skyhide",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5020",
    "igid": "5020",
    "nameZh": "骷髏之王瓦爾格爾",
    "nameEn": "Skull Lord Var-Gall",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_5580",
    "igid": "5580",
    "nameZh": "加羅格國王",
    "nameEn": "King Garog",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5770",
    "igid": "5770",
    "nameZh": "火舌之女．西西亞",
    "nameEn": "Sicia Flametongue",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "西西亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5820",
    "igid": "5820",
    "nameZh": "醉仙耀志",
    "nameEn": "Yoshi the Drunkard",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "耀志"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_5990",
    "igid": "5990",
    "nameZh": "海里爾",
    "nameEn": "Helior",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6100",
    "igid": "6100",
    "nameZh": "諾貝爾",
    "nameEn": "Nobel",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6220",
    "igid": "6220",
    "nameZh": "殘暴維舒爾",
    "nameEn": "Versulf the Grim",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "維舒爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6300",
    "igid": "6300",
    "nameZh": "母神賽博爾",
    "nameEn": "Mother Cybele",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6310",
    "igid": "6310",
    "nameZh": "封印者瓦薩爾",
    "nameEn": "Vasal of the Seal",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "瓦薩爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6470",
    "igid": "6470",
    "nameZh": "王后薇瑟",
    "nameEn": "Wythir the Crowned",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "薇瑟"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6710",
    "igid": "6710",
    "nameZh": "酸沼毒師古爾達",
    "nameEn": "Guurda Bogbrew",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [
      "古爾達"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_6750",
    "igid": "6750",
    "nameZh": "靈魂使者葛莉絲",
    "nameEn": "Gliseah Soulguide",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "葛莉絲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_6880",
    "igid": "6880",
    "nameZh": "博拉加長老",
    "nameEn": "Boragar the Elder",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "博拉加"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7000",
    "igid": "7000",
    "nameZh": "格隆哈爾",
    "nameEn": "Gronjarr",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7010",
    "igid": "7010",
    "nameZh": "幸運的納里",
    "nameEn": "Nari the Lucky",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "納里"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7040",
    "igid": "7040",
    "nameZh": "克羅麥克斯．月之血",
    "nameEn": "Cromax Moonblood",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "克羅麥克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7090",
    "igid": "7090",
    "nameZh": "終極亡靈騎士",
    "nameEn": "Ultimate Deathknight",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_7100",
    "igid": "7100",
    "nameZh": "德莉安娜",
    "nameEn": "Deliana",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_7380",
    "igid": "7380",
    "nameZh": "綠松護衛魯亞克",
    "nameEn": "Greenwarden Ruarc",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "魯亞克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7480",
    "igid": "7480",
    "nameZh": "鼠國王格尼沙克",
    "nameEn": "Gnishak Verminlord",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "格尼沙克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_7580",
    "igid": "7580",
    "nameZh": "喪鐘科魯加爾",
    "nameEn": "Korugar Death-Bell",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "科魯加爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_7610",
    "igid": "7610",
    "nameZh": "燒焦樹魔希爾莎",
    "nameEn": "Searsha the Charred",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "希爾莎"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7940",
    "igid": "7940",
    "nameZh": "猩紅圓號阿爾斯格",
    "nameEn": "Alsgor Crimsonhorn",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "阿爾斯格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_8000",
    "igid": "8000",
    "nameZh": "達姬",
    "nameEn": "Tatsu",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_8380",
    "igid": "8380",
    "nameZh": "小丑蒂米特",
    "nameEn": "Timit the Fool",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +50"
    },
    "warnings": [],
    "tags": [
      "蒂米特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_8490",
    "igid": "8490",
    "nameZh": "戰士公主西娜",
    "nameEn": "Xena: Warrior Princess",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "西娜"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_8560",
    "igid": "8560",
    "nameZh": "沉默者格溫多林",
    "nameEn": "Gwyndolin the Silent",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "格溫多林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8650",
    "igid": "8650",
    "nameZh": "天母莫德",
    "nameEn": "Highmother Maud",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "莫德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_8780",
    "igid": "8780",
    "nameZh": "夢歌奧斯特麗德",
    "nameEn": "Eostrid Dreamsong",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "奧斯特麗德",
      "夢歌"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8810",
    "igid": "8810",
    "nameZh": "編年史家艾德琳",
    "nameEn": "Chronicler Adelyn",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "艾德琳"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_8860",
    "igid": "8860",
    "nameZh": "沙丘領主格雷戈",
    "nameEn": "Dune Lord Greggor",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "格雷戈"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_8890",
    "igid": "8890",
    "nameZh": "地窖守護者威克斯韋爾",
    "nameEn": "Vault Keeper Wixwell",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "威克斯韋爾",
      "老頭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_8900",
    "igid": "8900",
    "nameZh": "融水王子葛萊卡德",
    "nameEn": "Glaicad of the Meltwater",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "葛萊卡德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8930",
    "igid": "8930",
    "nameZh": "化身",
    "nameEn": "The Incarnate",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8940",
    "igid": "8940",
    "nameZh": "黑連枷馬蒂亞斯",
    "nameEn": "Mathias Blackflail",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "馬蒂亞斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9100",
    "igid": "9100",
    "nameZh": "狼群首領沙耶克",
    "nameEn": "Packmaster Shy'ek",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "沙耶克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9150",
    "igid": "9150",
    "nameZh": "自由行者博林特",
    "nameEn": "Bolint Freewalker",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "博林特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_9180",
    "igid": "9180",
    "nameZh": "織命者芙蕾雅",
    "nameEn": "Freyja Fateweaver",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "芙蕾雅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_9210",
    "igid": "9210",
    "nameZh": "野王阿拉加茲",
    "nameEn": "Aragaz Wyldking",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "阿拉加茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9240",
    "igid": "9240",
    "nameZh": "女族長扎古納",
    "nameEn": "Matriarch Zarguna",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "扎古納"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9250",
    "igid": "9250",
    "nameZh": "釀酒衛士耶羅波安",
    "nameEn": "Brewguard Jeroboam",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "耶羅波安"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9280",
    "igid": "9280",
    "nameZh": "武爾卡諾斯．福莫爾",
    "nameEn": "Vulkanos Fumor",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "武爾卡諾斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9310",
    "igid": "9310",
    "nameZh": "滅巫者格蕾特",
    "nameEn": "Gretel Hagbane",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "格蕾特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9360",
    "igid": "9360",
    "nameZh": "燒焦者克拉克林",
    "nameEn": "Craklin the Blackened",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "克拉克林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9400",
    "igid": "9400",
    "nameZh": "蟲語者齊克利克",
    "nameEn": "Swarmspeaker Zyclic",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "齊克利克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_9480",
    "igid": "9480",
    "nameZh": "洛桑．克勒斯",
    "nameEn": "Losan K'Leth",
    "affinity": "force",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "克勒斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_9510",
    "igid": "9510",
    "nameZh": "瘋帽客",
    "nameEn": "Mad Hatter",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "帽客"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_9530",
    "igid": "9530",
    "nameZh": "紅心騎士",
    "nameEn": "Knave of Hearts",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_9560",
    "igid": "9560",
    "nameZh": "舞者愛斯梅",
    "nameEn": "Esme the Dancer",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "愛斯梅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_9570",
    "igid": "9570",
    "nameZh": "敲鐘人莫多",
    "nameEn": "Modo of the Peal",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "莫多"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9640",
    "igid": "9640",
    "nameZh": "沙丘先驅扎哈里斯",
    "nameEn": "Dune Herald Zaharis",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "扎哈里斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_9650",
    "igid": "9650",
    "nameZh": "斧王塔斯克爾",
    "nameEn": "First Ax Tuskkor",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "塔斯克爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9760",
    "igid": "9760",
    "nameZh": "蛇女普雷瓦",
    "nameEn": "Praeva the Slitherer",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "普雷瓦"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9810",
    "igid": "9810",
    "nameZh": "獨翼精靈萊米尼西",
    "nameEn": "Leminisi the Gold-wing",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "萊米尼西"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9840",
    "igid": "9840",
    "nameZh": "臭鬍子索林",
    "nameEn": "Tholin Foulbeard",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "索林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_9970",
    "igid": "9970",
    "nameZh": "拉斐爾",
    "nameEn": "Raphael",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "拉夫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_10060",
    "igid": "10060",
    "nameZh": "終極戰士",
    "nameEn": "Predator",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_10080",
    "igid": "10080",
    "nameZh": "血色瑪利亞",
    "nameEn": "Sanguine Maria",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "瑪利亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_10100",
    "igid": "10100",
    "nameZh": "奴隸之母維納莉西亞",
    "nameEn": "Venalicia Thrallmother",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "維納莉西亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_10180",
    "igid": "10180",
    "nameZh": "冰魔雪政",
    "nameEn": "Yukimasa, Demon of Ice",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "雪政"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_10200",
    "igid": "10200",
    "nameZh": "冰霜使者希爾維",
    "nameEn": "Hilvi the Rime-called",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "希爾維",
      "冰女矮"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_10260",
    "igid": "10260",
    "nameZh": "巴辛姆．伊本．伊沙克",
    "nameEn": "Basim",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊力靈氣"
    },
    "warnings": [],
    "tags": [
      "巴辛姆"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖教團 (Sacred Order)"
  },
  {
    "id": "rsl_10280",
    "igid": "10280",
    "nameZh": "愛德華．肯威",
    "nameEn": "Edward Kenway",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "愛德華"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10310",
    "igid": "10310",
    "nameZh": "暮光精靈諾杜婭",
    "nameEn": "Noldua the Gloaming",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "諾杜婭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10380",
    "igid": "10380",
    "nameZh": "冥焰凱伯倫",
    "nameEn": "Keberon the Underflame",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "凱伯倫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10450",
    "igid": "10450",
    "nameZh": "銅牛克諾森",
    "nameEn": "Knosson the Bronze Bull",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "arena",
      "labelZh": "競技場 命中 +80"
    },
    "warnings": [],
    "tags": [
      "克諾森"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10460",
    "igid": "10460",
    "nameZh": "雙皮科斯克",
    "nameEn": "Kosk of Two Skins",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "科斯克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_10520",
    "igid": "10520",
    "nameZh": "鐘僧正弘",
    "nameEn": "Masahiro the Bell Monk",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "正弘"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_10570",
    "igid": "10570",
    "nameZh": "碎頭者瓦爾科斯",
    "nameEn": "Varkos Headsplitter",
    "affinity": "force",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "瓦爾科斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10580",
    "igid": "10580",
    "nameZh": "巢穴侍女哈吉巴",
    "nameEn": "Haggibah the Nestmaid",
    "affinity": "force",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "哈吉巴"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10760",
    "igid": "10760",
    "nameZh": "常飲者賽米奧斯",
    "nameEn": "Theimios the Everdrinker",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "賽米奧斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10900",
    "igid": "10900",
    "nameZh": "瓦萊里婭",
    "nameEn": "Valeria",
    "affinity": "force",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_90",
    "igid": "90",
    "nameZh": "亞特麗斯",
    "nameEn": "Astralith",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_240",
    "igid": "240",
    "nameZh": "堅定的盧加納",
    "nameEn": "Lugan the Steadfast",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "盧加納"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_350",
    "igid": "350",
    "nameZh": "墳墓爵士",
    "nameEn": "Tomb Lord",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "doom_tower",
      "labelZh": "末日之塔 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_440",
    "igid": "440",
    "nameZh": "斯普蒂默斯",
    "nameEn": "Septimus",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_930",
    "igid": "930",
    "nameZh": "瑪歇德",
    "nameEn": "Ma'Shalled",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_950",
    "igid": "950",
    "nameZh": "伊娃女王",
    "nameEn": "Queen Eva",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "伊娃"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_990",
    "igid": "990",
    "nameZh": "莫圖-麥卡巴",
    "nameEn": "Mortu-Macaab",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1430",
    "igid": "1430",
    "nameZh": "夏扎爾勛爵",
    "nameEn": "Lord Shazar",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1750",
    "igid": "1750",
    "nameZh": "萊桑德拉",
    "nameEn": "Lyssandra",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_1780",
    "igid": "1780",
    "nameZh": "殉教士",
    "nameEn": "Martyr",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1830",
    "igid": "1830",
    "nameZh": "內森瑞爾",
    "nameEn": "Nethril",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1900",
    "igid": "1900",
    "nameZh": "幽靈祭司",
    "nameEn": "Ghostborn",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 65,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +65"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_2320",
    "igid": "2320",
    "nameZh": "勇者理奇托夫",
    "nameEn": "Richtoff the Bold",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "理奇托夫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2440",
    "igid": "2440",
    "nameZh": "皇家獵人",
    "nameEn": "Royal Huntsman",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3510",
    "igid": "3510",
    "nameZh": "丘比德斯",
    "nameEn": "Cupidus",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3570",
    "igid": "3570",
    "nameZh": "綠精靈",
    "nameEn": "Shamrock",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3590",
    "igid": "3590",
    "nameZh": "斯尼克特拉克",
    "nameEn": "Sniktraak",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_3800",
    "igid": "3800",
    "nameZh": "卡囤領主",
    "nameEn": "Suzerain Katonn",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3910",
    "igid": "3910",
    "nameZh": "獵頭者諾達爾",
    "nameEn": "Nogdar the Headhunter",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "諾達爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4080",
    "igid": "4080",
    "nameZh": "亞尼卡",
    "nameEn": "Yannica",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_4520",
    "igid": "4520",
    "nameZh": "魔莉坦卡爾德",
    "nameEn": "Maulie Tankard",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4560",
    "igid": "4560",
    "nameZh": "收割者傑克",
    "nameEn": "Harvest Jack",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4790",
    "igid": "4790",
    "nameZh": "枯瘦卓古爾",
    "nameEn": "Drokgul the Gaunt",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_4930",
    "igid": "4930",
    "nameZh": "破壞王參孫",
    "nameEn": "Samson the Masher",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "參孫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_5320",
    "igid": "5320",
    "nameZh": "威古卡爾",
    "nameEn": "Vergumkaar",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_5590",
    "igid": "5590",
    "nameZh": "寶石詛咒者．薩馬爾",
    "nameEn": "Samar Gemcursed",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "薩馬爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5670",
    "igid": "5670",
    "nameZh": "鋼鐵布拉戈",
    "nameEn": "Iron Brago",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5810",
    "igid": "5810",
    "nameZh": "武士源津",
    "nameEn": "Genzin",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_5980",
    "igid": "5980",
    "nameZh": "狩獵大師魯爾",
    "nameEn": "Ruel the Huntmaster",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "魯爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_6210",
    "igid": "6210",
    "nameZh": "毀滅者瓦爾",
    "nameEn": "Varl the Destroyer",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "瓦爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_6230",
    "igid": "6230",
    "nameZh": "克里奧特莉絲",
    "nameEn": "Cleopterix",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_6430",
    "igid": "6430",
    "nameZh": "喬庫",
    "nameEn": "Kyoku",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6450",
    "igid": "6450",
    "nameZh": "平斯洛伊大主教",
    "nameEn": "Archbishop Pinthroy",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_6460",
    "igid": "6460",
    "nameZh": "羅瑞克．龍誅",
    "nameEn": "Roric Wyrmbane",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "羅瑞克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_6640",
    "igid": "6640",
    "nameZh": "卡瓦拉斯",
    "nameEn": "Kalvalax",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6690",
    "igid": "6690",
    "nameZh": "瑞夫馬塔布",
    "nameEn": "Raf-Matab",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_6700",
    "igid": "6700",
    "nameZh": "加穆蘭",
    "nameEn": "Gamuran",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6760",
    "igid": "6760",
    "nameZh": "淞皮獸塔圖拉",
    "nameEn": "Tatura Rimehide",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "塔圖拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_6890",
    "igid": "6890",
    "nameZh": "獵狐者空戶",
    "nameEn": "Karato Foxhunter",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "空戶"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_7110",
    "igid": "7110",
    "nameZh": "涅克莫塔爾",
    "nameEn": "Nekmo Thaar",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_7120",
    "igid": "7120",
    "nameZh": "荊棘槌比瓦爾德",
    "nameEn": "Bivald of the Thorn",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "比瓦爾德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_7130",
    "igid": "7130",
    "nameZh": "拉加什",
    "nameEn": "Ragash",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_7190",
    "igid": "7190",
    "nameZh": "守望者琪拉",
    "nameEn": "Keeyra the Watcher",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "琪拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7220",
    "igid": "7220",
    "nameZh": "墓行者德倫",
    "nameEn": "Walking Tomb Dreng",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "德倫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7600",
    "igid": "7600",
    "nameZh": "巨蹄羅莉婭卡",
    "nameEn": "Greathoof Loriaca",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "羅莉婭卡"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_7690",
    "igid": "7690",
    "nameZh": "貝殼戰士烏爾坦",
    "nameEn": "Ultan of the Shell",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "烏爾坦"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7930",
    "igid": "7930",
    "nameZh": "女巨人傑特尼",
    "nameEn": "Jetni the Giant",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "傑特尼"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_7980",
    "igid": "7980",
    "nameZh": "齊天大聖孫悟空",
    "nameEn": "Sun Wukong",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "孫悟空"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_7990",
    "igid": "7990",
    "nameZh": "艾瑞斯夫人",
    "nameEn": "Lady of Ireth",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8150",
    "igid": "8150",
    "nameZh": "骨鋸紮格",
    "nameEn": "Jagg Bonesaw",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "紮格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_8390",
    "igid": "8390",
    "nameZh": "諷刺者卡婭",
    "nameEn": "Kaja the Wry",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "卡婭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_8400",
    "igid": "8400",
    "nameZh": "噬骸者克羅克瑪",
    "nameEn": "Krok'mar the Devourer",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "克羅克瑪"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_8480",
    "igid": "8480",
    "nameZh": "噬龍者烏吉爾",
    "nameEn": "Ugir the Wyrmeater",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "arena",
      "labelZh": "競技場 命中 +70"
    },
    "warnings": [],
    "tags": [
      "烏吉爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8540",
    "igid": "8540",
    "nameZh": "咆哮者布札爾",
    "nameEn": "Blizaar the Howler",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "布札爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8600",
    "igid": "8600",
    "nameZh": "殲世滅盡龍射手",
    "nameEn": "R. Nergigante Archer",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_8610",
    "igid": "8610",
    "nameZh": "大劍師煌黑籠",
    "nameEn": "Alatreon Blademaster",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8680",
    "igid": "8680",
    "nameZh": "壁壘之王阿塞林",
    "nameEn": "Acelin the Stalwart",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "阿塞林"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_8740",
    "igid": "8740",
    "nameZh": "大橡樹帕德萊格",
    "nameEn": "Grand Oak Padraig",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "帕德萊格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8790",
    "igid": "8790",
    "nameZh": "哀傷之劍法爾蒙德",
    "nameEn": "Falmond Mournsword",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "法爾蒙德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_8980",
    "igid": "8980",
    "nameZh": "泰奧克斯將軍",
    "nameEn": "Legate Teox",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "泰奧克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_9160",
    "igid": "9160",
    "nameZh": "欺詐者洛基",
    "nameEn": "Loki the Deceiver",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "洛基"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_9330",
    "igid": "9330",
    "nameZh": "幽靈王",
    "nameEn": "Skeletor",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_9350",
    "igid": "9350",
    "nameZh": "護民官赫拉克利特",
    "nameEn": "Tribune Herakletes",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "赫拉克利特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_9380",
    "igid": "9380",
    "nameZh": "破碎者斯托克",
    "nameEn": "Stokk the Broken",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "斯托克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9420",
    "igid": "9420",
    "nameZh": "高級守護者普利斯瑪",
    "nameEn": "High Keeper Prysma",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "普利斯瑪"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_9430",
    "igid": "9430",
    "nameZh": "清算者貝爾茲",
    "nameEn": "Belz the Reckoner",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "貝爾茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9500",
    "igid": "9500",
    "nameZh": "柴郡貓",
    "nameEn": "Cheshire Cat",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "柴郡"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9550",
    "igid": "9550",
    "nameZh": "黑牙上將",
    "nameEn": "Admiral Blacktusk",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "黑牙"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_9590",
    "igid": "9590",
    "nameZh": "激流海盜嵐",
    "nameEn": "Arashi the Riptide",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "嵐"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_9620",
    "igid": "9620",
    "nameZh": "娛樂之王法比安",
    "nameEn": "Lord Entertainer Fabian",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "法比安"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_9690",
    "igid": "9690",
    "nameZh": "劍歌者卡爾多",
    "nameEn": "Bladechorister Caldor",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "卡爾多"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9700",
    "igid": "9700",
    "nameZh": "審判官阿托爾",
    "nameEn": "Iudex Artor",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "阿托爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9710",
    "igid": "9710",
    "nameZh": "克獸者萊桑提爾",
    "nameEn": "Lysanthir",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦力靈氣"
    },
    "warnings": [],
    "tags": [
      "萊桑提爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_9770",
    "igid": "9770",
    "nameZh": "堅定不移的石山",
    "nameEn": "Ishiyama the Immovable",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "石山"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_9780",
    "igid": "9780",
    "nameZh": "玉石之王烏佐爾",
    "nameEn": "Uzol of the Jade",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "烏佐爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_9820",
    "igid": "9820",
    "nameZh": "叛逃者格拉科斯",
    "nameEn": "Gracchos Turn-drake",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "格拉科斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9830",
    "igid": "9830",
    "nameZh": "迷失者巴拉爾",
    "nameEn": "Balar the Lost",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [
      "巴拉爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9940",
    "igid": "9940",
    "nameZh": "米開朗基羅",
    "nameEn": "Michelangelo",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "米奇"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10050",
    "igid": "10050",
    "nameZh": "門衛格拉尼特",
    "nameEn": "Granyt Doorkeep",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "格拉尼特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_10130",
    "igid": "10130",
    "nameZh": "破壁者克羅茲",
    "nameEn": "Kroz Wallbreaker",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "克羅茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_10270",
    "igid": "10270",
    "nameZh": "埃齊歐．奧迪托雷",
    "nameEn": "Ezio Auditore",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "埃齊歐"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_10410",
    "igid": "10410",
    "nameZh": "勝利者佩洛普斯",
    "nameEn": "Pelops the Victor",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "佩洛普斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10500",
    "igid": "10500",
    "nameZh": "浪行者佩拉古斯",
    "nameEn": "Pelagus the Wavewalker",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "佩拉古斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10540",
    "igid": "10540",
    "nameZh": "弒君者西達克斯",
    "nameEn": "Sydax King-killer",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "西達克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10560",
    "igid": "10560",
    "nameZh": "銀角弗蘭",
    "nameEn": "Folan Silverhart",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "弗蘭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10590",
    "igid": "10590",
    "nameZh": "魂視者塔蓮娜",
    "nameEn": "Talenna Soulseer",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "塔蓮娜"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_10640",
    "igid": "10640",
    "nameZh": "金色希望艾莉亞",
    "nameEn": "Aria the Golden Hope",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "艾莉亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10680",
    "igid": "10680",
    "nameZh": "靈視者霍古克",
    "nameEn": "Holguk of the Hallowsights",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "霍古克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_10730",
    "igid": "10730",
    "nameZh": "桃樂絲．蓋爾",
    "nameEn": "Dorothy Gale",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "桃樂絲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10740",
    "igid": "10740",
    "nameZh": "稻草人",
    "nameEn": "The Scarecrow",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_10780",
    "igid": "10780",
    "nameZh": "冬焰歐文",
    "nameEn": "Owein Winterflame",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "歐文"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10890",
    "igid": "10890",
    "nameZh": "蠻王柯南",
    "nameEn": "Conan the Barbarian",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "柯南"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_10910",
    "igid": "10910",
    "nameZh": "諾爾獵人斯科札",
    "nameEn": "Skorza Norrstalker",
    "affinity": "spirit",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "斯科札"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_70",
    "igid": "70",
    "nameZh": "盲眼先知",
    "nameEn": "Blind Seer",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_160",
    "igid": "160",
    "nameZh": "瑞格琳",
    "nameEn": "Raglin",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_380",
    "igid": "380",
    "nameZh": "男爵",
    "nameEn": "Baron",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_660",
    "igid": "660",
    "nameZh": "戰神",
    "nameEn": "Warlord",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1280",
    "igid": "1280",
    "nameZh": "伊索絲",
    "nameEn": "Ithos",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_2270",
    "igid": "2270",
    "nameZh": "安卡",
    "nameEn": "Angar",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_2350",
    "igid": "2350",
    "nameZh": "無魂騎士",
    "nameEn": "Soulless",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_2370",
    "igid": "2370",
    "nameZh": "羊角獸人",
    "nameEn": "Turvold",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2920",
    "igid": "2920",
    "nameZh": "預言者古爾戈",
    "nameEn": "Gurgoh the Augur",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "古爾戈"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2950",
    "igid": "2950",
    "nameZh": "克魯塔克薩",
    "nameEn": "Cruetraxa",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3000",
    "igid": "3000",
    "nameZh": "聖尼古拉",
    "nameEn": "Sir Nicholas",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "聖誕老公公"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3180",
    "igid": "3180",
    "nameZh": "伊尼斯威",
    "nameEn": "Inithwe Bloodtwin",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3200",
    "igid": "3200",
    "nameZh": "權力之王",
    "nameEn": "Hegemon",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_3490",
    "igid": "3490",
    "nameZh": "貝倫洛",
    "nameEn": "Belanor",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3500",
    "igid": "3500",
    "nameZh": "維納斯",
    "nameEn": "Venus",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3660",
    "igid": "3660",
    "nameZh": "毒潮拉卡",
    "nameEn": "Rakka Viletide",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "拉卡"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4510",
    "igid": "4510",
    "nameZh": "沃林霜王",
    "nameEn": "Wurlim Frostking",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4630",
    "igid": "4630",
    "nameZh": "寒冷托爾敏",
    "nameEn": "Tormin the Cold",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4770",
    "igid": "4770",
    "nameZh": "庫洛那",
    "nameEn": "Khoronar",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_4800",
    "igid": "4800",
    "nameZh": "內赫雷特大帝",
    "nameEn": "Nekhret the Great",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4860",
    "igid": "4860",
    "nameZh": "福爾圖斯",
    "nameEn": "Fortus",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_5080",
    "igid": "5080",
    "nameZh": "靈魂牢籠．烏羅斯特",
    "nameEn": "Urost the Soulcage",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "烏羅斯特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5110",
    "igid": "5110",
    "nameZh": "不屈者維喜思",
    "nameEn": "Visix the Unbowed",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "維喜思"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_5330",
    "igid": "5330",
    "nameZh": "戰嚎之女烏爾蘇加",
    "nameEn": "Ursuga Warcaller",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "烏爾蘇加"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5340",
    "igid": "5340",
    "nameZh": "安妮貝爾",
    "nameEn": "Little Miss Annie",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5510",
    "igid": "5510",
    "nameZh": "天災者．雅卡爾",
    "nameEn": "Yakarl the Scourge",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "雅卡爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5940",
    "igid": "5940",
    "nameZh": "骨茅里鶴",
    "nameEn": "Riho Bonespear",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "里鶴"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6000",
    "igid": "6000",
    "nameZh": "龍血拉曼圖",
    "nameEn": "Ramantu Drakesblood",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 80,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +80"
    },
    "warnings": [],
    "tags": [
      "拉曼圖"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_6240",
    "igid": "6240",
    "nameZh": "特梅西亞",
    "nameEn": "Teumesia",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_6250",
    "igid": "6250",
    "nameZh": "圖漢娜拉克",
    "nameEn": "Tuhanarak",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_6290",
    "igid": "6290",
    "nameZh": "高傲雷歐瑞斯",
    "nameEn": "Leorius the Proud",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "雷歐瑞斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_6650",
    "igid": "6650",
    "nameZh": "夜之子弗拉德",
    "nameEn": "Vlad the Nightborn",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "弗拉德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_6670",
    "igid": "6670",
    "nameZh": "日之子康斯坦丁",
    "nameEn": "Konstantin the Dayborn",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "康斯坦丁"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_6770",
    "igid": "6770",
    "nameZh": "查古爾",
    "nameEn": "Chaagur",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_6820",
    "igid": "6820",
    "nameZh": "金權",
    "nameEn": "Jingwon",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6900",
    "igid": "6900",
    "nameZh": "夢子",
    "nameEn": "Yumeko",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6990",
    "igid": "6990",
    "nameZh": "鸛魔銀羅",
    "nameEn": "Ginro the Stork",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "銀羅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_7340",
    "igid": "7340",
    "nameZh": "艾利勒",
    "nameEn": "Ailil",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7510",
    "igid": "7510",
    "nameZh": "開膛手喬吉德",
    "nameEn": "Georgid the Breaker",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "喬吉德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7520",
    "igid": "7520",
    "nameZh": "喬美莉亞",
    "nameEn": "Tramaria",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7700",
    "igid": "7700",
    "nameZh": "至尊凱爾",
    "nameEn": "Supreme Kael",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7710",
    "igid": "7710",
    "nameZh": "至尊蓋拉克",
    "nameEn": "Supreme Galek",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_7720",
    "igid": "7720",
    "nameZh": "至尊亞斯爾",
    "nameEn": "Supreme Athel",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_7730",
    "igid": "7730",
    "nameZh": "至尊艾爾罕",
    "nameEn": "Supreme Elhain",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_7790",
    "igid": "7790",
    "nameZh": "凱旋將軍昆圖斯",
    "nameEn": "Quintus the Triumphant",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "昆圖斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_7830",
    "igid": "7830",
    "nameZh": "克萊娜",
    "nameEn": "Claidna",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7920",
    "igid": "7920",
    "nameZh": "鐵腸格拉祖爾",
    "nameEn": "Graazur Irongut",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "格拉祖爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8020",
    "igid": "8020",
    "nameZh": "瓦爾卡寧",
    "nameEn": "Valkanen",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_8130",
    "igid": "8130",
    "nameZh": "樹心戰士艾米克",
    "nameEn": "Emic Trunkheart",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "艾米克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8140",
    "igid": "8140",
    "nameZh": "薩弗利恩",
    "nameEn": "Sulfuryion",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_8270",
    "igid": "8270",
    "nameZh": "連體者托格隆",
    "nameEn": "Togron the Conjoined",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "托格隆"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8280",
    "igid": "8280",
    "nameZh": "救世主維特里烏斯",
    "nameEn": "Vitrius the Anointed",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "維特里烏斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_8350",
    "igid": "8350",
    "nameZh": "巾幗英雄舒貞",
    "nameEn": "Shu-Zhen the Valorous",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "舒貞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_8410",
    "igid": "8410",
    "nameZh": "法師殺手貝勒塔",
    "nameEn": "Belletar Mage-slayer",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "貝勒塔"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8550",
    "igid": "8550",
    "nameZh": "振鈴者卡里隆",
    "nameEn": "Karilon the Ringer",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "卡里隆"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8620",
    "igid": "8620",
    "nameZh": "大劍師黑龍",
    "nameEn": "Fatalis Blademaster",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_8660",
    "igid": "8660",
    "nameZh": "幽靈國王納爾塞斯",
    "nameEn": "Wight King Narses",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "納爾塞斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8870",
    "igid": "8870",
    "nameZh": "琥珀之心森娜",
    "nameEn": "Senna Amberheart",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "森娜"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_8920",
    "igid": "8920",
    "nameZh": "聖杯使者伊森薩",
    "nameEn": "Yncensa Grail-bearer",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "伊森薩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8990",
    "igid": "8990",
    "nameZh": "銅幣大亨迪亞曼特",
    "nameEn": "Diamant Coppercoin",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "迪亞曼特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_9000",
    "igid": "9000",
    "nameZh": "暗神之手拉馬蘇",
    "nameEn": "Authoratrix Lamasu",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "拉馬蘇"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9190",
    "igid": "9190",
    "nameZh": "先靈之父奧丁",
    "nameEn": "Odin Faefather",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "奧丁"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_9220",
    "igid": "9220",
    "nameZh": "怨靈家康",
    "nameEn": "Onryo Ieyasu",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "家康"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_9290",
    "igid": "9290",
    "nameZh": "黃金甲阿諾恩",
    "nameEn": "Arnorn the Shining",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "阿諾恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_9370",
    "igid": "9370",
    "nameZh": "青冠菲迪",
    "nameEn": "Pheidi Tealcrest",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "菲迪"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_9410",
    "igid": "9410",
    "nameZh": "諾艾爾夫人",
    "nameEn": "Lady Noelle",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "諾艾爾",
      "聖誕老婆婆"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_9520",
    "igid": "9520",
    "nameZh": "紅心王后",
    "nameEn": "Queen of Hearts",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_9580",
    "igid": "9580",
    "nameZh": "無眼餓獸查爾科",
    "nameEn": "Chalco the Blind",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "查爾科"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_9630",
    "igid": "9630",
    "nameZh": "斷枝者考恩",
    "nameEn": "Kawn Branchbreaker",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "考恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_9730",
    "igid": "9730",
    "nameZh": "屍花阿拉西婭",
    "nameEn": "Aratheia Corpseflower",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "阿拉西婭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9790",
    "igid": "9790",
    "nameZh": "尼瑞薩之矛．妮亞姆赫",
    "nameEn": "Niamhe, Spear of Nyresa",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "尼亞姆赫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9900",
    "igid": "9900",
    "nameZh": "黑羽提圖斯",
    "nameEn": "Titus Blackplume",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "提圖斯",
      "黑羽"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_9960",
    "igid": "9960",
    "nameZh": "李奧納多",
    "nameEn": "Leonardo",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "李奧"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_9980",
    "igid": "9980",
    "nameZh": "許瑞德",
    "nameEn": "Shredder",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_10010",
    "igid": "10010",
    "nameZh": "鑰石巨人克拉扎格",
    "nameEn": "Klaazag Keyhulk",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "克拉扎格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_10070",
    "igid": "10070",
    "nameZh": "教宗奧古斯丁",
    "nameEn": "Pontiff Augustin",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "奧古斯丁"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_10090",
    "igid": "10090",
    "nameZh": "罪人加斯帕德",
    "nameEn": "Gaspard the Accused",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "加斯帕德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_10140",
    "igid": "10140",
    "nameZh": "契約之子蓋魯特",
    "nameEn": "Gaellut, Son of the Pact",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "蓋魯特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_10190",
    "igid": "10190",
    "nameZh": "和解者西西莉亞",
    "nameEn": "Cecilia the Red Hope",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "西西莉亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10240",
    "igid": "10240",
    "nameZh": "巴耶克",
    "nameEn": "Bayek",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_10320",
    "igid": "10320",
    "nameZh": "曙光精靈索拉納",
    "nameEn": "Solanar the Gleaming",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "索拉納"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_10400",
    "igid": "10400",
    "nameZh": "風暴先驅赫卡頓",
    "nameEn": "Storm Herald Hekaton",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [
      "赫卡頓"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10510",
    "igid": "10510",
    "nameZh": "火山之靈泰克提翁",
    "nameEn": "Tekteon Fissureflesh",
    "affinity": "void",
    "rarity": "legendary",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "泰克提翁"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10550",
    "igid": "10550",
    "nameZh": "哀悼者蕾雅",
    "nameEn": "Rhaia the Mourned",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "蕾雅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10650",
    "igid": "10650",
    "nameZh": "歐泊守護者塞倫迪爾",
    "nameEn": "Celendiel the Opal Guardian",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "塞倫迪爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_10700",
    "igid": "10700",
    "nameZh": "女巫奧茲爾達",
    "nameEn": "Ozilda the Wicked",
    "affinity": "void",
    "rarity": "legendary",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +70"
    },
    "warnings": [],
    "tags": [
      "奧茲爾達"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_10800",
    "igid": "10800",
    "nameZh": "矢凱之花美代子",
    "nameEn": "Miyoko, Flower of Yakai",
    "affinity": "void",
    "rarity": "legendary",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "美代子"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_10850",
    "igid": "10850",
    "nameZh": "槳手塔爾塔羅斯",
    "nameEn": "Tartarus the Oarsman",
    "affinity": "void",
    "rarity": "legendary",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [
      "塔爾塔羅斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_170",
    "igid": "170",
    "nameZh": "赫爾丁",
    "nameEn": "Hordin",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_190",
    "igid": "190",
    "nameZh": "泰瑞",
    "nameEn": "Tayrel",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_320",
    "igid": "320",
    "nameZh": "葛國巴",
    "nameEn": "Gorgorab",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1030",
    "igid": "1030",
    "nameZh": "阿魯婭",
    "nameEn": "Alure",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1340",
    "igid": "1340",
    "nameZh": "甲安",
    "nameEn": "Jarang",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2130",
    "igid": "2130",
    "nameZh": "格林斯基",
    "nameEn": "Grimskin",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2140",
    "igid": "2140",
    "nameZh": "女牧師",
    "nameEn": "Canoness",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2170",
    "igid": "2170",
    "nameZh": "艾娜",
    "nameEn": "Aina",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2570",
    "igid": "2570",
    "nameZh": "安德烈",
    "nameEn": "Adriel",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2580",
    "igid": "2580",
    "nameZh": "佐敦",
    "nameEn": "Jotunn",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 生命值靈氣"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2590",
    "igid": "2590",
    "nameZh": "金牛戰士",
    "nameEn": "Taurus",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2610",
    "igid": "2610",
    "nameZh": "霍普",
    "nameEn": "Hope",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2670",
    "igid": "2670",
    "nameZh": "碎肉者",
    "nameEn": "Flesh-Tearer",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2780",
    "igid": "2780",
    "nameZh": "地窖女巫",
    "nameEn": "Crypt Witch",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_2990",
    "igid": "2990",
    "nameZh": "傑瑞格",
    "nameEn": "Jareg",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_3030",
    "igid": "3030",
    "nameZh": "冰霜使者",
    "nameEn": "Frostbringer",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3260",
    "igid": "3260",
    "nameZh": "西卡拉",
    "nameEn": "Sikara",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3270",
    "igid": "3270",
    "nameZh": "冷酷騎士",
    "nameEn": "Pitiless One",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_3420",
    "igid": "3420",
    "nameZh": "泰麗雅",
    "nameEn": "Tallia",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3440",
    "igid": "3440",
    "nameZh": "朱莉安娜",
    "nameEn": "Juliana",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3470",
    "igid": "3470",
    "nameZh": "亞坦",
    "nameEn": "Atur",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3640",
    "igid": "3640",
    "nameZh": "地穴督導",
    "nameEn": "Catacomb Councilor",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3770",
    "igid": "3770",
    "nameZh": "特米拉隊長",
    "nameEn": "Captain Temila",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_4000",
    "igid": "4000",
    "nameZh": "拷打者",
    "nameEn": "Excruciator",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_4030",
    "igid": "4030",
    "nameZh": "暗黑亞斯爾",
    "nameEn": "Dark Athel",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4130",
    "igid": "4130",
    "nameZh": "亡靈之獵",
    "nameEn": "Necrohunter",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4250",
    "igid": "4250",
    "nameZh": "灰髮首領",
    "nameEn": "Grizzled Jarl",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4580",
    "igid": "4580",
    "nameZh": "畸形怪物",
    "nameEn": "Miscreated Monster",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4600",
    "igid": "4600",
    "nameZh": "終極蓋拉克",
    "nameEn": "Ultimate Galek",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4990",
    "igid": "4990",
    "nameZh": "黑暗艾爾罕",
    "nameEn": "Dark Elhain",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5000",
    "igid": "5000",
    "nameZh": "貴族軍團",
    "nameEn": "Lordly Legionary",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5050",
    "igid": "5050",
    "nameZh": "大法師．赫爾穆特",
    "nameEn": "Archmage Hellmut",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5070",
    "igid": "5070",
    "nameZh": "灼燒阿克斯",
    "nameEn": "Akoth the Seared",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5290",
    "igid": "5290",
    "nameZh": "凱登",
    "nameEn": "Kaiden",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_5410",
    "igid": "5410",
    "nameZh": "磐石格哈德",
    "nameEn": "Gerhard the Stone",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 抗性 (無效)"
    },
    "warnings": [],
    "tags": [
      "格哈德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5500",
    "igid": "5500",
    "nameZh": "阿米娜",
    "nameEn": "Armina",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5640",
    "igid": "5640",
    "nameZh": "飼獸者．克洛德",
    "nameEn": "Klodd Beastfeeder",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "克洛德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5680",
    "igid": "5680",
    "nameZh": "刺穿杜克",
    "nameEn": "Dhukk the Pierced",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "杜克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5690",
    "igid": "5690",
    "nameZh": "聖古妮雅",
    "nameEn": "Sanguinia",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 55,
      "scope": "doom_tower",
      "labelZh": "末日之塔 命中 +55"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5700",
    "igid": "5700",
    "nameZh": "老隱士喬格",
    "nameEn": "Old Hermit Jorrg",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "喬格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5860",
    "igid": "5860",
    "nameZh": "蛙童唐羅",
    "nameEn": "Toragi the Frog",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "唐羅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6020",
    "igid": "6020",
    "nameZh": "寶達",
    "nameEn": "Hotatsu",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6030",
    "igid": "6030",
    "nameZh": "查妮",
    "nameEn": "Chani",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6120",
    "igid": "6120",
    "nameZh": "攻城浩克",
    "nameEn": "Siegehulk",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_6270",
    "igid": "6270",
    "nameZh": "墓土法薩拉斯",
    "nameEn": "Pharsalas Gravedirt",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "法薩拉斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6280",
    "igid": "6280",
    "nameZh": "毒液師",
    "nameEn": "Venomage",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 45,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +45"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_6320",
    "igid": "6320",
    "nameZh": "黑暗凱爾",
    "nameEn": "Dark Kael",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_6330",
    "igid": "6330",
    "nameZh": "格溫妮絲",
    "nameEn": "Gwynneth",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_6350",
    "igid": "6350",
    "nameZh": "科尼利亞",
    "nameEn": "Conellia",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_6500",
    "igid": "6500",
    "nameZh": "斯卡布里烏斯",
    "nameEn": "Scabrius",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_6560",
    "igid": "6560",
    "nameZh": "安道夫",
    "nameEn": "Arndulf",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6580",
    "igid": "6580",
    "nameZh": "諾戈里奧",
    "nameEn": "Nogoryo",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6720",
    "igid": "6720",
    "nameZh": "維爾德拉克斯",
    "nameEn": "Vildrax",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6730",
    "igid": "6730",
    "nameZh": "繼乘者",
    "nameEn": "Scion",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6780",
    "igid": "6780",
    "nameZh": "梅伽",
    "nameEn": "Umetogi",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6920",
    "igid": "6920",
    "nameZh": "菲莉亞",
    "nameEn": "Fylja",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7270",
    "igid": "7270",
    "nameZh": "收割者洛恩",
    "nameEn": "Lorn the Cutter",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "洛恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_7300",
    "igid": "7300",
    "nameZh": "斯庫拉米斯",
    "nameEn": "Skeuramis",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_7310",
    "igid": "7310",
    "nameZh": "塔戈爾",
    "nameEn": "Tagoar",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_7430",
    "igid": "7430",
    "nameZh": "高峰守衛科馬克",
    "nameEn": "Cormac the Highpeak",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "科馬克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7530",
    "igid": "7530",
    "nameZh": "艾什瑪",
    "nameEn": "Aeshma",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7540",
    "igid": "7540",
    "nameZh": "恩達利亞",
    "nameEn": "Endalia",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_7650",
    "igid": "7650",
    "nameZh": "伯勞凱蘭",
    "nameEn": "Kellan the Shrike",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "凱蘭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7740",
    "igid": "7740",
    "nameZh": "梅魯卡",
    "nameEn": "Merouka",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_7800",
    "igid": "7800",
    "nameZh": "洛奎安",
    "nameEn": "Locwain",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7950",
    "igid": "7950",
    "nameZh": "藍精靈克里奧丹",
    "nameEn": "Criodan the Blue",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "克里奧丹"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9460",
    "igid": "9460",
    "nameZh": "高盾西格尼",
    "nameEn": "Signy of Highshield",
    "affinity": "magic",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "西格尼"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_9850",
    "igid": "9850",
    "nameZh": "黑角鬥士格納洛克斯",
    "nameEn": "Gnarox Blackhorn",
    "affinity": "magic",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "格納羅克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_10210",
    "igid": "10210",
    "nameZh": "隱士加拉波",
    "nameEn": "Galapo the Recluse",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [
      "加拉波"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_10220",
    "igid": "10220",
    "nameZh": "天鐵之眼瑪達克",
    "nameEn": "Maddak, Eyes of Skyiron",
    "affinity": "magic",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "瑪達克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_10340",
    "igid": "10340",
    "nameZh": "潮汐大師德克西科斯",
    "nameEn": "Tidemaster Dexikos",
    "affinity": "magic",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "德克西科斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_300",
    "igid": "300",
    "nameZh": "瑟納西",
    "nameEn": "Thenasil",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_360",
    "igid": "360",
    "nameZh": "誓言騎士",
    "nameEn": "Oathbound",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_520",
    "igid": "520",
    "nameZh": "席妮莎",
    "nameEn": "Sinesha",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_590",
    "igid": "590",
    "nameZh": "蜘蛛刺客",
    "nameEn": "Spider",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_630",
    "igid": "630",
    "nameZh": "龜甲獸人",
    "nameEn": "Torturehelm",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_650",
    "igid": "650",
    "nameZh": "碎顱者",
    "nameEn": "Skullcrusher",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_1010",
    "igid": "1010",
    "nameZh": "碎骨者",
    "nameEn": "Shatterbones",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "arena",
      "labelZh": "競技場 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_1020",
    "igid": "1020",
    "nameZh": "伊莉妮絲",
    "nameEn": "Erinyes",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 70,
      "scope": "dungeons",
      "labelZh": "地城 命中 +70"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1210",
    "igid": "1210",
    "nameZh": "哈斯克",
    "nameEn": "Husk",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "剝皮者"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1400",
    "igid": "1400",
    "nameZh": "奧薩爾",
    "nameEn": "Aothar",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1620",
    "igid": "1620",
    "nameZh": "噬魂者",
    "nameEn": "Souldrinker",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1640",
    "igid": "1640",
    "nameZh": "那扎娜",
    "nameEn": "Nazana",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1730",
    "igid": "1730",
    "nameZh": "露西亞",
    "nameEn": "Luthiea",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_1740",
    "igid": "1740",
    "nameZh": "扎咖啦",
    "nameEn": "Zargala",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1810",
    "igid": "1810",
    "nameZh": "卡拉姆",
    "nameEn": "Karam",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1840",
    "igid": "1840",
    "nameZh": "巫妖",
    "nameEn": "Lich",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1870",
    "igid": "1870",
    "nameZh": "血色羽毛",
    "nameEn": "Bloodfeather",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_2080",
    "igid": "2080",
    "nameZh": "拾骨者",
    "nameEn": "Bonekeeper",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_2280",
    "igid": "2280",
    "nameZh": "海克希亞",
    "nameEn": "Hexia",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_2470",
    "igid": "2470",
    "nameZh": "地獄女爵",
    "nameEn": "Infernal Baroness",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2560",
    "igid": "2560",
    "nameZh": "薩滿",
    "nameEn": "Shaman",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_2680",
    "igid": "2680",
    "nameZh": "撕裂者",
    "nameEn": "Ripper",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2800",
    "igid": "2800",
    "nameZh": "末日祭司",
    "nameEn": "Doompriest",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_2910",
    "igid": "2910",
    "nameZh": "遺跡守護者",
    "nameEn": "Relickeeper",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "campaign",
      "labelZh": "戰役 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2960",
    "igid": "2960",
    "nameZh": "巴西利斯克",
    "nameEn": "Basilisk",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_3010",
    "igid": "3010",
    "nameZh": "馴鹿獸",
    "nameEn": "Reinbeast",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_3210",
    "igid": "3210",
    "nameZh": "神聖使節",
    "nameEn": "Missionary",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3250",
    "igid": "3250",
    "nameZh": "艾麗卡",
    "nameEn": "Alika",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3290",
    "igid": "3290",
    "nameZh": "特拉妲",
    "nameEn": "Teshada",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3450",
    "igid": "3450",
    "nameZh": "羅密洛",
    "nameEn": "Romero",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3460",
    "igid": "3460",
    "nameZh": "卡麗亞",
    "nameEn": "Kallia",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3540",
    "igid": "3540",
    "nameZh": "吸食暴徒",
    "nameEn": "Snorting Thug",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_3650",
    "igid": "3650",
    "nameZh": "褻瀆罪人",
    "nameEn": "Defiled Sinner",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3690",
    "igid": "3690",
    "nameZh": "梅芙",
    "nameEn": "Maeve",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3790",
    "igid": "3790",
    "nameZh": "雅思敏大臣",
    "nameEn": "Chancellor Yasmin",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_3880",
    "igid": "3880",
    "nameZh": "墳墓哨兵",
    "nameEn": "Sepulcher Sentinel",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_3960",
    "igid": "3960",
    "nameZh": "藏屍者",
    "nameEn": "Corpse Collector",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "arena",
      "labelZh": "競技場 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4020",
    "igid": "4020",
    "nameZh": "貪婪的亞加",
    "nameEn": "Yaga the Insatiable",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_4060",
    "igid": "4060",
    "nameZh": "陵墓法師",
    "nameEn": "Mausoleum Mage",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4140",
    "igid": "4140",
    "nameZh": "大管家",
    "nameEn": "Seneschal",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4210",
    "igid": "4210",
    "nameZh": "後衛軍官",
    "nameEn": "Rearguard Sergeant",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4380",
    "igid": "4380",
    "nameZh": "艾特莎夫人",
    "nameEn": "Lady Etessa",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_4480",
    "igid": "4480",
    "nameZh": "大熊碎冰者",
    "nameEn": "Ursine Icecrusher",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_4740",
    "igid": "4740",
    "nameZh": "鐵皮大熊",
    "nameEn": "Ursine Ironhide",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_4820",
    "igid": "4820",
    "nameZh": "回憶者奧克斯",
    "nameEn": "Aox the Rememberer",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "doom_tower",
      "labelZh": "末日之塔 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_4840",
    "igid": "4840",
    "nameZh": "迪蘭迪爾",
    "nameEn": "Dirandil",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_4870",
    "igid": "4870",
    "nameZh": "友惠",
    "nameEn": "Tomoe",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_4940",
    "igid": "4940",
    "nameZh": "莫蒂凱",
    "nameEn": "Mordecai",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5060",
    "igid": "5060",
    "nameZh": "魔術師瑞安",
    "nameEn": "Rian the Conjurer",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_5090",
    "igid": "5090",
    "nameZh": "恨花泰尼克斯",
    "nameEn": "Tainix Hateflower",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "泰尼克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5310",
    "igid": "5310",
    "nameZh": "浴血巴洛斯",
    "nameEn": "Baroth the Bloodsoaked",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5480",
    "igid": "5480",
    "nameZh": "紅帽阿拉里克",
    "nameEn": "Alaric the Hooded",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5520",
    "igid": "5520",
    "nameZh": "掃興怪格倫奇",
    "nameEn": "Grunch Killjoy",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "格倫奇"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5540",
    "igid": "5540",
    "nameZh": "溫達林．阿查克",
    "nameEn": "Achak the Wendarin",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5710",
    "igid": "5710",
    "nameZh": "切茲",
    "nameEn": "Ceez",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5840",
    "igid": "5840",
    "nameZh": "杏子",
    "nameEn": "Sachi",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_5950",
    "igid": "5950",
    "nameZh": "紛曦",
    "nameEn": "Fenshi",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6050",
    "igid": "6050",
    "nameZh": "部壤吉里",
    "nameEn": "Burangiri",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6150",
    "igid": "6150",
    "nameZh": "長牙霍夫雷斯",
    "nameEn": "Hoforees the Tusked",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "霍夫雷斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_6490",
    "igid": "6490",
    "nameZh": "蒂萊西亞",
    "nameEn": "Thylessia",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6530",
    "igid": "6530",
    "nameZh": "埃雷什夫人",
    "nameEn": "Lady Eresh",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6810",
    "igid": "6810",
    "nameZh": "蜂巢爵士",
    "nameEn": "Broodlord",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_6850",
    "igid": "6850",
    "nameZh": "久野一",
    "nameEn": "Kunoichi",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6860",
    "igid": "6860",
    "nameZh": "老古魯庫斯",
    "nameEn": "Old Ghrukkus",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "古魯庫斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_6870",
    "igid": "6870",
    "nameZh": "奎倫夫人",
    "nameEn": "Lady Quilen",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6910",
    "igid": "6910",
    "nameZh": "阿蒂美奇爵士",
    "nameEn": "Sir Artimage",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6930",
    "igid": "6930",
    "nameZh": "塞雷斯克",
    "nameEn": "Theresc",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7030",
    "igid": "7030",
    "nameZh": "澤一伊奇",
    "nameEn": "Zii Ixchi",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "澤一"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_7050",
    "igid": "7050",
    "nameZh": "克拉卡爾斯",
    "nameEn": "Krakarth",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7150",
    "igid": "7150",
    "nameZh": "舞姬",
    "nameEn": "Wuji",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_7260",
    "igid": "7260",
    "nameZh": "嬌瑪莎",
    "nameEn": "Djamarsa",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_7320",
    "igid": "7320",
    "nameZh": "蘇伊倫",
    "nameEn": "Suiren",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "dungeons",
      "labelZh": "地城 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_7420",
    "igid": "7420",
    "nameZh": "神秘杜爾丹",
    "nameEn": "Duedan the Runic",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [
      "杜爾丹"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7460",
    "igid": "7460",
    "nameZh": "迷霧騎士戴提",
    "nameEn": "Mistrider Daithi",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "戴提"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7970",
    "igid": "7970",
    "nameZh": "伊利西妮亞",
    "nameEn": "Ilysinya",
    "affinity": "force",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8030",
    "igid": "8030",
    "nameZh": "萊特林大使",
    "nameEn": "Ambassador Lethelin",
    "affinity": "force",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8180",
    "igid": "8180",
    "nameZh": "火焰捕手伊斯貝爾",
    "nameEn": "Fyr-gun Isbeil",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "伊斯貝爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_8290",
    "igid": "8290",
    "nameZh": "弓角潘恩",
    "nameEn": "Pann the Bowhorn",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "潘恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8420",
    "igid": "8420",
    "nameZh": "冰霜劍士尼爾多",
    "nameEn": "Neldor Rimeblade",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "尼爾多"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8820",
    "igid": "8820",
    "nameZh": "箭袋草阿維德",
    "nameEn": "Arwydd Quivergrass",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "阿維德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10030",
    "igid": "10030",
    "nameZh": "希爾達．阿諾恩多特",
    "nameEn": "Hilda Arnorndottr",
    "affinity": "force",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "希爾達"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_10610",
    "igid": "10610",
    "nameZh": "海花桑蒂",
    "nameEn": "Xanthe Seaflower",
    "affinity": "force",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "桑蒂"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10",
    "igid": "10",
    "nameZh": "維基思",
    "nameEn": "Vergis",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_110",
    "igid": "110",
    "nameZh": "神射手",
    "nameEn": "Marksman",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_260",
    "igid": "260",
    "nameZh": "魯莉雅",
    "nameEn": "Luria",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_460",
    "igid": "460",
    "nameZh": "遊俠騎士",
    "nameEn": "Knight Errant",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_600",
    "igid": "600",
    "nameZh": "紅甲祭司",
    "nameEn": "Crimson Helm",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_610",
    "igid": "610",
    "nameZh": "澤羅塔",
    "nameEn": "Zelotah",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1230",
    "igid": "1230",
    "nameZh": "典獄長",
    "nameEn": "Warden",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_1310",
    "igid": "1310",
    "nameZh": "恐龍獸",
    "nameEn": "Terrorbeast",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1350",
    "igid": "1350",
    "nameZh": "德雷克",
    "nameEn": "Drake",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1590",
    "igid": "1590",
    "nameZh": "暗夜刺客",
    "nameEn": "Deathless",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1600",
    "igid": "1600",
    "nameZh": "凱迪斯",
    "nameEn": "Kytis",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1660",
    "igid": "1660",
    "nameZh": "維斯克",
    "nameEn": "Vrask",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1800",
    "igid": "1800",
    "nameZh": "鋼鐵骷髏",
    "nameEn": "Steelskull",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2260",
    "igid": "2260",
    "nameZh": "靛藍祭司",
    "nameEn": "Woad-Painted",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2340",
    "igid": "2340",
    "nameZh": "地獄魔眼",
    "nameEn": "Hellgazer",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2450",
    "igid": "2450",
    "nameZh": "蓋爾庫特",
    "nameEn": "Galkut",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2500",
    "igid": "2500",
    "nameZh": "蠻族英雄",
    "nameEn": "Bushi",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2880",
    "igid": "2880",
    "nameZh": "地牢獵手",
    "nameEn": "Delver",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3020",
    "igid": "3020",
    "nameZh": "聖誕獵人",
    "nameEn": "Jinglehunter",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3220",
    "igid": "3220",
    "nameZh": "破籠者",
    "nameEn": "Cagebreaker",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3240",
    "igid": "3240",
    "nameZh": "吉卓",
    "nameEn": "Jizoh",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_3300",
    "igid": "3300",
    "nameZh": "神秘武僧",
    "nameEn": "Occult Brawler",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3430",
    "igid": "3430",
    "nameZh": "芬蘭克斯",
    "nameEn": "Fenax",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3970",
    "igid": "3970",
    "nameZh": "聖歌教女",
    "nameEn": "Mistress of Hymns",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_4010",
    "igid": "4010",
    "nameZh": "崇高卡藤",
    "nameEn": "High Khatun",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4090",
    "igid": "4090",
    "nameZh": "沙堆倖存者",
    "nameEn": "Sandlashed Survivor",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4120",
    "igid": "4120",
    "nameZh": "畸形貝爾格斯",
    "nameEn": "Bergoth the Malformed",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4160",
    "igid": "4160",
    "nameZh": "碎石者",
    "nameEn": "Rock Breaker",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4490",
    "igid": "4490",
    "nameZh": "牧鹿騎士",
    "nameEn": "Stag Knight",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4550",
    "igid": "4550",
    "nameZh": "尖牙教士",
    "nameEn": "Fang Cleric",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_4610",
    "igid": "4610",
    "nameZh": "瓦拉",
    "nameEn": "Valla",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4650",
    "igid": "4650",
    "nameZh": "王者夸冠",
    "nameEn": "Quargan the Crowned",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_4960",
    "igid": "4960",
    "nameZh": "沃高斯",
    "nameEn": "Vogoth",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5100",
    "igid": "5100",
    "nameZh": "克拉斯莽哥",
    "nameEn": "Ghrush the Mangler",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5360",
    "igid": "5360",
    "nameZh": "蒙面恐慌者",
    "nameEn": "Masked Fearmonger",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5390",
    "igid": "5390",
    "nameZh": "銅帶．梅爾加",
    "nameEn": "Melga Steelgirdle",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "梅爾加"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5490",
    "igid": "5490",
    "nameZh": "巴爾特斯．德拉格勛爵",
    "nameEn": "Balthus Drauglord",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5610",
    "igid": "5610",
    "nameZh": "羅德里克．獵鷹之心",
    "nameEn": "Lodric Falconheart",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "羅德里克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5630",
    "igid": "5630",
    "nameZh": "吟遊詩人．富德波",
    "nameEn": "Fodbor the Bard",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "富德波"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5650",
    "igid": "5650",
    "nameZh": "阿納克斯",
    "nameEn": "Anax",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5730",
    "igid": "5730",
    "nameZh": "塔松",
    "nameEn": "Tarshon",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5750",
    "igid": "5750",
    "nameZh": "佩斯特勒斯",
    "nameEn": "Pestilus",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "doom_tower",
      "labelZh": "末日之塔 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_5880",
    "igid": "5880",
    "nameZh": "鶴姬",
    "nameEn": "Chonoru",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_5960",
    "igid": "5960",
    "nameZh": "家徽烙印吉斯卡德",
    "nameEn": "Giscard the Sigiled",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "吉斯卡德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6010",
    "igid": "6010",
    "nameZh": "獄喉戈洛斯",
    "nameEn": "Gorlos Hellmaw",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "戈洛斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6130",
    "igid": "6130",
    "nameZh": "血腥格瑞",
    "nameEn": "Gory",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6340",
    "igid": "6340",
    "nameZh": "馬格納爾",
    "nameEn": "Magnarr",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6360",
    "igid": "6360",
    "nameZh": "十郎君",
    "nameEn": "Jurojin",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6480",
    "igid": "6480",
    "nameZh": "飢餓鬼杜爾",
    "nameEn": "Duhr the Hungerer",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "杜爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6520",
    "igid": "6520",
    "nameZh": "蕁麻魔女",
    "nameEn": "Urticata",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6590",
    "igid": "6590",
    "nameZh": "鬼奴劍士",
    "nameEn": "Kinagashi",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6680",
    "igid": "6680",
    "nameZh": "隱士",
    "nameEn": "Anchorite",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_6790",
    "igid": "6790",
    "nameZh": "政元",
    "nameEn": "Masamoto",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6800",
    "igid": "6800",
    "nameZh": "遠見者",
    "nameEn": "Visionary",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_7160",
    "igid": "7160",
    "nameZh": "卡林尼亞",
    "nameEn": "Carlinia",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_7170",
    "igid": "7170",
    "nameZh": "葉拉吉娜",
    "nameEn": "Yelagirna",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_7180",
    "igid": "7180",
    "nameZh": "法拉娜斯",
    "nameEn": "Phranox",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_7280",
    "igid": "7280",
    "nameZh": "霍斯克魯爾",
    "nameEn": "Hoskarul",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_7290",
    "igid": "7290",
    "nameZh": "奧爾弗里格",
    "nameEn": "Eolfrig",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_7400",
    "igid": "7400",
    "nameZh": "菌絲祭司奧恩",
    "nameEn": "Myciliac Priest Orn",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "奧恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7410",
    "igid": "7410",
    "nameZh": "安娜貝爾夫人",
    "nameEn": "Lady Annabelle",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_7440",
    "igid": "7440",
    "nameZh": "魯埃拉",
    "nameEn": "Ruella",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "dungeons",
      "labelZh": "地城 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7550",
    "igid": "7550",
    "nameZh": "銅娃莫拉格",
    "nameEn": "Morag Bronzelock",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "莫拉格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_7560",
    "igid": "7560",
    "nameZh": "特朗博爾",
    "nameEn": "Trumborr",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_7640",
    "igid": "7640",
    "nameZh": "月光戰士恩達",
    "nameEn": "Enda Moonbeam",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "恩達"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7660",
    "igid": "7660",
    "nameZh": "絲綢維倫農",
    "nameEn": "Wyrennon the Silken",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "維倫農"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7900",
    "igid": "7900",
    "nameZh": "德拉亞",
    "nameEn": "Delaaja",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_7960",
    "igid": "7960",
    "nameZh": "烏茲加爾",
    "nameEn": "Wuzgar",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_8300",
    "igid": "8300",
    "nameZh": "血族馬爾基斯",
    "nameEn": "Malkith Bloodflock",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +50"
    },
    "warnings": [],
    "tags": [
      "馬爾基斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8500",
    "igid": "8500",
    "nameZh": "尖角博沃斯",
    "nameEn": "Bovos Sharphorn",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "博沃斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_9120",
    "igid": "9120",
    "nameZh": "腐臭者博夫",
    "nameEn": "Bowf the Rancid",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "博夫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_10350",
    "igid": "10350",
    "nameZh": "獅衛加拉蒂亞",
    "nameEn": "Lionsguard Galatea",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "加拉蒂亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10480",
    "igid": "10480",
    "nameZh": "石縛者提斯柏",
    "nameEn": "Stonebound Thisbe",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "提斯柏"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10810",
    "igid": "10810",
    "nameZh": "不眨者",
    "nameEn": "Unblinking",
    "affinity": "spirit",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_120",
    "igid": "120",
    "nameZh": "智鬥者",
    "nameEn": "Battlesage",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_180",
    "igid": "180",
    "nameZh": "羅文",
    "nameEn": "Rowan",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_280",
    "igid": "280",
    "nameZh": "無臉騎士",
    "nameEn": "Faceless",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_620",
    "igid": "620",
    "nameZh": "露婭",
    "nameEn": "Lua",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_1150",
    "igid": "1150",
    "nameZh": "巨胃蜥蜴",
    "nameEn": "Broadmaw",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1180",
    "igid": "1180",
    "nameZh": "阿祖拉",
    "nameEn": "Azure",
    "affinity": "void",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_1330",
    "igid": "1330",
    "nameZh": "預言家",
    "nameEn": "Seer",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1570",
    "igid": "1570",
    "nameZh": "骷髏女王",
    "nameEn": "Skullcrown",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1710",
    "igid": "1710",
    "nameZh": "懲戒者",
    "nameEn": "Exemplar",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_1920",
    "igid": "1920",
    "nameZh": "塞拉",
    "nameEn": "Psylar",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_2000",
    "igid": "2000",
    "nameZh": "紅衣主教",
    "nameEn": "Cardinal",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2230",
    "igid": "2230",
    "nameZh": "佩德瑪",
    "nameEn": "Peydma",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2400",
    "igid": "2400",
    "nameZh": "機甲師",
    "nameEn": "Warcaster",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2490",
    "igid": "2490",
    "nameZh": "聖光騎士",
    "nameEn": "Lightsworn",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2660",
    "igid": "2660",
    "nameZh": "重錘羊人",
    "nameEn": "Basher",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_3230",
    "igid": "3230",
    "nameZh": "高大的泰坦",
    "nameEn": "Towering Titan",
    "affinity": "void",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3280",
    "igid": "3280",
    "nameZh": "黃金收割者",
    "nameEn": "Golden Reaper",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "faction_wars",
      "labelZh": "陣營戰爭 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_3520",
    "igid": "3520",
    "nameZh": "暗影女巫",
    "nameEn": "Umbral Enchantress",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3700",
    "igid": "3700",
    "nameZh": "巨劍哈爾肯",
    "nameEn": "Haarken Greatblade",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "哈爾肯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3740",
    "igid": "3740",
    "nameZh": "長女蘇崴",
    "nameEn": "Suwai Firstborn",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "蘇崴"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4200",
    "igid": "4200",
    "nameZh": "符文守護者．達斯達克",
    "nameEn": "Runekeeper Dazdurk",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "符文守護者達斯達克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4290",
    "igid": "4290",
    "nameZh": "白鬍魔錘",
    "nameEn": "Baerdal Fellhammer",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4390",
    "igid": "4390",
    "nameZh": "紅髮長辮",
    "nameEn": "Gala Longbraids",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4530",
    "igid": "4530",
    "nameZh": "觸天薩滿",
    "nameEn": "Skytouched Shaman",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4540",
    "igid": "4540",
    "nameZh": "審判者沙姆爾",
    "nameEn": "Inquisitor Shamael",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 60,
      "scope": "doom_tower",
      "labelZh": "末日之塔 命中 +60"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_4570",
    "igid": "4570",
    "nameZh": "賽里斯夫人",
    "nameEn": "Madame Serris",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_4620",
    "igid": "4620",
    "nameZh": "耳語",
    "nameEn": "Whisper",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4850",
    "igid": "4850",
    "nameZh": "斯克蘭克",
    "nameEn": "Skraank",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5280",
    "igid": "5280",
    "nameZh": "流浪者圖哈克",
    "nameEn": "Tuhak the Wanderer",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5430",
    "igid": "5430",
    "nameZh": "金甲魯格諾",
    "nameEn": "Rugnor Goldgleam",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5570",
    "igid": "5570",
    "nameZh": "普倫達",
    "nameEn": "Prundar",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5620",
    "igid": "5620",
    "nameZh": "哀悼者烏薩拉",
    "nameEn": "Ursala the Mourner",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "烏薩拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5850",
    "igid": "5850",
    "nameZh": "朦羅",
    "nameEn": "Oboro",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_5970",
    "igid": "5970",
    "nameZh": "被吞噬者辛默思",
    "nameEn": "Skimfos the Consumed",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "辛默思"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6040",
    "igid": "6040",
    "nameZh": "無恥者元墓",
    "nameEn": "Genbo the Dishonored",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "元墓"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6110",
    "igid": "6110",
    "nameZh": "塔婭",
    "nameEn": "Taya",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 50,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +50"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6140",
    "igid": "6140",
    "nameZh": "斯卡迪思",
    "nameEn": "Skathix",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_6370",
    "igid": "6370",
    "nameZh": "重傷托爾夫",
    "nameEn": "Tolf the Maimed",
    "affinity": "void",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "托爾夫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_6380",
    "igid": "6380",
    "nameZh": "烏洛格霖",
    "nameEn": "Urogrim",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_6570",
    "igid": "6570",
    "nameZh": "利布爾加",
    "nameEn": "Liburga",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_6940",
    "igid": "6940",
    "nameZh": "安吉西亞",
    "nameEn": "Andryssia",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_7450",
    "igid": "7450",
    "nameZh": "白樹妖尼雅",
    "nameEn": "White Dryad Nia",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "尼雅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_7620",
    "igid": "7620",
    "nameZh": "阿肯圖姆",
    "nameEn": "Akemtum",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8040",
    "igid": "8040",
    "nameZh": "日咒狼人",
    "nameEn": "Weregren Suncursed",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "狼人"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8050",
    "igid": "8050",
    "nameZh": "金甲埃特倫",
    "nameEn": "Ethlen the Golden",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "埃特倫"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8170",
    "igid": "8170",
    "nameZh": "猙獰笑臉弗倫茲",
    "nameEn": "Fren'zi the Cackler",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "弗倫茲"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8200",
    "igid": "8200",
    "nameZh": "生命辮子艾拉",
    "nameEn": "Aeila Lifebraid",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "艾拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8430",
    "igid": "8430",
    "nameZh": "骨刃奧斯特克斯",
    "nameEn": "Ostrox Boneglaive",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +40"
    },
    "warnings": [],
    "tags": [
      "奧斯特克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_8690",
    "igid": "8690",
    "nameZh": "死亡守護者卡夫魯",
    "nameEn": "Khafru the Deathkeeper",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "卡夫魯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_8950",
    "igid": "8950",
    "nameZh": "條紋皮斯利克斯",
    "nameEn": "Slixus Stripehide",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "斯利克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_9260",
    "igid": "9260",
    "nameZh": "夜光精靈戴安娜",
    "nameEn": "Dyana Gloompiercer",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "戴安娜"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9440",
    "igid": "9440",
    "nameZh": "藤蔓守衛維斯特麗",
    "nameEn": "Wysteri Vineguard",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "維斯特麗"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9540",
    "igid": "9540",
    "nameZh": "黎明召喚者薩比莎",
    "nameEn": "Dawncaller Sabitha",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "薩比莎"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_9660",
    "igid": "9660",
    "nameZh": "光明守衛辛德拉",
    "nameEn": "Lightward Siendra",
    "affinity": "void",
    "rarity": "epic",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [
      "辛德拉"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_9740",
    "igid": "9740",
    "nameZh": "隔絕者尤贊",
    "nameEn": "Yuzan the Marooned",
    "affinity": "void",
    "rarity": "epic",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "尤贊"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_9920",
    "igid": "9920",
    "nameZh": "黃手戈姆",
    "nameEn": "Ghomm Yellowhand",
    "affinity": "void",
    "rarity": "epic",
    "role": "輔助",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "戈姆"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_10110",
    "igid": "10110",
    "nameZh": "荊棘魔像",
    "nameEn": "Thorn Golem",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "荊棘"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10290",
    "igid": "10290",
    "nameZh": "深鉤納吉斯",
    "nameEn": "Deephook Nagis",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "納吉斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10690",
    "igid": "10690",
    "nameZh": "屠戮者安提戈涅",
    "nameEn": "Antigone Man-slayer",
    "affinity": "void",
    "rarity": "epic",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "安提戈涅"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10870",
    "igid": "10870",
    "nameZh": "主教阿塔拉克",
    "nameEn": "Primus Atalact",
    "affinity": "void",
    "rarity": "epic",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "阿塔拉克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_20",
    "igid": "20",
    "nameZh": "報喪女妖",
    "nameEn": "Banshee",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_150",
    "igid": "150",
    "nameZh": "十字弓手",
    "nameEn": "Crossbowman",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_310",
    "igid": "310",
    "nameZh": "審判官",
    "nameEn": "Judge",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 30,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +30"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_330",
    "igid": "330",
    "nameZh": "復仇者",
    "nameEn": "Avenger",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_340",
    "igid": "340",
    "nameZh": "處決者",
    "nameEn": "Executioner",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_450",
    "igid": "450",
    "nameZh": "瓦萊利",
    "nameEn": "Valerie",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_780",
    "igid": "780",
    "nameZh": "灰鬍子",
    "nameEn": "Graybeard",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "大鬍子格雷"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_880",
    "igid": "880",
    "nameZh": "腐土蜥蜴",
    "nameEn": "Muckstalker",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1000",
    "igid": "1000",
    "nameZh": "岩牙怪",
    "nameEn": "Rocktooth",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_1290",
    "igid": "1290",
    "nameZh": "頌亡者",
    "nameEn": "Deathchanter",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1320",
    "igid": "1320",
    "nameZh": "雙斧獸人",
    "nameEn": "Chopper",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "arena",
      "labelZh": "競技場 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1480",
    "igid": "1480",
    "nameZh": "蓋拉克",
    "nameEn": "Galek",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1490",
    "igid": "1490",
    "nameZh": "艾爾罕",
    "nameEn": "Elhain",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_1500",
    "igid": "1500",
    "nameZh": "亞斯爾",
    "nameEn": "Athel",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1530",
    "igid": "1530",
    "nameZh": "圖騰之女",
    "nameEn": "Marked",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_1560",
    "igid": "1560",
    "nameZh": "魔靈使者",
    "nameEn": "Theurgist",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1630",
    "igid": "1630",
    "nameZh": "信魔者",
    "nameEn": "Diabolist",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1650",
    "igid": "1650",
    "nameZh": "尖刺之力",
    "nameEn": "Spikehead",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1910",
    "igid": "1910",
    "nameZh": "魔法師",
    "nameEn": "Magus",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_2030",
    "igid": "2030",
    "nameZh": "羊角長者",
    "nameEn": "Elder",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2510",
    "igid": "2510",
    "nameZh": "宗師",
    "nameEn": "Grandmaster",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2730",
    "igid": "2730",
    "nameZh": "藍皮蜥蜴",
    "nameEn": "Skink",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2740",
    "igid": "2740",
    "nameZh": "蓋特",
    "nameEn": "Gator",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2820",
    "igid": "2820",
    "nameZh": "重擊者",
    "nameEn": "Pounder",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2930",
    "igid": "2930",
    "nameZh": "野蠻蜥蜴",
    "nameEn": "Slitherbrute",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "dungeons",
      "labelZh": "地城 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_3040",
    "igid": "3040",
    "nameZh": "見證人",
    "nameEn": "Witness",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3100",
    "igid": "3100",
    "nameZh": "鐵甲阿甘",
    "nameEn": "Fortress Goon",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3350",
    "igid": "3350",
    "nameZh": "摧殘者",
    "nameEn": "Tormentor",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3360",
    "igid": "3360",
    "nameZh": "裁決者",
    "nameEn": "Adjudicator",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "arena",
      "labelZh": "競技場 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3380",
    "igid": "3380",
    "nameZh": "妖婦",
    "nameEn": "Temptress",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3400",
    "igid": "3400",
    "nameZh": "醫院牧師",
    "nameEn": "Hospitaller",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3940",
    "igid": "3940",
    "nameZh": "丘陵遊牧",
    "nameEn": "Hill Nomad",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4100",
    "igid": "4100",
    "nameZh": "獵豬獸人",
    "nameEn": "Pigsticker",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [
      "豬豬獸人"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4150",
    "igid": "4150",
    "nameZh": "抱怨者",
    "nameEn": "Grumbler",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4170",
    "igid": "4170",
    "nameZh": "符能守衛",
    "nameEn": "Runic Warder",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4330",
    "igid": "4330",
    "nameZh": "結實斧兵",
    "nameEn": "Stout Axeman",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4470",
    "igid": "4470",
    "nameZh": "棺材擊碎者",
    "nameEn": "Coffin Smasher",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4500",
    "igid": "4500",
    "nameZh": "霜凍女妖",
    "nameEn": "Frozen Banshee",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 35,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +35"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4660",
    "igid": "4660",
    "nameZh": "麥米頓",
    "nameEn": "Myrmidon",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4670",
    "igid": "4670",
    "nameZh": "克吉勒",
    "nameEn": "Cudgeler",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4690",
    "igid": "4690",
    "nameZh": "肉商",
    "nameEn": "Fleshmonger",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_4730",
    "igid": "4730",
    "nameZh": "墓冷殺手",
    "nameEn": "Gravechill Killer",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5140",
    "igid": "5140",
    "nameZh": "沙丘行者",
    "nameEn": "Dunestrider",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5170",
    "igid": "5170",
    "nameZh": "輪禍斧手",
    "nameEn": "Wagonbane",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5210",
    "igid": "5210",
    "nameZh": "煉獄師",
    "nameEn": "Purgator",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5250",
    "igid": "5250",
    "nameZh": "煉金法師阿維爾",
    "nameEn": "Avir the Alchemage",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5450",
    "igid": "5450",
    "nameZh": "連枷者",
    "nameEn": "Flailer",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5890",
    "igid": "5890",
    "nameZh": "奪命鐮女",
    "nameEn": "Lifetaker",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6190",
    "igid": "6190",
    "nameZh": "刺客",
    "nameEn": "Assassin",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6390",
    "igid": "6390",
    "nameZh": "蠟燭衛士",
    "nameEn": "Candleguard",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_6610",
    "igid": "6610",
    "nameZh": "懲戒者",
    "nameEn": "Castigator",
    "affinity": "magic",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_6620",
    "igid": "6620",
    "nameZh": "米塞瑞克",
    "nameEn": "Misericord",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_6950",
    "igid": "6950",
    "nameZh": "特魯格",
    "nameEn": "Trugorr",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_7470",
    "igid": "7470",
    "nameZh": "探路者凱特",
    "nameEn": "Pathfinder Cait",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "凱特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8330",
    "igid": "8330",
    "nameZh": "岩根佩特里菲婭",
    "nameEn": "Petrifya Rockroot",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 30,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +30"
    },
    "warnings": [],
    "tags": [
      "佩特里菲婭"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_8510",
    "igid": "8510",
    "nameZh": "馴鹿科爾文",
    "nameEn": "Tribuck Colwyn",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "科爾文"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9450",
    "igid": "9450",
    "nameZh": "紅色斗篷達妮柯",
    "nameEn": "Redcloak Taneko",
    "affinity": "magic",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "達妮柯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_9670",
    "igid": "9670",
    "nameZh": "縫皮師博恩",
    "nameEn": "Hidestitcher Boorn",
    "affinity": "magic",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "博恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_10150",
    "igid": "10150",
    "nameZh": "刀鋒騎士",
    "nameEn": "Bladerider",
    "affinity": "magic",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_60",
    "igid": "60",
    "nameZh": "神秘之手",
    "nameEn": "Mystic Hand",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_250",
    "igid": "250",
    "nameZh": "奧數師",
    "nameEn": "Arcanist",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_550",
    "igid": "550",
    "nameZh": "哨兵",
    "nameEn": "Sentinel",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_670",
    "igid": "670",
    "nameZh": "岩漿怪",
    "nameEn": "Magmablood",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "dungeons",
      "labelZh": "地城 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_690",
    "igid": "690",
    "nameZh": "鐵甲戰士",
    "nameEn": "Ironclad",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_750",
    "igid": "750",
    "nameZh": "黑暗巫女",
    "nameEn": "Sorceress",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_820",
    "igid": "820",
    "nameZh": "戰爭之女",
    "nameEn": "Warmaiden",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_870",
    "igid": "870",
    "nameZh": "沼澤行者",
    "nameEn": "Bogwalker",
    "affinity": "force",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_890",
    "igid": "890",
    "nameZh": "骷髏魚人",
    "nameEn": "Skullsworn",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1140",
    "igid": "1140",
    "nameZh": "褐色投擲手",
    "nameEn": "Hurler",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1200",
    "igid": "1200",
    "nameZh": "齙牙亡靈",
    "nameEn": "Grinner",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1260",
    "igid": "1260",
    "nameZh": "血豺狼",
    "nameEn": "Goremask",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1270",
    "igid": "1270",
    "nameZh": "血繪者",
    "nameEn": "Bloodpainter",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_1460",
    "igid": "1460",
    "nameZh": "火炎獵狗",
    "nameEn": "Hound Spawn",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1520",
    "igid": "1520",
    "nameZh": "羊角屠夫",
    "nameEn": "Slayer",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_1580",
    "igid": "1580",
    "nameZh": "角鬥士",
    "nameEn": "Gladiator",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1940",
    "igid": "1940",
    "nameZh": "守護者",
    "nameEn": "Preserver",
    "affinity": "force",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2010",
    "igid": "2010",
    "nameZh": "黑暗侍從",
    "nameEn": "Acolyte",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_2040",
    "igid": "2040",
    "nameZh": "侍臣",
    "nameEn": "Courtier",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2100",
    "igid": "2100",
    "nameZh": "天玄武僧",
    "nameEn": "Anointed",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2180",
    "igid": "2180",
    "nameZh": "隨軍牧師",
    "nameEn": "Chaplain",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2190",
    "igid": "2190",
    "nameZh": "板甲護衛",
    "nameEn": "Lamellar",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2380",
    "igid": "2380",
    "nameZh": "地獄惡棍",
    "nameEn": "Wretch",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_2850",
    "igid": "2850",
    "nameZh": "魔導師",
    "nameEn": "Magister",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3090",
    "igid": "3090",
    "nameZh": "伐木工",
    "nameEn": "Treefeller",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_3130",
    "igid": "3130",
    "nameZh": "鋼鐵弓手",
    "nameEn": "Steel Bowyer",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3850",
    "igid": "3850",
    "nameZh": "投彈手",
    "nameEn": "Bombardier",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_3920",
    "igid": "3920",
    "nameZh": "硬石怪",
    "nameEn": "Ruffstone",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_4050",
    "igid": "4050",
    "nameZh": "歐格林獄卒",
    "nameEn": "Ogryn Jailer",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 20,
      "scope": "dungeons",
      "labelZh": "地城 命中 +20"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_4300",
    "igid": "4300",
    "nameZh": "野獸搏鬥者",
    "nameEn": "Beast Wrestler",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4320",
    "igid": "4320",
    "nameZh": "榮譽守衛",
    "nameEn": "Honor Guard",
    "affinity": "force",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4400",
    "igid": "4400",
    "nameZh": "雙爪弟子",
    "nameEn": "Twinclaw Disciple",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_4450",
    "igid": "4450",
    "nameZh": "穿孔者",
    "nameEn": "Perforator",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4700",
    "igid": "4700",
    "nameZh": "劍術家",
    "nameEn": "Fencer",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_5150",
    "igid": "5150",
    "nameZh": "傳承學者多洛",
    "nameEn": "Dolor Lorekeeper",
    "affinity": "force",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5190",
    "igid": "5190",
    "nameZh": "索拉裡斯",
    "nameEn": "Solaris",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "逐日聖使"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5230",
    "igid": "5230",
    "nameZh": "背棄者",
    "nameEn": "Renouncer",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5240",
    "igid": "5240",
    "nameZh": "蒙面法代",
    "nameEn": "Quaestor",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "執法領主"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5470",
    "igid": "5470",
    "nameZh": "弩箭工匠",
    "nameEn": "Boltsmith",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5900",
    "igid": "5900",
    "nameZh": "血面",
    "nameEn": "Bloodmask",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6180",
    "igid": "6180",
    "nameZh": "尾立",
    "nameEn": "Odachi",
    "affinity": "force",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6420",
    "igid": "6420",
    "nameZh": "伐木者",
    "nameEn": "Lumberer",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_6600",
    "igid": "6600",
    "nameZh": "巡迴術師",
    "nameEn": "Itinerant",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6630",
    "igid": "6630",
    "nameZh": "統治者奧蒂納特",
    "nameEn": "Ordinator",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_6960",
    "igid": "6960",
    "nameZh": "間諜大師",
    "nameEn": "Spymaster",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_7910",
    "igid": "7910",
    "nameZh": "侯爵格林霍克",
    "nameEn": "Margrave Greenhawk",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "侯爵"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8060",
    "igid": "8060",
    "nameZh": "獨孤劍士里亞布",
    "nameEn": "Loneblade Riab",
    "affinity": "force",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "里亞布"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8310",
    "igid": "8310",
    "nameZh": "屠夫托洛格",
    "nameEn": "Meatcarver Tolog",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "托洛格"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_8700",
    "igid": "8700",
    "nameZh": "樹匠弗蘭南",
    "nameEn": "Boughsmith Flannan",
    "affinity": "force",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "弗蘭南"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10360",
    "igid": "10360",
    "nameZh": "深紅飛馬佩加森",
    "nameEn": "Crimson Pegason",
    "affinity": "force",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [
      "佩加森"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_100",
    "igid": "100",
    "nameZh": "海瑞亞",
    "nameEn": "Hyria",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_140",
    "igid": "140",
    "nameZh": "鐵甲奇兵",
    "nameEn": "Cataphract",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_270",
    "igid": "270",
    "nameZh": "突襲者",
    "nameEn": "Raider",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_510",
    "igid": "510",
    "nameZh": "聖殿騎士",
    "nameEn": "Templar",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_580",
    "igid": "580",
    "nameZh": "靈魂祭司",
    "nameEn": "Spirithost",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_640",
    "igid": "640",
    "nameZh": "狂暴斯托克",
    "nameEn": "Furystoker",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_760",
    "igid": "760",
    "nameZh": "骨頭騎士",
    "nameEn": "Bone Knight",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_800",
    "igid": "800",
    "nameZh": "征服者",
    "nameEn": "Conquerer",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_830",
    "igid": "830",
    "nameZh": "狂戰士",
    "nameEn": "Berserker",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_900",
    "igid": "900",
    "nameZh": "守護者",
    "nameEn": "Guardian",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "黑暗護衛"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1100",
    "igid": "1100",
    "nameZh": "木角獸",
    "nameEn": "Gnarlhorn",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_1130",
    "igid": "1130",
    "nameZh": "綠色投擲手",
    "nameEn": "Flinger",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1470",
    "igid": "1470",
    "nameZh": "地獄毒牙",
    "nameEn": "Hellfang",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1610",
    "igid": "1610",
    "nameZh": "突圍者",
    "nameEn": "Siegebreaker",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_1860",
    "igid": "1860",
    "nameZh": "長斧兵",
    "nameEn": "Halberdier",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_1930",
    "igid": "1930",
    "nameZh": "通靈者",
    "nameEn": "Channeler",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 抗性 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_1970",
    "igid": "1970",
    "nameZh": "巫女",
    "nameEn": "Hexweaver",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_1980",
    "igid": "1980",
    "nameZh": "懺悔者",
    "nameEn": "Penitent",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2060",
    "igid": "2060",
    "nameZh": "戰爭祭司",
    "nameEn": "Warpriest",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2090",
    "igid": "2090",
    "nameZh": "血辮刺客",
    "nameEn": "Bloodbraid",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2200",
    "igid": "2200",
    "nameZh": "審判騎士",
    "nameEn": "Judicator",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2240",
    "igid": "2240",
    "nameZh": "鐵鋸狂魔",
    "nameEn": "Slasher",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2300",
    "igid": "2300",
    "nameZh": "鐵匠",
    "nameEn": "Metalshaper",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2410",
    "igid": "2410",
    "nameZh": "食肉者",
    "nameEn": "Flesheater",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2430",
    "igid": "2430",
    "nameZh": "圖騰刺客",
    "nameEn": "Totem",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_2460",
    "igid": "2460",
    "nameZh": "少女戰士",
    "nameEn": "Maiden",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2690",
    "igid": "2690",
    "nameZh": "格鬥手",
    "nameEn": "Grappler",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2900",
    "igid": "2900",
    "nameZh": "流浪者",
    "nameEn": "Wanderer",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_2940",
    "igid": "2940",
    "nameZh": "女侯爵",
    "nameEn": "Marquess",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3060",
    "igid": "3060",
    "nameZh": "腐朽法師",
    "nameEn": "Rotting Mage",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3120",
    "igid": "3120",
    "nameZh": "血色殺手",
    "nameEn": "Crimson Slayer",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_4070",
    "igid": "4070",
    "nameZh": "食屍射手",
    "nameEn": "Ghoulish Ranger",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4190",
    "igid": "4190",
    "nameZh": "瘋子",
    "nameEn": "Madman",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4310",
    "igid": "4310",
    "nameZh": "屠夫大師",
    "nameEn": "Master Butcher",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4370",
    "igid": "4370",
    "nameZh": "至尊修女",
    "nameEn": "Mother Superior",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_4410",
    "igid": "4410",
    "nameZh": "臃腫腐屍",
    "nameEn": "Corpulent Cadaver",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4440",
    "igid": "4440",
    "nameZh": "靈結製弓者",
    "nameEn": "Soulbond Bowyer",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 暴率"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4680",
    "igid": "4680",
    "nameZh": "擲斧矮人",
    "nameEn": "Hatchet Slinger",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4890",
    "igid": "4890",
    "nameZh": "檢察官",
    "nameEn": "Prosecutor",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_5130",
    "igid": "5130",
    "nameZh": "爆禍格洛里爾",
    "nameEn": "Gloril Brutebane",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [
      "格洛里爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5180",
    "igid": "5180",
    "nameZh": "紅龍獸女",
    "nameEn": "Wyvernbane",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5220",
    "igid": "5220",
    "nameZh": "劊子手",
    "nameEn": "Headsman",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5260",
    "igid": "5260",
    "nameZh": "神聖護衛",
    "nameEn": "Sanctum Protector",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5380",
    "igid": "5380",
    "nameZh": "虎魂獸女",
    "nameEn": "Tigersoul",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5740",
    "igid": "5740",
    "nameZh": "深淵",
    "nameEn": "Abyssal",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6060",
    "igid": "6060",
    "nameZh": "掠奪者",
    "nameEn": "Marauder",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6070",
    "igid": "6070",
    "nameZh": "浪人",
    "nameEn": "Vagabond",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 30,
      "scope": "arena",
      "labelZh": "競技場 命中 +30"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6170",
    "igid": "6170",
    "nameZh": "地獄精靈",
    "nameEn": "Hellborn Sprite",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6410",
    "igid": "6410",
    "nameZh": "地獄怪人",
    "nameEn": "Hellfreak",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_6970",
    "igid": "6970",
    "nameZh": "梅迪索斯",
    "nameEn": "Medicus",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_7060",
    "igid": "7060",
    "nameZh": "拉米布爾",
    "nameEn": "Lamibur",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_7570",
    "igid": "7570",
    "nameZh": "瑞斯卡姆",
    "nameEn": "Riscarm",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_7750",
    "igid": "7750",
    "nameZh": "幽影弓兵蒂拉克",
    "nameEn": "Shadowbow Tirlac",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "蒂拉克"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8340",
    "igid": "8340",
    "nameZh": "長劍托魯克斯",
    "nameEn": "Longsword Torrux",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [
      "托魯克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_8960",
    "igid": "8960",
    "nameZh": "曲杖鬥士英吉德",
    "nameEn": "Ingid Twyst-staff",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 30,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +30"
    },
    "warnings": [],
    "tags": [
      "英吉德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10170",
    "igid": "10170",
    "nameZh": "潛行者侍僧",
    "nameEn": "Acolyte Of The Slither",
    "affinity": "spirit",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "潛行者"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_420",
    "igid": "420",
    "nameZh": "變節者",
    "nameEn": "Renegade",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_430",
    "igid": "430",
    "nameZh": "弩弓遊俠",
    "nameEn": "Arbalester",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1060",
    "igid": "1060",
    "nameZh": "磐石巨獸",
    "nameEn": "Rockbeast",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_1110",
    "igid": "1110",
    "nameZh": "末日鼠王",
    "nameEn": "Doomscreech",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1300",
    "igid": "1300",
    "nameZh": "獸人老兵",
    "nameEn": "Veteran",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "老兵"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1760",
    "igid": "1760",
    "nameZh": "女獵人",
    "nameEn": "Huntress",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1890",
    "igid": "1890",
    "nameZh": "帕拉貢",
    "nameEn": "Paragon",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_2070",
    "igid": "2070",
    "nameZh": "告解者",
    "nameEn": "Confessor",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2220",
    "igid": "2220",
    "nameZh": "執法官",
    "nameEn": "Justiciar",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2520",
    "igid": "2520",
    "nameZh": "亡靈射手",
    "nameEn": "Hollow",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_2620",
    "igid": "2620",
    "nameZh": "遊俠獵手",
    "nameEn": "Skirmisher",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2630",
    "igid": "2630",
    "nameZh": "公牛斧王",
    "nameEn": "Ox",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2640",
    "igid": "2640",
    "nameZh": "伊夫利特",
    "nameEn": "Ifrit",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2650",
    "igid": "2650",
    "nameZh": "聖盾騎士",
    "nameEn": "Chevalier",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2700",
    "igid": "2700",
    "nameZh": "血角",
    "nameEn": "Bloodhorn",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_2760",
    "igid": "2760",
    "nameZh": "馬奎斯",
    "nameEn": "Marquis",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2770",
    "igid": "2770",
    "nameZh": "惡魔獵犬",
    "nameEn": "Fellhound",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2790",
    "igid": "2790",
    "nameZh": "日行者",
    "nameEn": "Daywalker",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_2860",
    "igid": "2860",
    "nameZh": "戒律者",
    "nameEn": "Retainer",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_2890",
    "igid": "2890",
    "nameZh": "開膛者",
    "nameEn": "Eviscerator",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "C_RATE",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 暴率 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3050",
    "igid": "3050",
    "nameZh": "攔截者",
    "nameEn": "Interceptor",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3070",
    "igid": "3070",
    "nameZh": "瑪爾布蘭琪",
    "nameEn": "Malbranche",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3110",
    "igid": "3110",
    "nameZh": "百夫長",
    "nameEn": "Centurion",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_3150",
    "igid": "3150",
    "nameZh": "收穫者",
    "nameEn": "Harvester",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3160",
    "igid": "3160",
    "nameZh": "先鋒兵",
    "nameEn": "Vanguard",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "RES",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 抗性"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_3390",
    "igid": "3390",
    "nameZh": "引誘者",
    "nameEn": "Seducer",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3410",
    "igid": "3410",
    "nameZh": "十字弓獵手",
    "nameEn": "Harrier",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_3550",
    "igid": "3550",
    "nameZh": "占普僧人",
    "nameEn": "Haruspex",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "arena",
      "labelZh": "競技場 速度 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_3580",
    "igid": "3580",
    "nameZh": "縫合獸",
    "nameEn": "Stitched Beast",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3630",
    "igid": "3630",
    "nameZh": "深紅紫骷髏",
    "nameEn": "Amarantine Skeleton",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3710",
    "igid": "3710",
    "nameZh": "好怒者",
    "nameEn": "Ragemonger",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "campaign",
      "labelZh": "戰役 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3950",
    "igid": "3950",
    "nameZh": "堅定元帥",
    "nameEn": "Steadfast Marshal",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4180",
    "igid": "4180",
    "nameZh": "壁壘盾將",
    "nameEn": "Bulwark",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4240",
    "igid": "4240",
    "nameZh": "苦痛之匠",
    "nameEn": "Painsmith",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5120",
    "igid": "5120",
    "nameZh": "迪爾高",
    "nameEn": "Dilgol",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5160",
    "igid": "5160",
    "nameZh": "開膛獵人",
    "nameEn": "Ripperfist",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_5200",
    "igid": "5200",
    "nameZh": "黃泉亡鬼",
    "nameEn": "Drowned Bloatwraith",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_5270",
    "igid": "5270",
    "nameZh": "德拉科尼斯",
    "nameEn": "Draconis",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [
      "天龍使者"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_5400",
    "igid": "5400",
    "nameZh": "狂躁鐵匠",
    "nameEn": "Geargrinder",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 生命 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_5420",
    "igid": "5420",
    "nameZh": "豹女",
    "nameEn": "Panthera",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ACC",
      "value": 40,
      "scope": "dungeons",
      "labelZh": "地城 命中 +40"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_5440",
    "igid": "5440",
    "nameZh": "深心庫爾扎德",
    "nameEn": "Kurzad Deepheart",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5460",
    "igid": "5460",
    "nameZh": "匕首之女",
    "nameEn": "Dagger",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_5720",
    "igid": "5720",
    "nameZh": "劍鬥士",
    "nameEn": "Scrapper",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "doom_tower",
      "labelZh": "末日塔 攻擊 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_5870",
    "igid": "5870",
    "nameZh": "狂熱教徒",
    "nameEn": "Fanatic",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_6160",
    "igid": "6160",
    "nameZh": "麥寇魯斯",
    "nameEn": "Mycolus",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_6400",
    "igid": "6400",
    "nameZh": "灰燼行者",
    "nameEn": "Ashwalker",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_6980",
    "igid": "6980",
    "nameZh": "囚籠獸",
    "nameEn": "Cagebound",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_8070",
    "igid": "8070",
    "nameZh": "樹盾諾特",
    "nameEn": "Treeshield Knott",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 速度 (無效)"
    },
    "warnings": [],
    "tags": [
      "諾特"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_8320",
    "igid": "8320",
    "nameZh": "夜隱獵手塞琳尼亞",
    "nameEn": "Selinia Nightcloak",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "塞琳尼亞"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_8830",
    "igid": "8830",
    "nameZh": "反叛者特里克斯",
    "nameEn": "Teryx the Restless",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "特里克斯"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_9130",
    "igid": "9130",
    "nameZh": "樹枝之臂拉塞爾",
    "nameEn": "Branch-Arm Lasair",
    "affinity": "void",
    "rarity": "rare",
    "role": "生命",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 生命 (無效)"
    },
    "warnings": [],
    "tags": [
      "拉塞爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_9470",
    "igid": "9470",
    "nameZh": "獠牙騎士丹尼德",
    "nameEn": "Denid",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [
      "丹尼德"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗幟領主 (Banner Lords)"
  },
  {
    "id": "rsl_9860",
    "igid": "9860",
    "nameZh": "峽聖西特雷爾",
    "nameEn": "Glensage Cithrel",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [
      "西特雷爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10040",
    "igid": "10040",
    "nameZh": "林地狼",
    "nameEn": "Gladewulf",
    "affinity": "void",
    "rarity": "rare",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_10160",
    "igid": "10160",
    "nameZh": "沉沒哨兵",
    "nameEn": "Sunken Sentinel",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": {
      "type": "ATK",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 攻擊"
    },
    "warnings": [],
    "tags": [
      "哨兵"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10230",
    "igid": "10230",
    "nameZh": "情婦希爾凡",
    "nameEn": "Silvain the Paramour",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "希爾凡"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_10620",
    "igid": "10620",
    "nameZh": "角蝰",
    "nameEn": "Horned Viper",
    "affinity": "void",
    "rarity": "rare",
    "role": "輔助",
    "aura": {
      "type": "ACC",
      "value": 30,
      "scope": "all_battles",
      "labelZh": "全戰鬥 命中 +30"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "阿爾戈人 (Argonites)"
  },
  {
    "id": "rsl_10820",
    "igid": "10820",
    "nameZh": "槍兵芬恩",
    "nameEn": "Shore-spear Fionn",
    "affinity": "void",
    "rarity": "rare",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "芬恩"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_290",
    "igid": "290",
    "nameZh": "訓練大師",
    "nameEn": "Drillmaster",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_700",
    "igid": "700",
    "nameZh": "暴君",
    "nameEn": "Brute",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_730",
    "igid": "730",
    "nameZh": "頌戰者",
    "nameEn": "Warchanter",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_790",
    "igid": "790",
    "nameZh": "弓箭手",
    "nameEn": "Archer",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "dungeons",
      "labelZh": "地城 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_1080",
    "igid": "1080",
    "nameZh": "剝皮者",
    "nameEn": "Skinner",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1240",
    "igid": "1240",
    "nameZh": "風語者",
    "nameEn": "Windtalker",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_1420",
    "igid": "1420",
    "nameZh": "戰鬥修女",
    "nameEn": "Battle Sister",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1550",
    "igid": "1550",
    "nameZh": "圖騰祭司",
    "nameEn": "Ritualist",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_1680",
    "igid": "1680",
    "nameZh": "硬甲蜥蜴",
    "nameEn": "Hardscale",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1690",
    "igid": "1690",
    "nameZh": "潛行者",
    "nameEn": "Stalker",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2020",
    "igid": "2020",
    "nameZh": "忠誠",
    "nameEn": "Stalwart",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_2120",
    "igid": "2120",
    "nameZh": "狙擊手",
    "nameEn": "Sniper",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_2150",
    "igid": "2150",
    "nameZh": "獵魔",
    "nameEn": "Lemure",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2480",
    "igid": "2480",
    "nameZh": "托缽僧",
    "nameEn": "Dervish",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2830",
    "igid": "2830",
    "nameZh": "弗洛斯基",
    "nameEn": "Frostskin",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3310",
    "igid": "3310",
    "nameZh": "貴族精靈",
    "nameEn": "Aristocrat",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_3730",
    "igid": "3730",
    "nameZh": "頭顱獵人",
    "nameEn": "Head Taker",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3780",
    "igid": "3780",
    "nameZh": "懷言者",
    "nameEn": "Word Bearer",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_4280",
    "igid": "4280",
    "nameZh": "化學家",
    "nameEn": "Chemist",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4360",
    "igid": "4360",
    "nameZh": "太陽祭司",
    "nameEn": "Suntribe",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_8440",
    "igid": "8440",
    "nameZh": "格倫斯皮爾",
    "nameEn": "Glenspear",
    "affinity": "magic",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_230",
    "igid": "230",
    "nameZh": "亡命武僧",
    "nameEn": "Outlaw Monk",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_470",
    "igid": "470",
    "nameZh": "骷髏護衛",
    "nameEn": "Skullsquire",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_530",
    "igid": "530",
    "nameZh": "決鬥者",
    "nameEn": "Duelist",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_540",
    "igid": "540",
    "nameZh": "執法騎士",
    "nameEn": "Sergeant",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": {
      "type": "HP",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 生命"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_560",
    "igid": "560",
    "nameZh": "骷髏劍盾兵",
    "nameEn": "Skellag",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_740",
    "igid": "740",
    "nameZh": "指揮官",
    "nameEn": "Commander",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_810",
    "igid": "810",
    "nameZh": "獵魂人",
    "nameEn": "Spiritwalker",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_1190",
    "igid": "1190",
    "nameZh": "亡靈惡狐",
    "nameEn": "Vulpine",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_1220",
    "igid": "1220",
    "nameZh": "救贖者",
    "nameEn": "Redeemer",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_1370",
    "igid": "1370",
    "nameZh": "邪教徒",
    "nameEn": "Cultist",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1390",
    "igid": "1390",
    "nameZh": "訓誡者",
    "nameEn": "Admonitor",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1410",
    "igid": "1410",
    "nameZh": "調解者",
    "nameEn": "Intercessor",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1450",
    "igid": "1450",
    "nameZh": "夢魘",
    "nameEn": "Incubus",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_1540",
    "igid": "1540",
    "nameZh": "礦坑鬥士",
    "nameEn": "Pit Fighter",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_1880",
    "igid": "1880",
    "nameZh": "侍從",
    "nameEn": "Squire",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_1950",
    "igid": "1950",
    "nameZh": "朝聖者",
    "nameEn": "Pilgrim",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2110",
    "igid": "2110",
    "nameZh": "十字軍戰士",
    "nameEn": "Crusader",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2840",
    "igid": "2840",
    "nameZh": "長鬍長者",
    "nameEn": "Oldbeard",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_2870",
    "igid": "2870",
    "nameZh": "穿心射手",
    "nameEn": "Heartpiercer",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_3080",
    "igid": "3080",
    "nameZh": "礦洞惡犬",
    "nameEn": "Pit Cur",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_3320",
    "igid": "3320",
    "nameZh": "飢餓者",
    "nameEn": "Hungerer",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "faction_wars",
      "labelZh": "陣營戰 防禦 (無效)"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3330",
    "igid": "3330",
    "nameZh": "追捕者",
    "nameEn": "Tracker",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_3820",
    "igid": "3820",
    "nameZh": "死亡戰士",
    "nameEn": "Dead Crusader",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_4230",
    "igid": "4230",
    "nameZh": "戰列步兵",
    "nameEn": "Line Infantry",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4910",
    "igid": "4910",
    "nameZh": "冰封探勘者",
    "nameEn": "Icebound Prospector",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_5920",
    "igid": "5920",
    "nameZh": "入侵者",
    "nameEn": "Infiltrator",
    "affinity": "force",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_80",
    "igid": "80",
    "nameZh": "護衛兵",
    "nameEn": "Militia",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_480",
    "igid": "480",
    "nameZh": "火焰刀鋒",
    "nameEn": "Fireblade",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_500",
    "igid": "500",
    "nameZh": "半吸血鬼",
    "nameEn": "Dhampir",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_770",
    "igid": "770",
    "nameZh": "薩提爾",
    "nameEn": "Satyr",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "皮行者 (Skinwalkers)"
  },
  {
    "id": "rsl_840",
    "igid": "840",
    "nameZh": "外域者",
    "nameEn": "Outlander",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_860",
    "igid": "860",
    "nameZh": "護衛者",
    "nameEn": "Vigilante",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1050",
    "igid": "1050",
    "nameZh": "騎士護衛",
    "nameEn": "Armiger",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1170",
    "igid": "1170",
    "nameZh": "苔蘚蜥蜴",
    "nameEn": "Saurus",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_1250",
    "igid": "1250",
    "nameZh": "獵人",
    "nameEn": "Jaeger",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_1380",
    "igid": "1380",
    "nameZh": "傳令官",
    "nameEn": "Herald",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": {
      "type": "SPD",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 速度"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_1670",
    "igid": "1670",
    "nameZh": "割喉者",
    "nameEn": "Throatcutter",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_1720",
    "igid": "1720",
    "nameZh": "精靈侍衛",
    "nameEn": "Elfguard",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "高等精靈 (High Elves)"
  },
  {
    "id": "rsl_1850",
    "igid": "1850",
    "nameZh": "蠻族盾兵",
    "nameEn": "Shieldguard",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_1990",
    "igid": "1990",
    "nameZh": "前驅護衛",
    "nameEn": "Outrider",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2420",
    "igid": "2420",
    "nameZh": "碎骨刺客",
    "nameEn": "Crusher",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_2540",
    "igid": "2540",
    "nameZh": "惡魔魚人",
    "nameEn": "Pitspawn",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_2970",
    "igid": "2970",
    "nameZh": "和風神射手",
    "nameEn": "Zephyr Sniper",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_3340",
    "igid": "3340",
    "nameZh": "鞭撻者",
    "nameEn": "Thrasher",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "食人魔部落 (Ogryn Tribes)"
  },
  {
    "id": "rsl_3810",
    "igid": "3810",
    "nameZh": "前線戰士",
    "nameEn": "Frontline Warrior",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_3840",
    "igid": "3840",
    "nameZh": "沙漠弓手",
    "nameEn": "Sandbow",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  },
  {
    "id": "rsl_4220",
    "igid": "4220",
    "nameZh": "切割者",
    "nameEn": "Slicer",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4340",
    "igid": "4340",
    "nameZh": "隧道管家",
    "nameEn": "Tunnel Steward",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "矮人 (Dwarves)"
  },
  {
    "id": "rsl_4350",
    "igid": "4350",
    "nameZh": "孽魔",
    "nameEn": "Vilespawn",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "惡魔之子 (Demonspawn)"
  },
  {
    "id": "rsl_5910",
    "igid": "5910",
    "nameZh": "役兵",
    "nameEn": "Conscript",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "影族 (Shadowkin)"
  },
  {
    "id": "rsl_8450",
    "igid": "8450",
    "nameZh": "織枝者",
    "nameEn": "Branchweaver",
    "affinity": "spirit",
    "rarity": "uncommon",
    "role": "輔助",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "森林守望者 (Sylvan Watchers)"
  },
  {
    "id": "rsl_200",
    "igid": "200",
    "nameZh": "亡靈騎士",
    "nameEn": "Deathknight",
    "affinity": "magic",
    "rarity": "common",
    "role": "生命",
    "aura": {
      "type": "DEF",
      "value": null,
      "scope": "all_battles",
      "labelZh": "全戰鬥 防禦"
    },
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_210",
    "igid": "210",
    "nameZh": "死亡獵犬",
    "nameEn": "Death Hound",
    "affinity": "spirit",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_490",
    "igid": "490",
    "nameZh": "箭駑手",
    "nameEn": "Yeoman",
    "affinity": "magic",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "箭弩手"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_680",
    "igid": "680",
    "nameZh": "戰爭獸人",
    "nameEn": "Warboy",
    "affinity": "magic",
    "rarity": "common",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "半獸人 (Orcs)"
  },
  {
    "id": "rsl_720",
    "igid": "720",
    "nameZh": "劍客",
    "nameEn": "Swordsman",
    "affinity": "magic",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_850",
    "igid": "850",
    "nameZh": "槍兵",
    "nameEn": "Pikeman",
    "affinity": "magic",
    "rarity": "common",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_3370",
    "igid": "3370",
    "nameZh": "奴僕",
    "nameEn": "Thrall",
    "affinity": "magic",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [
      "索爾"
    ],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "亡靈騎士 (Knight Revenant)"
  },
  {
    "id": "rsl_3760",
    "igid": "3760",
    "nameZh": "潛伏者",
    "nameEn": "Lurker",
    "affinity": "magic",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_50",
    "igid": "50",
    "nameZh": "遊俠",
    "nameEn": "Ranger",
    "affinity": "force",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_710",
    "igid": "710",
    "nameZh": "斧兵",
    "nameEn": "Axeman",
    "affinity": "force",
    "rarity": "common",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_1700",
    "igid": "1700",
    "nameZh": "激進修女",
    "nameEn": "Sister Militant",
    "affinity": "force",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1960",
    "igid": "1960",
    "nameZh": "傳教士",
    "nameEn": "Preacher",
    "affinity": "force",
    "rarity": "common",
    "role": "生命",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_220",
    "igid": "220",
    "nameZh": "盜匪",
    "nameEn": "Bandit",
    "affinity": "spirit",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "旗主 (Banner Lords)"
  },
  {
    "id": "rsl_400",
    "igid": "400",
    "nameZh": "魔法殺手",
    "nameEn": "Magekiller",
    "affinity": "spirit",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "黑暗精靈 (Dark Elves)"
  },
  {
    "id": "rsl_1040",
    "igid": "1040",
    "nameZh": "克內夏",
    "nameEn": "Knecht",
    "affinity": "spirit",
    "rarity": "common",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_1090",
    "igid": "1090",
    "nameZh": "穴居者",
    "nameEn": "Troglodyte",
    "affinity": "spirit",
    "rarity": "common",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "蜥蜴人 (Lizardmen)"
  },
  {
    "id": "rsl_2210",
    "igid": "2210",
    "nameZh": "箭駑學徒",
    "nameEn": "Novitiate",
    "affinity": "spirit",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "神聖秩序 (Sacred Order)"
  },
  {
    "id": "rsl_2290",
    "igid": "2290",
    "nameZh": "地獄獵犬",
    "nameEn": "Hellhound",
    "affinity": "spirit",
    "rarity": "common",
    "role": "攻擊",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "不死族 (Undead Hordes)"
  },
  {
    "id": "rsl_3720",
    "igid": "3720",
    "nameZh": "惡霸",
    "nameEn": "Bully",
    "affinity": "spirit",
    "rarity": "common",
    "role": "防禦",
    "aura": null,
    "warnings": [],
    "tags": [],
    "noteZh": "來自中文名稱對照全圖鑑；選用後可於槽位直接標註親和力。",
    "faction": "野蠻人 (Barbarians)"
  }
];
