(() => {
  const $ = (id) => document.getElementById(id);
  const dateInput = $("dateInput");
  const out = {
    jp: $("jpOutput"),
    romaji: $("jpRomajiOutput"),
    my: $("myOutput"),
    hj: $("hijriOutput"),
    cn: $("cnOutput"),
    cnSub: $("cnSubOutput"),
    ta: $("taOutput"),
    taSub: $("taSubOutput"),
  };
  const minusBtn = $("hijriMinusBtn");
  const plusBtn = $("hijriPlusBtn");
  const offsetLabel = $("hijriOffsetLabel");
  const MAX_OFFSET = 2;
  let hijriOffset = 0;

  const JP_WEEKDAYS = [
    "Nichiyōbi (Sunday)",
    "Getsuyōbi (Monday)",
    "Kayōbi (Tuesday)",
    "Suiyōbi (Wednesday)",
    "Mokuyōbi (Thursday)",
    "Kin’yōbi (Friday)",
    "Doyōbi (Saturday)",
  ];

  const fmtJp = new Intl.DateTimeFormat("ja-JP-u-ca-japanese", {
    era: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
  const fmtJpEn = new Intl.DateTimeFormat("en-US-u-ca-japanese", {
    era: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const fmtMy = new Intl.DateTimeFormat("ms-MY", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const fmtWeekday = new Intl.DateTimeFormat("ms-MY", { weekday: "long" });
  const fmtHijri = new Intl.DateTimeFormat("ms-MY-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const pad = (n) => String(n).padStart(2, "0");
  const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return Number.isNaN(d.getTime()) ? null : d;
  };

  function japanese(date) {
    const parts = fmtJpEn.formatToParts(date);
    const get = (t) => parts.find((p) => p.type === t)?.value || "";
    const year = get("year") === "1" ? "1 (Gannen)" : get("year");
    return {
      native: fmtJp.format(date),
      romaji: `${get("era")} ${year} — ${get("month")} ${get("day")} • ${JP_WEEKDAYS[date.getDay()]}`,
    };
  }

  const BRANCHES = "子丑寅卯辰巳午未申酉戌亥";
  const ANIMALS = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"];
  const STEMS = "甲乙丙丁戊己庚辛壬癸";
  const ELEMENTS = [
    ["Wood", "木"],
    ["Fire", "火"],
    ["Earth", "土"],
    ["Metal", "金"],
    ["Water", "水"],
  ];
  const fmtCn = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const fmtCnEn = new Intl.DateTimeFormat("en-US-u-ca-chinese", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  function chinese(date) {
    const native = fmtCn.format(date);
    const parts = fmtCn.formatToParts(date);
    const yearName = parts.find((p) => p.type === "yearName")?.value || "";
    const animal = ANIMALS[BRANCHES.indexOf(yearName.slice(-1))];
    const en = fmtCnEn.formatToParts(date);
    const m = en.find((p) => p.type === "month")?.value || "";
    const d = en.find((p) => p.type === "day")?.value || "";
    const leap = /bis|闰|閏/i.test(native) || /bis/i.test(m) ? " (leap month)" : "";
    const stemIdx = STEMS.indexOf(yearName.charAt(0));
    const el = stemIdx >= 0 ? ELEMENTS[Math.floor(stemIdx / 2)] : null;
    const polarity = stemIdx >= 0 ? (stemIdx % 2 === 0 ? "Yang" : "Yin") : "";
    const title = animal ? `Year of the ${el ? `${el[0]} ` : ""}${animal}` : "";
    const wuxing = el ? `Wu Xing: ${el[1]} ${el[0]} (${polarity}) • ` : "";
    const sub = `${title ? `${title} • ` : ""}${wuxing}${yearName ? `${yearName} • ` : ""}Lunar month ${parseInt(m, 10) || m}, day ${d}${leap}`;
    return { native, sub };
  }

  const TA_MONTHS = [
    ["Chithirai", "சித்திரை", 4, 14],
    ["Vaikasi", "வைகாசி", 5, 15],
    ["Aani", "ஆனி", 6, 15],
    ["Aadi", "ஆடி", 7, 17],
    ["Aavani", "ஆவணி", 8, 17],
    ["Purattasi", "புரட்டாசி", 9, 17],
    ["Aippasi", "ஐப்பசி", 10, 18],
    ["Karthikai", "கார்த்திகை", 11, 17],
    ["Margazhi", "மார்கழி", 12, 16],
    ["Thai", "தை", 1, 14],
    ["Maasi", "மாசி", 2, 13],
    ["Panguni", "பங்குனி", 3, 15],
  ];
  const TA_YEARS = [
    "Prabhava", "Vibhava", "Sukla", "Pramodoota", "Prajorpatti", "Angirasa", "Srimukha", "Bhava", "Yuva", "Dhatri",
    "Eswara", "Bahudhanya", "Pramathi", "Vikrama", "Vrisha", "Chitrabhanu", "Subhanu", "Tarana", "Parthiba", "Viya",
    "Sarvajit", "Sarvadhari", "Virodhi", "Vikruthi", "Kara", "Nandana", "Vijaya", "Jaya", "Manmatha", "Durmukhi",
    "Hevilambi", "Vilambi", "Vikari", "Sarvari", "Plava", "Subakrith", "Sobakrith", "Krodhi", "Viswavasu", "Parabhava",
    "Plavanga", "Keelaka", "Soumya", "Sadharana", "Virodhikrithu", "Paridhabi", "Pramadhisa", "Anandha", "Rakshasa", "Nala",
    "Pingala", "Kalayukthi", "Siddharthi", "Raudhri", "Dunmathi", "Dundubhi", "Rudhrodhgari", "Raktakshi", "Krodhana", "Akshaya",
  ];
  const TA_DAYS = [
    "Gnayiru (Sunday)",
    "Thingal (Monday)",
    "Sevvai (Tuesday)",
    "Budhan (Wednesday)",
    "Viyazhan (Thursday)",
    "Velli (Friday)",
    "Sani (Saturday)",
  ];

  function tamil(date) {
    const y = date.getFullYear();
    let best = null;
    for (const yr of [y, y - 1]) {
      TA_MONTHS.forEach((m, i) => {
        const start = new Date(yr, m[2] - 1, m[3]);
        if (start <= date && (!best || start > best.start)) best = { start, i };
      });
    }
    const [name, script] = TA_MONTHS[best.i];
    const day = Math.round((date - best.start) / 86400000) + 1;
    const tamilYearStart = date >= new Date(y, 3, 14) ? y : y - 1;
    const yearName = TA_YEARS[(((tamilYearStart - 1987) % 60) + 60) % 60];
    return {
      native: `${script} ${day}`,
      sub: `${name} ${day} • ${yearName} year • Thiruvalluvar year ${y + 31} • ${TA_DAYS[date.getDay()]}`,
    };
  }

  function relative(date) {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const diff = Math.round((date - t) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Tomorrow";
    if (diff === -1) return "Yesterday";
    return diff > 0 ? `In ${diff.toLocaleString()} days` : `${Math.abs(diff).toLocaleString()} days ago`;
  }

  function syncUrlQuery(isoDate, offset) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("date", isoDate);
      if (offset !== 0) {
        url.searchParams.set("hj", String(offset));
      } else {
        url.searchParams.delete("hj");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history restrictions on file:// origins
    }
  }

  function render() {
    const base = parseISO(dateInput.value);
    if (!base) {
      out.jp.textContent = out.my.textContent = out.hj.textContent = out.cn.textContent = out.ta.textContent = "–";
      out.cnSub.textContent = out.taSub.textContent = "";
      out.romaji.textContent = "Choose a valid date to see the conversion.";
      $("relText").textContent = "";
      return;
    }

    try {
      const jp = japanese(base);
      out.jp.textContent = jp.native;
      out.romaji.textContent = jp.romaji;
      out.my.textContent = fmtMy.format(base);

      const cn = chinese(base);
      out.cn.textContent = cn.native;
      out.cnSub.textContent = cn.sub;

      const ta = tamil(base);
      out.ta.textContent = ta.native;
      out.taSub.textContent = ta.sub;

      const shifted = new Date(base.getFullYear(), base.getMonth(), base.getDate() + hijriOffset);
      out.hj.textContent = `${fmtWeekday.format(base)}, ${fmtHijri.format(shifted)}`;
    } catch {
      out.romaji.textContent = "This browser cannot display one of the calendars.";
    }

    $("relText").textContent = relative(base);
    offsetLabel.textContent = hijriOffset > 0 ? `+${hijriOffset}d` : `${hijriOffset}d`;
    minusBtn.disabled = hijriOffset <= -MAX_OFFSET;
    plusBtn.disabled = hijriOffset >= MAX_OFFSET;
    syncUrlQuery(toISO(base), hijriOffset);
  }

  function setDate(d, resetOffset = true) {
    dateInput.value = toISO(d);
    if (resetOffset) hijriOffset = 0;
    render();
  }

  function shiftDay(n) {
    const d = parseISO(dateInput.value) || new Date();
    setDate(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
  }

  let toastTimer;
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1600);
  }

  async function copyText(text, label = "Copied") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // Ignore fallback copy failure
      }
      ta.remove();
    }
    toast(label);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const text = $(btn.dataset.copy).textContent.trim();
      if (text && text !== "–") copyText(text, "Copied");
    })
  );

  $("copyAllBtn").addEventListener("click", () => {
    const lines = [
      `Gregorian: ${dateInput.value}`,
      `Malay: ${out.my.textContent.trim()}`,
      `Hijri (${offsetLabel.textContent}): ${out.hj.textContent.trim()}`,
      `Japanese: ${out.jp.textContent.trim()} (${out.romaji.textContent.trim()})`,
      `Chinese Lunar: ${out.cn.textContent.trim()} (${out.cnSub.textContent.trim()})`,
      `Tamil: ${out.ta.textContent.trim()} (${out.taSub.textContent.trim()})`,
    ].join("\n");
    copyText(lines, "All dates copied");
  });

  dateInput.addEventListener("change", () => {
    hijriOffset = 0;
    render();
  });
  $("prevBtn").addEventListener("click", () => shiftDay(-1));
  $("nextBtn").addEventListener("click", () => shiftDay(1));
  $("todayBtn").addEventListener("click", () => setDate(new Date()));
  minusBtn.addEventListener("click", () => {
    if (hijriOffset > -MAX_OFFSET) {
      hijriOffset--;
      render();
    }
  });
  plusBtn.addEventListener("click", () => {
    if (hijriOffset < MAX_OFFSET) {
      hijriOffset++;
      render();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.target === dateInput || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") shiftDay(-1);
    if (e.key === "ArrowRight") shiftDay(1);
  });

  const themeBtn = $("themeBtn");
  const root = document.documentElement;
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const isDark = () =>
    root.dataset.theme ? root.dataset.theme === "dark" : mediaQuery.matches;

  function syncTheme() {
    const dark = isDark();
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }

  themeBtn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    syncTheme();
  });
  mediaQuery.addEventListener("change", () => {
    if (!root.dataset.theme) syncTheme();
  });
  syncTheme();

  // Initialize from URL query if valid, otherwise today
  const params = new URLSearchParams(window.location.search);
  const queryDate = parseISO(params.get("date"));
  const rawHj = Number.parseInt(params.get("hj") || "0", 10);
  if (Number.isFinite(rawHj)) {
    hijriOffset = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, rawHj));
  }
  setDate(queryDate || new Date(), false);
})();
