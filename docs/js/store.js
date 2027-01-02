/* ============================================================================
   store.js — LocalStorage persistence (theme, read topics, mastery, mistakes)
   ============================================================================ */
(function () {
  var THEME_KEY = 'commercial_theme_v1';
  var DEVICE_KEY = 'commercial_device_v1';
  var DATA_KEY = 'commercial_progress_v1';

  function defaultState() {
    return {
      readTopics: {},     // { "ch01:topicId": true }
      pairStats: {},      // { "pairId": { right: n, wrong: n, streak: n } }
      mistakes: {},       // { "pairId": { chapterId, topicId, isChain, item, wrongCount, lastAt } }
      unitRounds: {},     // { "u2-startup": completedRoundsCount }
      seenIds: {},        // { "u2-startup": [...] } cycle bag for non-repeating pair sampling
      coveredIds: {},     // { "u2-startup": [...] } permanent union of tested concept IDs (never wiped on wrap)
      seenSorts: {},      // { "u2-startup": [...] } cycle bag for sort/m2o challenges
      seenChains: {}      // { "u2-startup": [...] } cycle bag for A->B->C chains
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(DATA_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      return {
        readTopics: parsed.readTopics || {},
        pairStats: parsed.pairStats || {},
        mistakes: parsed.mistakes || {},
        unitRounds: parsed.unitRounds || {},
        seenIds: parsed.seenIds || {},
        coveredIds: parsed.coveredIds || parsed.seenIds || {},
        seenSorts: parsed.seenSorts || {},
        seenChains: parsed.seenChains || {}
      };
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  var state = load();
  var listeners = [];

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (e) {}
    });
  }

  window.Store = {
    getTheme: function () {
      return document.documentElement.getAttribute('data-theme') || 'light';
    },

    setTheme: function (theme) {
      var next = theme === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      return next;
    },

    toggleTheme: function () {
      return this.setTheme(this.getTheme() === 'dark' ? 'light' : 'dark');
    },

    getDeviceMode: function () {
      try {
        var saved = localStorage.getItem(DEVICE_KEY);
        if (saved === 'desktop' || saved === 'mobile') return saved;
      } catch (e) {}
      return window.innerWidth >= 960 ? 'desktop' : 'mobile';
    },

    toggleDeviceMode: function () {
      var next = this.getDeviceMode() === 'desktop' ? 'mobile' : 'desktop';
      try { localStorage.setItem(DEVICE_KEY, next); } catch (e) {}
      notify();
      return next;
    },

    getRoundLimit: function (poolSize) {
      // Desktop mode: full sub-topic in 1 board! Mobile mode: bite-sized 6 items per round.
      return this.getDeviceMode() === 'desktop' ? Math.max(poolSize || 6, 1) : 6;
    },

    subscribe: function (fn) {
      listeners.push(fn);
    },

    markTopicRead: function (chapterId, topicId) {
      var key = chapterId + ':' + topicId;
      if (!state.readTopics[key]) {
        state.readTopics[key] = true;
        save(state);
        notify();
      }
    },

    isTopicRead: function (chapterId, topicId) {
      return !!state.readTopics[chapterId + ':' + topicId];
    },

    getChapterReadCount: function (chapter) {
      if (!chapter || !chapter.topics) return 0;
      var count = 0;
      chapter.topics.forEach(function (t) {
        if (state.readTopics[chapter.id + ':' + t.id]) count++;
      });
      return count;
    },

    recordPairResult: function (record) {
      // record: { id, chapterId, topicId, isChain, item, correct }
      var id = record.id;
      if (!state.pairStats[id]) {
        state.pairStats[id] = { right: 0, wrong: 0, streak: 0 };
      }
      var stat = state.pairStats[id];
      if (record.correct) {
        stat.right++;
        stat.streak++;
        if (state.mistakes[id] && stat.streak >= 2) {
          delete state.mistakes[id];
        }
      } else {
        stat.wrong++;
        stat.streak = 0;
        state.mistakes[id] = {
          id: id,
          chapterId: record.chapterId,
          topicId: record.topicId || '',
          isChain: !!record.isChain,
          item: record.item,
          wrongCount: ((state.mistakes[id] && state.mistakes[id].wrongCount) || 0) + 1,
          lastAt: Date.now()
        };
      }
      save(state);
      notify();
    },

    getChapterMastery: function (chapter) {
      if (!chapter) return { practiced: 0, mastered: 0, total: 0 };
      var allIds = [];
      (chapter.pairs || []).forEach(function (p) { allIds.push(p.id); });
      (chapter.chains || []).forEach(function (c) { allIds.push(c.id); });
      var practiced = 0;
      var mastered = 0;
      allIds.forEach(function (id) {
        var s = state.pairStats[id];
        if (s && (s.right > 0 || s.wrong > 0)) {
          practiced++;
          if (s.right > 0 && s.streak >= 1 && !state.mistakes[id]) {
            mastered++;
          }
        }
      });
      return { practiced: practiced, mastered: mastered, total: allIds.length };
    },

    getMistakesList: function () {
      return Object.keys(state.mistakes)
        .map(function (k) { return state.mistakes[k]; })
        .sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });
    },

    getMistakeCount: function () {
      return Object.keys(state.mistakes).length;
    },

    removeMistake: function (id) {
      if (state.mistakes[id]) {
        delete state.mistakes[id];
        save(state);
        notify();
      }
    },

    clearAllMistakes: function () {
      state.mistakes = {};
      save(state);
      notify();
    },

    getUnitRounds: function (unitKey) {
      return state.unitRounds[unitKey] || 0;
    },

    recordUnitRound: function (unitKey, itemIds, kind) {
      if (!unitKey) return;
      state.unitRounds[unitKey] = (state.unitRounds[unitKey] || 0) + 1;

      function mergeUnique(mapObj, key, ids) {
        var existing = mapObj[key] || [];
        var seen = {};
        existing.forEach(function (id) { seen[id] = true; });
        ids.forEach(function (id) { seen[id] = true; });
        mapObj[key] = Object.keys(seen);
      }

      if (itemIds && itemIds.length) {
        if (kind === 'sort') {
          mergeUnique(state.seenSorts, unitKey, itemIds);
        } else if (kind === 'chain') {
          mergeUnique(state.seenChains, unitKey, itemIds);
        } else {
          // Pair modes (ab, ba, memory, flash) update BOTH cycle bag & permanent coverage
          mergeUnique(state.seenIds, unitKey, itemIds);
          mergeUnique(state.coveredIds, unitKey, itemIds);
        }
      }
      save(state);
      notify();
    },

    getUnitCoverage: function (unitKey, totalPairs) {
      if (!totalPairs) return { covered: 0, total: 0, pct: 0 };
      var list = state.coveredIds[unitKey] || [];
      var covered = Math.min(totalPairs, list.length);
      return { covered: covered, total: totalPairs, pct: Math.round((covered / totalPairs) * 100) };
    },

    // Smart cycle sampler for pair modes:
    // 1. Always picks UNSEEN items first (guaranteeing 100% coverage in ceil(N / count) rounds).
    // 2. Once full coverage cycle finishes, resets cycle bag & prioritizes WEAK items (wrong > 0 / low streak).
    pickSmartItems: function (unitKey, pool, count) {
      function shuf(arr) {
        var out = arr.slice();
        for (var i = out.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var t = out[i]; out[i] = out[j]; out[j] = t;
        }
        return out;
      }
      function weaknessRank(it) {
        var st = state.pairStats[it.id];
        if (!st) return 2;
        if (state.mistakes[it.id]) return 0; // Active mistake -> highest priority
        if (st.wrong > st.right) return 1;
        if (st.streak === 0) return 1;
        return 2;
      }
      if (!pool || !pool.length) return [];
      var targetCount = Math.min(count, pool.length);
      var seenList = state.seenIds[unitKey] || [];
      var seenMap = {};
      seenList.forEach(function (id) { seenMap[id] = true; });

      var unseen = shuf(pool.filter(function (it) { return !seenMap[it.id]; }));
      if (unseen.length >= targetCount) {
        return unseen.slice(0, targetCount);
      }
      if (unseen.length === 0) {
        // Full cycle complete: reset cycle bag (keep coveredIds!) and prioritize weak items first
        state.seenIds[unitKey] = [];
        save(state);
        return shuf(pool).sort(function (a, b) {
          return weaknessRank(a) - weaknessRank(b);
        }).slice(0, targetCount);
      }
      // Partial tail of cycle: take ALL remaining unseen items first, pad with weakest seen items
      var rest = shuf(pool.filter(function (it) { return seenMap[it.id]; })).sort(function (a, b) {
        return weaknessRank(a) - weaknessRank(b);
      });
      return unseen.concat(rest.slice(0, targetCount - unseen.length));
    },

    // Non-repeating cycle picker for sort / m2o challenges and A->B->C chains
    pickCycleSubset: function (unitKey, pool, count, kind) {
      function shuf(arr) {
        var out = arr.slice();
        for (var i = out.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var t = out[i]; out[i] = out[j]; out[j] = t;
        }
        return out;
      }
      if (!pool || !pool.length) return [];
      var mapObj = kind === 'sort' ? state.seenSorts : state.seenChains;
      var seenMap = {};
      (mapObj[unitKey] || []).forEach(function (id) { seenMap[id] = true; });

      var unseen = shuf(pool.filter(function (it) { return !seenMap[it.id]; }));
      var targetCount = Math.min(count, pool.length);
      if (unseen.length >= targetCount) {
        return unseen.slice(0, targetCount);
      }
      if (unseen.length === 0) {
        mapObj[unitKey] = [];
        save(state);
        return shuf(pool).slice(0, targetCount);
      }
      var rest = shuf(pool.filter(function (it) { return seenMap[it.id]; }));
      return unseen.concat(rest.slice(0, targetCount - unseen.length));
    },

    resetAll: function () {
      state = defaultState();
      save(state);
      notify();
    }
  };
})();
