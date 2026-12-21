/* Lời chào cho Thanh Hương (清香): popup hiện một lần mỗi khi mở app, mỗi lần một câu khác.

   THÊM CÂU MỚI: chép câu mẫu dưới đây, dán vào CUỐI danh sách (trước dấu "]"), nhớ dấu phẩy giữa các câu.
   Không cần sửa code: app tự đếm số câu. Không xóa hay đổi thứ tự câu cũ (app nhớ câu vừa hiện theo số thứ tự).

   Ý nghĩa từng trường:
     zh   chữ Hán (bấm vào để nghe đọc)
     py   pinyin có dấu thanh
     vi   câu tiếng Việt
     buoi null = câu chung, hiện mọi lúc; hoặc câu theo buổi:
          "sang" (5–11h) · "trua" (11–14h) · "toi" (18–22h) · "khuya" (22–5h)
          (14–18h là buổi chiều: chưa có câu riêng nên hiện câu chung)
          Trong buổi có câu riêng: nửa số lần chọn câu của buổi, nửa còn lại chọn câu chung.
     icon một emoji hiện to trong popup; bỏ trống ("" hoặc không ghi) thì dùng 💕

   Câu mẫu để sao chép:
  { zh: "清香，加油！", py: "Qīngxiāng, jiāyóu!", vi: "Thanh Hương ơi, cố lên nha!", buoi: null, icon: "💪" },
*/

const LOI_CHAO = [
  { zh: "清香来啦！今天也是超级想你的一天。", py: "Qīngxiāng lái la! Jīntiān yě shì chāojí xiǎng nǐ de yì tiān.", vi: "Thanh Hương tới rồi à! Hôm nay cũng là một ngày nhớ em siêu nhiều đấy.", buoi: null, icon: "🥰" },
  { zh: "别人打开的是网页，你打开的是我的偏爱。", py: "Biérén dǎkāi de shì wǎngyè, nǐ dǎkāi de shì wǒ de piān'ài.", vi: "Người khác mở ra là một trang web, còn em mở ra là toàn bộ sự thiên vị của anh.", buoi: null, icon: "💝" },
  { zh: "清香，你一出现，这个界面都变甜了。", py: "Qīngxiāng, nǐ yì chūxiàn, zhège jièmiàn dōu biàn tián le.", vi: "Thanh Hương ơi, em vừa xuất hiện là giao diện này ngọt hẳn lên rồi.", buoi: null, icon: "🍬" },
  { zh: "你点开的不是应用，是我偷偷藏给你的温柔。", py: "Nǐ diǎnkāi de bú shì yìngyòng, shì wǒ tōutōu cáng gěi nǐ de wēnróu.", vi: "Thứ em vừa bấm vào không phải app đâu, mà là sự dịu dàng anh lén giấu riêng cho em.", buoi: null, icon: "🎁" },
  { zh: "清香，世界很吵，但这里永远只哄你开心。", py: "Qīngxiāng, shìjiè hěn chǎo, dàn zhèlǐ yǒngyuǎn zhǐ hǒng nǐ kāixīn.", vi: "Thanh Hương ơi, thế giới ngoài kia ồn ào lắm, nhưng ở đây chỉ mãi dỗ em vui thôi.", buoi: null, icon: "🧸" },
  { zh: "欢迎光临我的心上人，清香小朋友！", py: "Huānyíng guānglín wǒ de xīnshàngrén, Qīngxiāng xiǎopéngyǒu!", vi: "Chào mừng người thương trong lòng anh, bé Thanh Hương ghé chơi!", buoi: null, icon: "🌸" },
  { zh: "叮！今日份的可爱已上线——清香。", py: "Dīng! Jīnrì fèn de kě'ài yǐ shàngxiàn — Qīngxiāng.", vi: "Ting! Phần dễ thương của hôm nay đã online — chính là Thanh Hương.", buoi: null, icon: "🔔" },
  { zh: "系统提示：检测到全世界最美的清香正在登录。", py: "Xìtǒng tíshì: Jiǎncè dào quán shìjiè zuì měi de Qīngxiāng zhèngzài dēnglù.", vi: "Thông báo hệ thống: Phát hiện Thanh Hương xinh đẹp nhất thế giới đang đăng nhập.", buoi: null, icon: "👑" },
  { zh: "报告清香！我的电量100%，想你的程度也是100%。", py: "Bàogào Qīngxiāng! Wǒ de diànliàng bǎifēn zhī bǎi, xiǎng nǐ de chéngdù yě shì bǎifēn zhī bǎi.", vi: "Báo cáo Thanh Hương! Pin của anh 100%, mức độ nhớ em cũng 100%.", buoi: null, icon: "🔋" },
  { zh: "哎呀，又被清香撞见我在偷偷想你了。", py: "Āiyā, yòu bèi Qīngxiāng zhuàngjiàn wǒ zài tōutōu xiǎng nǐ le.", vi: "Ái chà, lại bị Thanh Hương bắt gặp anh đang lén nhớ em rồi.", buoi: null, icon: "🙈" },
  { zh: "今天有没有乖乖？不管怎样，我都最喜欢你，清香。", py: "Jīntiān yǒu méiyǒu guāiguāi? Bùguǎn zěnyàng, wǒ dōu zuì xǐhuān nǐ, Qīngxiāng.", vi: "Hôm nay có ngoan không nè? Dù thế nào thì anh vẫn thích em nhất, Thanh Hương.", buoi: null, icon: "🐱" },
  { zh: "清香，记得喝水、记得吃饭，更要记得想我。", py: "Qīngxiāng, jìde hēshuǐ, jìde chīfàn, gèng yào jìde xiǎng wǒ.", vi: "Thanh Hương à, nhớ uống nước, nhớ ăn cơm, và nhớ nghĩ tới anh nữa nha.", buoi: null, icon: "🍵" },
  { zh: "早安呀清香！今天的太阳，都没有你笑起来耀眼。", py: "Zǎo'ān ya Qīngxiāng! Jīntiān de tàiyáng, dōu méiyǒu nǐ xiào qǐlái yàoyǎn.", vi: "Chào buổi sáng Thanh Hương! Nắng hôm nay cũng chẳng rực rỡ bằng nụ cười của em.", buoi: "sang", icon: "☀️" },
  { zh: "中午好清香！累了就歇一歇，我一直都在。", py: "Zhōngwǔ hǎo Qīngxiāng! Lèi le jiù xiē yì xiē, wǒ yìzhí dōu zài.", vi: "Chào buổi trưa Thanh Hương! Mệt thì nghỉ một chút nha, anh vẫn luôn ở đây.", buoi: "trua", icon: "🌤️" },
  { zh: "晚上好呀清香，今天辛苦了，抱抱你！", py: "Wǎnshàng hǎo ya Qīngxiāng, jīntiān xīnkǔ le, bàobào nǐ!", vi: "Chào buổi tối Thanh Hương, hôm nay em vất vả rồi, ôm em một cái nhé!", buoi: "toi", icon: "🤗" },
  { zh: "晚安前再来打卡一次：清香今天也超棒！", py: "Wǎn'ān qián zài lái dǎkǎ yí cì: Qīngxiāng jīntiān yě chāo bàng!", vi: "Trước khi ngủ check-in thêm lần nữa: Thanh Hương hôm nay giỏi lắm luôn!", buoi: "khuya", icon: "🌙" },
  { zh: "心电图跳的是频率，见到你跳的是心动。", py: "Xīndiàntú tiào de shì pínlǜ, jiàndào nǐ tiào de shì xīndòng.", vi: "Điện tâm đồ nhảy theo tần số, còn gặp em là nhịp tim rung động.", buoi: null, icon: "💓" },
  { zh: "别人背的是生词，我记住的都是你的名字。", py: "Biérén bèi de shì shēngcí, wǒ jìzhù de dōu shì nǐ de míngzi.", vi: "Người khác học thuộc là từ mới, còn anh ghi nhớ toàn là tên em.", buoi: null, icon: "📝" },
  { zh: "书上写的是语法，心里装的都是清香。", py: "Shū shàng xiě de shì yǔfǎ, xīnlǐ zhuāng de dōu shì Qīngxiāng.", vi: "Trong sách viết là ngữ pháp, còn trong lòng anh chứa toàn Thanh Hương.", buoi: null, icon: "📖" },
  { zh: "你学的是中文，我学会的是怎么更爱你。", py: "Nǐ xué de shì Zhōngwén, wǒ xuéhuì de shì zěnme gèng ài nǐ.", vi: "Em đang học tiếng Trung, còn anh học được cách yêu em nhiều hơn.", buoi: null, icon: "💞" },
  { zh: "屏幕亮的是课程，你亮的是我的世界。", py: "Píngmù liàng de shì kèchéng, nǐ liàng de shì wǒ de shìjiè.", vi: "Màn hình sáng lên là bài học, còn em xuất hiện là cả thế giới anh bừng sáng.", buoi: null, icon: "🌟" },
  { zh: "汉语有四个声调，想你只有最高那一声。", py: "Hànyǔ yǒu sì gè shēngdiào, xiǎng nǐ zhǐyǒu zuì gāo nà yì shēng.", vi: "Tiếng Trung có bốn thanh điệu, nhưng nhớ em chỉ có một thanh cao nhất thôi.", buoi: null, icon: "🎵" },
  { zh: "别人攒的是积分，我攒的是见你的倒计时。", py: "Biérén zǎn de shì jīfēn, wǒ zǎn de shì jiàn nǐ de dàojìshí.", vi: "Người khác tích lũy là điểm số, còn anh tích góp là đếm ngược ngày gặp em.", buoi: null, icon: "⏳" },
  { zh: "代码写的是逻辑，写给你的是全部偏心。", py: "Dàimǎ xiě de shì luójí, xiě gěi nǐ de shì quánbù piānxīn.", vi: "Code viết ra là logic, còn viết cho em là toàn bộ sự thiên vị.", buoi: null, icon: "💻" },
  { zh: "词典里最难的是笔画，我眼里最美的是清香。", py: "Cídiǎn lǐ zuì nán de shì bǐhuà, wǒ yǎnlǐ zuì měi de shì Qīngxiāng.", vi: "Trong từ điển khó nhất là nét chữ, còn trong mắt anh đẹp nhất là Thanh Hương.", buoi: null, icon: "🖌️" },
  { zh: "你打开的是学习页，我偷偷存下的是你的笑。", py: "Nǐ dǎkāi de shì xuéxí yè, wǒ tōutōu cún xià de shì nǐ de xiào.", vi: "Em mở ra là trang học bài, còn anh lén lưu lại là nụ cười của em.", buoi: null, icon: "📸" },
  { zh: "天气有阴晴圆缺，我对清香永远是晴天。", py: "Tiānqì yǒu yīn qíng yuán quē, wǒ duì Qīngxiāng yǒngyuǎn shì qíngtiān.", vi: "Thời tiết còn có nắng mưa sớm chiều, chứ với Thanh Hương anh lúc nào cũng là ngày nắng.", buoi: null, icon: "🌕" },
  { zh: "刷题追求的是满分，我的满分早就给了你。", py: "Shuātí zhuīqiú de shì mǎnfēn, wǒ de mǎnfēn zǎo jiù gěi le nǐ.", vi: "Làm bài là để đạt điểm tuyệt đối, nhưng điểm tối đa của anh sớm đã dành hết cho em.", buoi: null, icon: "💯" },
  { zh: "今天打卡的是进步，一辈子想打卡的是你。", py: "Jīntiān dǎkǎ de shì jìnbù, yíbèizi xiǎng dǎkǎ de shì nǐ.", vi: "Hôm nay em check-in sự tiến bộ, còn cả đời anh chỉ muốn check-in bên em.", buoi: null, icon: "✅" },
  { zh: "风吹过的是书页，吹进心里的都是清香。", py: "Fēng chuī guò de shì shūyè, chuī jìn xīnlǐ de dōu shì Qīngxiāng.", vi: "Gió lật qua là từng trang sách, còn thổi vào lòng anh lại toàn là Thanh Hương.", buoi: null, icon: "🍃" }
];
