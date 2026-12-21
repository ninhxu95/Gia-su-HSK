/* Lời chào đầu trang chủ cho Thanh Hương (清香): câu 1–12 dùng mọi lúc (buoi: null), câu 13–16 theo buổi sang/trua/toi/khuya.
   Chỉ số câu lưu ở S.lastGreeting: chỉ thêm câu vào cuối, không xóa hay đổi thứ tự. */

const LOI_CHAO = [
  { zh: "清香来啦！今天也是超级想你的一天。", py: "Qīngxiāng lái la! Jīntiān yě shì chāojí xiǎng nǐ de yì tiān.", vi: "Thanh Hương tới rồi à! Hôm nay cũng là một ngày nhớ em siêu nhiều đấy.", buoi: null },
  { zh: "别人打开的是网页，你打开的是我的偏爱。", py: "Biérén dǎkāi de shì wǎngyè, nǐ dǎkāi de shì wǒ de piān'ài.", vi: "Người khác mở ra là một trang web, còn em mở ra là toàn bộ sự thiên vị của anh.", buoi: null },
  { zh: "清香，你一出现，这个界面都变甜了。", py: "Qīngxiāng, nǐ yì chūxiàn, zhège jièmiàn dōu biàn tián le.", vi: "Thanh Hương ơi, em vừa xuất hiện là giao diện này ngọt hẳn lên rồi.", buoi: null },
  { zh: "你点开的不是应用，是我偷偷藏给你的温柔。", py: "Nǐ diǎnkāi de bú shì yìngyòng, shì wǒ tōutōu cáng gěi nǐ de wēnróu.", vi: "Thứ em vừa bấm vào không phải app đâu, mà là sự dịu dàng anh lén giấu riêng cho em.", buoi: null },
  { zh: "清香，世界很吵，但这里永远只哄你开心。", py: "Qīngxiāng, shìjiè hěn chǎo, dàn zhèlǐ yǒngyuǎn zhǐ hǒng nǐ kāixīn.", vi: "Thanh Hương ơi, thế giới ngoài kia ồn ào lắm, nhưng ở đây chỉ mãi dỗ em vui thôi.", buoi: null },
  { zh: "欢迎光临我的心上人，清香小朋友！", py: "Huānyíng guānglín wǒ de xīnshàngrén, Qīngxiāng xiǎopéngyǒu!", vi: "Chào mừng người thương trong lòng anh, bé Thanh Hương ghé chơi!", buoi: null },
  { zh: "叮！今日份的可爱已上线——清香。", py: "Dīng! Jīnrì fèn de kě'ài yǐ shàngxiàn — Qīngxiāng.", vi: "Ting! Phần dễ thương của hôm nay đã online — chính là Thanh Hương.", buoi: null },
  { zh: "系统提示：检测到全世界最美的清香正在登录。", py: "Xìtǒng tíshì: Jiǎncè dào quán shìjiè zuì měi de Qīngxiāng zhèngzài dēnglù.", vi: "Thông báo hệ thống: Phát hiện Thanh Hương xinh đẹp nhất thế giới đang đăng nhập.", buoi: null },
  { zh: "报告清香！我的电量100%，想你的程度也是100%。", py: "Bàogào Qīngxiāng! Wǒ de diànliàng bǎifēn zhī bǎi, xiǎng nǐ de chéngdù yě shì bǎifēn zhī bǎi.", vi: "Báo cáo Thanh Hương! Pin của anh 100%, mức độ nhớ em cũng 100%.", buoi: null },
  { zh: "哎呀，又被清香撞见我在偷偷想你了。", py: "Āiyā, yòu bèi Qīngxiāng zhuàngjiàn wǒ zài tōutōu xiǎng nǐ le.", vi: "Ái chà, lại bị Thanh Hương bắt gặp anh đang lén nhớ em rồi.", buoi: null },
  { zh: "今天有没有乖乖？不管怎样，我都最喜欢你，清香。", py: "Jīntiān yǒu méiyǒu guāiguāi? Bùguǎn zěnyàng, wǒ dōu zuì xǐhuān nǐ, Qīngxiāng.", vi: "Hôm nay có ngoan không nè? Dù thế nào thì anh vẫn thích em nhất, Thanh Hương.", buoi: null },
  { zh: "清香，记得喝水、记得吃饭，更要记得想我。", py: "Qīngxiāng, jìde hēshuǐ, jìde chīfàn, gèng yào jìde xiǎng wǒ.", vi: "Thanh Hương à, nhớ uống nước, nhớ ăn cơm, và nhớ nghĩ tới anh nữa nha.", buoi: null },
  { zh: "早安呀清香！今天的太阳，都没有你笑起来耀眼。", py: "Zǎo'ān ya Qīngxiāng! Jīntiān de tàiyáng, dōu méiyǒu nǐ xiào qǐlái yàoyǎn.", vi: "Chào buổi sáng Thanh Hương! Nắng hôm nay cũng chẳng rực rỡ bằng nụ cười của em.", buoi: "sang" },
  { zh: "中午好清香！累了就歇一歇，我一直都在。", py: "Zhōngwǔ hǎo Qīngxiāng! Lèi le jiù xiē yì xiē, wǒ yìzhí dōu zài.", vi: "Chào buổi trưa Thanh Hương! Mệt thì nghỉ một chút nha, anh vẫn luôn ở đây.", buoi: "trua" },
  { zh: "晚上好呀清香，今天辛苦了，抱抱你！", py: "Wǎnshàng hǎo ya Qīngxiāng, jīntiān xīnkǔ le, bàobào nǐ!", vi: "Chào buổi tối Thanh Hương, hôm nay em vất vả rồi, ôm em một cái nhé!", buoi: "toi" },
  { zh: "晚安前再来打卡一次：清香今天也超棒！", py: "Wǎn'ān qián zài lái dǎkǎ yí cì: Qīngxiāng jīntiān yě chāo bàng!", vi: "Trước khi ngủ check-in thêm lần nữa: Thanh Hương hôm nay giỏi lắm luôn!", buoi: "khuya" }
];
