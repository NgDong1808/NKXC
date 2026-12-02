(function () {
  'use strict';

  const STORAGE_KEY = 'nkxc_state_v1';

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function toDateKey(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function shiftDateKey(baseKey, offsetDays) {
    const [y, m, day] = baseKey.split('-').map(Number);
    const dt = new Date(y, m - 1, day);
    dt.setDate(dt.getDate() + offsetDays);
    return toDateKey(dt);
  }

  function formatVNDate(dateKey) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return `${days[dt.getDay()]}, ${pad(d)}/${pad(m)}/${y}`;
  }

  function uid() {
    return 'id_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  const todayKey = toDateKey(new Date());

  function createDemoData() {
    const tasks = [
      {
        id: uid(),
        title: 'Thiết lập mục tiêu trọng tâm & rà soát kế hoạch tháng',
        date: todayKey,
        startTime: '08:00',
        estMinutes: 45,
        actualMinutes: 50,
        priority: 'high',
        completed: true,
        outcome: 'Chốt 3 KPI cốt lõi tháng và phân bổ lịch tuần rõ ràng',
        subtasks: [
          { text: 'Rà soát tồn đọng tuần trước', done: true },
          { text: 'Chọn 3 mục tiêu ưu tiên cao nhất', done: true }
        ]
      },
      {
        id: uid(),
        title: 'Tập trung xử lý dự án chuyên môn (Deep Work phiên sáng)',
        date: todayKey,
        startTime: '09:30',
        estMinutes: 60,
        actualMinutes: 25,
        priority: 'high',
        completed: false,
        outcome: '',
        subtasks: [
          { text: 'Hoàn thành bản nháp cấu trúc chính', done: true },
          { text: 'Kiểm thử trên điện thoại iPhone', done: false },
          { text: 'Đóng gói tài liệu bàn giao', done: false }
        ]
      },
      {
        id: uid(),
        title: 'Luyện ngoại ngữ & ghi chú từ vựng ứng dụng',
        date: todayKey,
        startTime: '14:30',
        estMinutes: 30,
        actualMinutes: 0,
        priority: 'medium',
        completed: false,
        outcome: '',
        subtasks: [
          { text: 'Nghe 1 bài hội thoại 15 phút', done: false },
          { text: 'Ghi âm nhại lại 10 câu mẫu', done: false }
        ]
      },
      {
        id: uid(),
        title: 'Dọn hộp thư & chuẩn bị lộ trình ngày mai',
        date: todayKey,
        startTime: '17:00',
        estMinutes: 25,
        actualMinutes: 0,
        priority: 'low',
        completed: false,
        outcome: '',
        subtasks: []
      }
    ];

    // Seed 8 previous days of realistic history so Streak & Monthly Stats work immediately
    const sampleHistoryTitles = [
      'Hoàn thành khối lượng nghiên cứu tài liệu sáng',
      'Giải quyết đầu việc ưu tiên số 1 trong ngày',
      'Tổng hợp báo cáo tiến độ & tối ưu quy trình',
      'Luyện tập kỹ năng chuyên sâu 50 phút không ngắt quãng'
    ];
    for (let i = 1; i <= 8; i++) {
      const dk = shiftDateKey(todayKey, -i);
      tasks.push({
        id: uid(),
        title: sampleHistoryTitles[i % sampleHistoryTitles.length],
        date: dk,
        startTime: '09:00',
        estMinutes: 45,
        actualMinutes: 45 + (i % 3) * 15,
        priority: i % 2 === 0 ? 'high' : 'medium',
        completed: true,
        outcome: 'Đạt chỉ tiêu đề ra đúng khung giờ cam kết',
        subtasks: []
      });
      if (i % 2 === 1) {
        tasks.push({
          id: uid(),
          title: 'Đọc sách & ghi chép ý tưởng thực chiến',
          date: dk,
          startTime: '20:30',
          estMinutes: 30,
          actualMinutes: 30,
          priority: 'low',
          completed: true,
          outcome: 'Tóm tắt 3 luận điểm quan trọng vào sổ',
          subtasks: []
        });
      }
    }

    // Future scheduled task
    tasks.push({
      id: uid(),
      title: 'Đánh giá định kỳ tiến độ giữa tháng',
      date: shiftDateKey(todayKey, 2),
      startTime: '10:00',
      estMinutes: 60,
      actualMinutes: 0,
      priority: 'high',
      completed: false,
      outcome: '',
      subtasks: []
    });

    const habits = [
      { id: 'h1', name: 'Đọc sách 20 trang' },
      { id: 'h2', name: 'Vận động thể chất 30p' },
      { id: 'h3', name: 'Không mạng xã hội trước 10h' }
    ];

    const habitLogs = {};
    habitLogs[todayKey] = ['h1', 'h3'];
    for (let i = 1; i <= 8; i++) {
      habitLogs[shiftDateKey(todayKey, -i)] = ['h1', 'h2'];
    }

    const reviews = {};
    reviews[shiftDateKey(todayKey, -1)] = {
      rating: 5,
      win: 'Hoàn tất trọn vẹn 2 phiên Deep Work buổi sáng không chạm điện thoại.',
      note: 'Buổi chiều nên nghỉ giải lao 10 phút sau 15h để giữ sự tỉnh táo.'
    };

    return {
      isSampleData: true,
      tasks,
      habits,
      habitLogs,
      reviews,
      freezeTokens: 2,
      frozenDates: [],
      bestStreakRecord: 9,
      cultivation: {
        enabled: false,
        stageIndex: 10, // Kim Đan · Trung Kỳ on demo data, ready for Kim Đan · Hậu Kỳ!
        bonusQi: 20,
        spiritStones: 30,
        spentStones: 0,
        equippedTitle: 'Kiếm Tâm Sơ Khởi',
        unlockedTitles: ['Đạo Hữu Nhập Môn', 'Kiếm Tâm Sơ Khởi']
      }
    };
  }

  // 33 Cultivation Stages: Phàm Nhân + 8 Major Realms x 4 Sub-stages
  const MAJOR_REALMS = [
    'Phàm Nhân',
    'Luyện Khí',
    'Trúc Cơ',
    'Kim Đan',
    'Nguyên Anh',
    'Hóa Thần',
    'Luyện Hư',
    'Đại Thừa',
    'Độ Kiếp'
  ];

  const CULTIVATION_STAGES = (function buildStages() {
    const list = [{ majorIndex: 0, major: 'Phàm Nhân', sub: 'Nhập Đạo', fullName: 'Phàm Nhân · Nhập Đạo', reqQi: 0 }];
    const subs = ['Sơ Kỳ', 'Trung Kỳ', 'Hậu Kỳ', 'Đỉnh Phong'];
    let threshold = 100;
    let step = 90;
    for (let m = 1; m < MAJOR_REALMS.length; m++) {
      for (let s = 0; s < subs.length; s++) {
        list.push({
          majorIndex: m,
          major: MAJOR_REALMS[m],
          sub: subs[s],
          fullName: `${MAJOR_REALMS[m]} · ${subs[s]}`,
          reqQi: threshold
        });
        threshold += step;
        step = Math.round(step * 1.16);
      }
    }
    return list;
  })();

  const PAVILION_SHOP = [
    {
      id: 'pill_freeze',
      type: 'consumable',
      name: 'Hộ Tâm Đan (Bảo vệ Streak)',
      desc: 'Cộng +1 Hộ Tâm Đan / Vé bảo vệ chuỗi để trấn áp Tâm Ma khi lỡ một ngày bận rộn.',
      cost: 60
    },
    {
      id: 'pill_qi',
      type: 'consumable',
      name: 'Tụ Linh Đan (+120 Tu Vi)',
      desc: 'Tinh luyện linh khí thiên địa, lập tức cộng thêm +120 điểm Tu Vi vào đan điền.',
      cost: 50
    },
    {
      id: 'title_bat_dong',
      type: 'title',
      titleValue: 'Bất Động Minh Tâm',
      name: 'Đạo Hiệu: Bất Động Minh Tâm',
      desc: 'Danh hiệu khắc trên bảng điều phối dành cho tu sĩ giữ kỷ luật sắt đá.',
      cost: 80
    },
    {
      id: 'title_kiem_ton',
      type: 'title',
      titleValue: 'Trảm Việc Kiếm Tôn',
      name: 'Đạo Hiệu: Trảm Việc Kiếm Tôn',
      desc: 'Danh hiệu cao quý cho người chuyên dứt điểm việc ưu tiên cao đúng hẹn.',
      cost: 150
    },
    {
      id: 'title_vo_cuc',
      type: 'title',
      titleValue: 'Tiêu Dao Đạo Tổ',
      name: 'Đạo Hiệu: Tiêu Dao Đạo Tổ',
      desc: 'Đạo hiệu chí tôn biểu trưng cho cảnh giới làm chủ thời gian và tâm trí.',
      cost: 300
    }
  ];

  function ensureCultivationModel(st) {
    if (!st.cultivation) {
      st.cultivation = {
        enabled: false,
        stageIndex: 0,
        bonusQi: 0,
        spiritStones: 0,
        spentStones: 0,
        equippedTitle: 'Đạo Hữu Nhập Môn',
        unlockedTitles: ['Đạo Hữu Nhập Môn']
      };
    }
    if (!Array.isArray(st.cultivation.unlockedTitles) || st.cultivation.unlockedTitles.length === 0) {
      st.cultivation.unlockedTitles = ['Đạo Hữu Nhập Môn'];
    }
    if (!st.cultivation.equippedTitle) {
      st.cultivation.equippedTitle = st.cultivation.unlockedTitles[0];
    }
    return st.cultivation;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const demo = createDemoData();
        try {
          const params = new URLSearchParams(window.location.search);
          if (params.get('cultivation') === '1') demo.cultivation.enabled = true;
        } catch (_) {}
        return demo;
      }
      const parsed = JSON.parse(raw);
      const merged = Object.assign(
        {
          isSampleData: false,
          tasks: [],
          habits: [],
          habitLogs: {},
          reviews: {},
          freezeTokens: 2,
          frozenDates: [],
          bestStreakRecord: 0
        },
        parsed
      );
      ensureCultivationModel(merged);
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('cultivation') === '1') merged.cultivation.enabled = true;
      } catch (_) {}
      return merged;
    } catch (_) {
      const demo = createDemoData();
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('cultivation') === '1') demo.cultivation.enabled = true;
      } catch (_) {}
      return demo;
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // UI Runtime State
  let activeTab = 'today';
  let taskFilter = 'all';
  let selectedCalendarDate = todayKey;
  let calendarCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let activeFocusTaskId = '';

  // Timer State
  let focusDurationSec = 25 * 60;
  let focusRemainingSec = 25 * 60;
  let focusElapsedUnloggedSec = 0;
  let focusInterval = null;

  function showToast(message) {
    const el = document.getElementById('toast-msg');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // Check if a date counts as active in Streak
  function isDateActive(dateKey) {
    if (state.frozenDates.includes(dateKey)) return true;
    const hasCompletedTask = state.tasks.some((t) => t.date === dateKey && t.completed);
    const habitsDone = (state.habitLogs[dateKey] || []).length;
    const hasHabitGoal = state.habits.length > 0 && habitsDone >= Math.ceil(state.habits.length / 2);
    return hasCompletedTask || hasHabitGoal;
  }

  function computeStreaks() {
    let current = 0;
    let cursor = todayKey;
    if (!isDateActive(cursor)) {
      cursor = shiftDateKey(todayKey, -1);
    }
    while (isDateActive(cursor)) {
      current++;
      cursor = shiftDateKey(cursor, -1);
      if (current > 3650) break;
    }

    // Compute historical best across all recorded dates
    const allDatesSet = new Set([
      ...state.tasks.map((t) => t.date),
      ...Object.keys(state.habitLogs),
      ...state.frozenDates
    ]);
    const sortedDates = Array.from(allDatesSet).sort();
    let best = Math.max(state.bestStreakRecord || 0, current);
    if (sortedDates.length > 0) {
      let run = 0;
      let prev = null;
      for (const dk of sortedDates) {
        if (!isDateActive(dk)) continue;
        if (prev && shiftDateKey(prev, 1) === dk) {
          run++;
        } else {
          run = 1;
        }
        if (run > best) best = run;
        prev = dk;
      }
    }
    if (best > (state.bestStreakRecord || 0)) {
      state.bestStreakRecord = best;
    }
    return { current, best };
  }

  function playFinishTone() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + idx * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.14 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.14);
        osc.stop(ctx.currentTime + idx * 0.14 + 0.3);
      });
    } catch (_) {}
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${pad(m)}:${pad(s)}`;
  }

  function getActiveFocusTask() {
    let task = state.tasks.find((t) => t.id === activeFocusTaskId);
    if (!task) {
      task = state.tasks.find((t) => t.date === todayKey && !t.completed) || state.tasks[0] || null;
      if (task) activeFocusTaskId = task.id;
    }
    return task;
  }

  function computeCultivationStats() {
    const cult = ensureCultivationModel(state);
    // Passive Qi always accumulates from real work even when Tu Tiên UI is toggled off!
    let earnedQiFromWork = 0;
    let earnedStonesFromWork = 0;

    state.tasks.forEach((t) => {
      const mins = Number(t.actualMinutes) || 0;
      earnedQiFromWork += mins * 2; // +2 Linh Khí per minute of Focus / actual work
      if (t.completed) {
        const prioQi = t.priority === 'high' ? 50 : t.priority === 'medium' ? 32 : 20;
        const prioStones = t.priority === 'high' ? 12 : t.priority === 'medium' ? 8 : 5;
        earnedQiFromWork += prioQi;
        earnedStonesFromWork += prioStones;
      }
    });

    Object.values(state.habitLogs || {}).forEach((arr) => {
      if (Array.isArray(arr)) {
        earnedQiFromWork += arr.length * 12;
        earnedStonesFromWork += arr.length * 2;
      }
    });

    Object.values(state.reviews || {}).forEach((rev) => {
      if (rev && (rev.win || rev.note || rev.rating)) {
        earnedQiFromWork += 15;
        earnedStonesFromWork += 4;
      }
    });

    const totalQi = Math.max(0, earnedQiFromWork + (Number(cult.bonusQi) || 0));
    const availableStones = Math.max(
      0,
      earnedStonesFromWork + (Number(cult.spiritStones) || 0) - (Number(cult.spentStones) || 0)
    );

    const stageIdx = Math.min(CULTIVATION_STAGES.length - 1, Math.max(0, Number(cult.stageIndex) || 0));
    const currentStage = CULTIVATION_STAGES[stageIdx];
    const nextStage = stageIdx < CULTIVATION_STAGES.length - 1 ? CULTIVATION_STAGES[stageIdx + 1] : null;

    let progressPct = 100;
    let canBreakthrough = false;
    if (nextStage) {
      const span = Math.max(1, nextStage.reqQi - currentStage.reqQi);
      const intoStage = Math.max(0, totalQi - currentStage.reqQi);
      progressPct = Math.min(100, Math.round((intoStage / span) * 100));
      canBreakthrough = totalQi >= nextStage.reqQi;
    }

    return {
      enabled: Boolean(cult.enabled),
      stageIdx,
      currentStage,
      nextStage,
      totalQi,
      availableStones,
      progressPct,
      canBreakthrough,
      equippedTitle: cult.equippedTitle
    };
  }

  function syncTimerUI() {
    const cult = ensureCultivationModel(state);
    const isCult = Boolean(cult.enabled);
    const readout = formatMMSS(focusRemainingSec);
    document.getElementById('dock-timer-readout').textContent = readout;
    document.getElementById('main-focus-clock').textContent = readout;

    const pct = focusDurationSec > 0 ? ((focusDurationSec - focusRemainingSec) / focusDurationSec) * 100 : 0;
    document.getElementById('main-focus-progress').style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const isRunning = Boolean(focusInterval);
    document.getElementById('dock-live-dot').classList.toggle('running', isRunning);
    document.getElementById('dock-toggle-text').textContent = isRunning
      ? 'Xuất quan'
      : isCult
      ? 'Bế quan'
      : 'Bắt đầu';
    document.getElementById('focus-main-toggle').textContent = isRunning
      ? isCult
        ? 'Tạm dừng bế quan'
        : 'Tạm dừng đồng hồ'
      : isCult
      ? 'Bắt đầu Bế Quan Tu Luyện'
      : 'Bắt đầu tập trung';

    document.getElementById('heading-focus-station').textContent = isCult
      ? 'Động Phủ Bế Quan Tụ Linh Khí'
      : 'Buồng tập trung bấm giờ thực tế';

    const task = getActiveFocusTask();
    document.getElementById('dock-status-label').textContent = isRunning
      ? isCult
        ? 'Đang vận công hấp thu linh khí (+2 Tu Vi / phút)'
        : 'Đang bấm giờ làm việc thực tế'
      : isCult
      ? 'Động phủ sẵn sàng bế quan luyện công'
      : 'Sẵn sàng bấm giờ làm việc thực tế';
    document.getElementById('dock-task-title').textContent = task
      ? `${task.startTime} · ${task.title}`
      : 'Thêm công việc mới để bắt đầu tính giờ';

    // Populate select inside Focus view
    const select = document.getElementById('focus-task-select');
    const pendingFirst = [...state.tasks].sort((a, b) => {
      if (a.date === todayKey && b.date !== todayKey) return -1;
      if (b.date === todayKey && a.date !== todayKey) return 1;
      return Number(a.completed) - Number(b.completed);
    });
    select.innerHTML = '';
    if (pendingFirst.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Chưa có công việc nào — bấm Thêm việc ở trên';
      select.appendChild(opt);
    } else {
      pendingFirst.forEach((t) => {
        const opt = document.createElement('option');
        opt.value = t.id;
        opt.textContent = `[${t.date === todayKey ? 'Hôm nay' : t.date}] ${t.title} (${t.actualMinutes || 0}p thực tế)`;
        if (t.id === activeFocusTaskId) opt.selected = true;
        select.appendChild(opt);
      });
    }
  }

  function commitFocusMinutes(minutesToAdd) {
    if (minutesToAdd <= 0) return;
    const isCult = Boolean(ensureCultivationModel(state).enabled);
    const task = getActiveFocusTask();
    if (task) {
      task.actualMinutes = (task.actualMinutes || 0) + minutesToAdd;
      state.isSampleData = false;
      saveState();
      showToast(
        isCult
          ? `Xuất quan mỹ mãn! +${minutesToAdd * 2} Tu Vi vào "${task.title}"`
          : `Đã cộng +${minutesToAdd} phút thực tế vào "${task.title}"`
      );
      renderAll();
    } else {
      ensureCultivationModel(state).bonusQi += minutesToAdd * 2;
      saveState();
      showToast(
        isCult
          ? `Bế quan hoàn tất! Đan điền thu nhận +${minutesToAdd * 2} Tu Vi!`
          : `Đã hoàn thành ${minutesToAdd} phút tập trung!`
      );
      renderAll();
    }
  }

  function toggleFocusTimer() {
    if (focusInterval) {
      clearInterval(focusInterval);
      focusInterval = null;
      syncTimerUI();
      return;
    }
    focusInterval = setInterval(() => {
      if (focusRemainingSec > 0) {
        focusRemainingSec--;
        focusElapsedUnloggedSec++;
        syncTimerUI();
      } else {
        clearInterval(focusInterval);
        focusInterval = null;
        const earnedMins = Math.max(1, Math.round(focusElapsedUnloggedSec / 60));
        focusElapsedUnloggedSec = 0;
        focusRemainingSec = focusDurationSec;
        playFinishTone();
        commitFocusMinutes(earnedMins);
        syncTimerUI();
      }
    }, 1000);
    syncTimerUI();
  }

  function renderHeader() {
    document.getElementById('header-date-label').textContent = formatVNDate(todayKey);
    const { current } = computeStreaks();
    const cStats = computeCultivationStats();
    const isCult = cStats.enabled;

    document.getElementById('streak-count-text').textContent = isCult
      ? `${current} ĐẠO TÂM`
      : `${current} NGÀY`;
    document.getElementById('freeze-count-text').textContent = isCult
      ? `${state.freezeTokens} Đan`
      : `${state.freezeTokens} Bảo vệ`;

    // Toggle button state
    const toggleBtn = document.getElementById('cultivation-toggle-btn');
    const toggleLbl = document.getElementById('cultivation-toggle-label');
    if (toggleBtn && toggleLbl) {
      toggleBtn.classList.toggle('active', isCult);
      toggleBtn.setAttribute('aria-pressed', String(isCult));
      toggleLbl.textContent = isCult ? 'Tu Tiên' : 'Tu Tiên';
    }

    // Cultivation header bar
    const cultBar = document.getElementById('cultivation-header-bar');
    if (cultBar) {
      cultBar.hidden = !isCult;
      if (isCult) {
        document.getElementById('realm-name-badge').textContent = cStats.currentStage.fullName;
        document.getElementById('dao-title-display').textContent = cStats.equippedTitle;
        document.getElementById('spirit-stone-count').textContent = `${cStats.availableStones} Linh Thạch`;

        const fillEl = document.getElementById('header-qi-fill');
        fillEl.style.width = `${cStats.progressPct}%`;
        fillEl.classList.toggle('bottleneck', cStats.canBreakthrough);

        document.getElementById('header-qi-numbers').textContent = cStats.nextStage
          ? `${cStats.totalQi} / ${cStats.nextStage.reqQi} Tu Vi${cStats.canBreakthrough ? ' (Viên mãn)' : ''}`
          : `${cStats.totalQi} Tu Vi · Đỉnh Phong Chí Tôn`;

        const tribBtn = document.getElementById('open-tribulation-btn');
        tribBtn.hidden = !cStats.canBreakthrough;
      }
    }

    // Heart Demon (Tâm Ma) check when yesterday missed activity & user has past history
    const demonBanner = document.getElementById('heart-demon-banner');
    if (demonBanner) {
      const yesterday = shiftDateKey(todayKey, -1);
      const hadPriorHistory = state.tasks.some((t) => t.date < yesterday && t.completed);
      const yesterdayMissed = !isDateActive(yesterday) && hadPriorHistory;
      demonBanner.hidden = !(isCult && yesterdayMissed);
      if (isCult && yesterdayMissed) {
        document.getElementById('heart-demon-desc').textContent =
          state.freezeTokens > 0
            ? `Hôm qua (${yesterday.split('-').reverse().join('/')}) khuyết thiếu tu luyện, Tâm Ma đang quấy nhiễu chuỗi đạo tâm. Bạn còn ${state.freezeTokens} Hộ Tâm Đan.`
            : `Hôm qua khuyết thiếu tu luyện! Hãy vào Tàng Bảo Các đổi Hộ Tâm Đan hoặc lập tức hoàn thành công khóa hôm nay để củng cố đạo tâm.`;
      }
    }

    const banner = document.getElementById('sample-data-banner');
    banner.hidden = !state.isSampleData;
    const topPill = document.getElementById('top-sample-pill');
    if (topPill) topPill.hidden = !state.isSampleData;
  }

  function renderHabits() {
    const wrap = document.getElementById('today-habits-list');
    wrap.innerHTML = '';
    const doneIds = state.habitLogs[todayKey] || [];

    if (state.habits.length === 0) {
      const empty = document.createElement('p');
      empty.style.fontSize = '0.9rem';
      empty.style.color = 'var(--ink-muted)';
      empty.textContent = 'Chưa có thói quen lặp lại nào. Nhấn "Thêm thói quen" để tạo mục tiêu mỗi ngày.';
      wrap.appendChild(empty);
      return;
    }

    state.habits.forEach((h) => {
      const isDone = doneIds.includes(h.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `habit-chip${isDone ? ' completed' : ''}`;
      btn.setAttribute('aria-pressed', String(isDone));
      btn.innerHTML = `
        <span class="habit-check" aria-hidden="true">
          ${isDone ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
        </span>
        <span>${escapeHTML(h.name)}</span>
      `;
      btn.addEventListener('click', () => {
        const list = state.habitLogs[todayKey] ? [...state.habitLogs[todayKey]] : [];
        const idx = list.indexOf(h.id);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(h.id);
        state.habitLogs[todayKey] = list;
        state.isSampleData = false;
        saveState();
        renderAll();
      });
      wrap.appendChild(btn);
    });
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function priorityLabel(p) {
    if (p === 'high') return { text: 'Ưu tiên cao', cls: 'badge-high' };
    if (p === 'low') return { text: 'Ưu tiên thấp', cls: 'badge-low' };
    return { text: 'Trung bình', cls: 'badge-medium' };
  }

  function buildTimetableList(container, tasksForDay, emptyMessage) {
    container.innerHTML = '';
    const sorted = [...tasksForDay].sort((a, b) => (a.startTime || '00:00').localeCompare(b.startTime || '00:00'));

    if (sorted.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `<p style="font-weight:700;margin-bottom:6px;">${emptyMessage}</p><p style="font-size:0.875rem;">Chạm nút "Thêm việc" để xếp khung giờ và mức độ ưu tiên.</p>`;
      container.appendChild(empty);
      return;
    }

    sorted.forEach((task) => {
      const row = document.createElement('article');
      const prio = priorityLabel(task.priority);
      const isFocused = task.id === activeFocusTaskId;
      row.className = `timetable-row priority-${task.priority || 'medium'}${task.completed ? ' is-done' : ''}${isFocused ? ' is-focused' : ''}`;

      const subtasksHTML =
        task.subtasks && task.subtasks.length > 0
          ? `<div class="subtask-list">
              ${task.subtasks
                .map(
                  (st, sIdx) => `
                <label class="subtask-item${st.done ? ' done' : ''}">
                  <input type="checkbox" data-subtask-idx="${sIdx}" ${st.done ? 'checked' : ''}>
                  <span>${escapeHTML(st.text)}</span>
                </label>`
                )
                .join('')}
            </div>`
          : '';

      const outcomeHTML = task.outcome
        ? `<div class="outcome-stamp">
            <span class="outcome-stamp-code">${task.completed ? 'ĐẠT KẾT QUẢ' : 'KỲ VỌNG'}</span>
            <span>${escapeHTML(task.outcome)}</span>
          </div>`
        : '';

      row.innerHTML = `
        <div class="timetable-time">
          ${escapeHTML(task.startTime || '09:00')}
          <span class="timetable-duration-est">${task.estMinutes || 30}p</span>
        </div>
        <div class="timetable-node-col" aria-hidden="true">
          <span class="station-node"></span>
        </div>
        <div class="task-sheet">
          <div class="task-top">
            <div class="task-main-left">
              <button type="button" class="task-check-btn" data-action="toggle-complete" aria-label="${task.completed ? 'Đánh dấu chưa xong' : 'Hoàn thành công việc'}">
                ${task.completed ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
              </button>
              <div>
                <h3 class="task-title">${escapeHTML(task.title)}</h3>
                <div class="task-badges">
                  <span class="badge-capsule ${prio.cls}">${prio.text}</span>
                  <span class="badge-capsule badge-time">Thực tế: ${task.actualMinutes || 0}p / ${task.estMinutes || 30}p</span>
                </div>
              </div>
            </div>
          </div>
          ${subtasksHTML}
          ${outcomeHTML}
          <div class="task-actions">
            ${
              !task.completed
                ? `<button type="button" class="btn-task-act focus-trigger" data-action="start-focus">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>
                    <span>Bấm giờ làm</span>
                  </button>`
                : ''
            }
            <button type="button" class="btn-task-act" data-action="edit">Sửa / Kết quả</button>
            <button type="button" class="btn-task-act danger" data-action="delete">Xóa</button>
          </div>
        </div>
      `;

      // Bind events
      row.querySelector('[data-action="toggle-complete"]').addEventListener('click', () => {
        if (!task.completed) {
          openOutcomeModal(task);
        } else {
          task.completed = false;
          state.isSampleData = false;
          saveState();
          renderAll();
        }
      });

      const startFocusBtn = row.querySelector('[data-action="start-focus"]');
      if (startFocusBtn) {
        startFocusBtn.addEventListener('click', () => {
          activeFocusTaskId = task.id;
          syncTimerUI();
          if (!focusInterval) toggleFocusTimer();
          showToast(`Đang tính giờ cho: ${task.title}`);
          renderAll();
        });
      }

      row.querySelector('[data-action="edit"]').addEventListener('click', () => {
        openTaskModal(task);
      });

      row.querySelector('[data-action="delete"]').addEventListener('click', () => {
        state.tasks = state.tasks.filter((t) => t.id !== task.id);
        state.isSampleData = false;
        saveState();
        showToast('Đã xóa công việc khỏi lộ trình');
        renderAll();
      });

      row.querySelectorAll('input[data-subtask-idx]').forEach((chk) => {
        chk.addEventListener('change', (e) => {
          const idx = Number(e.target.getAttribute('data-subtask-idx'));
          if (task.subtasks && task.subtasks[idx]) {
            task.subtasks[idx].done = e.target.checked;
            state.isSampleData = false;
            saveState();
            renderAll();
          }
        });
      });

      container.appendChild(row);
    });
  }

  function renderTodayTimetable() {
    let tasks = state.tasks.filter((t) => t.date === todayKey);
    if (taskFilter === 'pending') tasks = tasks.filter((t) => !t.completed);
    if (taskFilter === 'done') tasks = tasks.filter((t) => t.completed);

    buildTimetableList(
      document.getElementById('today-timetable-list'),
      tasks,
      taskFilter === 'done'
        ? 'Chưa có công việc nào đóng dấu hoàn thành hôm nay.'
        : 'Lộ trình hôm nay đang trống.'
    );
  }

  function renderDailyReview() {
    document.getElementById('review-date-display').textContent = todayKey.split('-').reverse().join('/');
    const rev = state.reviews[todayKey] || { rating: 0, win: '', note: '' };
    const starRow = document.getElementById('daily-review-stars');
    starRow.innerHTML = '';

    for (let i = 1; i <= 5; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `star-btn${i <= rev.rating ? ' active' : ''}`;
      btn.setAttribute('aria-label', `${i} sao`);
      btn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="${i <= rev.rating ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      `;
      btn.addEventListener('click', () => {
        const current = state.reviews[todayKey] || { rating: 0, win: '', note: '' };
        current.rating = i;
        current.win = document.getElementById('daily-review-win').value.trim();
        current.note = document.getElementById('daily-review-note').value.trim();
        state.reviews[todayKey] = current;
        state.isSampleData = false;
        saveState();
        renderDailyReview();
      });
      starRow.appendChild(btn);
    }

    if (document.activeElement !== document.getElementById('daily-review-win')) {
      document.getElementById('daily-review-win').value = rev.win || '';
    }
    if (document.activeElement !== document.getElementById('daily-review-note')) {
      document.getElementById('daily-review-note').value = rev.note || '';
    }
  }

  function renderCalendar() {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    document.getElementById('cal-month-title').textContent = `Tháng ${pad(month + 1)} / ${year}`;

    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
    for (let i = 0; i < totalCells; i++) {
      const cellDate = new Date(year, month, 1 - startOffset + i);
      const dk = toDateKey(cellDate);
      const inMonth = cellDate.getMonth() === month;
      const dayTasks = state.tasks.filter((t) => t.date === dk);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cal-cell${!inMonth ? ' outside' : ''}${dk === todayKey ? ' is-today' : ''}${dk === selectedCalendarDate ? ' is-selected' : ''}`;

      const dotsHTML = dayTasks
        .slice(0, 4)
        .map((t) => `<span class="cal-dot${t.completed ? ' done' : ''}"></span>`)
        .join('');

      btn.innerHTML = `
        <span>${cellDate.getDate()}</span>
        <span class="cal-dots">${dotsHTML}</span>
      `;
      btn.addEventListener('click', () => {
        selectedCalendarDate = dk;
        renderCalendar();
      });
      grid.appendChild(btn);
    }

    document.getElementById('selected-day-heading').textContent = `Lộ trình ${formatVNDate(selectedCalendarDate)}`;
    const selectedTasks = state.tasks.filter((t) => t.date === selectedCalendarDate);
    buildTimetableList(
      document.getElementById('selected-day-tasks'),
      selectedTasks,
      'Chưa có công việc nào trong ngày này.'
    );
  }

  function populateStatsMonths() {
    const sel = document.getElementById('stats-month-select');
    const monthsSet = new Set([todayKey.slice(0, 7)]);
    state.tasks.forEach((t) => {
      if (t.date && t.date.length >= 7) monthsSet.add(t.date.slice(0, 7));
    });
    const sorted = Array.from(monthsSet).sort().reverse();
    const prevVal = sel.value || todayKey.slice(0, 7);
    sel.innerHTML = '';
    sorted.forEach((ym) => {
      const [y, m] = ym.split('-');
      const opt = document.createElement('option');
      opt.value = ym;
      opt.textContent = `Tháng ${m} / ${y}`;
      if (ym === prevVal) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderStats() {
    populateStatsMonths();
    const ym = document.getElementById('stats-month-select').value || todayKey.slice(0, 7);
    const [year, month] = ym.split('-').map(Number);

    const monthTasks = state.tasks.filter((t) => t.date && t.date.startsWith(ym));
    const completedTasks = monthTasks.filter((t) => t.completed);
    const rate = monthTasks.length > 0 ? Math.round((completedTasks.length / monthTasks.length) * 100) : 0;
    const totalMins = monthTasks.reduce((acc, t) => acc + (Number(t.actualMinutes) || 0), 0);
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    const { current, best } = computeStreaks();

    document.getElementById('stat-completed-count').textContent = `${completedTasks.length}/${monthTasks.length}`;
    document.getElementById('stat-completion-rate').textContent = `${rate}%`;
    document.getElementById('stat-focus-hours').textContent = `${hrs}h ${pad(mins)}p`;
    document.getElementById('stat-best-streak').textContent = `${best} ngày`;
    document.getElementById('stat-streak-sub').textContent = `Hiện tại: ${current} ngày liên tiếp`;

    // Monthly Heatmap
    const heatmap = document.getElementById('monthly-heatmap');
    heatmap.innerHTML = '';
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const dk = `${year}-${pad(month)}-${pad(d)}`;
      const dayTasks = monthTasks.filter((t) => t.date === dk);
      const doneCount = dayTasks.filter((t) => t.completed).length;
      const focusM = dayTasks.reduce((s, t) => s + (t.actualMinutes || 0), 0);
      const score = doneCount * 2 + Math.floor(focusM / 30) + ((state.habitLogs[dk] || []).length > 0 ? 1 : 0);

      let level = 0;
      if (score >= 6) level = 4;
      else if (score >= 4) level = 3;
      else if (score >= 2) level = 2;
      else if (score >= 1) level = 1;

      const cell = document.createElement('div');
      cell.className = `heat-cell heat-${level}`;
      cell.title = `${pad(d)}/${pad(month)}: ${doneCount} việc xong, ${focusM} phút tập trung`;
      cell.textContent = pad(d);
      heatmap.appendChild(cell);
    }

    // Priority Breakdown
    const prioWrap = document.getElementById('priority-breakdown-bars');
    prioWrap.innerHTML = '';
    const groups = [
      { key: 'high', label: 'Ưu tiên Cao / Khẩn cấp', color: 'var(--signal-orange-bright)' },
      { key: 'medium', label: 'Ưu tiên Trung bình', color: 'var(--forest-deep)' },
      { key: 'low', label: 'Ưu tiên Thấp', color: '#698F91' }
    ];

    groups.forEach((g) => {
      const allG = monthTasks.filter((t) => (t.priority || 'medium') === g.key);
      const doneG = allG.filter((t) => t.completed);
      const pct = allG.length > 0 ? Math.round((doneG.length / allG.length) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'prio-bar-row';
      row.innerHTML = `
        <div class="prio-bar-labels">
          <span>${g.label}</span>
          <span class="mono-num">${doneG.length}/${allG.length} (${pct}%)</span>
        </div>
        <div class="prio-bar-track">
          <div class="prio-bar-fill" style="width:${pct}%;background-color:${g.color};"></div>
        </div>
      `;
      prioWrap.appendChild(row);
    });

    // Streak Milestones
    const cStats = computeCultivationStats();
    const isCult = cStats.enabled;
    const milestones = isCult
      ? [
          { days: 7, title: 'Trúc Đạo Sơ Thành' },
          { days: 14, title: 'Đạo Tâm Bất Động' },
          { days: 30, title: 'Kim Đan Bất Hoại' },
          { days: 100, title: 'Vạn Kiếp Bất Diệt' }
        ]
      : [
          { days: 7, title: 'Khởi nhịp bền bỉ' },
          { days: 14, title: 'Đường ray kỷ luật' },
          { days: 30, title: 'Thói quen thép' },
          { days: 100, title: 'Bậc thầy điều phối' }
        ];
    const mHeading = document.getElementById('milestones-section-heading');
    if (mHeading) {
      mHeading.textContent = isCult ? 'Cột mốc Đạo Tâm Liên Tiếp' : 'Cột mốc kỷ luật Streak';
    }
    const mGrid = document.getElementById('streak-milestones-grid');
    mGrid.innerHTML = '';
    milestones.forEach((m) => {
      const unlocked = best >= m.days;
      const box = document.createElement('div');
      box.className = `milestone-badge${unlocked ? ' unlocked' : ''}`;
      const checkSvg = unlocked
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px;margin-left:3px;"><polyline points="20 6 9 17 4 12"></polyline></svg>'
        : '';
      box.innerHTML = `
        <div class="milestone-days">${m.days} NGÀY</div>
        <div class="milestone-name">${m.title}${checkSvg}</div>
      `;
      mGrid.appendChild(box);
    });

    // Render Cultivation Realm Ladder & Pavilion Shop when enabled
    const cultSection = document.getElementById('cultivation-stats-section');
    if (cultSection) {
      cultSection.hidden = !isCult;
      if (isCult) {
        document.getElementById('cultivation-stage-counter').textContent = `Tầng ${cStats.stageIdx + 1} / ${CULTIVATION_STAGES.length} · ${cStats.currentStage.fullName}`;
        document.getElementById('pavilion-stone-balance').textContent = `${cStats.availableStones} Linh Thạch`;

        const ladder = document.getElementById('cultivation-realm-ladder');
        ladder.innerHTML = '';
        MAJOR_REALMS.forEach((rName, rIdx) => {
          const stepEl = document.createElement('div');
          const curMajor = cStats.currentStage.majorIndex;
          stepEl.className = `realm-step${rIdx < curMajor ? ' reached' : ''}${rIdx === curMajor ? ' current' : ''}`;
          stepEl.innerHTML = `<div>${rName}</div><div class="mono-num" style="font-size:0.6875rem;margin-top:2px;opacity:0.85;">${rIdx === curMajor ? cStats.currentStage.sub : rIdx < curMajor ? 'Viên mãn' : 'Chưa mở'}</div>`;
          ladder.appendChild(stepEl);
        });

        const shopGrid = document.getElementById('pavilion-shop-grid');
        shopGrid.innerHTML = '';
        const cultModel = ensureCultivationModel(state);
        PAVILION_SHOP.forEach((item) => {
          const isUnlockedTitle =
            item.type === 'title' && cultModel.unlockedTitles.includes(item.titleValue);
          const isEquipped = item.type === 'title' && cultModel.equippedTitle === item.titleValue;

          const card = document.createElement('div');
          card.className = 'pavilion-item';
          let btnLabel = `Đổi (${item.cost} Linh Thạch)`;
          if (isEquipped) btnLabel = 'Đang đeo Đạo Hiệu';
          else if (isUnlockedTitle) btnLabel = 'Trang bị Đạo Hiệu';

          card.innerHTML = `
            <div>
              <div class="pavilion-item-title">${escapeHTML(item.name)}</div>
              <p class="pavilion-item-desc">${escapeHTML(item.desc)}</p>
            </div>
            <button type="button" class="${isEquipped ? 'btn-outline' : 'btn-forest'}" style="width:100%;min-height:38px;" ${isEquipped ? 'disabled' : ''}>
              <span>${btnLabel}</span>
            </button>
          `;

          const actBtn = card.querySelector('button');
          actBtn.addEventListener('click', () => {
            const latest = computeCultivationStats();
            if (isUnlockedTitle) {
              cultModel.equippedTitle = item.titleValue;
              saveState();
              showToast(`Đã trang bị Đạo Hiệu "${item.titleValue}"!`);
              renderAll();
              return;
            }
            if (latest.availableStones < item.cost) {
              showToast(`Chưa đủ Linh Thạch (Cần ${item.cost}, hiện có ${latest.availableStones})`);
              return;
            }
            cultModel.spentStones = (Number(cultModel.spentStones) || 0) + item.cost;
            if (item.id === 'pill_freeze') {
              state.freezeTokens = (Number(state.freezeTokens) || 0) + 1;
              showToast('Luyện thành +1 Hộ Tâm Đan (Bảo vệ chuỗi)!');
            } else if (item.id === 'pill_qi') {
              cultModel.bonusQi = (Number(cultModel.bonusQi) || 0) + 120;
              showToast('Phục dụng Tụ Linh Đan: +120 Tu Vi!');
            } else if (item.type === 'title') {
              cultModel.unlockedTitles.push(item.titleValue);
              cultModel.equippedTitle = item.titleValue;
              showToast(`Đã lĩnh ngộ & trang bị Đạo Hiệu "${item.titleValue}"!`);
            }
            state.isSampleData = false;
            saveState();
            renderAll();
          });

          shopGrid.appendChild(card);
        });
      }
    }
  }

  function renderAll() {
    getActiveFocusTask();
    renderHeader();
    renderHabits();
    renderTodayTimetable();
    renderDailyReview();
    renderCalendar();
    renderStats();
    syncTimerUI();
  }

  // Modals / Sheets
  function openTaskModal(task, presetDate) {
    document.getElementById('task-sheet-title').textContent = task
      ? 'Cập nhật công việc & Kết quả'
      : 'Thêm công việc vào lộ trình';
    document.getElementById('task-id-input').value = task ? task.id : '';
    document.getElementById('task-title-input').value = task ? task.title : '';
    document.getElementById('task-date-input').value = task ? task.date : presetDate || todayKey;
    document.getElementById('task-time-input').value = task ? task.startTime : '09:00';
    document.getElementById('task-est-input').value = task ? task.estMinutes : 45;
    document.getElementById('task-prio-input').value = task ? task.priority : 'medium';
    document.getElementById('task-subtasks-input').value =
      task && task.subtasks ? task.subtasks.map((s) => s.text).join('\n') : '';
    document.getElementById('task-outcome-input').value = task && task.outcome ? task.outcome : '';

    document.getElementById('task-sheet-backdrop').classList.add('open');
    setTimeout(() => document.getElementById('task-title-input').focus(), 60);
  }

  function closeTaskModal() {
    document.getElementById('task-sheet-backdrop').classList.remove('open');
  }

  function openOutcomeModal(task) {
    document.getElementById('outcome-task-id').value = task.id;
    document.getElementById('outcome-actual-mins').value =
      task.actualMinutes > 0 ? task.actualMinutes : task.estMinutes || 30;
    document.getElementById('outcome-result-text').value =
      task.outcome || 'Hoàn thành đúng yêu cầu đề ra';
    document.getElementById('outcome-sheet-backdrop').classList.add('open');
    setTimeout(() => document.getElementById('outcome-result-text').focus(), 60);
  }

  function renderHabitManageList() {
    const list = document.getElementById('habit-manage-list');
    list.innerHTML = '';
    state.habits.forEach((h) => {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.alignItems = 'center';
      row.style.padding = '10px 12px';
      row.style.background = 'var(--bg-ivory)';
      row.style.borderRadius = '8px';
      row.innerHTML = `<span style="font-weight:600;">${escapeHTML(h.name)}</span>`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn-task-act danger';
      del.textContent = 'Xóa';
      del.addEventListener('click', () => {
        state.habits = state.habits.filter((x) => x.id !== h.id);
        state.isSampleData = false;
        saveState();
        renderHabitManageList();
        renderAll();
      });
      row.appendChild(del);
      list.appendChild(row);
    });
  }

  // Event Listeners Setup
  function bindEvents() {
    // Bottom Navigation Tabs
    document.querySelectorAll('.tab-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-tab');
        document.querySelectorAll('.tab-item').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.view-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `view-${activeTab}`);
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.getElementById('header-streak-btn').addEventListener('click', () => {
      const statsTab = document.querySelector('.tab-item[data-tab="stats"]');
      if (statsTab) statsTab.click();
    });

    // Filter Buttons
    document.querySelectorAll('.seg-btn[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        taskFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('.seg-btn[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTodayTimetable();
      });
    });

    // Open / Close Modals
    document.getElementById('open-add-task-top').addEventListener('click', () => openTaskModal(null, todayKey));
    document.getElementById('add-task-for-selected-day').addEventListener('click', () =>
      openTaskModal(null, selectedCalendarDate)
    );
    document.getElementById('close-task-sheet-btn').addEventListener('click', closeTaskModal);

    document.getElementById('open-habit-modal-btn').addEventListener('click', () => {
      renderHabitManageList();
      document.getElementById('habit-sheet-backdrop').classList.add('open');
    });
    document.getElementById('close-habit-sheet-btn').addEventListener('click', () => {
      document.getElementById('habit-sheet-backdrop').classList.remove('open');
    });
    document.getElementById('close-outcome-sheet-btn').addEventListener('click', () => {
      document.getElementById('outcome-sheet-backdrop').classList.remove('open');
    });

    // Backdrop click close
    ['task-sheet-backdrop', 'habit-sheet-backdrop', 'outcome-sheet-backdrop', 'tribulation-sheet-backdrop'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', (e) => {
        if (e.target === el) el.classList.remove('open');
      });
    });

    // Cultivation Mode Toggle, Tribulation & Heart Demon Suppression
    document.getElementById('cultivation-toggle-btn').addEventListener('click', () => {
      const cult = ensureCultivationModel(state);
      cult.enabled = !cult.enabled;
      saveState();
      showToast(
        cult.enabled
          ? 'Đã mở Linh Nhãn Tu Tiên! Mọi việc làm & giờ tập trung đều hóa thành Tu Vi.'
          : 'Đã chuyển về chế độ Kỷ Luật Thường (Tu Vi vẫn âm thầm tích lũy).'
      );
      renderAll();
    });

    document.getElementById('open-pavilion-shortcut').addEventListener('click', () => {
      const statsTab = document.querySelector('.tab-item[data-tab="stats"]');
      if (statsTab) statsTab.click();
      setTimeout(() => {
        const sec = document.getElementById('cultivation-stats-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    });

    function getTribulationChance(nextStageIdx) {
      const { current } = computeStreaks();
      const majorJump = nextStageIdx % 4 === 1; // Breaking into a brand-new Major Realm
      const base = majorJump ? 72 : 88;
      return Math.min(98, base + Math.min(20, current * 2));
    }

    document.getElementById('open-tribulation-btn').addEventListener('click', () => {
      const cStats = computeCultivationStats();
      if (!cStats.nextStage) return;
      const chance = getTribulationChance(cStats.stageIdx + 1);
      document.getElementById('tribulation-target-realm').textContent = cStats.nextStage.fullName;
      document.getElementById('tribulation-chance-label').textContent = `Tỷ lệ độ kiếp thành công: ${chance}% (Nhờ chuỗi Đạo Tâm hiện tại)`;
      document.getElementById('tribulation-sheet-backdrop').classList.add('open');
    });

    document.getElementById('close-tribulation-sheet-btn').addEventListener('click', () => {
      document.getElementById('tribulation-sheet-backdrop').classList.remove('open');
    });

    document.getElementById('confirm-tribulation-btn').addEventListener('click', () => {
      const cult = ensureCultivationModel(state);
      const cStats = computeCultivationStats();
      if (!cStats.canBreakthrough || !cStats.nextStage) {
        document.getElementById('tribulation-sheet-backdrop').classList.remove('open');
        return;
      }
      const chance = getTribulationChance(cStats.stageIdx + 1);
      const roll = Math.random() * 100;
      if (roll <= chance) {
        cult.stageIndex = cStats.stageIdx + 1;
        cult.spiritStones = (Number(cult.spiritStones) || 0) + 20;
        playFinishTone();
        showToast(`ĐỘ KIẾP ĐẠI THÀNH! Chúc mừng đạo hữu bước vào ${cStats.nextStage.fullName} (+20 Linh Thạch)!`);
      } else {
        cult.bonusQi = (Number(cult.bonusQi) || 0) - 35;
        showToast('Thiên lôi quá mạnh, hao tổn 35 Tu Vi! Hãy làm thêm 1 đầu việc để tích tụ lại rồi đột phá tiếp.');
      }
      state.isSampleData = false;
      saveState();
      document.getElementById('tribulation-sheet-backdrop').classList.remove('open');
      renderAll();
    });

    document.getElementById('suppress-demon-btn').addEventListener('click', () => {
      document.getElementById('use-freeze-btn').click();
    });

    // Save Task Form
    document.getElementById('task-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('task-id-input').value;
      const title = document.getElementById('task-title-input').value.trim();
      if (!title) return;
      const date = document.getElementById('task-date-input').value || todayKey;
      const startTime = document.getElementById('task-time-input').value || '09:00';
      const estMinutes = Math.max(5, Number(document.getElementById('task-est-input').value) || 30);
      const priority = document.getElementById('task-prio-input').value || 'medium';
      const outcome = document.getElementById('task-outcome-input').value.trim();
      const rawSubs = document
        .getElementById('task-subtasks-input')
        .value.split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      if (id) {
        const existing = state.tasks.find((t) => t.id === id);
        if (existing) {
          const oldMap = new Map((existing.subtasks || []).map((s) => [s.text, s.done]));
          existing.title = title;
          existing.date = date;
          existing.startTime = startTime;
          existing.estMinutes = estMinutes;
          existing.priority = priority;
          existing.outcome = outcome;
          existing.subtasks = rawSubs.map((txt) => ({ text: txt, done: oldMap.get(txt) || false }));
        }
      } else {
        const newTask = {
          id: uid(),
          title,
          date,
          startTime,
          estMinutes,
          actualMinutes: 0,
          priority,
          completed: false,
          outcome,
          subtasks: rawSubs.map((txt) => ({ text: txt, done: false }))
        };
        state.tasks.push(newTask);
        activeFocusTaskId = newTask.id;
      }

      state.isSampleData = false;
      saveState();
      closeTaskModal();
      showToast('Đã lưu công việc vào lộ trình');
      renderAll();
    });

    // Outcome Completion Form (with High-Priority Enlightenment Chance in Cultivation system)
    document.getElementById('outcome-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('outcome-task-id').value;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        const wasDone = task.completed;
        task.completed = true;
        task.actualMinutes = Math.max(1, Number(document.getElementById('outcome-actual-mins').value) || task.estMinutes);
        task.outcome = document.getElementById('outcome-result-text').value.trim();

        const cultModel = ensureCultivationModel(state);
        let enlightened = false;
        if (!wasDone && task.priority === 'high' && Math.random() < 0.25) {
          enlightened = true;
          cultModel.bonusQi = (Number(cultModel.bonusQi) || 0) + 50;
          cultModel.spiritStones = (Number(cultModel.spiritStones) || 0) + 12;
        }

        state.isSampleData = false;
        saveState();
        playFinishTone();
        if (cultModel.enabled) {
          showToast(
            enlightened
              ? 'ĐỐN NGỘ ĐẠO LÝ! Hoàn thành việc Ưu tiên cao nhân đôi cơ duyên (+100 Tu Vi, +24 Linh Thạch)!'
              : 'Công khóa viên mãn! Đã cộng Tu Vi, Linh Thạch & củng cố Đạo Tâm!'
          );
        } else {
          showToast('Đã đóng dấu kết quả & cập nhật chuỗi Streak!');
        }
      }
      document.getElementById('outcome-sheet-backdrop').classList.remove('open');
      renderAll();
    });

    // Habit Form
    document.getElementById('habit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('habit-name-input');
      const name = input.value.trim();
      if (!name) return;
      state.habits.push({ id: uid(), name });
      input.value = '';
      state.isSampleData = false;
      saveState();
      renderHabitManageList();
      renderAll();
    });

    // Daily Review Save
    document.getElementById('save-review-btn').addEventListener('click', () => {
      const current = state.reviews[todayKey] || { rating: 4, win: '', note: '' };
      current.win = document.getElementById('daily-review-win').value.trim();
      current.note = document.getElementById('daily-review-note').value.trim();
      if (!current.rating) current.rating = 4;
      state.reviews[todayKey] = current;
      state.isSampleData = false;
      saveState();
      showToast('Đã lưu nhật ký phản tư cuối ngày');
      renderDailyReview();
    });

    // Calendar Prev / Next
    document.getElementById('cal-prev-btn').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      renderCalendar();
    });
    document.getElementById('cal-next-btn').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      renderCalendar();
    });

    // Focus Controls
    document.getElementById('dock-toggle-btn').addEventListener('click', toggleFocusTimer);
    document.getElementById('focus-main-toggle').addEventListener('click', toggleFocusTimer);

    document.getElementById('focus-task-select').addEventListener('change', (e) => {
      activeFocusTaskId = e.target.value;
      syncTimerUI();
      renderTodayTimetable();
    });

    document.querySelectorAll('.mode-pill[data-minutes]').forEach((pill) => {
      pill.addEventListener('click', () => {
        if (focusInterval) {
          clearInterval(focusInterval);
          focusInterval = null;
        }
        document.querySelectorAll('.mode-pill').forEach((p) => p.classList.toggle('active', p === pill));
        const mins = Number(pill.getAttribute('data-minutes')) || 25;
        focusDurationSec = mins * 60;
        focusRemainingSec = focusDurationSec;
        focusElapsedUnloggedSec = 0;
        syncTimerUI();
      });
    });

    document.getElementById('focus-log-partial-btn').addEventListener('click', () => {
      const mins = Math.floor(focusElapsedUnloggedSec / 60);
      if (mins < 1) {
        showToast('Cần chạy ít nhất 1 phút để lưu vào công việc');
        return;
      }
      focusElapsedUnloggedSec = focusElapsedUnloggedSec % 60;
      commitFocusMinutes(mins);
    });

    document.getElementById('focus-reset-btn').addEventListener('click', () => {
      if (focusInterval) {
        clearInterval(focusInterval);
        focusInterval = null;
      }
      focusRemainingSec = focusDurationSec;
      focusElapsedUnloggedSec = 0;
      syncTimerUI();
    });

    // Stats Month Select & Streak Freeze
    document.getElementById('stats-month-select').addEventListener('change', renderStats);

    document.getElementById('use-freeze-btn').addEventListener('click', () => {
      const yesterday = shiftDateKey(todayKey, -1);
      if (isDateActive(yesterday)) {
        showToast('Ngày hôm qua đã có hoạt động đạt chuẩn, không cần dùng vé bảo vệ.');
        return;
      }
      if (state.freezeTokens <= 0) {
        showToast('Bạn đã dùng hết vé bảo vệ Streak trong tháng này.');
        return;
      }
      state.freezeTokens--;
      state.frozenDates.push(yesterday);
      state.isSampleData = false;
      saveState();
      showToast('Đã kích hoạt vé bảo vệ chuỗi Streak cho ngày hôm qua!');
      renderAll();
    });

    // Sample Data Clear / Restore & JSON Backup
    function clearSampleAndReset() {
      const keepCultEnabled = Boolean(ensureCultivationModel(state).enabled);
      state = {
        isSampleData: false,
        tasks: [],
        habits: [
          { id: uid(), name: 'Đọc sách 20 trang' },
          { id: uid(), name: 'Tập thể dục 30 phút' }
        ],
        habitLogs: {},
        reviews: {},
        freezeTokens: 2,
        frozenDates: [],
        bestStreakRecord: 0,
        cultivation: {
          enabled: keepCultEnabled,
          stageIndex: 0,
          bonusQi: 0,
          spiritStones: 0,
          spentStones: 0,
          equippedTitle: 'Đạo Hữu Nhập Môn',
          unlockedTitles: ['Đạo Hữu Nhập Môn']
        }
      };
      activeFocusTaskId = '';
      saveState();
      showToast('Đã xóa dữ liệu mẫu. Hãy thêm công việc đầu tiên của bạn!');
      renderAll();
    }

    document.getElementById('clear-sample-btn').addEventListener('click', clearSampleAndReset);
    const topSamplePill = document.getElementById('top-sample-pill');
    if (topSamplePill) topSamplePill.addEventListener('click', clearSampleAndReset);

    document.getElementById('restore-demo-btn').addEventListener('click', () => {
      state = createDemoData();
      saveState();
      showToast('Đã nạp lại dữ liệu minh họa mẫu');
      renderAll();
    });

    document.getElementById('export-json-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `NKXC-backup-${todayKey}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Đã tải tệp sao lưu .json về máy');
    });

    document.getElementById('import-json-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!Array.isArray(imported.tasks)) throw new Error('Invalid schema');
          state = Object.assign(createDemoData(), imported, { isSampleData: false });
          saveState();
          renderAll();
          showToast('Khôi phục dữ liệu thành công!');
        } catch (_) {
          showToast('Tệp không hợp lệ. Vui lòng chọn đúng tệp sao lưu .json của NKXC.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  }

  // Register Service Worker for Offline iPhone PWA
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  bindEvents();
  try {
    const rawHash = window.location.hash.replace(/^#/, '').replace(/,/g, '&');
    const params = new URLSearchParams(window.location.search || rawHash);
    if (params.get('cultivation') === '1') {
      ensureCultivationModel(state).enabled = true;
    }
    const tabParam = params.get('tab');
    if (tabParam) {
      const targetBtn = document.querySelector(`.tab-item[data-tab="${tabParam}"]`);
      if (targetBtn) targetBtn.click();
    }
  } catch (_) {}
  renderAll();
})();
