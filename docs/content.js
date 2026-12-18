// =====================================================================
//  ALL WEBSITE TEXT LIVES HERE. Edit freely — no code knowledge needed.
//
//  Rules:
//   • Only change the text between the quotes "..." (or '...').
//   • Keep the quotes, the comma at the end of each line, and the key
//     on the left (e.g. "about.title":) exactly as they are.
//   • \n = new line.  <em class="serif">word</em> = word in the fancy font.
//   • Certificates (title / place · date / tag) are in certData at the
//     bottom. Their order here is the order on the website.
//   • Thai text is in the  th: { ... }  block, English in  en: { ... }.
//   • Words kept in English in Thai text (here and in story/*.th.md), never translated:
//       compile   (not แปลง / คอมไพล์), e.g. "compile วัสดุและโมเดล"
//   • Games page cards show each project's  short:  text. Keep it to 1-3
//     short sentences (about 120 characters) that say what the game is,
//     so it fits on the card, phones included. Longer detail goes in
//     desc: (home page + the game's own page) and points:.
//   • Save the file and the page reloads by itself (when the local
//     server is running).
// =====================================================================

// ===== Translations (EN / TH) =====
const translations = {
  en: {
    "nav.home": "Home",
    "nav.games": "Games",
    "nav.info": "Info",
    "nav.role": "Game Developer",
    "hero.headline": 'I code, debug,\nimprove &amp; build <em class="serif">games.</em>',
    "about.kicker": "01 / About",
    "about.title": "A little about me",
    "about.p1": "I'm Phunn. I write code and make games.",
    "about.p2": "As a kid, the friend I remember most clearly was games. I was truly hooked, and I loved them. But I had real friends too, and no matter how much I played, my grades never suffered. They were actually good, and I'm proud of that.",
    "about.photo1": "Me as a kid",
    "about.p3": "The turning point was the POSN Academic Olympiad Camp 1 in Computer Science, at the Yupparaj Wittayalai School center in 2024. That's where I found out programming wasn't as hard as I'd thought.",
    "about.photo2": "POSN Computer Camp 1 · Oct 2024",
    "about.p4": "Right after the camp, I started building the games I dreamed of, first in Roblox Studio, then in Godot. Neither project ever got finished. The dream was bigger than I could handle back then, and I'd get stuck polishing one piece instead of shipping.",
    "about.p5": "So I started again, and this time I finished.",
    "about.p6": "In 2026 I released two games: Help Your Waifu on Roblox, built with a friend who handled the game design, and Lost Dept, an underwater survival game in Godot, the same engine where I'd stalled before.",
    "about.p7": "I know I still have a lot to improve, and I'm going to keep going.",
    "about.factName": "Name",
    "about.factNameVal": "Pannatat Chaikaew",
    "about.factNick": "Nickname",
    "about.factNickVal": "Phunn",
    "projects.title": "Things I've built",
    "game.back": "All games",
    "games.title": "All games",
    "games.lead": "Everything I've made. Hover a game to see it in action, click it for the full page.",
    "games.filter": "Filter",
    "games.filter.all": "All",
    "games.filter.released": "Released",
    "games.filter.dev": "In dev",
    "games.filter.prototype": "Prototype",
    "games.filter.etc": "Etc.",
    "games.empty": "Nothing here yet.",
    "game.status": "Status",
    "game.playHere": "Play in your browser",
    "game.platform": "Platform",
    "game.code": "Code",
    "game.team": "Team",
    "game.highlights": "Highlights",
    "game.builtWith": "Built with",
    "game.story.about": "About this game",
    "game.story.process": "Design board: how we planned it",
    "game.story.did": "What I did",
    "game.story.learned": "What I learned",
    "game.story.tools": "Tools I learned",
    "game.story.devlog": "Devlog: how it's built",
    "game.loading": "Loading…",
    "game.loadFail": "Couldn't load, try again",
    "game.likes": "{n} likes",
    "game.dislikes": "{n} dislikes",
    "game.liked": "{pct}% of players liked it",
    "game.noVotes": "No votes yet",
    "game.rateOn": "Rate it on Roblox",
    "game.visits": "Visits",
    "game.favorites": "Favorites",
    "game.updated": "Updated",
    "game.statsNote": "Roblox stats as of {date}",
    "game.prev": "Previous",
    "game.next": "Next",
    "game.play": "Play",
    "game.about": "About this project",
    "certs.title": "Certificates",
    "certs.lead": "Highlights from competitions, camps, and workshops.\nUse the arrows or swipe. Click the middle one to view it full size.",
    "contact.title": 'Let\'s make <em class="serif">games</em> together.',
    "contact.lead": "Want to hire me or just chat about a project?\nReach out through any of these, I'm always happy to hear from you.",
  },
  th: {
    "nav.home": "หน้าแรก",
    "nav.games": "เกม",
    "nav.info": "ข้อมูล",
    "nav.role": "นักพัฒนาเกม",
    "hero.headline": 'ผมชื่อปุณณ์\nผมพัฒนา <em class="serif">เกม</em>',
    "about.kicker": "01 / เกี่ยวกับ",
    "about.title": "เกี่ยวกับผม",
    "about.p1": "ผมชื่อปุณณ์ ผมเขียนโค้ดและทำเกม",
    "about.p2": "ตอนเด็ก เพื่อนที่ผมจำได้ชัดที่สุดคือเกม ผมติดเกมจริง และรักมันมาก แต่ผมก็มีเพื่อนจริง ๆ ด้วย และต่อให้เล่นเกมมากแค่ไหน ผลการเรียนของผมก็ไม่เคยแย่ ออกจะดีด้วยซ้ำ ผมภูมิใจกับตรงนั้น",
    "about.photo1": "ผมตอนเด็ก",
    "about.p3": "จุดเปลี่ยนคือค่ายโอลิมปิกวิชาการ สอวน. ค่าย 1 วิชาคอมพิวเตอร์ ที่ศูนย์โรงเรียนยุพราชวิทยาลัย ปี 2567 ที่นั่นผมได้รู้ว่าการเขียนโปรแกรมไม่ได้ยากอย่างที่เคยคิด",
    "about.photo2": "ค่าย 1 สอวน. คอมพิวเตอร์ · ต.ค. 2567",
    "about.p4": "พอออกจากค่าย ผมก็เริ่มสร้างเกมในฝันของตัวเองทันที เริ่มจาก Roblox Studio แล้วต่อด้วย Godot แต่ทั้งสองโครงการไม่เคยเสร็จ ฝันนั้นใหญ่เกินกำลังผมในตอนนั้น และผมมัวแต่ขัดเกลาจุดเดียว จนไม่ได้ปล่อยเกมออกมาสักที",
    "about.p5": "ผมเลยกลับมาเริ่มใหม่ และครั้งนี้ผมทำจนเสร็จ",
    "about.p6": "ปี 2569 ผมปล่อยเกม 2 เกม คือ Help Your Waifu บน Roblox ที่ทำร่วมกับเพื่อนซึ่งดูแลการออกแบบเกม และ Lost Dept เกมเอาชีวิตรอดใต้ทะเลที่ทำด้วย Godot เอนจินเดียวกับที่ผมเคยทำไม่สำเร็จ",
    "about.p7": "ผมรู้ว่าตัวเองยังต้องพัฒนาอีกเยอะ และผมจะไปต่อ",
    "about.factName": "ชื่อ",
    "about.factNameVal": "ปัณณทัต ไชยแก้ว",
    "about.factNick": "ชื่อเล่น",
    "about.factNickVal": "ปุณณ์",
    "projects.title": "ผลงาน",
    "game.back": "เกมทั้งหมด",
    "games.title": "เกมทั้งหมด",
    "games.lead": "ทุกเกมที่ผมทำ ชี้เมาส์ที่เกมเพื่อดูตัวอย่างการเล่น คลิกเพื่อดูรายละเอียดทั้งหมด",
    "games.filter": "ตัวกรอง",
    "games.filter.all": "ทั้งหมด",
    "games.filter.released": "เปิดให้เล่นแล้ว",
    "games.filter.dev": "กำลังพัฒนา",
    "games.filter.prototype": "ต้นแบบ",
    "games.filter.etc": "อื่นๆ",
    "games.empty": "ยังไม่มีผลงานในหมวดนี้",
    "game.status": "สถานะ",
    "game.playHere": "เล่นบนเบราว์เซอร์",
    "game.platform": "แพลตฟอร์ม",
    "game.code": "โค้ด",
    "game.team": "ทีม",
    "game.highlights": "จุดเด่น",
    "game.builtWith": "สร้างด้วย",
    "game.story.about": "เกี่ยวกับเกมนี้",
    "game.story.process": "กระดานออกแบบ: เราวางแผนเกมอย่างไร",
    "game.story.did": "สิ่งที่ผมทำ",
    "game.story.learned": "สิ่งที่ผมได้เรียนรู้",
    "game.story.tools": "เครื่องมือที่ได้เรียนรู้",
    "game.story.devlog": "บันทึกการพัฒนา: เบื้องหลังและโครงสร้าง",
    "game.loading": "กำลังโหลด…",
    "game.loadFail": "โหลดไม่สำเร็จ ลองอีกครั้ง",
    "game.likes": "ถูกใจ {n}",
    "game.dislikes": "ไม่ถูกใจ {n}",
    "game.liked": "ผู้เล่น {pct}% ถูกใจเกมนี้",
    "game.noVotes": "ยังไม่มีใครให้คะแนน",
    "game.rateOn": "ให้คะแนนบน Roblox",
    "game.visits": "ยอดเข้าเล่น",
    "game.favorites": "รายการโปรด",
    "game.updated": "อัปเดตล่าสุด",
    "game.statsNote": "ข้อมูลจาก Roblox ณ วันที่ {date}",
    "game.prev": "ก่อนหน้า",
    "game.next": "ถัดไป",
    "game.play": "เล่น",
    "game.about": "เกี่ยวกับผลงานนี้",
    "certs.title": "เกียรติบัตร",
    "certs.lead": "ผลงานจากการแข่งขัน ค่าย และการอบรม\nกดลูกศรหรือปัดได้เลย คลิกภาพตรงกลางเพื่อดูขนาดเต็ม",
    "contact.title": 'มาสร้าง <em class="serif">เกม</em> กันเถอะ',
    "contact.lead": "อยากจ้างงานหรือแค่อยากคุยเรื่องโครงการ ?\nติดต่อผมได้ทุกช่องทางเลยครับ ผมยินดีเสมอ",
  },
};

// ===== Projects =====
// Shown in this order. To add a project, copy one { ... } block, paste it
// below, and change the text. Fields:
//   youtube: the video id (the part after "watch?v=" in the YouTube link)
//   playlist: optional playlist id (after "list=") — the player then shows the
//            whole playlist; youtube: is still needed for the cover picture
//   image:   a picture instead of a video, or with youtube: the cover picture shown before play
//   link:    optional button, e.g. { url: "https://...", label: { en: "Play on Roblox", th: "เล่นบน Roblox" } }
//   page:    the project's own page, phunn.me/<page>. Needs a file docs/<page>.html:
//            copy any game page (e.g. lost-dept.html), rename it, and change the
//            title / og:title / og:url / og:image lines at the top.
//   gif:     optional short gameplay clip, played when the mouse is over the card on the
//            home page, e.g. "assets/projects/lost-dept.webp" (.gif works too).
//            The full video (youtube:) is on the game's own page.
//   filter:  which filter button shows it on the games page: "released", "dev",
//            "prototype" or "etc" (anything that isn't a game, e.g. a system)
//   home:    false = games page only, not in the home page carousel
//   repo:    optional GitHub link(s) shown on the game's page, one "https://github.com/..."
//            or a list ["...", "..."]. The repo must be public, or visitors get a 404.
//   team:    how many people made it, shown in the game page's info box, e.g. { en: "2 people", th: "2 คน" }
//   tags:    genre tags in the info box, like Steam's, e.g. ["Simulator", "Obby"]
//   media:   the game page gallery, first one shown first, e.g.
//            [{ youtube: "id" }, { image: "assets/...jpg", thumb: "assets/projects/thumbs/...jpg" }]
//            thumb: a small picture for the strip (320px wide); a video uses its YouTube thumbnail.
//            Without media: the gallery is just the youtube: video or the image:.
//   story:   the game page sections, each a short intro shown right away:
//              about (About this game), did (What I did), learned (What I learned),
//              devlog (how it was made / how the code is built)
//            e.g. story: { about: { en: "...", th: "...", more: true }, ... }
//            more: true adds a Read more button that loads the full text from
//            docs/story/<page>/<section>.en.md (and .th.md) only when pressed.
//            Those files are Markdown: # heading, - list, **bold**, [link](url), ![picture](assets/...).
//            Without story: the page shows role: and points: under "About this project".
//   learned: tools: — every project lists the tools I learned in What I learned, under
//            "Tools I learned". Each tool is a small heading (logo + name, same names as tech:)
//            with one line under it. A tool used in an earlier project too (Godot, Git, Rojo...)
//            says only what I learned with it in THIS project, not how to use it again, e.g.
//            learned: { en: "...", th: "...", tools: [{ name: "Rojo", en: "...", th: "..." }] }
//            A project with nothing else to say yet can have just  learned: { tools: [...] }
//   short:   the games page card text: 1-3 short sentences, about 120 characters
//            (see Rules at the top). desc: is the longer text for the home page
//            card and the game's own page.
const projectData = [
  {
    title: "Help Your Waifu",
    page: "help-your-waifu",
    gif: "assets/projects/help-your-waifu.webp",
    status: { en: "Released", th: "เปิดให้เล่นแล้ว" },
    filter: "released",
    meta: "Roblox, '26",
    short: { en: "An anime collecting game on Roblox. Run a random obby, grab mystery waifus, and carry them home to earn cash.",
             th: "เกมสะสมสาวอนิเมะบน Roblox วิ่งฝ่าด่าน obby ที่สุ่มใหม่ เก็บ waifu ปริศนา แล้วแบกกลับบ้านเพื่อหาเงิน" }, // games page card: 1-3 short sentences
    desc: {
      en: "An anime collecting simulator. Run a randomly generated obby to grab mystery waifus, carry them home to your base, and they earn cash for you, even while you're offline. Harder levels hide rarer waifus.",
      th: "เกมจำลองการสะสมสาวอนิเมะ วิ่งฝ่าด่าน obby ที่สุ่มสร้างใหม่เพื่อเก็บ waifu ปริศนา แบกกลับบ้าน แล้วเธอจะช่วยหาเงินให้ แม้ตอนคุณออฟไลน์ ยิ่งด่านยากยิ่งเจอตัวหายาก",
    },
    team: { en: "2 people", th: "2 คน" },
    tags: ["Simulator", "Obby", "Collecting", "Anime", "Multiplayer"],
    points: [
      { en: "Procedural obby rebuilt every 5 minutes from hand-built pieces across 8 difficulty levels, with no repeated pieces in a lane", th: "ด่าน obby สุ่มสร้างใหม่ทุก 5 นาทีจากชิ้นส่วนที่ออกแบบไว้ 8 ระดับความยาก ไม่มีชิ้นซ้ำในเลนเดียวกัน" },
      { en: "The server checks everything: every remote is validated, and speed and distance checks stop teleport and pickup exploits", th: "เซิร์ฟเวอร์เป็นตัวตัดสิน ตรวจทุก remote มีการตรวจความเร็วและระยะ กันการวาร์ปและโกงเก็บตัวละคร" },
      { en: "Full monetization: game passes, dev products and lootboxes with a shared server stock, following Roblox's paid random item policy", th: "ระบบหารายได้ครบ: game pass, dev product และกล่องสุ่มที่ใช้คลังสินค้าร่วมกันทั้งเซิร์ฟเวอร์ ทำตามนโยบายไอเทมสุ่มแบบเสียเงินของ Roblox" },
      { en: "56 Luau files (~9,200 lines of game code), ProfileStore saves with offline earnings, plus a live admin panel with a save editor", th: "โค้ดเกม Luau 56 ไฟล์ (~9,200 บรรทัด) บันทึกข้อมูลด้วย ProfileStore มีรายได้ตอนออฟไลน์ และแผงผู้ดูแลที่แก้ข้อมูลบันทึกของผู้เล่นได้สด" },
    ],
    // Game page sections: the short intro shows right away, Read more loads story/help-your-waifu/<section>.<lang>.md
    story: {
      about: { en: "A Roblox simulator about collecting anime waifus. Run an obby that rebuilds itself every 5 minutes, grab a mystery waifu at the end of a side path, and carry her home, where she earns cash for you, even while you're offline.",
               th: "เกมจำลองการสะสมสาวอนิเมะบน Roblox วิ่งฝ่าด่าน obby ที่สร้างใหม่เองทุก 5 นาที คว้า waifu ปริศนาที่ปลายทางแยก แล้วแบกเธอกลับบ้าน เธอจะช่วยหาเงินให้แม้ตอนคุณออฟไลน์", more: true },
      process: { en: "Before writing code, my friend and I planned the game on a Canva board. Here it is redrawn to match the released game: the loop, progression, map, carrying, UI and playtest fixes.",
                 th: "ก่อนเริ่มเขียนโค้ด ผมกับเพื่อนวางแผนเกมบนกระดาน Canva ด้านล่างคือกระดานนั้นที่วาดใหม่ให้ตรงกับเกมจริง ทั้งวงจรการเล่น การเติบโต แผนที่ การอุ้ม UI และรายการแก้หลังทดลองเล่น", more: true },
      did: { en: "I made the game's code and UI: the obby generator, the waifus and bases, the shop and saving, and the admin panel.",
             th: "ผมทำโค้ดและ UI ของเกม ทั้งตัวสร้างด่าน obby ระบบ waifu และฐาน ร้านค้าและการบันทึกข้อมูล และแผงผู้ดูแล", more: true },
      learned: { en: "Never trust the client: most of my last fixes closed exploits I only found by thinking like a cheater. I also learned to measure instead of guess, and that small engine details like streaming can break a game in ways you only see when it's really played.",
                 th: "อย่าเชื่อข้อมูลจากฝั่งผู้เล่น การแก้ไขช่วงท้ายส่วนใหญ่คือการปิดช่องโกงที่เจอเพราะลองคิดแบบคนโกง และได้เรียนรู้ว่าต้องวัดผลจริงแทนการเดา รวมถึงรายละเอียดเล็กๆ ของเอนจินอย่างระบบ streaming ที่ทำให้เกมพังได้แบบที่เห็นเฉพาะตอนเล่นจริง", more: true,
        tools: [
          { name: "Roblox Studio", en: "Selling game passes and developer products, and building loot boxes that follow Roblox's rules for paid random items.",
            th: "ขาย game pass และ developer product และทำกล่องสุ่มให้ตรงตามนโยบายไอเทมสุ่มแบบเสียเงินของ Roblox" },
          { name: "Rojo", en: "Moving a game I'd started in Studio out into files on my computer, which Rojo syncs back into Studio, so all of its code could go into Git.",
            th: "ย้ายเกมที่เริ่มทำใน Studio ออกมาเป็นไฟล์ในเครื่อง ให้ Rojo ซิงก์กลับเข้า Studio โค้ดทั้งหมดจึงเก็บใน Git ได้" },
          { name: "ProfileStore", en: "A Roblox library that saves player data safely. I used it for the saves, including the cash waifus earn while you're offline.",
            th: "ชุดโค้ดสำเร็จรูปของ Roblox สำหรับบันทึกข้อมูลผู้เล่นอย่างปลอดภัย ผมใช้บันทึกข้อมูลของเกม รวมถึงเงินที่ waifu หาให้ตอนผู้เล่นออฟไลน์" },
          { name: "MCP", en: "A way to connect the AI to tools like Roblox Studio.",
            th: "วิธีเชื่อม AI เข้ากับเครื่องมือต่างๆ อย่าง Roblox Studio" },
          { name: "Claude skills", en: "Written instructions the AI can reuse for a task.",
            th: "ชุดคำสั่งที่เขียนไว้ให้ AI นำกลับมาใช้ซ้ำในงานเฉพาะ" },
        ] },
      devlog: { en: "How the game went from its first commit to launch in 6 days, and how it's put together: server services, shared config tables and client UI, saving through ProfileStore, and an obby generator that builds levels from hand-made pieces.",
                th: "เส้นทางจาก commit แรกจนเปิดให้เล่นใน 6 วัน และโครงสร้างของเกม: บริการฝั่งเซิร์ฟเวอร์ ตารางค่าที่ใช้ร่วมกัน UI ฝั่งผู้เล่น การบันทึกข้อมูลผ่าน ProfileStore และตัวสร้างด่าน obby ที่ประกอบด่านจากชิ้นส่วนที่ทำมือ", more: true },
    },
    tech: ["Roblox Studio", "Rojo", "ProfileStore", "Git"],
    youtube: "n8mtudqqYa4",
    image: "assets/projects/help-your-waifu.jpg", // cover picture; the video plays on click
    media: [
      { youtube: "n8mtudqqYa4", cover: "assets/projects/help-your-waifu.jpg", thumb: "assets/projects/help-your-waifu/thumbs/cover.jpg" },
      { image: "assets/projects/help-your-waifu.webp", thumb: "assets/projects/help-your-waifu/thumbs/clip.jpg" },
      { image: "assets/projects/help-your-waifu/rarities.jpg", thumb: "assets/projects/help-your-waifu/thumbs/rarities.jpg" },
      { image: "assets/projects/help-your-waifu/obby-mountains-overview.jpg", thumb: "assets/projects/help-your-waifu/thumbs/obby-mountains-overview.jpg" },
      { image: "assets/projects/help-your-waifu/base-redhouse-yard.jpg", thumb: "assets/projects/help-your-waifu/thumbs/base-redhouse-yard.jpg" },
      { image: "assets/projects/help-your-waifu/carpet-flight.jpg", thumb: "assets/projects/help-your-waifu/thumbs/carpet-flight.jpg" },
      { image: "assets/projects/help-your-waifu/shop-scrolling-rows.jpg", thumb: "assets/projects/help-your-waifu/thumbs/shop-scrolling-rows.jpg" },
      { image: "assets/projects/help-your-waifu/waifu-customization.jpg", thumb: "assets/projects/help-your-waifu/thumbs/waifu-customization.jpg" },
    ],
    link: { url: "https://www.roblox.com/games/88467181439547/Help-your-waifu", label: { en: "Play on Roblox", th: "เล่นบน Roblox" } },
  },
  {
    title: "Lost Dept",
    page: "lost-dept",
    gif: "assets/projects/lost-dept.webp",
    image: "assets/projects/lost-dept-cover.png", // cover picture; the video plays on click
    status: { en: "Released", th: "เปิดให้เล่นแล้ว" },
    filter: "released",
    meta: "Godot, '26",
    short: { en: "An underwater wave-survival game. You're a diver who can't fight, so you farm kelp and buy pet fish to fight for you.",
             th: "เกมเอาชีวิตรอดใต้ทะเลจากศัตรูที่บุกมาเป็นระลอก คุณเป็นนักดำน้ำที่สู้เองไม่ได้ ต้องเก็บสาหร่ายหาเงิน แล้วซื้อปลาเลี้ยงมาสู้แทน" }, // games page card: 1-3 short sentences
    desc: {
      en: "An underwater wave-survival game. You play a diver who can't fight: sweep your mouse over kelp to earn money, then spend it between waves on pet fish that fight for you.",
      th: "เกมเอาชีวิตรอดใต้ทะเลจากศัตรูที่บุกมาเป็นระลอก ผู้เล่นเป็นนักดำน้ำที่ต่อสู้เองไม่ได้ ต้องลากเมาส์ผ่านสาหร่ายเพื่อหาเงิน แล้วใช้เงินนั้นซื้อปลาเลี้ยงที่ช่วยต่อสู้แทนในช่วงพักระหว่างระลอก",
    },
    team: { en: "1 person", th: "1 คน" },
    tags: ["Wave survival", "Pets", "Boss fights", "Pixel art"],
    story: {
      about: { en: "An underwater wave-survival game. You play a diver who can't fight: sweep kelp for money, buy pet fish between waves, and point them at enemies while they fight for you, until a boss closes out every round.",
        th: "เกมเอาชีวิตรอดใต้ทะเลจากศัตรูที่บุกมาเป็นระลอก คุณเป็นนักดำน้ำที่สู้เองไม่ได้ ต้องกวาดสาหร่ายหาเงิน ซื้อปลาเลี้ยงระหว่างระลอก แล้วชี้เป้าให้พวกมันสู้แทน จนบอสปิดท้ายทุกรอบ", more: true },
      did: { en: "I designed the game and made it: the pets, the waves and bosses, the shop, the game feel and the tests.",
             th: "ผมออกแบบและสร้างเกมนี้ ทั้งสัตว์เลี้ยง ระลอกศัตรูและบอส ร้านค้า ความรู้สึกตอนเล่น และการทดสอบ", more: true },
      learned: { en: "A balance bot is only as good as its last update: after harvesting changed to clicking, mine never clicked, so its numbers meant nothing until I fixed it and measured again. Fast attacks need a warning and a fixed line to be fair, and tests must never touch the real save.",
        th: "บอททดสอบความสมดุลดีได้เท่ากับการอัปเดตครั้งล่าสุด หลังเปลี่ยนการเก็บสาหร่ายเป็นการคลิก บอทของผมไม่เคยคลิกเลย ตัวเลขที่ได้จึงไม่มีความหมายจนกว่าจะแก้แล้ววัดใหม่ ท่าโจมตีที่เร็วต้องมีสัญญาณเตือนและล็อกเป็นเส้นตรงถึงจะยุติธรรม และการทดสอบต้องไม่แตะข้อมูลบันทึกจริงเด็ดขาด", more: true,
        tools: [
          { name: "Godot 4.7", en: "One event bus of signals for sound and screen effects, water and light shaders, and 15 automated tests.",
            th: "event bus ตัวเดียวที่รวม signal สำหรับเสียงและเอฟเฟกต์หน้าจอ shader น้ำและแสง และชุดทดสอบอัตโนมัติ 15 ชุด" },
        ] },
      devlog: { en: "From a kelp-and-fish prototype in May 2026 to release on itch.io on October 21: waves, the shop, pets and five bosses in one week in late September, then polish, pixel art, sound and the web build in the last two days.",
        th: "จากต้นแบบสาหร่ายกับปลาในเดือนพฤษภาคม 2569 จนเปิดให้เล่นบน itch.io วันที่ 21 ตุลาคม: ระลอกศัตรู ร้านค้า สัตว์เลี้ยง และบอส 5 ตัวภายในสัปดาห์เดียวปลายเดือนกันยายน แล้วขัดเกลา ภาพพิกเซล เสียง และเวอร์ชันเว็บในสองวันสุดท้าย", more: true },
    },
    media: [
      { youtube: "pFsGzg_bJ8Y", cover: "assets/projects/lost-dept-cover.png", thumb: "assets/projects/lost-dept/thumbs/cover.jpg" },
      { image: "assets/projects/lost-dept.webp", thumb: "assets/projects/lost-dept/thumbs/clip.jpg" },
      { image: "assets/projects/lost-dept/kraken.jpg", thumb: "assets/projects/lost-dept/thumbs/kraken.jpg" },
      { image: "assets/projects/lost-dept/eel.jpg", thumb: "assets/projects/lost-dept/thumbs/eel.jpg" },
      { image: "assets/projects/lost-dept/crab.jpg", thumb: "assets/projects/lost-dept/thumbs/crab.jpg" },
      { image: "assets/projects/lost-dept/boss-intro.jpg", thumb: "assets/projects/lost-dept/thumbs/boss-intro.jpg" },
      { image: "assets/projects/lost-dept/shop.jpg", thumb: "assets/projects/lost-dept/thumbs/shop.jpg" },
      { image: "assets/projects/lost-dept/pets.jpg", thumb: "assets/projects/lost-dept/thumbs/pets.jpg" },
    ],
    points: [
      { en: "20 pets in 5 rarities, from Common to Legendary, each with its own skill: stunning chain lightning, a shockwave, an ice freeze that shatters", th: "สัตว์เลี้ยง 20 ตัวใน 5 ระดับความหายาก ตั้งแต่ Common ถึง Legendary แต่ละตัวมีสกิลของตัวเอง เช่น สายฟ้าลูกโซ่ที่ทำให้ศัตรูมึน คลื่นกระแทก หรือการแช่แข็งที่แตกเป็นน้ำแข็ง" },
      { en: "Every round ends with one of 5 bosses, each with a Soul Knight-style intro card and readable attacks", th: "ทุกรอบจบด้วยบอส 1 ใน 5 ตัว แต่ละตัวมีฉากเปิดตัวแบบ Soul Knight และท่าโจมตีที่อ่านออกได้" },
      { en: "Central event system for sound and screen effects, 15 automated tests and a bot that plays the game to balance it", th: "ระบบเหตุการณ์กลางสำหรับเสียงและเอฟเฟกต์หน้าจอ มีชุดทดสอบอัตโนมัติ 15 ชุด และบอทที่เล่นเกมเองเพื่อใช้ปรับสมดุล" },
    ],
    tech: ["Godot 4.7", "Pixel Art"],
    youtube: "pFsGzg_bJ8Y",
    link: { url: "https://phunn.itch.io/lost-dept", label: { en: "Play on itch.io", th: "เล่นบน itch.io" } },
  },
  {
    title: "AutoBlox",
    page: "autoblox",
    gif: "assets/projects/autoblox.webp",
    status: { en: "In development", th: "กำลังพัฒนา" },
    filter: "dev",
    meta: "Roblox, '26",
    short: { en: "A multiplayer auto-battler inspired by Teamfight Tactics. Draft units, build synergies, and outfight other players.",
             th: "เกม auto-battler หลายผู้เล่น แรงบันดาลใจจาก Teamfight Tactics ซื้อตัวละคร จัดทีมให้เสริมกัน แล้วสู้กับผู้เล่นคนอื่น" }, // games page card: 1-3 short sentences
    desc: { en: "A multiplayer auto-battler inspired by Teamfight Tactics. Buy units from a shop that rolls from one pool the whole match shares, build trait synergies and items, then watch your army fight other players in real time.",
            th: "เกม auto-battler แบบผู้เล่นหลายคน ได้แรงบันดาลใจจาก Teamfight Tactics ซื้อตัวละครจากร้านที่สุ่มจากกองเดียวกันทั้งเกม จัดทีมให้เสริมกัน ประกอบไอเทม แล้วดูกองทัพของคุณสู้กับผู้เล่นคนอื่นแบบทันที" },
    team: { en: "2 people", th: "2 คน" },
    tags: ["Auto-battler", "Strategy", "PvP", "Multiplayer"],
    points: [
      { en: "Fights are simulated on the server and streamed to each player about 10 times a second; clients only draw them", th: "การต่อสู้คำนวณบนเซิร์ฟเวอร์และส่งให้ผู้เล่นประมาณ 10 ครั้งต่อวินาที ฝั่งผู้เล่นแค่วาดภาพ" },
      { en: "Real-time combat engine: abilities with wind-up, crowd control, items mid-fight", th: "เอนจินต่อสู้แบบทันที: สกิลมีจังหวะร่าย, ควบคุมฝูงชน (CC), ใส่ไอเทมระหว่างสู้ได้" },
      { en: "Lobby + match servers, create/join rooms by code or Quick Play", th: "แยกเซิร์ฟเวอร์ lobby กับเซิร์ฟเวอร์สำหรับแข่ง สร้าง/เข้าห้องด้วยโค้ด หรือ Quick Play" },
      { en: "111 Luau files (~29K lines), with 57 units, 25 traits and 44 items defined as data", th: "โค้ด Luau 111 ไฟล์ (~29,000 บรรทัด) ตัวละคร 57 ตัว trait 25 แบบ และไอเทม 44 ชิ้นกำหนดเป็นข้อมูล" },
    ],
    story: {
      about: { en: "A multiplayer auto-battler inspired by Teamfight Tactics. Buy units, place them on a hex board, build trait synergies and items, and watch your army fight monsters and other players in real time until one player is left.",
        th: "เกม auto-battler หลายผู้เล่น ได้แรงบันดาลใจจาก Teamfight Tactics ซื้อตัวละคร วางบนกระดานหกเหลี่ยม จัดทีมให้เสริมกันและประกอบไอเทม แล้วดูกองทัพของคุณสู้กับมอนสเตอร์และผู้เล่นคนอื่นแบบทันทีจนเหลือผู้รอดคนสุดท้าย", more: true },
      did: { en: "I designed how the game is built and made it: the fights on the server, the rounds and gold, and the lobby and rooms.",
             th: "ผมออกแบบโครงสร้างของเกมและสร้างขึ้นมา ทั้งการต่อสู้ที่คำนวณบนเซิร์ฟเวอร์ รอบการเล่นและเงิน และ lobby กับระบบห้อง", more: true },
      learned: { en: "Networking details decide whether a fight looks right: a table with gaps lost its keys over the network and dead units started dancing, and a kill on the very last tick vanished along with its loot. I also learned to split huge files before they slow everything down.",
        th: "รายละเอียดของการส่งข้อมูลผ่านเครือข่ายตัดสินว่าการต่อสู้จะดูถูกหรือไม่ ตารางที่มีช่องว่างเสียคีย์ระหว่างส่ง ทำให้ตัวที่ตายแล้วลุกขึ้นเต้น และการฆ่าในจังหวะสุดท้ายหายไปพร้อม loot ผมยังได้เรียนรู้ว่าต้องแยกไฟล์ที่ใหญ่เกินไปก่อนที่มันจะทำให้ทุกอย่างช้าลง", more: true,
        tools: [
          { name: "Roblox Studio", en: "Teleporting players from a lobby into reserved match servers, with the rooms kept in sync across servers.",
            th: "ส่งผู้เล่นจาก lobby เข้าเซิร์ฟเวอร์แข่งที่จองไว้ และทำให้ข้อมูลห้องตรงกันทุกเซิร์ฟเวอร์" },
          { name: "Rojo", en: "Running two Rojo projects side by side: one for the lobby place, one for the match place.",
            th: "ใช้โปรเจกต์ Rojo 2 ตัวคู่กัน ตัวหนึ่งสำหรับ place lobby อีกตัวสำหรับ place แข่ง" },
          { name: "Git", en: "Doing a two-day refactor in about 50 commits, so every step was saved on its own.",
            th: "ทำ refactor 2 วันผ่าน commit ราว 50 ครั้ง ทุกขั้นจึงถูกบันทึกแยกกัน" },
        ] },
      devlog: { en: "Two places with two Rojo projects: a lobby that hosts rooms across servers, and a match place where the rounds run. The server simulates every fight and streams it to each player, whose client draws it.",
        th: "มี 2 place และ 2 โปรเจกต์ Rojo: lobby ที่จัดห้องเล่นข้ามเซิร์ฟเวอร์ และ place สำหรับการแข่งที่รอบการเล่นทำงาน เซิร์ฟเวอร์คำนวณการต่อสู้ทุกครั้งแล้วส่งให้ผู้เล่นแต่ละคน ฝั่งผู้เล่นเป็นคนวาดภาพ", more: true },
    },
    media: [
      { youtube: "61VS6Pz__ZM" },
      { image: "assets/projects/autoblox.webp", thumb: "assets/projects/autoblox/thumbs/clip.jpg" },
    ],
    tech: ["Roblox Studio", "Rojo", "Git"],
    youtube: "61VS6Pz__ZM",
  },
  {
    title: "Scary Forest",
    page: "scary-forest",
    gif: "assets/projects/scary-forest.webp",
    status: { en: "Released", th: "เปิดให้เล่นแล้ว" },
    filter: "released",
    meta: "Roblox, '24",
    short: { en: "A round-based zombie survival game. Team up in the lobby and hold off zombie waves until the last player falls.",
             th: "เกมเอาชีวิตรอดจากซอมบี้แบบเป็นรอบ รวมทีมที่ lobby แล้วต้านซอมบี้จนกว่าผู้เล่นคนสุดท้ายจะตาย" }, // games page card: 1-3 short sentences
    desc: {
      en: "A round-based zombie survival game. Players ready up in a lobby, get sent into the arena together, and hold off waves of zombies until the last one falls.",
      th: "เกมเอาชีวิตรอดจากซอมบี้แบบเป็นรอบ ผู้เล่นกดพร้อมที่ lobby แล้วถูกส่งเข้าสนามพร้อมกัน ต้องสู้กับซอมบี้ที่บุกมาไม่หยุดจนกว่าคนสุดท้ายจะตาย",
    },
    team: { en: "1 person", th: "1 คน" },
    tags: ["Survival", "Zombies", "Round-based", "Multiplayer"],
    story: {
      about: { en: "A round-based zombie survival game, made for my school's Science Day. Players ready up in a lobby, get sent into the arena together, and hold off waves of zombies until the last one falls.",
        th: "เกมเอาชีวิตรอดจากซอมบี้แบบเป็นรอบ ทำขึ้นสำหรับงานวันวิทยาศาสตร์ของโรงเรียน ผู้เล่นกดพร้อมที่ lobby ถูกส่งเข้าสนามพร้อมกัน แล้วต้องต้านซอมบี้ที่บุกมาจนกว่าคนสุดท้ายจะตาย", more: true },
      did: { en: "I made all of it: the game design, the level setup, the lobby, the round flow, the zombie AI and the scoring.",
             th: "ผมทำทั้งหมด ทั้งออกแบบเกม จัดฉาก ระบบ lobby การดำเนินรอบ AI ซอมบี้ และการนับแต้ม" },
      learned: { tools: [
        { name: "Roblox Studio", en: "Server scripts that run a whole round from one value: opening the gates, teleporting the teams and starting the zombie spawner, plus zombies that chase the players.",
          th: "สคริปต์ฝั่งเซิร์ฟเวอร์ที่คุมทั้งรอบด้วยค่าเดียว ทั้งเปิดประตู วาร์ปทีม และเริ่มปล่อยซอมบี้ และซอมบี้ที่ไล่ล่าผู้เล่น" },
      ] },
      devlog: { en: "One server-side flag drives each round: it opens the gates, teleports the teams and starts the spawner, which only runs while someone is still alive in the arena. When the last player dies, the round resets itself and the lobby counts down again.",
        th: "ค่าเดียวฝั่งเซิร์ฟเวอร์คุมทั้งรอบ ทั้งเปิดประตู วาร์ปทีม และเริ่ม spawner ซอมบี้ ซึ่งทำงานเฉพาะตอนที่ยังมีคนรอดในสนาม เมื่อผู้เล่นคนสุดท้ายตาย รอบจะรีเซ็ตเองและ lobby เริ่มนับถอยหลังใหม่" },
    },
    media: [
      { youtube: "XRyY2hqgXyk" },
      { image: "assets/projects/scary-forest.webp", thumb: "assets/projects/scary-forest/thumbs/clip.jpg" },
    ],
    points: [
      { en: "Lobby flow: ready pad, team switch, 10s countdown that cancels if players leave", th: "ระบบ lobby: เหยียบจุดพร้อม เปลี่ยนทีม นับถอยหลัง 10 วิ ถ้าคนออกก็ยกเลิกเอง" },
      { en: "One server-side flag drives the round: opens gates, teleports teams, starts spawns", th: "ใช้ค่าเดียวฝั่งเซิร์ฟเวอร์คุมทั้งรอบ ทั้งเปิดประตู วาร์ปผู้เล่น และเริ่มปล่อยซอมบี้" },
      { en: "Zombie chase AI, plus a spawner that only runs while players are alive in the arena", th: "เขียน AI ซอมบี้ไล่ล่าผู้เล่น และระบบเกิดซอมบี้ที่ทำงานเฉพาะตอนยังมีคนรอดในสนาม" },
      { en: "Kill credit, points and high scores; the round resets when the last player dies", th: "นับคนฆ่า เก็บแต้มและสถิติสูงสุด รอบจะรีเซ็ตเองเมื่อผู้เล่นคนสุดท้ายตาย" },
    ],
    tech: ["Roblox Studio"],
    youtube: "XRyY2hqgXyk",
    link: { url: "https://www.roblox.com/games/18830002485", label: { en: "Play on Roblox", th: "เล่นบน Roblox" } },
  },
  {
    title: "Lumber Chopping System",
    page: "lumber-chopping-system",
    status: { en: "Live-coded", th: "เขียนโค้ดสด" },
    filter: "etc",
    home: false, // games page only, not the home carousel
    meta: "Roblox, '26",
    short: { en: "A Lumber Tycoon-style system for chopping trees and splitting logs, coded live on stream.",
             th: "ระบบตัดต้นไม้และผ่าท่อนซุงแบบ Lumber Tycoon เขียนโค้ดระหว่าง live" }, // games page card: 1-3 short sentences
    desc: {
      en: "A log chopping and splitting system inspired by Lumber Tycoon on Roblox, coded by hand, live on stream.",
      th: "ระบบตัดไม้และผ่าท่อนซุงเป็นสองส่วน ได้แรงบันดาลใจจากเกม Lumber Tycoon บน Roblox เขียนโค้ดด้วยมือระหว่าง live",
    },
    team: { en: "1 person", th: "1 คน" },
    tags: ["System", "Live-coded", "Tycoon"],
    story: {
      about: { en: "A log chopping and splitting system in the style of Lumber Tycoon on Roblox: chop a tree down into logs, then split a log into two pieces right where you cut it.",
        th: "ระบบตัดไม้และผ่าท่อนซุงแบบเกม Lumber Tycoon บน Roblox ตัดต้นไม้ให้เป็นท่อนซุง แล้วผ่าท่อนซุงออกเป็นสองชิ้นตรงจุดที่ฟัน" },
      did: { en: "I wrote all the code by hand, live on stream: chopping trees into logs and splitting a log where it's cut.",
             th: "ผมเขียนโค้ดทั้งหมดด้วยมือระหว่าง live ทั้งการตัดต้นไม้เป็นท่อนซุง และการผ่าท่อนซุงตรงจุดที่ฟัน" },
      learned: { tools: [
        { name: "Roblox Studio", en: "Cutting a log into two parts at the exact spot the axe hit, with a cut mark left where it landed.",
          th: "ตัดท่อนซุงเป็นสองชิ้นตรงจุดที่ขวานฟันพอดี และทิ้งรอยฟันไว้ตรงที่ขวานลง" },
      ] },
      devlog: { en: "Built step by step on stream: first chopping trees into logs, then cutting a log at the exact point it was hit and splitting it into two pieces. Every hit leaves a cut mark where the axe landed.",
        th: "สร้างทีละขั้นระหว่าง live เริ่มจากตัดต้นไม้เป็นท่อนซุง แล้วตัดท่อนซุงตรงจุดที่โดนฟันพอดีและแยกเป็นสองชิ้น ทุกครั้งที่ฟันจะเหลือรอยตรงจุดที่ขวานลง" },
    },
    points: [
      { en: "Chop trees down into logs", th: "ตัดต้นไม้ให้กลายเป็นท่อนซุง" },
      { en: "Split a log into two pieces at the point where it was cut", th: "ผ่าท่อนซุงออกเป็นสองชิ้นตรงจุดที่ฟัน" },
      { en: "Every step coded live: watch the whole build in the playlist", th: "เขียนสดทุกขั้นตอน ดูการสร้างทั้งหมดได้ในเพลย์ลิสต์" },
    ],
    tech: ["Roblox Studio"],
    youtube: "UQ5mK7B7lXY", // highlight edit; full streams are in the playlist link below
    link: { url: "https://www.youtube.com/playlist?list=PLKeO2w5a0nGY", label: { en: "Watch the full playlist", th: "ดูเพลย์ลิสต์ทั้งหมด" } },
  },
  {
    title: "Nazuna Mina Skin",
    page: "nazuna-mina-skin",
    status: { en: "Mod", th: "ม็อด" },
    filter: "etc",
    meta: "Deadlock, '26",
    short: { en: "A Deadlock skin mod. Nazuna from Call of the Night replaces Mina, with new portraits and purple bat effects.",
             th: "ม็อดสกินสำหรับ Deadlock ให้ Nazuna จาก Call of the Night มาแทน Mina พร้อมภาพตัวละครใหม่และเอฟเฟกต์ค้างคาวสีม่วง" }, // games page card: 1-3 short sentences
    desc: {
      en: "A Deadlock skin mod. Nazuna from Call of the Night replaces Mina, using a fan-made model by Aequdsama, with new hero portraits and purple bat effects.",
      th: "ม็อดสกินสำหรับ Deadlock ให้ Nazuna จาก Call of the Night มาแทน Mina ใช้โมเดลที่ Aequdsama ทำ พร้อมภาพตัวละครใหม่และเอฟเฟกต์ค้างคาวสีม่วง",
    },
    team: { en: "1 person", th: "1 คน" },
    tags: ["Mod", "Character skin", "3D", "Anime"],
    story: {
      about: { en: "A skin mod for Deadlock, Valve's hero shooter. Nazuna Nanakusa from Call of the Night replaces Mina. Both are vampires, so Mina's bats, fangs and life-steal fit her. Nazuna uses all of Mina's animations, abilities and voice; only the look changes.",
               th: "ม็อดสกินสำหรับ Deadlock เกมยิงแนวฮีโร่ของ Valve ให้ Nazuna Nanakusa จาก Call of the Night มาแทน Mina ทั้งคู่เป็นแวมไพร์ ค้างคาว เขี้ยว และการดูดเลือดของ Mina จึงเข้ากับเธอพอดี Nazuna ใช้ท่าทาง สกิล และเสียงของ Mina ทั้งหมด เปลี่ยนแค่หน้าตา", more: true }, // more: the credits, story/nazuna-mina-skin/about.<lang>.md
      did: { en: "I fitted a fan-made Nazuna model to Mina's skeleton, rebuilt the hands, toned her colours down to match the game, made the hero portraits and recoloured 73 ability effects.",
             th: "ผมขอโมเดล Nazuna จากคุณ Aequdsama ทำมาใส่ให้เข้ากับโครงกระดูกของ Mina ทำมือใหม่ ลดโทนสีให้เข้ากับเกม ทำภาพตัวละคร และเปลี่ยนสีเอฟเฟกต์สกิล 73 ชิ้น", more: true },
      learned: { en: "You can't give a skin new bones. The game only moves Mina's skeleton, so the new body has to fit the old one, even if that means borrowing Mina's hands. I also learned to match colours by measuring pixels under the same light instead of guessing.",
                 th: "สกินเพิ่มกระดูกใหม่ไม่ได้ เกมขยับแค่โครงกระดูกของ Mina ร่างใหม่จึงต้องเข้ากับโครงเดิม ถึงขั้นต้องยืมมือของ Mina มาใช้ และได้เรียนรู้ว่าการปรับสีให้เข้ากันต้องวัดค่าพิกเซลภายใต้แสงเดียวกัน ไม่ใช่กะด้วยตา",
        tools: [
          { name: "Blender", en: "Copying one model's bone weights onto another, keeping every vertex to 4 bones, and rendering two models under the same light to compare their colours.",
            th: "คัดลอก bone weights จากโมเดลหนึ่งไปอีกโมเดล ให้ทุกจุดยึดกับกระดูกไม่เกิน 4 ชิ้น และเรนเดอร์สองโมเดลใต้แสงเดียวกันเพื่อเทียบสี" },
          { name: "Blender Source 2 Tools", en: "Exporting the model from Blender as DMX, the file the Source 2 tools read.",
            th: "export โมเดลจาก Blender เป็นไฟล์ DMX ที่เครื่องมือของ Source 2 อ่านได้" },
          { name: "Reduced CSDK 12", en: "Compiling the materials and the model for Source 2.",
            th: "compile วัสดุและโมเดลสำหรับ Source 2" },
          { name: "CS2 Workshop Tools", en: "The final compile, which links Mina's animations to the new model.",
            th: "compile รอบสุดท้าย ซึ่งเชื่อมท่าทางของ Mina เข้ากับโมเดลใหม่" },
          { name: "Source 2 Viewer", en: "Packing the finished files into a VPK, the package the game loads.",
            th: "รวมไฟล์ที่เสร็จแล้วเป็นไฟล์ VPK ซึ่งเป็นแพ็กเกจที่เกมโหลด" },
          { name: "Deadlock Mod Manager", en: "Loading each build into Deadlock to test it in the game.",
            th: "โหลดม็อดแต่ละเวอร์ชันเข้า Deadlock เพื่อทดสอบในเกม" },
        ] },
      devlog: { en: "Made in one day, November 20, 2026, in about 9 hours: rigged by 1:20 pm, in the game before 3 pm, nearly three hours on the hands, then colours, hero images and purple bats in the evening.",
                th: "ทำเสร็จในวันเดียว 20 พฤศจิกายน 2569 ใช้เวลาราว 9 ชั่วโมง rig เสร็จตอน 13:20 น. เข้าเกมได้ก่อนบ่ายสาม แก้มืออีกเกือบ 3 ชั่วโมง แล้วตอนเย็นปรับสี ทำภาพตัวละคร และเปลี่ยนค้างคาวเป็นสีม่วง", more: true },
    },
    tech: ["Blender", "Blender Source 2 Tools", "Reduced CSDK 12", "CS2 Workshop Tools", "Source 2 Viewer", "Deadlock Mod Manager"],
    image: "assets/projects/nazuna-mina-skin/cover.jpg",
    gif: "assets/projects/nazuna-mina-skin/clip.webp", // in-game: the ult with the purple bats
    media: [
      { image: "assets/projects/nazuna-mina-skin/clip.webp", thumb: "assets/projects/nazuna-mina-skin/thumbs/clip.jpg" },
      { image: "assets/projects/nazuna-mina-skin/hero-select.webp", thumb: "assets/projects/nazuna-mina-skin/thumbs/hero-select.jpg" },
      { image: "assets/projects/nazuna-mina-skin/hideout.webp", thumb: "assets/projects/nazuna-mina-skin/thumbs/hideout.jpg" },
      { image: "assets/projects/nazuna-mina-skin/ingame-ult.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/ingame-ult.jpg" },
      { image: "assets/projects/nazuna-mina-skin/ingame-fight.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/ingame-fight.jpg" },
      { image: "assets/projects/nazuna-mina-skin/cover.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/cover.jpg" },
      { image: "assets/projects/nazuna-mina-skin/compare.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/compare.jpg" },
      { image: "assets/projects/nazuna-mina-skin/portraits.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/portraits.jpg" },
      { image: "assets/projects/nazuna-mina-skin/bats.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/bats.jpg" },
      { image: "assets/projects/nazuna-mina-skin/face.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/face.jpg" },
      { image: "assets/projects/nazuna-mina-skin/hands.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/hands.jpg" },
      { image: "assets/projects/nazuna-mina-skin/background.jpg", thumb: "assets/projects/nazuna-mina-skin/thumbs/background.jpg" },
    ],
  },
  // ----- Prototypes: unfinished projects (games page only, no picture yet = plain cover) -----
  {
    title: "Red Run",
    page: "red-run",
    status: { en: "Prototype", th: "ต้นแบบ" },
    filter: "prototype",
    home: false,
    meta: "Godot, '26",
    team: { en: "1 person", th: "1 คน" },
    tags: ["Roguelite", "Puzzle", "Arcade", "Painting"],
    story: {
      about: { en: "A painting roguelite: place a brush, aim, and launch it so it ricochets around the canvas painting everything red. Better coverage pays more coins for upgrades between canvases, and every third canvas is an encounter with its own twist.",
        th: "เกมโร้กไลต์ระบายสี วางพู่กัน เล็ง แล้วยิงให้มันเด้งไปทั่วผ้าใบ ทาทุกอย่างให้เป็นสีแดง ยิ่งทาได้มากยิ่งได้เหรียญมากไว้ซื้ออัปเกรดระหว่างผ้าใบ และทุกผืนที่สามจะเป็นด่านพิเศษที่มีกติกาแปลกใหม่", more: true },
      did: { en: "I'm designing and building it: the concept, a playable prototype, the design review and the systems design.",
             th: "ผมกำลังออกแบบและสร้างเกมนี้ ทั้งแนวคิด ต้นแบบที่เล่นได้ การตรวจทานการออกแบบ และการออกแบบระบบ" },
      learned: { en: "Prototype before designing the rest. The first draft was drag-to-paint with an ink budget and an all-or-nothing 100% goal; the prototype replaced both with aim-and-bounce and coverage tiers.",
        th: "ทำต้นแบบก่อนออกแบบส่วนที่เหลือ ร่างแรกเป็นการลากเมาส์ทาสีโดยมีหมึกจำกัดและต้องทาให้ครบ 100% เท่านั้น ต้นแบบเปลี่ยนทั้งสองอย่างเป็นการเล็งยิงให้เด้ง และให้รางวัลตามระดับพื้นที่ที่ทาได้",
        tools: [
          { name: "Godot 4.7", en: "Making a brush ricochet around the canvas and paint where it hits, in a playable prototype.",
            th: "ทำให้พู่กันเด้งไปรอบผ้าใบและทาสีตรงที่โดน ในต้นแบบที่เล่นได้" },
        ] },
      devlog: { en: "Started November 2, 2026 in Godot 4.7: the project set up, the game concept written, a bounce-paint prototype built and tested, the concept approved, and an index of 19 systems drafted. It's now in systems design.",
        th: "เริ่มวันที่ 2 พฤศจิกายน 2569 ใน Godot 4.7: ตั้งโปรเจกต์ เขียนแนวคิดเกม สร้างและทดสอบต้นแบบระบบพู่กันเด้ง ผ่านการอนุมัติแนวคิด และร่างรายการระบบ 19 ระบบ ตอนนี้อยู่ในขั้นออกแบบระบบ" },
    },
    short: { en: "A painting roguelite. Aim and launch a bouncing brush to paint each canvas red, then spend coins on upgrades.",
             th: "เกมโร้กไลต์ระบายสี เล็งแล้วยิงพู่กันที่เด้งไปมาให้ผ้าใบกลายเป็นสีแดง แล้วใช้เหรียญซื้ออัปเกรด" }, // games page card: 1-3 short sentences
    desc: {
      en: "A painting roguelite: place a brush, aim and launch it, and it ricochets around the canvas painting everything it touches. More coverage pays more coins for upgrades between canvases, and every third canvas is a special encounter with its own rule.",
      th: "เกมโร้กไลต์ระบายสี วางพู่กัน เล็ง แล้วยิงให้มันเด้งไปทั่วผ้าใบ ทาสีทุกอย่างที่โดน ยิ่งทาได้มากยิ่งได้เหรียญมากไว้ซื้ออัปเกรดระหว่างผ้าใบแต่ละผืน และทุกผืนที่สามจะเป็นด่านพิเศษที่มีกฎของตัวเอง",
    },
    points: [
      { en: "Game concept plus a playable bounce-paint prototype in Godot 4.7; the prototype test passed with a verdict to proceed", th: "มีแนวคิดเกมและต้นแบบระบบพู่กันเด้งที่เล่นได้ใน Godot 4.7 ผลทดสอบต้นแบบผ่าน ให้ไปต่อได้" },
      { en: "Pays out by coverage tier instead of pass/fail, with a bonus for every unused shot on a Perfect", th: "ให้รางวัลตามระดับพื้นที่ที่ทาได้แทนการผ่าน/ไม่ผ่าน และมีโบนัสทุกนัดที่เหลือเมื่อได้ Perfect" },
      { en: "Planned runs of 8 galleries (24 canvases), about 20–25 minutes each", th: "วางแผนให้หนึ่งรอบมี 8 แกลเลอรี (24 ผืน) ใช้เวลาประมาณ 20–25 นาที" },
    ],
    tech: ["Godot 4.7", "Git"],
  },
  {
    title: "Stawberry",
    page: "stawberry",
    status: { en: "Prototype", th: "ต้นแบบ" },
    filter: "prototype",
    home: false,
    meta: "Roblox, '26",
    team: { en: "2 people", th: "2 คน" },
    tags: ["Tycoon", "Farming", "Simulator", "Multiplayer"],
    story: {
      about: { en: "A strawberry farming tycoon on Roblox. Buy seeds off a conveyor belt, plant and harvest them, refine the fruit at factories you place yourself, and hire NPC workers to run the farm for you.",
        th: "เกมฟาร์มสตรอว์เบอร์รีแนวไทคูนบน Roblox ซื้อเมล็ดจากสายพาน ปลูกแล้วเก็บเกี่ยว นำผลไปแปรรูปที่โรงงานที่วางเอง และจ้างคนงาน NPC มาดูแลฟาร์มแทน", more: true },
      did: { en: "I made the game's code: the farm setup, the factories, the workers and the upgrade shop.",
             th: "ผมทำโค้ดของเกม ทั้งการตั้งค่าฟาร์ม โรงงาน คนงาน และร้านอัปเกรด" },
      learned: { en: "Keep the client and the server on the same rules: the planting preview runs the same placement code the server checks, so it can never promise a spot the server will refuse. And award first, destroy second, so a full backpack never eats a player's fruit.",
        th: "ให้ฝั่งผู้เล่นกับเซิร์ฟเวอร์ใช้กฎเดียวกัน ตัวแสดงตำแหน่งปลูกใช้โค้ดวางตำแหน่งชุดเดียวกับที่เซิร์ฟเวอร์ตรวจ จึงไม่มีทางบอกว่าปลูกได้ในจุดที่เซิร์ฟเวอร์ปฏิเสธ และต้องให้ของก่อนค่อยลบของ กระเป๋าที่เต็มจะได้ไม่กินผลไม้ของผู้เล่น", more: true,
        tools: [
          { name: "Roblox Studio", en: "Building NPC workers as R6 rigs, part by part, with a walk that follows the distance they travel, so their legs stop when they stop.",
            th: "สร้างคนงาน NPC เป็นตัว R6 ทีละชิ้น และให้ท่าเดินขยับตามระยะที่เดินจริง ขาจึงหยุดตอนที่ตัวหยุด" },
          { name: "Rojo", en: "Rojo syncs only the scripts, so the map has to live in a Studio place file kept in the repo.",
            th: "Rojo ซิงก์แค่สคริปต์ แผนที่จึงต้องเก็บเป็นไฟล์ place ของ Studio ไว้ใน repo ด้วย" },
          { name: "Git", en: "A pre-commit hook that adds the map file to every commit and warns when it looks older than the code.",
            th: "pre-commit hook ที่ใส่ไฟล์แผนที่เข้าไปในทุก commit และเตือนเมื่อไฟล์แผนที่ดูเก่ากว่าโค้ด" },
        ] },
      devlog: { en: "18 commits from August 5 to 14, 2026: the seed-to-sale loop on day one, then typed seeds on a belt, pies and a five-tier refining ladder, hireable NPC workers, levelled factories from a generator, and finally belt levels with a shop to buy them.",
        th: "18 commit ระหว่างวันที่ 5 ถึง 14 สิงหาคม 2569 วันแรกได้วงจรตั้งแต่เมล็ดจนขาย จากนั้นเมล็ดหลายชนิดบนสายพาน พายและสายการแปรรูป 5 ขั้น คนงาน NPC ที่จ้างได้ โรงงานเลเวลจากเครื่องสุ่ม และสุดท้ายเลเวลสายพานพร้อมร้านให้ซื้อ", more: true },
    },
    short: { en: "A Roblox strawberry farming tycoon. Buy seeds off a belt, plant and harvest, refine fruit into pies, and hire workers.",
             th: "เกมฟาร์มสตรอว์เบอร์รีแนวไทคูนบน Roblox ซื้อเมล็ดจากสายพาน ปลูกและเก็บเกี่ยว แปรรูปผลเป็นพาย และจ้างคนงาน" }, // games page card: 1-3 short sentences
    desc: {
      en: "A strawberry farming tycoon on Roblox. Buy seeds off a conveyor belt, plant and harvest them, then refine the fruit into pies at factories you place yourself, chained up a five-tier ladder. NPC workers can farm, refine and sell for you.",
      th: "เกมฟาร์มสตรอว์เบอร์รีแนวไทคูนบน Roblox ซื้อเมล็ดจากสายพาน ปลูกแล้วเก็บเกี่ยว จากนั้นนำผลไปแปรรูปเป็นพายที่โรงงานที่วางเอง ต่อเป็นสายการผลิต 5 ขั้น และจ้างคนงาน NPC ให้ปลูก แปรรูป และขายแทนได้",
    },
    points: [
      { en: "18 seed types come one at a time down a single-file belt, with belt levels to buy in a shop", th: "เมล็ด 18 ชนิดเลื่อนมาทีละเม็ดบนสายพาน และซื้อเลเวลสายพานเพิ่มได้ในร้าน" },
      { en: "Planting shows a disc under the cursor: green when the spot works, red with the reason when it doesn't", th: "ตอนปลูกมีวงกลมใต้เมาส์ สีเขียวคือปลูกได้ สีแดงจะบอกเหตุผลว่าทำไมปลูกไม่ได้" },
      { en: "Factories chain into a five-tier refining ladder; levelled factories drop from a per-player generator", th: "ต่อโรงงานเป็นสายการแปรรูป 5 ขั้น และสุ่มได้โรงงานเลเวลสูงจากเครื่องสุ่มของผู้เล่นแต่ละคน" },
      { en: "NPC workers, hired from a rotating pool, farm, refine and sell on their own", th: "คนงาน NPC ที่จ้างจากรายชื่อหมุนเวียน ช่วยปลูก แปรรูป และขายเองได้" },
    ],
    tech: ["Roblox Studio", "Rojo", "Git"],
    repo: "https://github.com/phunnnnnn/Stawberry",
    image: "assets/projects/stawberry/cover.jpg",
    gif: "assets/projects/stawberry/clip.webp",
    media: [
      { image: "assets/projects/stawberry/cover.jpg" },
      { image: "assets/projects/stawberry/shot-1.jpg" },
      { image: "assets/projects/stawberry/shot-3.jpg" },
      { image: "assets/projects/stawberry/shot-4.jpg" },
      { image: "assets/projects/stawberry/shot-5.jpg" },
      { image: "assets/projects/stawberry/shot-6.jpg" },
    ],
  },
  {
    title: "Math Quiz",
    page: "math-quiz",
    status: { en: "Prototype", th: "ต้นแบบ" },
    filter: "prototype",
    home: false,
    meta: "Godot, '25",
    team: { en: "1 person", th: "1 คน" },
    tags: ["Education", "Math", "Quiz"],
    story: {
      about: { en: "An addition quiz game: read the sum, type the answer on the on-screen number pad or the keyboard, and see right away if it's right. Four difficulties take you from 1 + 1 up to sums near 100.",
        th: "เกมทำโจทย์บวกเลข อ่านโจทย์ พิมพ์คำตอบด้วยแป้นตัวเลขบนจอหรือคีย์บอร์ด แล้วรู้ทันทีว่าถูกหรือผิด ความยาก 4 ระดับพาตั้งแต่ 1 + 1 ไปจนถึงผลบวกเกือบ 100", more: true },
      did: { en: "I wrote it on my own in Godot 4.5: the menu with game modes and difficulties, the question generator, and keyboard and number pad input.",
        th: "ผมเขียนคนเดียวใน Godot 4.5 ทั้งเมนูเลือกโหมดและความยาก ตัวสร้างโจทย์ และการรับคำตอบจากคีย์บอร์ดและแป้นตัวเลข" },
      learned: { tools: [
        { name: "Godot 4.5", en: "Exporting a web build that plays right on this site, and taking answers from both the keyboard and an on-screen number pad.",
          th: "export เวอร์ชันเว็บที่เล่นบนเว็บนี้ได้เลย และรับคำตอบได้ทั้งจากคีย์บอร์ดและแป้นตัวเลขบนจอ" },
        { name: "Git", en: "Rewriting the project in January 2026 in the same repo, so the December version is still in its history.",
          th: "เขียนโปรเจกต์ใหม่ในเดือนมกราคม 2569 ใน repo เดิม เวอร์ชันเดือนธันวาคมจึงยังอยู่ในประวัติ" },
      ] },
      devlog: { en: "Two scenes (menu and game) and a global script that carries the chosen mode, question count and difficulty between them. Started in December 2025, then rewritten and restructured in January 2026 into v0.1.",
        th: "มี 2 ฉาก (เมนูและเกม) และสคริปต์กลางที่ส่งโหมด จำนวนข้อ และความยากที่เลือกไว้ข้ามฉาก เริ่มทำเดือนธันวาคม 2568 แล้วเขียนใหม่และจัดโครงสร้างใหม่ในเดือนมกราคม 2569 จนเป็น v0.1", more: true },
    },
    short: { en: "An addition quiz you can play right in the browser. Pick a difficulty from Easy to Nightmare, or go endless.",
             th: "เกมทำโจทย์บวกเลขที่เล่นบนเบราว์เซอร์ได้เลย เลือกความยากตั้งแต่ Easy ถึง Nightmare หรือเล่นแบบไม่จำกัด" }, // games page card: 1-3 short sentences
    desc: {
      en: "An addition quiz game. Type the answer on an on-screen number pad or the keyboard and see right away if it's right. Difficulties run from Easy to Nightmare with bigger numbers, in a 10-question or an endless mode.",
      th: "เกมทำโจทย์บวกเลข พิมพ์คำตอบด้วยแป้นตัวเลขบนจอหรือคีย์บอร์ด แล้วรู้ทันทีว่าถูกหรือผิด ความยากมีตั้งแต่ Easy ถึง Nightmare ที่ตัวเลขใหญ่ขึ้น เล่นแบบ 10 ข้อหรือแบบไม่จำกัดก็ได้",
    },
    points: [
      { en: "4 difficulties (Easy, Normal, Hard, Nightmare), each with its own number rules, up to sums of 100", th: "ความยาก 4 ระดับ (Easy, Normal, Hard, Nightmare) แต่ละระดับมีกติกาตัวเลขของตัวเอง ผลบวกสูงสุดถึง 100" },
      { en: "A 10-question mode, or Endless", th: "โหมด 10 ข้อ หรือโหมด Endless ไม่จำกัด" },
      { en: "Answer with the on-screen number pad or the keyboard", th: "ตอบได้ทั้งแป้นตัวเลขบนจอและคีย์บอร์ด" },
    ],
    tech: ["Godot 4.5", "Git"],
    repo: "https://github.com/phunnnnnn/is-project",
    image: "assets/projects/math-quiz/cover.jpg",
    gif: "assets/projects/math-quiz/clip.webp",
    media: [
      { play: "play/math-quiz/", cover: "assets/projects/math-quiz/cover.jpg" }, // playable web build, starts when pressed
      { image: "assets/projects/math-quiz/shot-1.jpg" },
      { image: "assets/projects/math-quiz/shot-2.jpg" },
      { image: "assets/projects/math-quiz/shot-3.jpg" },
      { image: "assets/projects/math-quiz/shot-4.jpg" },
      { image: "assets/projects/math-quiz/shot-5.jpg" },
    ],
  },
  {
    title: "Ballon",
    page: "ballon",
    status: { en: "Prototype", th: "ต้นแบบ" },
    filter: "prototype",
    home: false,
    meta: "Godot, '25",
    tags: ["Clicker", "Arcade", "Upgrades"],
    story: {
      about: { en: "A balloon-popping clicker. Click balloons for gold, build your combo to multiply every pop, and hunt elite balloons that pay more.",
        th: "เกมคลิกเกอร์เจาะลูกโป่ง คลิกลูกโป่งเพื่อเก็บทอง ต่อคอมโบเพื่อคูณเงินทุกครั้งที่ลูกโป่งแตก และตามล่าลูกโป่งพิเศษที่ให้เงินมากกว่า", more: true },
      did: { en: "I wrote all the code in Godot 4.5: balloon spawning, the combo, the reward formula, the money display and the upgrade system.",
        th: "ผมเขียนโค้ดทั้งหมดใน Godot 4.5 ทั้งการเกิดลูกโป่ง คอมโบ สูตรคำนวณรางวัล การแสดงเงิน และระบบอัปเกรด" },
      learned: { tools: [
        { name: "Godot 4.5", en: "Spawning balloons at random spots in the play area, each rolling its type from the elite balloon odds.",
          th: "สุ่มจุดเกิดลูกโป่งในพื้นที่เล่น และสุ่มชนิดของแต่ละลูกตามโอกาสเกิดลูกโป่งพิเศษ" },
        { name: "Git", en: "Naming each commit after its version, from v0.0.2 up to v0.1.1.",
          th: "ตั้งชื่อ commit ตามเวอร์ชัน ตั้งแต่ v0.0.2 จนถึง v0.1.1" },
      ] },
      devlog: { en: "Two autoloads hold the game's state: one for values like money, combo and upgrade levels, one for the data tables every upgrade levels up from, so adding an upgrade is a data change. Five commits in November 2025, up to v0.1.1.",
        th: "มี autoload 2 ตัวเก็บสถานะของเกม ตัวหนึ่งเก็บค่าอย่างเงิน คอมโบ และเลเวลอัปเกรด อีกตัวเก็บตารางข้อมูลที่อัปเกรดทุกตัวใช้ การเพิ่มอัปเกรดจึงเป็นแค่การเพิ่มข้อมูล 5 commit ในเดือนพฤศจิกายน 2568 จนถึง v0.1.1", more: true },
    },
    short: { en: "A clicker where you pop balloons for gold. Build combos, then spend the gold on upgrades that make balloons pay more.",
             th: "เกมคลิกเกอร์เจาะลูกโป่งเพื่อเก็บทอง ต่อคอมโบให้ยาว แล้วใช้ทองซื้ออัปเกรดให้ลูกโป่งให้เงินมากขึ้น" }, // games page card: 1-3 short sentences
    desc: {
      en: "A balloon-popping clicker. Every pop pays gold, multiplied by your combo and by rarer elite balloons. Gold buys upgrades that raise the combo limit and make balloons pay more.",
      th: "เกมคลิกเกอร์เจาะลูกโป่ง ทุกครั้งที่ลูกโป่งแตกจะได้ทอง คูณด้วยคอมโบและลูกโป่งพิเศษที่หายากกว่า ใช้ทองซื้ออัปเกรดเพื่อเพิ่มเพดานคอมโบและให้ลูกโป่งให้เงินมากขึ้น",
    },
    points: [
      { en: "Each pop pays upgrade rate × combo × balloon type, with a combo limit you can raise", th: "ทุกครั้งที่ลูกโป่งแตกจะได้เงินเท่ากับ อัตราอัปเกรด × คอมโบ × ชนิดลูกโป่ง มีเพดานคอมโบที่อัปเกรดให้สูงขึ้นได้" },
      { en: "8 upgrade types, like Inflation Rate, Combo Pressure, Elite Balloons and Chain Reaction, levelled from one data table", th: "อัปเกรด 8 แบบ เช่น Inflation Rate, Combo Pressure, Elite Balloons และ Chain Reaction เพิ่มเลเวลจากตารางข้อมูลเดียว" },
      { en: "Stopped at v0.1.1 in November 2025", th: "หยุดพัฒนาที่เวอร์ชัน 0.1.1 เมื่อ พ.ย. 2568" },
    ],
    tech: ["Godot 4.5", "Git"],
    repo: "https://github.com/phunnnnnn/ballon-game-project",
    image: "assets/projects/ballon/cover.jpg",
    gif: "assets/projects/ballon/clip.webp",
    media: [
      { image: "assets/projects/ballon/cover.jpg" },
      { image: "assets/projects/ballon/shot-1.jpg" },
      { image: "assets/projects/ballon/shot-2.jpg" },
      { image: "assets/projects/ballon/shot-3.jpg" },
      { image: "assets/projects/ballon/shot-4.jpg" },
    ],
  },
  {
    title: "Harvest the Dept",
    page: "harvest-the-dept",
    status: { en: "Prototype", th: "ต้นแบบ" },
    filter: "prototype",
    home: false,
    meta: "Godot, '25",
    tags: ["Farming", "Simulation", "Drag and drop"],
    story: {
      about: { en: "A farming game made for my IS subject. Drag a seed bag onto a pot to plant it, press Next Day, and watch it grow stage by stage into a full sunflower.",
        th: "เกมปลูกพืชที่ทำในวิชา IS ลากถุงเมล็ดไปวางบนกระถางเพื่อปลูก กด Next Day แล้วดูมันโตทีละขั้นจนเป็นดอกทานตะวันเต็มดอก", more: true },
      did: { en: "I wrote the code in Godot 4.4: drag and drop with a selection box, the pots and their growth stages, the day system and the item data.",
        th: "ผมเขียนโค้ดใน Godot 4.4 ทั้งการลากวางพร้อมกรอบเลือก กระถางและขั้นการเติบโต ระบบวัน และข้อมูลไอเทม" },
      learned: { tools: [
        { name: "Godot 4.4", en: "Drag and drop that checks which pot the seed bag overlaps, a Next Day event every pot listens to, and a key that shows the hit areas for debugging.",
          th: "ลากวางที่เช็กว่าถุงเมล็ดทับกระถางใบไหน เหตุการณ์ Next Day ที่ทุกกระถางรอฟัง และปุ่มเปิดดูพื้นที่ชนไว้ดีบัก" },
        { name: "Git", en: "Starting over in a new repo for a cleaner structure, while NSC, the first version, keeps its own repo.",
          th: "เริ่มใหม่ใน repo ใหม่เพื่อโครงสร้างที่เป็นระเบียบกว่า ส่วน NSC เวอร์ชันแรกยังมี repo ของตัวเอง" },
      ] },
      devlog: { en: "It started as NSC (March–June 2025): drag-and-drop pots, watering and a garden grid. In July 2025 I started over as Harvest the Dept with a cleaner structure: global data tables for pots, seeds and plants, and a Next Day event every pot listens to.",
        th: "เริ่มจาก NSC (มีนาคม–มิถุนายน 2568): ลากวางกระถาง รดน้ำ และตารางแปลงปลูก เดือนกรกฎาคม 2568 ผมเริ่มใหม่เป็น Harvest the Dept ด้วยโครงสร้างที่เป็นระเบียบกว่า: ตารางข้อมูลกลางของกระถาง เมล็ด และพืช และเหตุการณ์วันใหม่ที่ทุกกระถางรอฟัง", more: true },
    },
    short: { en: "A farming game made for my IS subject. Drag seeds into pots, press Next Day, and watch the sunflowers grow.",
             th: "เกมปลูกพืชที่ทำในวิชา IS ลากเมล็ดใส่กระถาง กด Next Day แล้วดูดอกทานตะวันค่อยๆ โต" }, // games page card: 1-3 short sentences
    desc: {
      en: "A farming game started for my IS subject. Drag a seed bag onto a pot to plant it, then end the day and the plant grows a stage at a time into a full sunflower. It grew out of NSC, an earlier garden prototype with pots, watering and a garden grid.",
      th: "เกมปลูกพืชที่เริ่มทำในวิชา IS ลากถุงเมล็ดไปวางบนกระถางเพื่อปลูก แล้วกดจบวัน พืชจะโตขึ้นทีละขั้นจนเป็นดอกทานตะวันเต็มดอก พัฒนาต่อมาจาก NSC ต้นแบบสวนก่อนหน้านี้ที่มีกระถาง การรดน้ำ และตารางแปลงปลูก",
    },
    points: [
      { en: "Drag and drop seed bags onto pots, with a drag-select box and a debug view on the P key", th: "ลากถุงเมล็ดไปวางบนกระถาง มีกรอบลากเลือก และกด P เพื่อเปิดโหมดดีบัก" },
      { en: "A day counter and a Next Day event that grows every planted pot through its stages", th: "ตัวนับวันและปุ่ม Next Day ที่ทำให้ทุกกระถางที่ปลูกไว้โตขึ้นตามขั้น" },
      { en: "Pots, seeds and plants live in one global data table, so a new plant is just a new entry", th: "ข้อมูลกระถาง เมล็ด และพืช อยู่ในตารางกลางเดียว เพิ่มพืชใหม่ได้แค่เพิ่มข้อมูล" },
      { en: "Earlier version, NSC (Mar–Jun 2025): drag-and-drop pots, watering and a garden grid", th: "เวอร์ชันก่อนหน้า NSC (มี.ค.–มิ.ย. 2568): ลากวางกระถาง รดน้ำ และตารางแปลงปลูก" },
    ],
    tech: ["Godot 4.4", "Git"],
    repo: ["https://github.com/phunnnnnn/Harvest-the-dept-project-IS", "https://github.com/phunnnnnn/NSC"],
    image: "assets/projects/harvest-the-dept/cover.jpg",
    gif: "assets/projects/harvest-the-dept/clip.webp",
    media: [
      { image: "assets/projects/harvest-the-dept/cover.jpg" },
      { image: "assets/projects/harvest-the-dept/shot-1.jpg" },
      { image: "assets/projects/harvest-the-dept/shot-2.jpg" },
      { image: "assets/projects/harvest-the-dept/shot-3.jpg" },
      { image: "assets/projects/harvest-the-dept/shot-4.jpg" },
      { image: "assets/projects/harvest-the-dept/shot-5.jpg" },
    ],
  },
  {
    title: "GameClick",
    page: "gameclick",
    status: { en: "Prototype", th: "ต้นแบบ" },
    filter: "prototype",
    home: false,
    meta: "Godot, '25",
    tags: ["Clicker", "Arcade", "Upgrades"],
    story: {
      about: { en: "A clicker against a 5-minute clock. Click to build up your count while a bomb keeps taking clicks away, getting stronger every 5 seconds, and grab upgrade cards from a shop you can reroll.",
        th: "เกมคลิกเกอร์แข่งกับเวลา 5 นาที คลิกเพิ่มยอดคลิกของคุณ ระหว่างที่ระเบิดคอยลดยอดคลิกลงและแรงขึ้นทุก 5 วินาที แล้วรับการ์ดอัปเกรดจากร้านที่สุ่มใหม่ได้", more: true },
      did: { en: "I wrote it on my own in Godot 4.4, in three days: the start menu, the clicking and live stats, the bomb, and the upgrade shop.",
        th: "ผมเขียนคนเดียวใน Godot 4.4 ภายใน 3 วัน ทั้งเมนูเริ่ม ระบบคลิกและสถิติสด ระเบิด และร้านอัปเกรด" },
      learned: { tools: [
        { name: "Godot 4.4", en: "Timers: a clock that ticks every 0.1 seconds, a bomb that hits every second, and pausing them all while the shop is open.",
          th: "Timer: นาฬิกาที่เดินทุก 0.1 วินาที ระเบิดที่ลดคลิกทุกวินาที และหยุด timer ทั้งหมดไว้ตอนเปิดร้าน" },
        { name: "Git", en: "One commit per day of work: the base game, then the shop and start menu, then the upgrades.",
          th: "commit วันละครั้งตามงานที่ทำ วันแรกเกมพื้นฐาน วันที่สองร้านและเมนูเริ่ม วันที่สามอัปเกรด" },
      ] },
      devlog: { en: "Three scenes (start menu, main game, upgrade card) and a global game state the upgrade cards change. Day one was the base game, day two the shop and start menu, day three the upgrades.",
        th: "มี 3 ฉาก (เมนูเริ่ม เกมหลัก การ์ดอัปเกรด) และสถานะเกมกลางที่การ์ดอัปเกรดเข้าไปเปลี่ยน วันแรกทำเกมพื้นฐาน วันที่สองทำร้านและเมนูเริ่ม วันที่สามทำอัปเกรด", more: true },
    },
    short: { en: "A 5-minute clicker. Click faster than a growing bomb takes your clicks away, and grab upgrades from a shop you can reroll.",
             th: "เกมคลิกเกอร์ 5 นาที คลิกให้เร็วกว่าระเบิดที่คอยลดยอดคลิกและแรงขึ้นเรื่อยๆ แล้วรับอัปเกรดจากร้านที่สุ่มใหม่ได้" }, // games page card: 1-3 short sentences
    desc: {
      en: "A clicker played against a 5-minute clock. Every click adds to your count, while a bomb takes clicks away every second and gets stronger over time. Grab upgrade cards, like more power per click, from a shop you can reroll.",
      th: "เกมคลิกเกอร์แข่งกับเวลา 5 นาที ทุกคลิกเพิ่มยอดคลิกของคุณ ระหว่างนั้นระเบิดจะลดยอดคลิกทุกวินาทีและแรงขึ้นเรื่อยๆ รับการ์ดอัปเกรด เช่น เพิ่มพลังต่อคลิก จากร้านที่กดสุ่มใหม่ได้",
    },
    points: [
      { en: "Start menu, main game and upgrade shop as separate scenes", th: "แยกฉากเมนูเริ่ม เกมหลัก และร้านอัปเกรด" },
      { en: "Live stats: clicks, clicks per second, mouse power and bomb power", th: "แสดงสถิติสด: จำนวนคลิก คลิกต่อวินาที พลังเมาส์ และพลังระเบิด" },
      { en: "Made in 3 days (June 14–16, 2025)", th: "ทำเสร็จใน 3 วัน (14–16 มิ.ย. 2568)" },
    ],
    tech: ["Godot 4.4", "Git"],
    repo: "https://github.com/phunnnnnn/GameClick",
    image: "assets/projects/gameclick/cover.jpg",
    gif: "assets/projects/gameclick/clip.webp",
    media: [
      { image: "assets/projects/gameclick/cover.jpg" },
      { image: "assets/projects/gameclick/shot-1.jpg" },
      { image: "assets/projects/gameclick/shot-2.jpg" },
      { image: "assets/projects/gameclick/shot-3.jpg" },
      { image: "assets/projects/gameclick/shot-4.jpg" },
    ],
  },
];

// ===== Certificates data =====
// Shown in this order. Images live in assets/certs/{thumb,full}/<file>.jpg;
// `tag`/`title`/`meta` are bilingual, `badge` (optional) shows a medal ribbon.
const certData = [
  {
    file: "posn-camp2",
    tag: { en: "Olympiad", th: "โอลิมปิกวิชาการ" },
    title: { en: "POSN Computer Science, Camp 2", th: "สอวน. คอมพิวเตอร์ ค่าย 2" },
    meta: { en: "Faculty of Science, CMU · Mar–Apr 2026", th: "คณะวิทยาศาสตร์ ม.เชียงใหม่ · มี.ค.–เม.ย. 2569" },
  },
  {
    file: "posn-camp1",
    tag: { en: "Olympiad", th: "โอลิมปิกวิชาการ" },
    title: { en: "POSN Computer Science, Camp 1", th: "สอวน. คอมพิวเตอร์ ค่าย 1" },
    meta: { en: "Yupparaj Wittayalai Center · Oct 2024", th: "ศูนย์ ร.ร.ยุพราชวิทยาลัย · ต.ค. 2567" },
  },
  {
    file: "camt-gamedev-2026",
    tag: { en: "Game Dev", th: "พัฒนาเกม" },
    title: { en: "Game Development with Unreal Engine", th: "การพัฒนาเกมด้วย Unreal Engine" },
    meta: { en: "CAMT Summer Course 2026, CMU · May 2026", th: "CAMT Summer Course 2026, ม.เชียงใหม่ · พ.ค. 2569" },
  },
  {
    file: "gold-programming-2026",
    badge: { kind: "gold", en: "🥇 Gold", th: "🥇 ทอง" },
    tag: { en: "Gold Medal", th: "เหรียญทอง" },
    title: { en: "Computer Programming, Gold Medal, 1st Runner-up", th: "การเขียนโปรแกรมคอมพิวเตอร์ เหรียญทอง รองชนะเลิศอันดับ 1" },
    meta: { en: "74th Regional Academic Fair, Chiang Rai · Sep 2026", th: "ศิลปหัตถกรรมฯ ครั้งที่ 74 ระดับเขต เชียงราย · ก.ย. 2569" },
  },
  {
    file: "gold-programming-2025",
    badge: { kind: "gold", en: "🥇 1st Place", th: "🥇 ชนะเลิศ" },
    tag: { en: "Gold Medal", th: "เหรียญทอง" },
    title: { en: "Computer Programming, Gold Medal, 1st Place", th: "การเขียนโปรแกรมคอมพิวเตอร์ เหรียญทอง ชนะเลิศ" },
    meta: { en: "73rd Regional Academic Fair, Chiang Rai · Sep 2025", th: "ศิลปหัตถกรรมฯ ครั้งที่ 73 ระดับเขต เชียงราย · ก.ย. 2568" },
  },
  {
    file: "gold-robotics-2024",
    badge: { kind: "gold", en: "🥇 Gold", th: "🥇 ทอง" },
    tag: { en: "Gold Medal", th: "เหรียญทอง" },
    title: { en: "Robotics (Intermediate), Gold Medal, 2nd Runner-up", th: "การแข่งขันหุ่นยนต์ระดับกลาง เหรียญทอง รองชนะเลิศอันดับ 2" },
    meta: { en: "72nd Regional Academic Fair, Chiang Rai · Sep 2024", th: "ศิลปหัตถกรรมฯ ครั้งที่ 72 ระดับเขต เชียงราย · ก.ย. 2567" },
  },
  {
    file: "silver-programming-2024",
    badge: { kind: "silver", en: "🥈 Silver", th: "🥈 เงิน" },
    tag: { en: "Silver Medal", th: "เหรียญเงิน" },
    title: { en: "Computer Programming, Silver Medal, 2nd Runner-up", th: "การเขียนโปรแกรมคอมพิวเตอร์ เหรียญเงิน รองชนะเลิศอันดับ 2" },
    meta: { en: "72nd Regional Academic Fair, Chiang Rai · Sep 2024", th: "ศิลปหัตถกรรมฯ ครั้งที่ 72 ระดับเขต เชียงราย · ก.ย. 2567" },
  },
  {
    file: "mfu-hackathon-honorable",
    tag: { en: "Hackathon", th: "แฮกกาธอน" },
    title: { en: "Hackathon (Team), Honorable Mention", th: "แฮกกาธอน (ทีม) รางวัลชมเชย" },
    meta: { en: "ADT Open Space 2025, MFU · 2025", th: "ADT Open Space 2025, ม.แม่ฟ้าหลวง · 2568" },
  },
  {
    file: "oxford-placement-2026",
    tag: { en: "English", th: "ภาษาอังกฤษ" },
    title: { en: "Oxford Placement Test, CEFR B1", th: "Oxford Placement Test ระดับ CEFR B1" },
    meta: { en: "Damrongratsongkroh School · Sep 2026", th: "ร.ร.ดำรงราษฎร์สงเคราะห์ · ก.ย. 2569" },
  },
  {
    file: "boardgame-instructor-2025",
    tag: { en: "Instructor", th: "วิทยากร" },
    title: { en: "Science Day Board Game, Station Instructor", th: "วันวิทยาศาสตร์ บอร์ดเกม วิทยากรประจำฐาน" },
    meta: { en: "Damrongratsongkroh School · Aug 2025", th: "ร.ร.ดำรงราษฎร์สงเคราะห์ · ส.ค. 2568" },
  },
  {
    file: "ccru-esport-2024",
    tag: { en: "Workshop", th: "อบรม" },
    title: { en: "e-Sport (VALORANT) Workshop", th: "อบรม e-Sport (VALORANT)" },
    meta: { en: "Innovation Day 2024, CRRU · Jul 2024", th: "Innovation Day 2024, ม.ราชภัฏเชียงราย · ก.ค. 2567" },
  },
];
