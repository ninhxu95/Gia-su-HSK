/* Lời chào cho Thanh Hương (清香): popup hiện một lần mỗi khi mở app, mỗi lần một câu khác.

   THÊM CÂU MỚI: chép câu mẫu dưới đây, dán vào CUỐI danh sách (trước dấu "]"), nhớ dấu phẩy giữa các câu.
   Không cần sửa code: app tự đếm số câu. Không xóa hay đổi thứ tự câu cũ (app nhớ câu vừa hiện theo số thứ tự).

   Ý nghĩa từng trường:
     zh   chữ Hán (bấm vào để nghe đọc)
     py   pinyin có dấu thanh
     vi   câu tiếng Việt
     buoi null = câu chung, hiện mọi lúc; hoặc câu theo buổi:
          "sang" (5–11h) · "trua" (11–14h) · "chieu" (14–18h) · "toi" (18–22h) · "khuya" (22–5h)
          Trong buổi có câu riêng: nửa số lần chọn câu của buổi, nửa còn lại chọn câu chung.
     icon một emoji hiện to trong popup; bỏ trống ("" hoặc không ghi) thì dùng 💕

   Câu mẫu để sao chép:
  { zh: "清香，加油！", py: "Qīngxiāng, jiāyóu!", vi: "Thanh Hương ơi, cố lên nha!", buoi: null, icon: "💪" },
*/

const LOI_CHAO = [
  { zh: "别人追的是早班车，我追的是清香的早安。", py: "Biérén zhuī de shì zǎobānchē, wǒ zhuī de shì Qīngxiāng de zǎo'ān.", vi: "Người khác chạy theo chuyến xe sáng sớm, còn anh chỉ mong một câu chào sáng của Thanh Hương.", buoi: "sang", icon: "🚌" },
  { zh: "咖啡提的是神，清香提的是我一整天的心情。", py: "Kāfēi tí de shì shén, Qīngxiāng tí de shì wǒ yì zhěng tiān de xīnqíng.", vi: "Cà phê giúp tỉnh táo, còn Thanh Hương nâng tâm trạng cho anh cả ngày dài.", buoi: "sang", icon: "☕" },
  { zh: "阳光洒满的是窗台，早安只想先说给你听。", py: "Yángguāng sǎ mǎn de shì chuāngtái, zǎo'ān zhǐ xiǎng xiān shuō gěi nǐ tīng.", vi: "Nắng sớm phủ đầy bệ cửa, còn lời chào buổi sáng anh chỉ muốn nói với em đầu tiên.", buoi: "sang", icon: "🌅" },
  { zh: "午饭填饱的是胃，看到你填饱的是我的心。", py: "Wǔfàn tiánbǎo de shì wèi, kàndào nǐ tiánbǎo de shì wǒ de xīn.", vi: "Cơm trưa làm no bụng, còn thấy em mới làm ấm lòng anh.", buoi: "trua", icon: "🍱" },
  { zh: "中午休息的是眼睛，想清香却一刻没停。", py: "Zhōngwǔ xiūxi de shì yǎnjing, xiǎng Qīngxiāng què yíkè méi tíng.", vi: "Buổi trưa đôi mắt được nghỉ ngơi, nhưng nhớ Thanh Hương thì chẳng ngừng giây nào.", buoi: "trua", icon: "😌" },
  { zh: "外面晒的是太阳，我心疼的是没睡好的你。", py: "Wàimiàn shài de shì tàiyáng, wǒ xīnténg de shì méi shuì hǎo de nǐ.", vi: "Ngoài trời nắng gắt chang chang, nhưng anh chỉ xót em trưa nay ngủ chẳng đủ giấc.", buoi: "trua", icon: "😴" },
  { zh: "街上亮的是路灯，我等的是清香上线。", py: "Jiē shàng liàng de shì lùdēng, wǒ děng de shì Qīngxiāng shàngxiàn.", vi: "Ngoài phố sáng ánh đèn đường, còn anh chỉ đợi Thanh Hương online.", buoi: "toi", icon: "🏮" },
  { zh: "夜晚消散的是疲惫，陪着你的是我的偏爱。", py: "Yèwǎn xiāosàn de shì píbèi, péizhe nǐ de shì wǒ de piān'ài.", vi: "Màn đêm xua tan bao mệt mỏi, còn ở cạnh em là toàn bộ sự thiên vị của anh.", buoi: "toi", icon: "💝" },
  { zh: "晚风吹走的是烦恼，吹不走我想你的念头。", py: "Wǎnfēng chuī zǒu de shì fánnǎo, chuī bù zǒu wǒ xiǎng nǐ de niàntou.", vi: "Gió tối thổi bay bao muộn phiền, nhưng chẳng thổi bay nổi nỗi nhớ em trong anh.", buoi: "toi", icon: "🎐" },
  { zh: "夜空亮的是星星，我眼里亮的是晚安的你。", py: "Yèkōng liàng de shì xīngxing, wǒ yǎnlǐ liàng de shì wǎn'ān de nǐ.", vi: "Bầu trời đêm lấp lánh ánh sao, còn trong mắt anh chỉ có em trước giờ ngủ.", buoi: "khuya", icon: "🌠" },
  { zh: "熬夜刷的是单词，梦里见的都是清香。", py: "Áoyè shuā de shì dāncí, mènglǐ jiàn de dōu shì Qīngxiāng.", vi: "Thức khuya cày là từ vựng, còn trong mơ gặp toàn là Thanh Hương.", buoi: "khuya", icon: "💤" },
  { zh: "手机调暗的是屏幕，我对你的喜欢永不关机。", py: "Shǒujī tiáo àn de shì píngmù, wǒ duì nǐ de xǐhuān yǒng bù guānjī.", vi: "Điện thoại tối dần màn hình, nhưng thích em thì anh chẳng bao giờ tắt máy.", buoi: "khuya", icon: "📱" },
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
  { zh: "风吹过的是书页，吹进心里的都是清香。", py: "Fēng chuī guò de shì shūyè, chuī jìn xīnlǐ de dōu shì Qīngxiāng.", vi: "Gió lật qua là từng trang sách, còn thổi vào lòng anh lại toàn là Thanh Hương.", buoi: null, icon: "🍃" },
  { zh: "下午犯的是困，看到清香瞬间满血复活。", py: "Xiàwǔ fàn de shì kùn, kàndào Qīngxiāng shùnjiān mǎnxuè fùhuó.", vi: "Buổi chiều cơn buồn ngủ ập tới, nhưng thấy Thanh Hương là anh hồi máu tức thì.", buoi: "chieu", icon: "⚡" },
  { zh: "奶茶续的是命，清香续的是我一下午的甜。", py: "Nǎichá xù de shì mìng, Qīngxiāng xù de shì wǒ yí xiàwǔ de tián.", vi: "Trà sữa kéo dài năng lượng, còn Thanh Hương giữ ngọt cho anh suốt cả buổi chiều.", buoi: "chieu", icon: "🧋" },
  { zh: "斜阳照亮的是桌面，我想点亮的是你的下午。", py: "Xiéyáng zhàoliàng de shì zhuōmiàn, wǒ xiǎng diǎnliàng de shì nǐ de xiàwǔ.", vi: "Nắng chiều soi sáng mặt bàn, còn anh chỉ muốn làm sáng bừng buổi chiều của em.", buoi: "chieu", icon: "🌇" },
  { zh: "下午慢慢走的是时间，越来越浓的是想你。", py: "Xiàwǔ mànmàn zǒu de shì shíjiān, yuè lái yuè nóng de shì xiǎng nǐ.", vi: "Buổi chiều thời gian trôi thật chậm, chỉ có nỗi nhớ em là càng lúc càng đậm.", buoi: "chieu", icon: "⏰" }
];
