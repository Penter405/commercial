/* ============================================================================
   store.js — LocalStorage persistence (theme, read topics, mastery, mistakes)
   ============================================================================ */
(function () {
  var THEME_KEY = 'commercial_theme_v1';
  var DATA_KEY = 'commercial_progress_v1';

  function defaultState() {
    return {
      readTopics: {},     // { "ch01:topicId": true }
      pairStats: {},      // { "pairId": { right: n, wrong: n, streak: n } }
      mistakes: {}        // { "pairId": { chapterId, topicId, isChain, item, wrongCount, lastAt } }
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
        mistakes: parsed.mistakes || {}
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

    toggleTheme: function () {
      var next = this.getTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      return next;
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

    resetAll: function () {
      state = defaultState();
      save(state);
      notify();
    }
  };
})();
