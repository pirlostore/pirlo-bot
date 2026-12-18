// Pirlo Store — Telegram assistant bot
// Answers questions about the 9 tools listed on https://pirlostore.github.io/
// Honest by design: no earnings promises, payouts exist but withdrawals get stuck for many users.

const SITE = "https://pirlostore.github.io/";
const CONTACT = "https://t.me/pirlo_vip1";
const SETUP_KEY = "pirlo_setup_9f2c1a7b";
let BOT_TOKEN = "";
let CHANNEL_ID = "";
let CHANNEL_URL = "";

const TOOLS = [
  {
    key: "honeygain",
    name: "Honeygain",
    label: "📶 Honeygain",
    cat: "مشاركة النت",
    body: `<b>Honeygain — مشاركة نت</b>

<b>بيعمل إيه:</b> بيشارك الجزء اللي مش بتستخدمه من نتك مع الشركة، وبتاخد فلوس على قد اللي بيتسحب. فيه تطبيق لأندرويد وويندوز وماك ولينكس.

<b>الفلوس:</b> الحد الأدنى للسحب 20 دولار، عن طريق PayPal أو كروت هدايا وكريبتو من خلال JumpTask.

<b>الواقع:</b> الدخل لكل جهاز صغير جدًا، والـ20 دولار ممكن ياخدوا شهور. مفيش دخل مضمون.

<b>الخطر:</b> بتأجّر IP بتاعك لناس مش عارفهم، وممكن بعض المواقع تحظره. ولازم تسيب الجهاز شغال معظم الوقت.`,
    link: "https://honeygain.com/",
    linkLabel: "honeygain.com",
  },
  {
    key: "pawns",
    name: "Pawns.app",
    label: "📡 Pawns.app",
    cat: "مشاركة النت",
    body: `<b>Pawns.app — مشاركة نت واستبيانات</b>

<b>بيعمل إيه:</b> تطبيق بيجمع حاجتين: مشاركة نت في الخلفية، واستبيانات وألعاب بتاخد عليها فلوس.

<b>الفلوس:</b> السحب يبدأ من 5 دولار، وPayPal متاح لمصر حسب قائمة الدول في مركز المساعدة بتاعهم.

<b>الواقع:</b> الدخل بيتحدد بعدد الاستبيانات المتاحة لمصر، وبيتغير من يوم ليوم. مشاركة النت لوحدها بطيئة.

<b>الخطر:</b> إجابات الاستبيانات بتتبيع لأبحاث السوق، وممكن تقعد على استبيان طويل وفي الآخر يترفض.`,
    link: "https://pawns.app/",
    linkLabel: "pawns.app",
  },
  {
    key: "freecash",
    name: "Freecash",
    label: "🎮 Freecash",
    cat: "مهام وألعاب بمقابل",
    body: `<b>Freecash — مهام وألعاب واستبيانات</b>

<b>بيعمل إيه:</b> مهام وألعاب واستبيانات وكاش باك. بتاخد فلوس على إنك تجرب تطبيقات وتوصل لمراحل معينة جواها.

<b>الفلوس:</b> أول سحب محتاج 25 دولار، وبعد كده الحد الأدنى بيبقى أصغر. PayPal متاح لمصر، والتحقق بالهوية مطلوب قبل السحب.

<b>الواقع:</b> المهام اللي بتدفع كويس بتحتاج وقت طويل أو إنك تصرف جوه اللعبة. ممكن تلاقي نفسك لعبت ساعات على مبلغ صغير.

<b>الخطر:</b> التحقق بالهوية إجباري قبل أي سحب، ومفيش طريقة تسحب من غيره.`,
    link: "https://freecash.com/",
    linkLabel: "freecash.com",
  },
  {
    key: "timebucks",
    name: "TimeBucks",
    label: "⏱️ TimeBucks",
    cat: "مهام وألعاب بمقابل",
    body: `<b>TimeBucks — مهام صغيرة</b>

<b>بيعمل إيه:</b> مهام صغيرة: استبيانات، فيديوهات، اختبار مواقع، تحميل تطبيقات، ومهام مصغّرة.

<b>الفلوس:</b> السحب يبدأ من 3 دولار، ودفع يومي. طرق السحب بتتحدد حسب الدولة: PayPal وAirTM وفيزا افتراضية.

<b>الواقع:</b> كل مهمة بتدفع سنتات، واللي بيفرق فعلاً هو عدد الاستبيانات المتاحة لمصر.

<b>الخطر:</b> طرق السحب بتتغير من دولة لدولة، فاتأكد من طريقة السحب المتاحة لمصر قبل ما تبدأ.`,
    link: "https://timebucks.com/",
    linkLabel: "timebucks.com",
  },
  {
    key: "gemgala",
    name: "Gemgala",
    label: "🕹️ Gemgala",
    cat: "مهام وألعاب بمقابل",
    body: `<b>Gemgala — تطبيق بارتي وألعاب</b>

<b>بيعمل إيه:</b> غرف صوتية وألعاب زي BlockMe وهدايا بين المستخدمين. بتجمع «جيمز» من اللعب والدعوات، وفيه نسخة أندرويد على جوجل بلاي بأكتر من 10 مليون تحميل.

<b>الفلوس:</b> 10,000 جيم = 1 دولار. الحد الأدنى للسحب 100,000 جيم (10 دولار) عن طريق محفظة MetWallet، ولازم تفعيل الوش قبل السحب. الدعوة بتوصل لحد 10,000 جيم لصاحبها بعد ما اللي سجل منها يخلص التفعيل.

<b>الواقع:</b> من غير دعوات، الوصول لـ100 ألف جيم باللعب لوحده بطيء جدًا. مصروف جيب صغير في أحسن الأحوال، مش دخل.

<b>الخطر:</b> الدفع بيحصل فعلًا وفيه ناس بتسحب، بس نسبة كبيرة من المستخدمين بتقول إن السحب اتأخر أو اترفض، وإن دعوات كتير مش بتتحسب، ومفيش دعم بيرد. فاحص أمان مستقل حط الموقع 55/100 ووصفه «خطورة متوسطة»، والدومين مسجل من حوالي سنة وملكيته مخفية. متحطش فيه فلوس.`,
    link: "https://getblock.me/u/33890647",
    linkLabel: "لينك دعوتي",
  },
  {
    key: "hifami",
    name: "HiFami",
    label: "🎲 HiFami",
    cat: "مهام وألعاب بمقابل",
    body: `<b>HiFami — ألعاب بارتي اجتماعية</b>

<b>بيعمل إيه:</b> غرف صوتية وألعاب زي UNO وMonopoly، وعيلات ومعارك، وماينر بيجمع كوينز لوحده وانت مش فاتح. من SPACEZ TECHNOLOGY، وأكتر من 10 مليون تحميل على جوجل بلاي.

<b>الفلوس:</b> السحب بالدياموندز، والحد الأدنى 2,000 دياموند، وسحب واحد بس في اليوم، عن طريق OPay وPalmPay أو تحويل بنكي.

<b>الواقع:</b> من غير ما تدفع ولا تجيب دعوات، الجمع بطيء جدًا، و2,000 دياموند ممكن ياخدوا شهور. أغلب المكافآت الكبيرة مقفولة ورا VIP أو لفل، والتطبيق بيشجعك تشتري كوينز بفلوسك.

<b>الخطر:</b> فيه ناس بتسحب فعلًا، بس أغلب الشكاوى من سحب متأخر أو مرفوض، ومن إن الحد الأدنى بيتحرك وبيتعلى وهم قريبين من السحب، ومن دعوات مش بتتحسب. اللي بيدفع فلوس عشان يفتح السحب غالبًا بيخسرها.`,
    link: "https://s.hifamiapp.com/1/pD6wwhxEU",
    linkLabel: "لينك دعوتي",
  },
  {
    key: "blum",
    name: "Blum",
    label: "🪙 Blum",
    cat: "بوتات على تيليجرام",
    body: `<b>Blum — ميني أب جوه تيليجرام</b>

<b>بيعمل إيه:</b> بدأ كلعبة تجميع نقاط، ودلوقتي بقى منصة تداول وشراء عملات مع تجميع Blum Points.

<b>الفلوس:</b> النقاط بتتجمع بالدخول كل 8 ساعات ودعوة أصحابك. مفيش وعد معلن إن النقاط بتتحول لفلوس، والتداول محتاج محفظة TON.

<b>الواقع:</b> قيمة النقاط مش مضمونة، وممكن تفضل نقاط على الشاشة من غير قيمة.

<b>الخطر:</b> محتاج محفظة كريبتو، ووضع الكريبتو في مصر مش منظم. اعرف وضعك القانوني قبل أي خطوة.`,
    link: "https://t.me/blum",
    linkLabel: "البوت الرسمي",
  },
  {
    key: "hamster",
    name: "Hamster Kombat",
    label: "🐹 Hamster",
    cat: "بوتات على تيليجرام",
    body: `<b>Hamster Kombat — لعبة جوه تيليجرام</b>

<b>بيعمل إيه:</b> بتدوس على الهامستر وتطوّر بورصة وهمية، وعملتها HMSTR على شبكة TON.

<b>الفلوس:</b> العملة بتتداول في منصات، والمكافآت بتتوزع على مواسم. الموسم التاني شغال، بس مفيش تاريخ معلن لمكافآته.

<b>الواقع:</b> دفعة 2024 اتقابلت بانتقاد واسع إنها كانت صغيرة جدًا مقارنة بعدد اللاعبين. متوقعش فلوس قريبة.

<b>الخطر:</b> فيه بوتات كتير بنفس الاسم مش رسمية. ادخل من القناة الرسمية بس، ومتديش أي حد كود أو محفظة.`,
    link: "https://t.me/hamster_kombat_bot",
    linkLabel: "البوت الرسمي",
  },
  {
    key: "3commas",
    name: "3Commas",
    label: "🤖 3Commas",
    cat: "أدوات تداول آلي",
    body: `<b>3Commas — تداول آلي</b>

<b>بيعمل إيه:</b> بتربطه بحسابك على منصة تداول، وبيشغل بوتات بتنفذ استراتيجية بدالك من غير ما تقعد قدام الشاشة.

<b>الفلوس:</b> مش مصدر دخل. اشتراك مدفوع، وخطة Starter بتبدأ من 15 دولار شهريًا في الاشتراك السنوي. وبيشتغل على فلوسك في المنصة.

<b>الواقع:</b> نتيجة البوت هي نتيجة الاستراتيجية. لو الاستراتيجية غلط، البوت بينفذها بسرعة أكتر.

<b>الخطر:</b> ممكن تخسر رأس المال كله، والاشتراك بيتحسب قبل أي مكسب.`,
    link: "https://3commas.io/",
    linkLabel: "3commas.io",
  },
];


const GATE_TEXT = `قبل ما نبدأ، اشترك في قناتي على تيليجرام الأول 📣

القناة فيها كل جديد عن الأدوات، ولما تنزل أداة جديدة بتلاقيها هناك قبل أي حد.

اشترك من الزرار تحت، وبعدها اضغط «تحققت» 👇`;

let CHANNEL_LINK_CACHE = "";

async function channelLink() {
  if (CHANNEL_URL) return CHANNEL_URL;
  if (CHANNEL_ID && CHANNEL_ID.charAt(0) === "@") return "https://t.me/" + CHANNEL_ID.slice(1);
  if (CHANNEL_LINK_CACHE) return CHANNEL_LINK_CACHE;
  if (!CHANNEL_ID) return "";
  try {
    const r = await tg("getChat", { chat_id: CHANNEL_ID });
    if (r && r.ok && r.result) {
      const link = r.result.invite_link || (r.result.username ? "https://t.me/" + r.result.username : "");
      if (link) {
        CHANNEL_LINK_CACHE = link;
        return link;
      }
    }
  } catch (e) {}
  return "";
}

async function gateKeyboard() {
  const rows = [];
  const link = await channelLink();
  if (link) rows.push([{ text: "📣 اشترك في القناة", url: link }]);
  rows.push([{ text: "✅ تحققت، اشترك", callback_data: "check" }]);
  return { inline_keyboard: rows };
}

async function isMember(userId) {
  if (!CHANNEL_ID) return true;
  if (!userId) return false;
  try {
    const r = await tg("getChatMember", { chat_id: CHANNEL_ID, user_id: userId });
    if (!r || !r.ok || !r.result) return false;
    const st = r.result.status;
    return st === "creator" || st === "administrator" || st === "member";
  } catch (e) {
    return false;
  }
}

const WELCOME = `<b>Pirlo Store</b> — 9 أدوات للربح من الإنترنت 💼

أهلاً بيك 👋 أنا مساعد الصفحة. لكل أداة هقولك 3 حاجات: بتعمل إيه، الفلوس بتوصل منها إزاي، والواقع وخطرها.

مفيش أرقام أرباح ولا وعود هنا 🚫 الدفع بيحصل فعلًا في بعض الأدوات، بس ناس كتير بتقول إن السحب اتأخر أو اترفض.

اختار أداة من الزرار تحت، أو اكتب اسمها.`;

const WARN = `<b>قبل أي فلوس — خد بالك</b>

• أي حد يطلب منك كلمات الاسترداد أو المفتاح الخاص: ده نصب. مفيش بوت ولا تطبيق محترم بيحتاج الكلمات السرية بتاعت محفظتك.
• أي حاجة بتقولك ادفع عشان تفتح السحب، أو فعّل حسابك بمبلغ عشان تستلم أرباحك: نصب. السحب الحقيقي مش بيتدفع.
• مفيش ربح مضمون. أغلب اللي في الصفحة بيدي مبالغ صغيرة أو صفر، وأي حد بيوعدك برقم ثابت بيبيعلك وهم.
• بوتات تيليجرام المزيفة: ناس بتكلمك في الخاص وتقولك بوتك جاهز وابعت المحفظة. ادخل من الروابط الرسمية بس.
• الكريبتو والتداول: اتأكد من وضعهم القانوني في مصر، ومتحطش فلوس مش مستعد تخسرها.
• احسب وقتك. لو قعدت ساعتين على 3 دولار، ده مش ربح، ده أجر ضعيف جدًا.`;

const FALLBACK = `مش متأكد إني فهمت قصدك. اكتب اسم الأداة (Honeygain, Pawns, Freecash, TimeBucks, Gemgala, HiFami, Blum, Hamster, 3Commas) أو اختار من الزرار تحت.

لو عندك سؤال مش موجود هنا، كلم صاحب الصفحة على تيليجرام: ${CONTACT}

مفيش ربح مضمون في أي أداة، وكل حاجة هنا بتشرح الواقع مش بتبيع وهم.`;

function mainKeyboard() {
  const rows = [];
  for (let i = 0; i < TOOLS.length; i += 2) {
    const row = [{ text: TOOLS[i].label, callback_data: "t:" + TOOLS[i].key }];
    if (TOOLS[i + 1]) row.push({ text: TOOLS[i + 1].label, callback_data: "t:" + TOOLS[i + 1].key });
    rows.push(row);
  }
  rows.push([
    { text: "🌐 الموقع", url: SITE },
    { text: "⚠️ خد بالك", callback_data: "warn" },
  ]);
  rows.push([{ text: "💬 كلم صاحب الصفحة", url: CONTACT }]);
  return { inline_keyboard: rows };
}

function toolKeyboard(t) {
  const rows = [];
  if (t.link) rows.push([{ text: t.linkLabel + " ↗", url: t.link }]);
  rows.push([
    { text: "🌐 الموقع", url: SITE },
    { text: "↩️ رجوع", callback_data: "back" },
  ]);
  return { inline_keyboard: rows };
}

function findTool(text) {
  const s = text.toLowerCase();
  const map = {
    "honeygain": "honeygain", "هوني": "honeygain", "هاني": "honeygain",
    "pawns": "pawns", "باون": "pawns", "بونس": "pawns",
    "freecash": "freecash", "فري كاش": "freecash", "فري": "freecash",
    "timebucks": "timebucks", "تايم": "timebucks",
    "gemgala": "gemgala", "جيم جالا": "gemgala", "جيمجالا": "gemgala", "blockme": "gemgala",
    "hifami": "hifami", "هي فامي": "hifami", "هاي فامي": "hifami",
    "blum": "blum", "بلوم": "blum",
    "hamster": "hamster", "هامستر": "hamster", "hmstr": "hamster",
    "3commas": "3commas", "3 commas": "3commas", "ثري كوماز": "3commas", "تداول": "3commas", "بوت تداول": "3commas",
  };
  for (const k of Object.keys(map)) {
    if (s.includes(k)) return TOOLS.find((t) => t.key === map[k]);
  }
  return undefined;
}

async function tg(method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await r.json();
}

async function onUpdate(u) {
  if (u.callback_query) {
    const cq = u.callback_query;
    const data = String(cq.data || "");
    const chatId = cq.message?.chat?.id;
    const msgId = cq.message?.message_id;
    if (!chatId) return;

    const cqMember = await isMember(cq.from && cq.from.id);

    if (data === "check") {
      await tg("answerCallbackQuery", {
        callback_query_id: cq.id,
        text: cqMember ? "تم ✅" : "لسه مشتركش في القناة",
        show_alert: !cqMember,
      });
      if (cqMember) {
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: WELCOME,
          parse_mode: "HTML", reply_markup: mainKeyboard(),
          disable_web_page_preview: true,
        });
      }
      return;
    }

    if (!cqMember) {
      await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "اشترك في القناة الأول 📣", show_alert: true });
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: GATE_TEXT,
        reply_markup: await gateKeyboard(), disable_web_page_preview: true,
      });
      return;
    }

    if (data === "back") {
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: WELCOME,
        parse_mode: "HTML", reply_markup: mainKeyboard(),
        disable_web_page_preview: true,
      });
      return;
    }
    if (data === "warn") {
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: WARN,
        parse_mode: "HTML", reply_markup: mainKeyboard(),
        disable_web_page_preview: true,
      });
      return;
    }
    if (data.startsWith("t:")) {
      const t = TOOLS.find((x) => x.key === data.slice(2));
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      if (!t) return;
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: t.body,
        parse_mode: "HTML", reply_markup: toolKeyboard(t),
        disable_web_page_preview: true,
      });
      return;
    }
    await tg("answerCallbackQuery", { callback_query_id: cq.id });
    return;
  }

  const m = u.message;
  if (!m || !m.chat || !m.text) return;
  const chatId = m.chat.id;
  const text = String(m.text).trim();
  const cmd = text.split(/\s+/)[0].toLowerCase().replace(/@.*$/, "");

  const member = await isMember(m.from && m.from.id);
  if (!member) {
    await tg("sendMessage", {
      chat_id: chatId, text: GATE_TEXT,
      reply_markup: await gateKeyboard(), disable_web_page_preview: true,
    });
    return;
  }

  if (cmd === "/start" || cmd === "/help" || cmd === "/tools") {
    await tg("sendMessage", {
      chat_id: chatId, text: WELCOME, parse_mode: "HTML",
      reply_markup: mainKeyboard(), disable_web_page_preview: true,
    });
    return;
  }
  if (cmd === "/site") {
    await tg("sendMessage", {
      chat_id: chatId,
      text: `الصفحة كلها هنا: ${SITE}\n\n9 أدوات، ومكتوب لكل واحدة بتعمل إيه، الفلوس بتوصل إزاي، والواقع وخطرها.`,
      disable_web_page_preview: true,
    });
    return;
  }
  if (cmd === "/warn" || cmd === "/warning") {
    await tg("sendMessage", {
      chat_id: chatId, text: WARN, parse_mode: "HTML",
      reply_markup: mainKeyboard(), disable_web_page_preview: true,
    });
    return;
  }

  const t = findTool(text);
  if (t) {
    await tg("sendMessage", {
      chat_id: chatId, text: t.body, parse_mode: "HTML",
      reply_markup: toolKeyboard(t), disable_web_page_preview: true,
    });
    return;
  }
  await tg("sendMessage", {
    chat_id: chatId, text: FALLBACK,
    reply_markup: mainKeyboard(), disable_web_page_preview: true,
  });
}

async function handle(req, env) {
  BOT_TOKEN = (env && env.BOT_TOKEN) || "";
  CHANNEL_ID = (env && env.CHANNEL_ID) || "";
  CHANNEL_URL = (env && env.CHANNEL_URL) || "";
  const url = new URL(req.url);

  if (url.pathname === "/setup" && url.searchParams.get("key") === SETUP_KEY) {
    if (!BOT_TOKEN) return Response.json({ ok: false, error: "BOT_TOKEN env var missing" });
    const me = await tg("getMe", {});
    const hookUrl = `${url.origin}/hook`;
    const hook = await tg("setWebhook", {
      url: hookUrl,
      secret_token: SETUP_KEY,
      allowed_updates: ["message", "callback_query"],
      drop_pending_updates: true,
    });
    const cmds = await tg("setMyCommands", {
      commands: [
        { command: "start", description: "ابدأ من الأول" },
        { command: "tools", description: "قائمة الأدوات التسعة" },
        { command: "site", description: "لينك الصفحة" },
        { command: "warn", description: "قبل أي فلوس — احذر" },
      ],
    });
    let gate = null;
    if (CHANNEL_ID) {
      const chat = await tg("getChat", { chat_id: CHANNEL_ID });
      const probeUser = Number(url.searchParams.get("user") || 1234567890);
      const probe = await tg("getChatMember", { chat_id: CHANNEL_ID, user_id: probeUser });
      gate = {
        channel_id: CHANNEL_ID,
        chat_ok: !!(chat && chat.ok),
        chat_title: chat && chat.result && chat.result.title,
        chat_username: chat && chat.result && chat.result.username,
        chat_error: chat && chat.description,
        probe_user: probeUser,
        probe_member: await isMember(probeUser),
        probe_ok: !!(probe && probe.ok),
        probe_status: probe && probe.result && probe.result.status,
        probe_error: probe && probe.description,
        join_link: await channelLink(),
      };
    }
    return Response.json({ ok: true, me: me.result, webhook: hook, commands: cmds, gate: gate });
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    return new Response("Pirlo Store bot is running.", { status: 200 });
  }

  if (url.pathname === "/hook" && req.method === "POST") {
    const secret = req.headers.get("x-telegram-bot-api-secret-token");
    if (secret !== SETUP_KEY) return new Response("forbidden", { status: 403 });
    try {
      const update = await req.json();
      await onUpdate(update);
    } catch (e) {
      console.error("update failed", e);
    }
    return new Response("ok", { status: 200 });
  }

  return new Response("not found", { status: 404 });
}

export default {
  async fetch(request, env) {
    return handle(request, env);
  },
};
