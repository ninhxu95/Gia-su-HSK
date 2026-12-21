/* Dữ liệu phát âm: bảng 4 thanh, thanh mẫu, vận mẫu, cặp âm dễ nhầm, biến điệu. */

/* Pinyin: bảng 4 thanh (chữ đại diện cho từng thanh để máy đọc) */
const TONE_TABLE = [
  { s:"ma",   p:["mā","má","mǎ","mà"],     c:["妈","麻","马","骂"] },
  { s:"ba",   p:["bā","bá","bǎ","bà"],     c:["八","拔","把","爸"] },
  { s:"mi",   p:["mī","mí","mǐ","mì"],     c:["咪","迷","米","密"] },
  { s:"yi",   p:["yī","yí","yǐ","yì"],     c:["衣","姨","椅","意"] },
  { s:"shi",  p:["shī","shí","shǐ","shì"], c:["诗","十","使","是"] },
  { s:"tang", p:["tāng","táng","tǎng","tàng"], c:["汤","糖","躺","烫"] },
  { s:"wen",  p:["wēn","wén","wěn","wèn"], c:["温","文","稳","问"] },
  { s:"qing", p:["qīng","qíng","qǐng","qìng"], c:["青","情","请","庆"] },
  { s:"fen",  p:["fēn","fén","fěn","fèn"], c:["分","坟","粉","份"] },
  { s:"tu",   p:["tū","tú","tǔ","tù"],     c:["突","图","土","兔"] },
  { s:"zhu",  p:["zhū","zhú","zhǔ","zhù"], c:["猪","竹","主","住"] },
  { s:"wu",   p:["wū","wú","wǔ","wù"],     c:["屋","无","五","雾"] },
  { s:"xi",   p:["xī","xí","xǐ","xì"],     c:["西","习","洗","细"] },
  { s:"hu",   p:["hū","hú","hǔ","hù"],     c:["呼","湖","虎","户"] },
  { s:"yan",  p:["yān","yán","yǎn","yàn"], c:["烟","盐","眼","燕"] },
  { s:"mao",  p:["māo","máo","mǎo","mào"], c:["猫","毛","卯","帽"] }
];

const INITIALS = [
  ["b","八","bā"],["p","怕","pà"],["m","妈","mā"],["f","发","fā"],["d","大","dà"],["t","他","tā"],["n","你","nǐ"],["l","来","lái"],
  ["g","哥","gē"],["k","看","kàn"],["h","好","hǎo"],["j","家","jiā"],["q","去","qù"],["x","学","xué"],
  ["zh","中","zhōng"],["ch","吃","chī"],["sh","是","shì"],["r","热","rè"],["z","字","zì"],["c","菜","cài"],["s","四","sì"],["y","有","yǒu"],["w","我","wǒ"]
];
const FINALS = [
  ["ai","爱","ài"],["ei","北","běi"],["ao","好","hǎo"],["ou","口","kǒu"],["an","安","ān"],["en","门","mén"],["ang","忙","máng"],["eng","冷","lěng"],["ong","中","zhōng"],["er","二","èr"],
  ["ia","家","jiā"],["ie","写","xiě"],["iao","小","xiǎo"],["iu","六","liù"],["ian","天","tiān"],["in","今","jīn"],["iang","想","xiǎng"],["ing","听","tīng"],
  ["ua","花","huā"],["uo","多","duō"],["uai","快","kuài"],["ui","对","duì"],["uan","晚","wǎn"],["un","春","chūn"],["uang","黄","huáng"],
  ["ü","女","nǚ"],["üe","月","yuè"],["üan","远","yuǎn"],["ün","云","yún"]
];

/* Cặp âm dễ nhầm */
const CONFUSABLE = [
  { nhom:"zh / z", pairs:[["主","zhǔ","组","zǔ"],["张","zhāng","脏","zāng"]], tip:"zh: uốn lưỡi lên vòm (gần 'tr' tiếng Việt). z: đầu lưỡi chạm chân răng, bật hơi nhẹ như 'ch' nhẹ." },
  { nhom:"ch / c",  pairs:[["出","chū","粗","cū"],["迟","chí","词","cí"]], tip:"ch: uốn lưỡi + bật hơi mạnh. c: đầu lưỡi sau răng + bật hơi mạnh (như 'ts')." },
  { nhom:"sh / s",  pairs:[["山","shān","三","sān"],["是","shì","四","sì"]], tip:"sh: uốn lưỡi (như 's' nặng miền Bắc đọc chuẩn). s: lưỡi thẳng, như 'x' tiếng Việt." },
  { nhom:"ü / u",   pairs:[["女","nǚ","努","nǔ"],["绿","lǜ","路","lù"]], tip:"ü: chu môi tròn nhưng lưỡi đặt như 'i' (gần 'uy' đọc liền). u: như 'u' tiếng Việt." }
];

const SANDHI = [
  { t:"3 + 3 → 2 + 3", d:"Hai thanh 3 đứng liền nhau: thanh 3 thứ nhất đọc thành thanh 2. Chữ viết vẫn giữ dấu thanh 3.",
    ex:[["你好","nǐ hǎo","→ ní hǎo"],["很好","hěn hǎo","→ hén hǎo"],["可以","kě yǐ","→ ké yǐ"]] },
  { t:"不 bù", d:"不 đọc bù; trước thanh 4 đổi thành bú.",
    ex:[["不是","bú shì","bù + thanh 4 → bú"],["不去","bú qù","bù + thanh 4 → bú"],["不好","bù hǎo","giữ bù"]] },
  { t:"一 yī", d:"Đứng một mình / đếm số / số thứ tự: yī. Trước thanh 4 → yí. Trước thanh 1, 2, 3 → yì.",
    ex:[["一个","yí ge","→ yí (trước thanh 4)"],["一天","yì tiān","→ yì (trước thanh 1)"],["第一","dì yī","giữ yī"]] },
  { t:"Thanh nhẹ", d:"Âm tiết thứ hai của nhiều từ đọc nhẹ, ngắn, không dấu: 妈妈 mā ma, 朋友 péng you, 东西 dōng xi.",
    ex:[["妈妈","mā ma","thanh nhẹ"],["朋友","péng you","thanh nhẹ"]] }
];

