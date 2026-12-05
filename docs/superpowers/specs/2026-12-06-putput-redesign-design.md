# PutPut redesign + Google-only accounts — design

## Intent
David wants PutPut to feel like a professionally designed, mainstream consumer app, and to be shareable with friends. Today the home screen is cluttered, the look is inconsistent (two stacked themes in one stylesheet), and Settings exposes developer tools (Supabase URL/key, push relay, debug buttons) to normal users. Users should sign in only with Google, and each user must only ever see their own records.

## Goals
- Calm, uncluttered, native-feeling UI with one coherent design system.
- Google is the only sign-in. No sign-in, no app content.
- Per-user isolation enforced in the database, not just the UI.
- Keep every existing feature, the data format, and the mascot.

## Non-goals / anti-goals
- No new features, no framework or build step (stays a single static `index.html` + service worker).
- No change to record format or sync semantics beyond auth.
- Must not look like a generic template; must not hide any current feature that normal users use.

## Approaches considered (David picked B)
- A. Restyle only: low risk, but leaves the cluttered structure. Rejected.
- **B. New information structure + new visual system, logic untouched. Chosen.**
- C. Rewrite in a framework: too heavy, and harder for friends to deploy. Rejected.

## Visual system (my call — David asked for "fits this kind of app")
- Mascot is caramel on cream, so: warm cream background `#FAF5EC`, white surfaces, warm near-black text `#2B2620`, secondary text `#7A7066`.
- Primary: sage green `#4E7F63` (health/calm, complements the caramel mascot; white text on it passes 4.5:1). Caramel `#C8793A` only as a small accent near the mascot. Status colors stay semantic (good/warn/bad).
- Dark mode via `prefers-color-scheme`, warm dark surfaces.
- System font stack (SF Pro / PingFang SC). Type scale 34 / 22 / 17 / 15 / 13 / 11. 4pt spacing grid. Card radius 20, control radius 14, tap targets at least 44px, respects safe areas and reduced motion.
- One stylesheet replaces the layered themes.

## Screens
- **Welcome / sign-in:** mascot, app name, one line of copy, "使用 Google 登录". Shown whenever there is no session.
- **Home:** greeting, hero card (mascot + time since last record), one large primary "开始" button, "手动补录" as a text link. Below: compact "本周" (3 stats + mini bar chart) and "最近记录" (3 items, link to calendar). Health/reminder notices become one slim inline notice at a time.
- **Calendar, Stats:** same logic and content, restyled to the new system.
- **Record sheet (Bristol etc.):** restyled bottom sheet, same fields.
- **Settings:** iOS-style grouped list: 账户 (Google email, sync status, 退出登录), 提醒, 数据 (导出 CSV, 备份, 恢复, 清空 with confirmation), 关于. Push-debug and custom-Supabase UI are removed from the interface.
- Tab bar: 首页 / 日历 / 统计 / 设置, restyled.

## Accounts and isolation
- Sign-in via Supabase Google OAuth (already built). Remove email/password and OTP code.
- Local records are cached per user (`bm_tracker_records_v2:<user_id>`), so a second Google account on the same device never sees the first one's data. Sign-out clears the local cache (cloud copy remains).
- First sign-in: if old un-namespaced local records exist, offer to import them into the signed-in account.
- Database (applied by David in the Supabase SQL Editor; I cannot reach the project): RLS on `bm_records` with select/insert/update/delete policies `to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)`, no access for `anon`, and the Email provider turned off in Auth so Google is the only way in.
- Old email-account data is moved to the new Google user with one `update bm_records set user_id = <new> where user_id = <old>`.

## Config
Supabase URL, anon key and push relay URL move out of the UI into `config.js` (template: `config.example.js`), loaded before the app. Only public values go in it (the anon key is public by design); no passwords or private keys in the repo.

## Left to the builder
Exact markup, CSS and animation details; keeping all element IDs the existing JS depends on; removing dead code; updating the service worker precache; README setup steps for Google + RLS; checking in a mobile viewport (preview server needs permission).
