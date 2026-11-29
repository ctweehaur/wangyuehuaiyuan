// ==========================================================================
// 📚 《望月怀远》课文词典与逐句数据集 (data.js) - 五律八句对齐与古今义精修版
// 结构：共 8 句（四联），顶部声明 sectionUnit = "句"，与 analysis.js 1–8 完全对齐
// ==========================================================================

const lessonTitle = "望月怀远";
const sectionUnit = "句";

const lessonData = [
    // ===== 第1句（首联上句·起兴写景：辽阔的大海上升起一轮明月） =====
    ["海上", "hǎi shàng", "above the vast sea", "di atas lautan luas", "辽阔的大海之上"],
    ["生", "shēng", "rises (interchangeable with 升)", "terbit naik", "升起（通“升”）"],
    ["明月", "míng yuè", "the bright moon", "bulan purnama yang terang", "一轮明月"],
    ["，", "", "", ""],

    ["\n", "", "", ""], // 👈 第2句（首联下句·点题抒情：远隔天涯的亲友此刻正共同望着这轮明月）

    ["天涯", "tiān yá", "at the far ends of the earth", "di hujung dunia yang jauh", "天边，指极远的地方"],
    ["共", "gòng", "together / share", "bersama-sama menikmati", "共同、一起"],
    ["此时", "cǐ shí", "this very moment", "detik waktu ini", "这一时刻（指共同赏月的此刻）"],
    ["。", "", "", ""],

    ["\n", "", "", ""], // 👈 第3句（颔联上句·直抒相思：多情之人埋怨漫漫长夜难熬）

    ["情人", "qíng rén", "affectionate / loving people (separated loved ones)", "insan yang penyayang dan merindui", "古义：有情之人（指多情、重感情的思念者）\n今义：恋爱中的男女"],
    ["怨", "yuàn", "complain about / lament", "mengeluh / merungut tentang", "埋怨、怨恨"],
    ["遥夜", "yáo yè", "the long, endless night", "malam yang terasa begitu panjang", "漫漫长夜（遥：长远）"],
    ["，", "", "", ""],

    ["\n", "", "", ""], // 👈 第4句（颔联下句·直抒相思：整夜都涌起无尽的思念之情）

    ["竟夕", "jìng xī", "all night long / throughout the night", "sepanjang malam suntuk", "通宵、整夜（竟：终、整）"],
    ["起", "qǐ", "arises / wells up", "timbul / bangkit", "涌起、生出"],
    ["相思", "xiāng sī", "yearning and longing", "rasa rindu dendam", "思念之情"],
    ["。", "", "", ""],

    ["\n", "", "", ""], // 👈 第5句（颈联上句·室内动作：熄灭蜡烛，只因怜爱这满屋清辉的月光）

    ["灭烛", "miè zhú", "blowing out the candle", "memadamkan lilin", "熄灭蜡烛"],
    ["怜", "lián", "cherishing / loving", "kerana menyayangi dan mengagumi", "古义：爱惜、喜爱\n今义：可怜、同情"],
    ["光满", "guāng mǎn", "the moonlight filling the room", "cahaya bulan yang memenuhi ruang", "月光洒满室内外"],
    ["，", "", "", ""],

    ["\n", "", "", ""], // 👈 第6句（颈联下句·室外动作：披衣走出户外，忽觉夜露已打湿衣裳）

    ["披衣", "pī yī", "draping a coat over my shoulders", "menyarungkan baju ke bahu", "披上外衣（走出室外）"],
    ["觉", "jué", "feeling / noticing", "merasai", "感到、察觉"],
    ["露滋", "lù zī", "the night dew moistening and chilling", "embun malam mula membasahi dingin", "夜露润湿衣裳、寒意渐浓（滋：润湿、增添）"],
    ["。", "", "", ""],

    ["\n", "", "", ""], // 👈 第7句（尾联上句·奇思妙想：月光虽美却不能捧满双手相赠给你）

    ["不堪", "bù kān", "cannot / unable to (read bù kān)", "tidak mampu / tidak dapat", "古义：不能、不可\n今义：忍受不了"],
    ["盈手", "yíng shǒu", "filling both hands / a handful of", "memenuhi kedua-dua belah tapak tangan", "双手捧满（盈：满）"],
    ["赠", "zèng", "to present as a gift to you", "untuk dihadiahkan kepadamu", "赠送（给你）"],
    ["，", "", "", ""],

    ["\n", "", "", ""], // 👈 第8句（尾联下句·深情寄托：只好回到室内安睡，祈盼在梦中与你欢聚）

    ["还寝", "huán qǐn", "returning to bed to sleep (read huán qǐn)", "kembali masuk tidur", "回到室内安睡（还：返回，读 huán）"],
    ["梦", "mèng", "hoping to dream of", "berharap dapat bermimpi tentang", "梦见、在梦中相会"],
    ["佳期", "jiā qī", "a joyful reunion / happy meeting", "detik pertemuan semula yang indah", "欢聚的美好时刻"],
    ["。", "", "", ""],

    ["\n", "", "", ""], // 👈 出处（自动右对齐落款）

    ["（〔", "", "", ""],
    ["唐", "táng", "Tang Dynasty (618–907)", "Dinasti Tang", "", "u"],
    ["〕", "", "", ""],
    ["张九龄", "zhāng jiǔ líng", "Zhang Jiuling (Tang Dynasty poet and chancellor, 678–740)", "Zhang Jiuling", "", "u"],
    ["《", "", "", ""],
    ["望月怀远", "wàng yuè huái yuǎn", "Gazing at the Moon and Longing for a Distant Loved One", "Memandang Bulan dan Merindui Insan di Kejauhan"],
    ["》）", "", "", ""]
];
