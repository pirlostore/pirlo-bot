// Pirlo Store — Telegram assistant bot
// Answers questions about the 9 tools listed on https://pirlostore.github.io/
// Honest by design: no earnings promises, payouts exist but withdrawals get stuck for many users.

const SITE = "https://pirlostore.github.io/";
const CONTACT = "https://t.me/pirlo_vip1";
const CHANNEL = "https://t.me/Pirlo555B";
let SETUP_KEY = "";
let BOT_TOKEN = "";
let CHANNEL_ID = "";
let CHANNEL_URL = "";

const DEFAULT_TOOLS = [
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

📣 كل جديد وكل أداة بتنزل الأول على القناة: ${CHANNEL}
🌐 الصفحة كلها هنا: ${SITE}

اختار أداة من الزرار تحت، أو اكتب اسمها.`;

const DEFAULT_WARN = `<b>قبل أي فلوس — خد بالك</b>

• أي حد يطلب منك كلمات الاسترداد أو المفتاح الخاص: ده نصب. مفيش بوت ولا تطبيق محترم بيحتاج الكلمات السرية بتاعت محفظتك.
• أي حاجة بتقولك ادفع عشان تفتح السحب، أو فعّل حسابك بمبلغ عشان تستلم أرباحك: نصب. السحب الحقيقي مش بيتدفع.
• مفيش ربح مضمون. أغلب اللي في الصفحة بيدي مبالغ صغيرة أو صفر، وأي حد بيوعدك برقم ثابت بيبيعلك وهم.
• بوتات تيليجرام المزيفة: ناس بتكلمك في الخاص وتقولك بوتك جاهز وابعت المحفظة. ادخل من الروابط الرسمية بس.
• الكريبتو والتداول: اتأكد من وضعهم القانوني في مصر، ومتحطش فلوس مش مستعد تخسرها.
• احسب وقتك. لو قعدت ساعتين على 3 دولار، ده مش ربح، ده أجر ضعيف جدًا.`;

const FALLBACK = `مش متأكد إني فهمت قصدك. اكتب اسم الأداة (Honeygain, Pawns, Freecash, TimeBucks, Gemgala, HiFami, Blum, Hamster, 3Commas) أو اختار من الزرار تحت.

لو عندك سؤال مش موجود هنا، كلم صاحب الصفحة على تيليجرام: ${CONTACT}
القناة: ${CHANNEL} — والموقع: ${SITE}

مفيش ربح مضمون في أي أداة، وكل حاجة هنا بتشرح الواقع مش بتبيع وهم.`;

const CHANNEL_POSTS = {
  "1": "مش كل حاجة بتقول «اربح ٥٠٠ جنيه في يوم» بتدفع.\n\nجمعت ٩ أدوات في مكان واحد، ومكتوب جنب كل واحدة ٤ حاجات: بتعمل إيه، الفلوس بتوصلك منها إزاي، حقيقتها إيه، وخطرها إيه.\n\nمن غير وعود ومن غير أرقام من عندي.\n\nالموقع: https://pirlostore.github.io/\nالبوت: https://t.me/Pirlo_555Bot",
  "2": "ليه عملت الصفحة دي؟\n\nلأن أي حد بيدور على «الربح من الانترنت» بيقابل نفس الحاجات: تطبيق بيوعدك بـ ١٠ دولار وانت مش عارف تسحب، وقناة بتقولك سجل من لينكي وأنا هكسب.\n\nفي Pirlo Store كل أداة مكتوب جنبها ٤ حاجات:\n• بتعمل إيه بالظبط\n• الفلوس بتوصلك منها إزاي: الحد الأدنى للسحب، وهل PayPal شغال لمصر ولا لأ\n• الواقع منها إيه: الدخل صغير ولا معقول، والوصول للحد الأدنى بياخد قد إيه\n• خطرها إيه: بيانات، حظر، أو فلوس بتضيع\n\nوفيه قسم بالمخاطر. أهم سطر فيه: أي حاجة تقولك ادفع عشان تفتح السحب = نصب. السحب الحقيقي مش بيتدفع.\n\nابدأ بأداة واحدة بس، واتأكد من طريقة السحب لمصر قبل ما تسجل.\n\nالموقع: https://pirlostore.github.io/\nالقناة: https://t.me/Pirlo555B",
  "3": "Gemgala: اللعبة اللي بتقولك ١٠٠ ألف جيم = ١٠ دولار.\n\nقبل ما تحمّل، اعرف الحقيقة:\n• ١٠,٠٠٠ جيم = ١ دولار، والحد الأدنى للسحب ١٠٠,٠٠٠ جيم يعني ١٠ دولار، عن طريق MetWallet\n• لازم تفعّل الوش قبل أي سحب\n• من غير دعوات، الجمع باللعب لوحده بطيء جدًا\n• ناس كتير بتقول السحب اتأخر أو اترفض، ومفيش دعم بيرد\n\nاللي بيكسب من اللعبة دي أغلبهم بيدعوا ناس، مش بيلعبوا. جرّبها كتسلية، مش كدخل.\n\nالتفاصيل كاملة على الموقع: https://pirlostore.github.io/\nالقناة: https://t.me/Pirlo555B",
  "4": "لو شفت فيديو بيقولك «اكسب ٥٠٠ جنيه من لعبة في يوم» — اتفرج على ده الأول.\n\n٩ أدوات، ومكتوب جنب كل واحدة حقيقتها وخطرها قبل أي مكسب.\nhttps://pirlostore.github.io/\n\nالقناة: https://t.me/Pirlo555B",
  "5": "٣ علامات إن اللي قدامك نصب:\n\n١. بيقولك ادفع عشان تفتح السحب، أو فعّل حسابك بمبلغ عشان تستلم أرباحك\n٢. بيوعدك برقم ثابت كل شهر من غير ما يقولك هتجيبها إزاي\n٣. بيبعتلك في الخاص يقولك «بوتك جاهز، ابعت المحفظة»\n\nالسحب الحقيقي مش بيتدفع. وأي حد بيوعدك برقم مضمون بيبيعلك وهم.\n\nالقايمة اللي فيها الأدوات الحقيقية وخطر كل واحدة: https://pirlostore.github.io/\nالقناة: https://t.me/Pirlo555B"
};

const ADMIN_USERNAME = "pirlo_vip1";
const DEFAULT_HERO = "https://pirlostore.github.io/assets/hero.jpg";

let CONTENT = { tools: DEFAULT_TOOLS, warn: DEFAULT_WARN, hero: DEFAULT_HERO };
let STORE = null;

async function getJSON(key, fallback) {
  if (!STORE) return fallback;
  try {
    const raw = await STORE.get(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

async function putJSON(key, value) {
  if (!STORE) return;
  try {
    await STORE.put(key, JSON.stringify(value));
  } catch (e) {}
}

async function loadContent() {
  const c = await getJSON("content", null);
  if (c && c.tools) {
    CONTENT = { tools: c.tools, warn: c.warn || DEFAULT_WARN, hero: c.hero || DEFAULT_HERO };
    return CONTENT;
  }
  CONTENT = { tools: DEFAULT_TOOLS, warn: DEFAULT_WARN, hero: DEFAULT_HERO };
  await putJSON("content", CONTENT);
  return CONTENT;
}

async function saveContent() {
  await putJSON("content", CONTENT);
}

async function getState(chatId) {
  return await getJSON("pstate:" + chatId, null);
}

async function setState(chatId, state) {
  if (!state) {
    if (STORE) { try { await STORE.delete("pstate:" + chatId); } catch (e) {} }
    return;
  }
  await putJSON("pstate:" + chatId, state);
}

async function trackUser(from) {
  if (!from || !from.id) return;
  const key = "user:" + from.id;
  const existing = await getJSON(key, null);
  if (existing) return;
  await putJSON(key, { id: from.id, username: from.username || "", name: from.first_name || "", ts: Date.now() });
}

async function listUsers() {
  if (!STORE) return [];
  try {
    const out = [];
    let cursor = undefined;
    for (let i = 0; i < 10; i++) {
      const page = await STORE.list({ prefix: "user:", cursor });
      for (const k of page.keys) out.push(k.name);
      if (page.list_complete) break;
      cursor = page.cursor;
    }
    return out;
  } catch (e) {
    return [];
  }
}

async function adminId() {
  const v = await getJSON("admin_id", null);
  return v && v.id ? String(v.id) : "";
}

async function isAdminReadOnly(from) {
  const pinned = await adminId();
  if (pinned) return String(from.id) === pinned;
  return String(from.username || "").toLowerCase() === ADMIN_USERNAME;
}

async function isAdmin(from) {
  if (!from) return false;
  const pinned = await adminId();
  if (pinned) return String(from.id) === pinned;
  const uname = String(from.username || "").toLowerCase();
  if (uname && uname === ADMIN_USERNAME) {
    await putJSON("admin_id", { id: from.id, username: uname, ts: Date.now() });
    return true;
  }
  return false;
}

function toolKeyFrom(label) {
  const base = String(label).toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 12);
  const stamp = String(Date.now()).slice(-5);
  return (base || "tool") + stamp;
}


function mainKeyboard(admin) {
  const rows = [];
  for (let i = 0; i < CONTENT.tools.length; i += 2) {
    const row = [{ text: CONTENT.tools[i].label, callback_data: "t:" + CONTENT.tools[i].key }];
    if (CONTENT.tools[i + 1]) row.push({ text: CONTENT.tools[i + 1].label, callback_data: "t:" + CONTENT.tools[i + 1].key });
    rows.push(row);
  }
  rows.push([
    { text: "🌐 الموقع", url: SITE },
    { text: "📣 القناة", url: CHANNEL },
  ]);
  rows.push([
    { text: "⚠️ خد بالك", callback_data: "warn" },
    { text: "🖼 صورة الصفحة", callback_data: "hero" },
  ]);
  rows.push([
    { text: "💬 كلم صاحب الصفحة", url: CONTACT },
  ]);
  if (admin) rows.push([{ text: "⚙️ لوحة التحكم", callback_data: "adm:home" }]);
  return { inline_keyboard: rows };
}

function toolKeyboard(t) {
  const rows = [];
  if (t.link) rows.push([{ text: t.linkLabel + " ↗", url: t.link }]);
  rows.push([
    { text: "🌐 الموقع", url: SITE },
    { text: "📣 القناة", url: CHANNEL },
  ]);
  rows.push([{ text: "↩️ رجوع", callback_data: "back" }]);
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
    if (s.includes(k)) return CONTENT.tools.find((t) => t.key === map[k]);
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


function adminPanelText() {
  return "<b>⚙️ لوحة التحكم</b>\n\nعدد الأدوات: <b>" + CONTENT.tools.length + "</b>\nنص «خد بالك»: " +
    (CONTENT.warn ? "متسجل ✅" : "فاضي") + "\nصورة الصفحة: " + (CONTENT.hero ? "متسجلة ✅" : "فاضية");
}

function adminHomeKB() {
  return {
    inline_keyboard: [
      [{ text: "🛠 الأدوات (" + CONTENT.tools.length + ")", callback_data: "adm:tools" }],
      [{ text: "⚠️ نص خد بالك", callback_data: "adm:warn" }, { text: "🖼 صورة الصفحة", callback_data: "adm:hero" }],
      [{ text: "📣 إذاعة للكل", callback_data: "adm:bc" }, { text: "👥 المستخدمين", callback_data: "adm:users" }],
      [{ text: "🏠 القائمة", callback_data: "back" }],
    ],
  };
}

function adminToolsKB() {
  const rows = CONTENT.tools.map((t) => [{ text: t.label, callback_data: "adm:tool:" + t.key }]);
  rows.push([{ text: "➕ أداة جديدة", callback_data: "adm:addtool" }]);
  rows.push([{ text: "↩️ لوحة التحكم", callback_data: "adm:home" }]);
  return { inline_keyboard: rows };
}

function adminToolKB(key) {
  return {
    inline_keyboard: [
      [{ text: "✏️ الاسم", callback_data: "adm:f:" + key + ":label" }, { text: "✏️ النص", callback_data: "adm:f:" + key + ":body" }],
      [{ text: "🔗 اللينك", callback_data: "adm:f:" + key + ":link" }],
      [{ text: "⬆️ فوق", callback_data: "adm:up:" + key }, { text: "🗑 حذف", callback_data: "adm:del:" + key }],
      [{ text: "↩️ الأدوات", callback_data: "adm:tools" }],
    ],
  };
}

async function adminCallback(cq, data, chatId, msgId) {
  const edit = async (text, kb) => {
    await tg("editMessageText", {
      chat_id: chatId, message_id: msgId, text, parse_mode: "HTML",
      reply_markup: kb, disable_web_page_preview: true,
    });
  };

  if (data === "adm:home") {
    await edit(adminPanelText(), adminHomeKB());
    return;
  }
  if (data === "adm:users") {
    const users = await listUsers();
    await edit("👥 عدد المستخدمين: <b>" + users.length + "</b>", adminHomeKB());
    return;
  }
  if (data === "adm:tools") {
    await edit("<b>🛠 الأدوات</b>\n\nاختار أداة تعدلها، أو ضيف أداة جديدة.", adminToolsKB());
    return;
  }
  if (data === "adm:addtool") {
    await setState(chatId, { mode: "addtool", step: "label" });
    await edit("➕ اكتب <b>اسم الأداة</b> زي ما هيظهر في الزرار.", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:tools" }]] });
    return;
  }
  if (data === "adm:warn") {
    await setState(chatId, { mode: "editwarn" });
    await edit("⚠️ اكتب <b>نص «خد بالك»</b> الجديد كامل.", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:home" }]] });
    return;
  }
  if (data === "adm:hero") {
    await setState(chatId, { mode: "edithero" });
    await edit("🖼 ابعت <b>لينك صورة</b> الصفحة (أو ارفع صورة هنا وهنستخدمها لاحقاً).", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:home" }]] });
    return;
  }
  if (data === "adm:bc") {
    await setState(chatId, { mode: "broadcast" });
    await edit("📣 اكتب الرسالة اللي تتبعت لكل المستخدمين زي ما هي.", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:home" }]] });
    return;
  }
  if (data.indexOf("adm:tool:") === 0) {
    const key = data.slice(9);
    const t = CONTENT.tools.find((x) => x.key === key);
    if (!t) { await edit("<b>🛠 الأدوات</b>", adminToolsKB()); return; }
    await edit("<b>" + t.label + "</b>\n\n" + String(t.body).slice(0, 300) + (String(t.body).length > 300 ? "…" : "") + "\n\nاللينك: " + (t.link || "مفيش"), adminToolKB(key));
    return;
  }
  if (data.indexOf("adm:f:") === 0) {
    const parts = data.slice(6).split(":");
    const key = parts[0], field = parts[1];
    const t = CONTENT.tools.find((x) => x.key === key);
    if (!t) { await edit("<b>🛠 الأدوات</b>", adminToolsKB()); return; }
    await setState(chatId, { mode: "edittool", key, field });
    const names = { label: "الاسم", body: "النص", link: "اللينك" };
    await edit("✏️ اكتب " + names[field] + " الجديد.\n(اكتب <code>-</code> لو عايز تسيبه زي ما هو.)", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:tool:" + key }]] });
    return;
  }
  if (data.indexOf("adm:del:") === 0) {
    const key = data.slice(8);
    const before = CONTENT.tools.length;
    CONTENT.tools = CONTENT.tools.filter((x) => x.key !== key);
    await saveContent();
    await edit("اتحذف. الأدوات بقت " + CONTENT.tools.length + " من " + before + ".", adminToolsKB());
    return;
  }
  if (data.indexOf("adm:up:") === 0) {
    const key = data.slice(7);
    const i = CONTENT.tools.findIndex((x) => x.key === key);
    if (i > 0) {
      const tmp = CONTENT.tools[i - 1];
      CONTENT.tools[i - 1] = CONTENT.tools[i];
      CONTENT.tools[i] = tmp;
      await saveContent();
    }
    await edit("<b>🛠 الأدوات</b>\n\nاتظبط الترتيب ✅", adminToolsKB());
    return;
  }
  await edit(adminPanelText(), adminHomeKB());
}

async function adminText(m, st, chatId) {
  const text = String(m.text).trim();
  const send = async (t, kb) => {
    await tg("sendMessage", { chat_id: chatId, text: t, parse_mode: "HTML", reply_markup: kb, disable_web_page_preview: true });
  };

  if (st.mode === "broadcast") {
    await setState(chatId, null);
    const users = await listUsers();
    let sent = 0;
    for (const k of users) {
      const r = await tg("sendMessage", { chat_id: k.slice(5), text, disable_web_page_preview: true });
      if (r && r.ok) sent++;
    }
    await send("📣 اتبعتت لـ " + sent + " من " + users.length + ".", adminHomeKB());
    return;
  }

  if (st.mode === "editwarn") {
    CONTENT.warn = text;
    await saveContent();
    await setState(chatId, null);
    await send("✅ اتحدث نص «خد بالك».", adminHomeKB());
    return;
  }

  if (st.mode === "edithero") {
    CONTENT.hero = text;
    await saveContent();
    await setState(chatId, null);
    await send("✅ اتحدثت صورة الصفحة.", adminHomeKB());
    return;
  }

  if (st.mode === "addtool") {
    if (st.step === "label") {
      await setState(chatId, { mode: "addtool", step: "body", label: text });
      await send("تمام. دلوقتي اكتب <b>نص الأداة</b> كامل.", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:tools" }]] });
      return;
    }
    if (st.step === "body") {
      await setState(chatId, { mode: "addtool", step: "link", label: st.label, body: text });
      await send("آخر حاجة: <b>لينك الأداة</b>، أو اكتب <code>-</code> لو مفيش.", { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:tools" }]] });
      return;
    }
    const link = text === "-" ? "" : text;
    CONTENT.tools.push({
      key: toolKeyFrom(st.label),
      name: st.label,
      label: st.label,
      cat: "",
      body: st.body,
      link,
      linkLabel: link ? "افتح الأداة" : "",
    });
    await saveContent();
    await setState(chatId, null);
    await send("✅ اتضافت: <b>" + st.label + "</b>\nالأدوات بقت " + CONTENT.tools.length + ".", adminToolsKB());
    return;
  }

  if (st.mode === "edittool") {
    const t = CONTENT.tools.find((x) => x.key === st.key);
    await setState(chatId, null);
    if (!t) { await send("الأداة مش موجودة.", adminToolsKB()); return; }
    if (text !== "-") {
      if (st.field === "label") t.label = text;
      if (st.field === "body") t.body = text;
      if (st.field === "link") t.link = text === "-" ? "" : text;
      await saveContent();
    }
    await send("✅ اتعدلت.", adminToolKB(st.key));
    return;
  }

  await setState(chatId, null);
  await send(adminPanelText(), adminHomeKB());
}

async function onUpdate(u) {
  if (u.callback_query) {
    const cq = u.callback_query;
    const data = String(cq.data || "");
    const chatId = cq.message?.chat?.id;
    const msgId = cq.message?.message_id;
    if (!chatId) return;

    const cqAdmin = await isAdmin(cq.from);
    await loadContent();
    const cqMember = cqAdmin || (await isMember(cq.from && cq.from.id));

    if (data === "check") {
      await tg("answerCallbackQuery", {
        callback_query_id: cq.id,
        text: cqMember ? "تم ✅" : "لسه مشتركش في القناة",
        show_alert: !cqMember,
      });
      if (cqMember) {
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: WELCOME,
          parse_mode: "HTML", reply_markup: mainKeyboard(admin),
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
        parse_mode: "HTML", reply_markup: mainKeyboard(admin),
        disable_web_page_preview: true,
      });
      return;
    }
    if (data === "warn") {
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: CONTENT.warn,
        parse_mode: "HTML", reply_markup: mainKeyboard(admin),
        disable_web_page_preview: true,
      });
      return;
    }
    if (data.startsWith("t:")) {
      const t = CONTENT.tools.find((x) => x.key === data.slice(2));
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      if (!t) return;
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: t.body,
        parse_mode: "HTML", reply_markup: toolKeyboard(t),
        disable_web_page_preview: true,
      });
      return;
    }
    if (data === "hero") {
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      await tg("sendPhoto", {
        chat_id: chatId, photo: CONTENT.hero,
        caption: "<b>Pirlo Store</b> — الصفحة كلها هنا: " + SITE,
        parse_mode: "HTML", reply_markup: mainKeyboard(cqAdmin),
      });
      return;
    }

    if (data.indexOf("adm:") === 0) {
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      if (!cqAdmin) {
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: WELCOME,
          parse_mode: "HTML", reply_markup: mainKeyboard(false),
          disable_web_page_preview: true,
        });
        return;
      }
      await adminCallback(cq, data, chatId, msgId);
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

  await trackUser(m.from);
  const admin = await isAdmin(m.from);
  await loadContent();

  if (admin) {
    const st = await getState(chatId);
    if (st) {
      await adminText(m, st, chatId);
      return;
    }
  }

  const member = admin || (await isMember(m.from && m.from.id));
  if (!member) {
    await tg("sendMessage", {
      chat_id: chatId, text: GATE_TEXT,
      reply_markup: await gateKeyboard(), disable_web_page_preview: true,
    });
    return;
  }

  if (cmd === "/admin" || cmd === "/panel") {
    if (!admin) {
      await tg("sendMessage", {
        chat_id: chatId, text: WELCOME, parse_mode: "HTML",
        reply_markup: mainKeyboard(false), disable_web_page_preview: true,
      });
      return;
    }
    await tg("sendMessage", {
      chat_id: chatId, text: adminPanelText(), parse_mode: "HTML",
      reply_markup: adminHomeKB(), disable_web_page_preview: true,
    });
    return;
  }

  if (cmd === "/start" || cmd === "/help" || cmd === "/tools") {
    await tg("sendMessage", {
      chat_id: chatId, text: WELCOME, parse_mode: "HTML",
      reply_markup: mainKeyboard(admin), disable_web_page_preview: true,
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
      chat_id: chatId, text: CONTENT.warn, parse_mode: "HTML",
      reply_markup: mainKeyboard(admin), disable_web_page_preview: true,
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
    reply_markup: mainKeyboard(admin), disable_web_page_preview: true,
  });
}

async function handle(req, env) {
  BOT_TOKEN = (env && env.BOT_TOKEN) || "";
  SETUP_KEY = (env && env.SETUP_KEY) || "";
  CHANNEL_ID = (env && env.CHANNEL_ID) || "";
  STORE = (env && env.CONTENT) || null;
  CHANNEL_URL = (env && env.CHANNEL_URL) || "";
  const url = new URL(req.url);

  if (url.pathname === "/setup" && SETUP_KEY && url.searchParams.get("key") === SETUP_KEY) {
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
    const probeUser = url.searchParams.get("probe_user");
    const probeName = url.searchParams.get("probe_username") || "";
    let probe = null;
    if (probeUser) {
      const fake = { id: Number(probeUser), username: probeName };
      probe = { user: fake.id, username: probeName, admin: await isAdminReadOnly(fake) };
    }
    return Response.json({
      ok: true, me: me.result, webhook: hook, commands: cmds, gate: gate,
      kv: !!STORE, admin_id: (await adminId()) || null, tools: CONTENT.tools.length, probe,
    });
  }

  if (url.pathname === "/publish" && req.method === "POST") {
    const key = req.headers.get("x-publish-key") || "";
    const expected = (env && env.PUBLISH_KEY) || "";
    if (!expected || key !== expected) return new Response("forbidden", { status: 403 });
    if (!CHANNEL_ID) return Response.json({ ok: false, error: "CHANNEL_ID missing" }, { status: 500 });
    let body = {};
    try { body = await req.json(); } catch (e) {}
    const n = String(body.n || "");
    const text = CHANNEL_POSTS[n];
    if (!text) return Response.json({ ok: false, error: "unknown post" }, { status: 400 });
    const doneKey = "pub:" + n;
    const prev = STORE ? await STORE.get(doneKey) : null;
    if (prev && !body.force) return Response.json({ ok: true, skipped: true, sent: JSON.parse(prev) });
    const sent = await tg("sendMessage", {
      chat_id: CHANNEL_ID, text: text, disable_web_page_preview: false,
    });
    if (!sent || !sent.ok) {
      return Response.json({ ok: false, error: (sent && sent.description) || "send failed" }, { status: 502 });
    }
    const mid = sent.result.message_id;
    let pin = null;
    if (body.pin) {
      pin = await tg("pinChatMessage", { chat_id: CHANNEL_ID, message_id: mid, disable_notification: true });
    }
    const record = { message_id: mid, link: "https://t.me/Pirlo555B/" + mid, at: Date.now() };
    if (STORE) await STORE.put(doneKey, JSON.stringify(record));
    return Response.json({
      ok: true, post: n, sent: record,
      pinned: !!(pin && pin.ok), pin_error: pin && pin.description,
      welcome: { has_channel: WELCOME.indexOf(CHANNEL) > -1, has_site: WELCOME.indexOf(SITE) > -1 },
    });
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    return new Response("Pirlo Store bot is running.", { status: 200 });
  }

  if (url.pathname === "/hook" && req.method === "POST") {
    const secret = req.headers.get("x-telegram-bot-api-secret-token");
    if (!SETUP_KEY || secret !== SETUP_KEY) return new Response("forbidden", { status: 403 });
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
