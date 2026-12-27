if (document.body && !document.querySelector(".tech-background")) {
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="tech-background" aria-hidden="true">
      <svg class="tech-icon tech-icon--laptop" viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="24" rx="2"/><path d="M4 38h40l-4-6H8z"/></svg>
      <svg class="tech-icon tech-icon--cart" viewBox="0 0 48 48"><path d="M5 8h5l5 23h22l6-16H12"/><path d="M17 20h21M19 26h17"/><circle cx="19" cy="38" r="2"/><circle cx="35" cy="38" r="2"/></svg>
      <svg class="tech-icon tech-icon--bag" viewBox="0 0 48 48"><path d="M9 17h30l-2 26H11z"/><path d="M17 18v-5a7 7 0 0 1 14 0v5"/></svg>
      <svg class="tech-icon tech-icon--browser" viewBox="0 0 48 48"><rect x="5" y="8" width="38" height="31" rx="3"/><path d="M5 16h38"/><circle cx="11" cy="12" r=".7"/><circle cx="15" cy="12" r=".7"/><circle cx="19" cy="12" r=".7"/><path d="M13 24h13M13 29h22M13 34h17"/></svg>
      <svg class="tech-icon tech-icon--mobile" viewBox="0 0 48 48"><rect x="13" y="4" width="22" height="40" rx="4"/><path d="M20 9h8M21 38h6"/></svg>
      <svg class="tech-icon tech-icon--cloud" viewBox="0 0 48 48"><path d="M13 35h23a8 8 0 0 0 1-16 13 13 0 0 0-25-2 9 9 0 0 0 1 18z"/><path d="m19 25 5-5 5 5M24 20v12"/></svg>
      <svg class="tech-icon tech-icon--payment" viewBox="0 0 48 48"><rect x="5" y="10" width="38" height="28" rx="4"/><path d="M5 18h38M11 27h10M11 32h6"/></svg>
      <svg class="tech-icon tech-icon--automation" viewBox="0 0 48 48"><circle cx="24" cy="24" r="6"/><circle cx="10" cy="11" r="3"/><circle cx="38" cy="11" r="3"/><circle cx="10" cy="37" r="3"/><circle cx="38" cy="37" r="3"/><path d="m14 14 6 6m8 0 6-6m-20 20 6-6m8 0 6 6"/></svg>
      <svg class="tech-icon tech-icon--code" viewBox="0 0 48 48"><path d="m17 14-10 10 10 10M31 14l10 10-10 10M27 10l-6 28"/></svg>
    </div>
  `);
}
