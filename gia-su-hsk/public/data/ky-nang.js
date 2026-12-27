/* Dữ liệu kỹ năng: WRITING, SPEAKING, LISTENING, READING; gắn cấp và thêm bài cho người mới. */

const WRITING = {
  /* Dạng 1 — HSK 4 phần 1: sắp xếp từ thành câu */
  sapxep: [
    { id:"sx1", ten:"Đề 1", items:[
      { words:["把","请","护照","带好"], dap:"请把护照带好" },
      { words:["被","我的手机","弟弟","弄坏了"], dap:"我的手机被弟弟弄坏了" },
      { words:["比","今年夏天","去年","热多了"], dap:"今年夏天比去年热多了" },
      { words:["是","他","坐地铁","来的"], dap:"他是坐地铁来的" } ] },
    { id:"sx2", ten:"Đề 2", items:[
      { words:["过","我","没","去","长城"], dap:"我没去过长城" },
      { words:["墙上","挂着","一张","地图"], dap:"墙上挂着一张地图" },
      { words:["对","我","很感兴趣","中国文化"], dap:"我对中国文化很感兴趣" },
      { words:["提高了","他的","很多","汉语水平"], dap:"他的汉语水平提高了很多" } ] }
  ],
  /* Dạng 2 — HSK 4 phần 2: nhìn tranh, dùng từ cho sẵn viết câu */
  tranh: [
    { id:"tr1", ten:"Đề 1", items:[
      { tranh:"🏃‍♀️🌳🌅", mo:"Một cô gái đang chạy bộ trong công viên lúc sáng sớm.", tu:"锻炼", p:"duàn liàn" },
      { tranh:"🧳✈️⏰", mo:"Một người kéo vali ở sân bay, nhìn đồng hồ sốt ruột.", tu:"航班", p:"háng bān" },
      { tranh:"🤒🛏️🤧", mo:"Một bạn nhỏ nằm trên giường, vừa ho vừa sốt.", tu:"感冒", p:"gǎn mào" } ] },
    { id:"tr2", ten:"Đề 2", items:[
      { tranh:"👧🎹🎶", mo:"Một bé gái đang ngồi chơi đàn piano.", tu:"钢琴", p:"gāng qín" },
      { tranh:"🚗🚕🚙🚌", mo:"Đường phố đông nghẹt xe vào giờ tan tầm.", tu:"堵车", p:"dǔ chē" },
      { tranh:"👫📸🏯", mo:"Hai người bạn chụp ảnh trước Vạn Lý Trường Thành.", tu:"照片", p:"zhào piàn" } ] }
  ],
  /* Dạng nâng cao — đoạn văn 80–100 chữ, viết từng bước */
  doan: [
    { id:"dv1", ten:"Một chuyến du lịch đáng nhớ", de:"以“一次难忘的旅游”为题，写一段80–100字的短文。",
      tu:["旅游","景色","照片","迷路","导游"], y:["Đi đâu, khi nào, với ai?","Ở đó đã làm gì, thấy gì?","Có chuyện gì đặc biệt xảy ra?","Cảm nghĩ của bạn sau chuyến đi"] },
    { id:"dv2", ten:"Cách tôi giảm áp lực", de:"以“我是怎么放松的”为题，写一段80–100字的短文。",
      tu:["压力","放松","锻炼","习惯","健康"], y:["Áp lực của bạn đến từ đâu?","Bạn thường làm gì để thư giãn?","Thói quen đó giúp bạn thế nào?","Lời khuyên cho người khác"] }
  ]
};

const SPEAKING = [
  { chu:"Giới thiệu bản thân", q:{h:"请你介绍一下你自己。",p:"qǐng nǐ jiè shào yí xià nǐ zì jǐ",n:"Hãy giới thiệu về bản thân bạn."}, tu:["叫","今年","性格","爱好"], t:90 },
  { chu:"Gia đình", q:{h:"你的家里有几口人？他们做什么工作？",p:"nǐ de jiā lǐ yǒu jǐ kǒu rén tā men zuò shén me gōng zuò",n:"Nhà bạn có mấy người? Họ làm nghề gì?"}, tu:["父亲","母亲","医生","公司"], t:90 },
  { chu:"Sở thích", q:{h:"你有什么爱好？为什么喜欢？",p:"nǐ yǒu shén me ài hào wèi shén me xǐ huan",n:"Bạn có sở thích gì? Vì sao thích?"}, tu:["爱好","因为","放松","兴趣"], t:90 },
  { chu:"Sở thích", q:{h:"周末你一般做什么？",p:"zhōu mò nǐ yì bān zuò shén me",n:"Cuối tuần bạn thường làm gì?"}, tu:["一般","有时候","散步","打扫"], t:90 },
  { chu:"Công việc", q:{h:"你现在做什么工作？你喜欢你的工作吗？",p:"nǐ xiàn zài zuò shén me gōng zuò nǐ xǐ huan nǐ de gōng zuò ma",n:"Hiện bạn làm công việc gì? Bạn có thích công việc của mình không?"}, tu:["负责","经验","同事","加班"], t:120 },
  { chu:"Học tập", q:{h:"你为什么学习汉语？",p:"nǐ wèi shén me xué xí hàn yǔ",n:"Vì sao bạn học tiếng Trung?"}, tu:["因为","对…感兴趣","提高","以后"], t:90 },
  { chu:"Du lịch", q:{h:"你去过哪些地方旅游？印象最深的是哪里？",p:"nǐ qù guo nǎ xiē dì fang lǚ yóu yìn xiàng zuì shēn de shì nǎ lǐ",n:"Bạn đã từng du lịch những nơi nào? Ấn tượng nhất là đâu?"}, tu:["去过","景色","印象","难忘"], t:120 },
  { chu:"Du lịch", q:{h:"如果有一个长假，你想去哪里？为什么？",p:"rú guǒ yǒu yí ge cháng jià nǐ xiǎng qù nǎ lǐ wèi shén me",n:"Nếu có một kỳ nghỉ dài, bạn muốn đi đâu? Vì sao?"}, tu:["如果","打算","护照","签证"], t:120 },
  { chu:"Sức khỏe", q:{h:"你觉得怎样才能保持身体健康？",p:"nǐ jué de zěn yàng cái néng bǎo chí shēn tǐ jiàn kāng",n:"Theo bạn làm thế nào mới giữ được sức khỏe?"}, tu:["锻炼","习惯","早睡早起","少吃"], t:120 },
  { chu:"Cuộc sống", q:{h:"工作压力大的时候，你怎么放松？",p:"gōng zuò yā lì dà de shí hou nǐ zěn me fàng sōng",n:"Khi áp lực công việc lớn, bạn thư giãn thế nào?"}, tu:["压力","放松","听音乐","聊天"], t:120 }
];

/* Nghe: ai = "nam" | "nu" (máy đổi cao độ giọng). Câu hỏi: mc (chọn đáp án) hoặc fill (điền từ) */
const LISTENING = [
  { id:"ls1", ten:"Chuyến bay bị hoãn", chu:"Du lịch",
    lines:[
      { ai:"nu", h:"先生您好，请问有什么可以帮您？", p:"xiān sheng nín hǎo qǐng wèn yǒu shén me kě yǐ bāng nín", n:"Chào anh, xin hỏi tôi có thể giúp gì cho anh?" },
      { ai:"nam", h:"我的航班推迟了，我想知道几点能起飞。", p:"wǒ de háng bān tuī chí le wǒ xiǎng zhī dào jǐ diǎn néng qǐ fēi", n:"Chuyến bay của tôi bị hoãn, tôi muốn biết mấy giờ có thể cất cánh." },
      { ai:"nu", h:"因为下大雨，飞机要晚两个小时，大概五点起飞。", p:"yīn wèi xià dà yǔ fēi jī yào wǎn liǎng ge xiǎo shí dà gài wǔ diǎn qǐ fēi", n:"Vì mưa to, máy bay sẽ muộn hai tiếng, khoảng 5 giờ cất cánh." },
      { ai:"nam", h:"好的，那我先去吃点东西。谢谢！", p:"hǎo de nà wǒ xiān qù chī diǎn dōng xi xiè xie", n:"Vâng, vậy tôi đi ăn chút gì trước. Cảm ơn!" } ],
    qs:[
      { k:"mc", q:{h:"航班为什么推迟了？",p:"háng bān wèi shén me tuī chí le",n:"Vì sao chuyến bay bị hoãn?"}, o:[["下大雨","xià dà yǔ"],["飞机坏了","fēi jī huài le"],["堵车","dǔ chē"],["司机病了","sī jī bìng le"]], a:0, gt:"Nhân viên nói 因为下大雨 (vì mưa to)." },
      { k:"mc", q:{h:"飞机大概几点起飞？",p:"fēi jī dà gài jǐ diǎn qǐ fēi",n:"Máy bay khoảng mấy giờ cất cánh?"}, o:[["三点","sān diǎn"],["五点","wǔ diǎn"],["两点","liǎng diǎn"],["七点","qī diǎn"]], a:1, gt:"大概五点起飞. Chú ý 两个小时 là số giờ bị muộn, không phải giờ bay." },
      { k:"fill", q:{h:"飞机要晚___个小时。",n:"Máy bay sẽ muộn ___ tiếng."}, a:["两","2","liang","二"], gt:"两个小时 — hai tiếng. Trước lượng từ dùng 两, không dùng 二." } ] },
  { id:"ls2", ten:"Hẹn đi xem phim", chu:"Sở thích",
    lines:[
      { ai:"nam", h:"小美，这个周末你有空吗？", p:"xiǎo měi zhè ge zhōu mò nǐ yǒu kòng ma", n:"Tiểu Mỹ, cuối tuần này em có rảnh không?" },
      { ai:"nu", h:"星期六上午我要打扫房间，下午有空。", p:"xīng qī liù shàng wǔ wǒ yào dǎ sǎo fáng jiān xià wǔ yǒu kòng", n:"Sáng thứ Bảy em phải dọn phòng, buổi chiều thì rảnh." },
      { ai:"nam", h:"那我们下午去看电影吧，听说那个电影非常精彩。", p:"nà wǒ men xià wǔ qù kàn diàn yǐng ba tīng shuō nà ge diàn yǐng fēi cháng jīng cǎi", n:"Vậy chiều mình đi xem phim nhé, nghe nói phim đó rất hay." },
      { ai:"nu", h:"好啊！看完电影我们再去吃火锅。", p:"hǎo a kàn wán diàn yǐng wǒ men zài qù chī huǒ guō", n:"Được đó! Xem phim xong mình đi ăn lẩu nữa." } ],
    qs:[
      { k:"mc", q:{h:"女的星期六上午要做什么？",p:"nǚ de xīng qī liù shàng wǔ yào zuò shén me",n:"Sáng thứ Bảy người nữ phải làm gì?"}, o:[["打扫房间","dǎ sǎo fáng jiān"],["看电影","kàn diàn yǐng"],["上班","shàng bān"],["去超市","qù chāo shì"]], a:0, gt:"星期六上午我要打扫房间. Xem phim là buổi chiều." },
      { k:"mc", q:{h:"他们看完电影以后去做什么？",p:"tā men kàn wán diàn yǐng yǐ hòu qù zuò shén me",n:"Xem phim xong họ đi làm gì?"}, o:[["散步","sàn bù"],["吃火锅","chī huǒ guō"],["回家","huí jiā"],["喝咖啡","hē kā fēi"]], a:1, gt:"看完电影我们再去吃火锅. 再 = rồi mới, sau đó." },
      { k:"fill", q:{h:"听说那个电影非常___。",n:"Nghe nói bộ phim đó rất ___."}, a:["精彩","jingcai"], gt:"精彩 jīngcǎi — đặc sắc, hay." } ] },
  { id:"ls3", ten:"Bị cảm vì làm việc quá sức", chu:"Sức khỏe",
    lines:[
      { ai:"nu", h:"你怎么了？脸色不太好。", p:"nǐ zěn me le liǎn sè bú tài hǎo", n:"Anh sao vậy? Sắc mặt không được tốt lắm." },
      { ai:"nam", h:"我感冒了，咳嗽得很厉害，昨天晚上还发烧了。", p:"wǒ gǎn mào le ké sou de hěn lì hai zuó tiān wǎn shang hái fā shāo le", n:"Anh bị cảm, ho rất nặng, tối qua còn bị sốt." },
      { ai:"nu", h:"你最好去医院看看，别再加班了。", p:"nǐ zuì hǎo qù yī yuàn kàn kan bié zài jiā bān le", n:"Tốt nhất anh nên đi bệnh viện khám, đừng tăng ca nữa." },
      { ai:"nam", h:"好，我下午就去，明天跟经理请一天假。", p:"hǎo wǒ xià wǔ jiù qù míng tiān gēn jīng lǐ qǐng yì tiān jià", n:"Ừ, chiều nay anh đi luôn, mai xin giám đốc nghỉ một ngày." } ],
    qs:[
      { k:"mc", q:{h:"男的怎么了？",p:"nán de zěn me le",n:"Người nam bị làm sao?"}, o:[["感冒了","gǎn mào le"],["迷路了","mí lù le"],["加班太累","jiā bān tài lèi"],["没睡觉","méi shuì jiào"]], a:0, gt:"我感冒了，咳嗽得很厉害." },
      { k:"mc", q:{h:"男的明天要做什么？",p:"nán de míng tiān yào zuò shén me",n:"Ngày mai người nam định làm gì?"}, o:[["去上班","qù shàng bān"],["请假","qǐng jià"],["去旅游","qù lǚ yóu"],["开会","kāi huì"]], a:1, gt:"明天跟经理请一天假 — xin nghỉ một ngày." },
      { k:"fill", q:{h:"我感冒了，___得很厉害。",n:"Anh bị cảm, ___ rất nặng."}, a:["咳嗽","kesou"], gt:"咳嗽 késou — ho. 得很厉害 là bổ ngữ trình độ." } ] }
];

/* Đọc: t = mảng từ [chữ, pinyin, nghĩa]; chuỗi đơn là dấu câu.
   Câu hỏi: mc, tf (đúng/sai), word (chọn từ điền chỗ trống), order (sắp xếp câu theo thứ tự bài) */
const READING = [
  { id:"rd1", ten:"Một cuối tuần vui vẻ", chu:"Sở thích",
    t:[["上个","shàng ge","trước"],["周末","zhōu mò","cuối tuần"],"，",["我","wǒ","tôi"],["和","hé","và"],["朋友","péng you","bạn bè"],["去","qù","đi"],["公园","gōng yuán","công viên"],["散步","sàn bù","đi dạo"],"。",
       ["那天","nà tiān","hôm đó"],["天气","tiān qì","thời tiết"],["很","hěn","rất"],["好","hǎo","tốt"],"，",["公园","gōng yuán","công viên"],["里","lǐ","trong"],["的","de","(trợ từ)"],["人","rén","người"],["很","hěn","rất"],["多","duō","nhiều"],"。",
       ["我们","wǒ men","chúng tôi"],["拍了","pāi le","đã chụp"],["很多","hěn duō","rất nhiều"],["照片","zhào piàn","ảnh"],"，",["还","hái","còn"],["看了","kàn le","đã xem"],["一场","yì chǎng","một trận"],["足球","zú qiú","bóng đá"],["比赛","bǐ sài","trận đấu"],"。",
       ["比赛","bǐ sài","trận đấu"],["非常","fēi cháng","vô cùng"],["精彩","jīng cǎi","đặc sắc"],"，",["我们","wǒ men","chúng tôi"],["都","dōu","đều"],["很","hěn","rất"],["高兴","gāo xìng","vui"],"。",
       ["回家","huí jiā","về nhà"],["以后","yǐ hòu","sau khi"],"，",["我","wǒ","tôi"],["觉得","jué de","cảm thấy"],["很","hěn","rất"],["累","lèi","mệt"],"，",["但是","dàn shì","nhưng"],["心情","xīn qíng","tâm trạng"],["很","hěn","rất"],["好","hǎo","tốt"],"。"],
    dich:"Cuối tuần trước, tôi và bạn đi dạo công viên. Hôm đó thời tiết rất đẹp, trong công viên rất đông người. Chúng tôi chụp rất nhiều ảnh, còn xem một trận bóng đá. Trận đấu rất hay, chúng tôi đều rất vui. Về nhà xong tôi thấy rất mệt, nhưng tâm trạng rất tốt.",
    qs:[
      { k:"mc", q:{h:"他们在公园里做了什么？",p:"tā men zài gōng yuán lǐ zuò le shén me",n:"Họ đã làm gì trong công viên?"}, o:[["拍照片和看比赛","pāi zhào piàn hé kàn bǐ sài"],["打扫房间","dǎ sǎo fáng jiān"],["弹钢琴","tán gāng qín"],["游泳","yóu yǒng"]], a:0, gt:"我们拍了很多照片，还看了一场足球比赛." },
      { k:"tf", q:{h:"那天公园里的人很少。",p:"nà tiān gōng yuán lǐ de rén hěn shǎo",n:"Hôm đó trong công viên rất ít người."}, a:false, gt:"Bài viết 公园里的人很多 (rất nhiều người)." },
      { k:"tf", q:{h:"回家以后，他觉得很累。",p:"huí jiā yǐ hòu tā jué de hěn lèi",n:"Sau khi về nhà, anh ấy thấy rất mệt."}, a:true, gt:"回家以后，我觉得很累." },
      { k:"word", q:{h:"比赛非常___，我们都很高兴。",n:"Trận đấu rất ___, chúng tôi đều rất vui."}, o:["精彩","健康","准时","年轻"], a:0, gt:"精彩 (đặc sắc) dùng cho trận đấu, phim, biểu diễn." },
      { k:"order", q:{n:"Sắp xếp các câu theo đúng thứ tự trong bài"}, s:["上个周末我和朋友去公园散步","我们拍了很多照片","回家以后我觉得很累"], gt:"Bài kể theo trình tự thời gian: đi → làm gì → về nhà." } ] },
  { id:"rd2", ten:"Tin tuyển dụng", chu:"Công việc",
    t:[["我们","wǒ men","chúng tôi"],["公司","gōng sī","công ty"],["正在","zhèng zài","đang"],["招聘","zhāo pìn","tuyển dụng"],["一名","yì míng","một (người)"],["汉语","hàn yǔ","tiếng Hán"],["翻译","fān yì","phiên dịch"],"。",
       ["要求","yāo qiú","yêu cầu"],"：",["大学","dà xué","đại học"],["毕业","bì yè","tốt nghiệp"],"，",["有","yǒu","có"],["两年","liǎng nián","hai năm"],["以上","yǐ shàng","trở lên"],["工作","gōng zuò","làm việc"],["经验","jīng yàn","kinh nghiệm"],"，",["性格","xìng gé","tính cách"],["开朗","kāi lǎng","cởi mở"],"，",["能","néng","có thể"],["经常","jīng cháng","thường xuyên"],["出差","chū chāi","đi công tác"],"。",
       ["工作","gōng zuò","công việc"],["时间","shí jiān","thời gian"],["是","shì","là"],["周一","zhōu yī","thứ Hai"],["到","dào","đến"],["周五","zhōu wǔ","thứ Sáu"],"，",["有时候","yǒu shí hou","đôi khi"],["需要","xū yào","cần"],["加班","jiā bān","tăng ca"],"，",["公司","gōng sī","công ty"],["会","huì","sẽ"],["给","gěi","trả, cho"],["加班费","jiā bān fèi","tiền tăng ca"],"。",
       ["有","yǒu","có"],["兴趣","xìng qù","hứng thú"],["的","de","(trợ từ)"],["人","rén","người"],["请","qǐng","xin mời"],["在","zài","vào"],["本月","běn yuè","tháng này"],["二十号","èr shí hào","ngày 20"],["以前","yǐ qián","trước"],["发","fā","gửi"],["邮件","yóu jiàn","email"],["给","gěi","cho"],["王经理","wáng jīng lǐ","giám đốc Vương"],"。"],
    dich:"Công ty chúng tôi đang tuyển một phiên dịch tiếng Trung. Yêu cầu: tốt nghiệp đại học, có từ hai năm kinh nghiệm làm việc, tính cách cởi mở, có thể thường xuyên đi công tác. Thời gian làm việc từ thứ Hai đến thứ Sáu, đôi khi cần tăng ca, công ty sẽ trả tiền tăng ca. Ai quan tâm xin gửi email cho giám đốc Vương trước ngày 20 tháng này.",
    qs:[
      { k:"mc", q:{h:"这个工作有什么要求？",p:"zhè ge gōng zuò yǒu shén me yāo qiú",n:"Công việc này có yêu cầu gì?"}, o:[["有工作经验","yǒu gōng zuò jīng yàn"],["会弹钢琴","huì tán gāng qín"],["不能出差","bù néng chū chāi"],["每天加班","měi tiān jiā bān"]], a:0, gt:"有两年以上工作经验." },
      { k:"tf", q:{h:"这个工作周末也要上班。",p:"zhè ge gōng zuò zhōu mò yě yào shàng bān",n:"Công việc này cuối tuần cũng phải đi làm."}, a:false, gt:"工作时间是周一到周五 — chỉ từ thứ Hai đến thứ Sáu." },
      { k:"tf", q:{h:"加班的话，公司会给钱。",p:"jiā bān de huà gōng sī huì gěi qián",n:"Nếu tăng ca, công ty sẽ trả tiền."}, a:true, gt:"公司会给加班费." },
      { k:"word", q:{h:"有兴趣的人请在二十号以前发___给王经理。",n:"Ai quan tâm xin gửi ___ cho giám đốc Vương trước ngày 20."}, o:["邮件","护照","签证","照片"], a:0, gt:"发邮件 — gửi email." },
      { k:"order", q:{n:"Sắp xếp các câu theo đúng thứ tự trong bài"}, s:["我们公司正在招聘一名汉语翻译","工作时间是周一到周五","有兴趣的人请发邮件给王经理"], gt:"Tin tuyển dụng: vị trí → điều kiện làm việc → cách ứng tuyển." } ] }
];

/* ============================================================
   NỘI DUNG THEO CẤP: gắn lv cho bài cũ + bài mới cho người mới học
   ============================================================ */
/* ---------- Viết ---------- */
WRITING.sapxep.forEach(d => d.lv = 4);
WRITING.tranh.forEach(d => d.lv = 4);
WRITING.doan.forEach(d => d.lv = 4);
WRITING.sapxep.unshift(
  { id:"sxa", lv:1, ten:"HSK 1", items:[
    { words:["是","我","越南人"], dap:"我是越南人" },
    { words:["在","我","家","吃饭"], dap:"我在家吃饭" },
    { words:["想","我","喝","水"], dap:"我想喝水" },
    { words:["吗","你","汉语","会说"], dap:"你会说汉语吗" } ] },
  { id:"sxb", lv:2, ten:"HSK 2", items:[
    { words:["比","今天","昨天","热"], dap:"今天比昨天热" },
    { words:["去过","我","上海"], dap:"我去过上海" },
    { words:["正在","他","睡觉","呢"], dap:"他正在睡觉呢" },
    { words:["得","她","唱","很好听"], dap:"她唱得很好听" } ] },
  { id:"sxc", lv:3, ten:"HSK 3", items:[
    { words:["把","我","门","关上了"], dap:"我把门关上了" },
    { words:["越来越","天气","热了"], dap:"天气越来越热了" },
    { words:["一边","一边","他","唱歌","跳舞"], dap:"他一边唱歌一边跳舞", alt:["他一边跳舞一边唱歌"] },
    { words:["被","我的书","借走了","朋友"], dap:"我的书被朋友借走了" } ] }
);
WRITING.sapxep.push(
  { id:"sxd", lv:1, ten:"Bản thân, gia đình", items:[
    { words:["二十","今年","岁","我"], dap:"我今年二十岁", alt:["今年我二十岁"] },
    { words:["越南","我","来自"], dap:"我来自越南" },
    { words:["爸爸","是","我的","这"], dap:"这是我的爸爸" },
    { words:["四口","我家","人","有"], dap:"我家有四口人" } ] },
  { id:"sxe", lv:1, ten:"Học tập, công việc", items:[
    { words:["汉语","在大学","学习","我"], dap:"我在大学学习汉语" },
    { words:["每天","两个小时","学习","我"], dap:"我每天学习两个小时", alt:["每天我学习两个小时"] },
    { words:["公司","他","工作","在"], dap:"他在公司工作" },
    { words:["工作","我","我的","喜欢"], dap:"我喜欢我的工作" } ] },
  { id:"sxf", lv:1, ten:"Ăn uống, mua sắm", items:[
    { words:["水果","吃","我","喜欢"], dap:"我喜欢吃水果" },
    { words:["热水","吗","你们","有"], dap:"你们有热水吗" },
    { words:["一件","我","衣服","想买"], dap:"我想买一件衣服" },
    { words:["多少","苹果","钱","这个"], dap:"这个苹果多少钱" } ] },
  { id:"sxg", lv:1, ten:"Thời gian, đi lại", items:[
    { words:["星期一","今天","是"], dap:"今天是星期一" },
    { words:["去","明天","北京","我"], dap:"我明天去北京", alt:["明天我去北京"] },
    { words:["学校","我","去","坐公交车"], dap:"我坐公交车去学校", alt:["我去学校坐公交车"] },
    { words:["吧","坐地铁","我们","去"], dap:"我们坐地铁去吧", alt:["我们去坐地铁吧"] } ] },
  { id:"sxh", lv:1, ten:"Thời tiết, sức khỏe, lời mời", items:[
    { words:["很好","今天","天气"], dap:"今天天气很好", alt:["天气今天很好"] },
    { words:["累","我","有点儿","今天"], dap:"我今天有点儿累", alt:["今天我有点儿累"] },
    { words:["休息","要","你","多"], dap:"你要多休息" },
    { words:["去看电影","我们","吧","一起"], dap:"我们一起去看电影吧" } ] }
);
/* Dạng HSK 3 phần Viết 2: nhìn pinyin, viết chữ Hán vào chỗ trống */
WRITING.chuhan = [
  { id:"cha", lv:1, ten:"HSK 1", items:[
    { s:"我每天都喝___。", p:"chá", a:"茶", n:"Ngày nào tôi cũng uống trà." },
    { s:"这是我的___。", p:"shū", a:"书", n:"Đây là sách của tôi." },
    { s:"我在___。", p:"jiā", a:"家", n:"Tôi ở nhà." },
    { s:"我想喝___。", p:"shuǐ", a:"水", n:"Tôi muốn uống nước." },
    { s:"我有一只___。", p:"māo", a:"猫", n:"Tôi có một con mèo." } ] },
  { id:"chb", lv:2, ten:"HSK 2", items:[
    { s:"冬天常常下___。", p:"xuě", a:"雪", n:"Mùa đông hay có tuyết." },
    { s:"他跑得很___。", p:"kuài", a:"快", n:"Anh ấy chạy rất nhanh." },
    { s:"你病了，要吃___。", p:"yào", a:"药", n:"Bạn ốm rồi, phải uống thuốc." },
    { s:"今天是___天。", p:"qíng", a:"晴", n:"Hôm nay trời nắng." },
    { s:"我买了两张___。", p:"piào", a:"票", n:"Tôi đã mua hai vé." } ] },
  { id:"chc", lv:3, ten:"HSK 3", items:[
    { s:"春天到了，草都___了。", p:"lǜ", a:"绿", n:"Xuân đến rồi, cỏ đều xanh cả." },
    { s:"好___不见！", p:"jiǔ", a:"久", n:"Lâu quá không gặp!" },
    { s:"这个菜好吃___了。", p:"jí", a:"极", n:"Món này ngon cực kỳ." },
    { s:"别___心，我没事。", p:"dān", a:"担", n:"Đừng lo, tôi không sao." },
    { s:"我___了带钥匙。", p:"wàng", a:"忘", hv:"vong", n:"Tôi quên mang chìa khóa." } ] }
];

WRITING.chuhan.push(
  { id:"chd", lv:1, ten:"Lượng từ", items:[
    { s:"我有一___书。", p:"běn", a:"本", n:"Tôi có một quyển sách." },
    { s:"我想喝一___茶。", p:"bēi", a:"杯", n:"Tôi muốn uống một cốc trà." },
    { s:"她有一___狗。", p:"zhī", a:"只", hv:"chích", n:"Cô ấy có một con chó." },
    { s:"我想买一___衣服。", p:"jiàn", a:"件", n:"Tôi muốn mua một cái áo." },
    { s:"这___电影很有意思。", p:"bù", a:"部", n:"Bộ phim này rất thú vị." } ] },
  { id:"che", lv:1, ten:"Tính từ, vị trí", items:[
    { s:"他今天很___。", p:"máng", a:"忙", n:"Hôm nay anh ấy rất bận." },
    { s:"我爸爸很___。", p:"gāo", a:"高", n:"Bố tôi rất cao." },
    { s:"今天很___，我想喝水。", p:"rè", a:"热", n:"Hôm nay rất nóng, tôi muốn uống nước." },
    { s:"书在桌子___。", p:"shàng", a:"上", n:"Sách ở trên bàn." },
    { s:"杯子___有水。", p:"lǐ", a:"里", n:"Trong cốc có nước." } ] }
);

/* ---------- Nói ---------- */
[3, 3, 3, 3, 4, 3, 4, 4, 4, 4].forEach((lv, i) => SPEAKING[i].lv = lv);
SPEAKING.unshift(
  { chu:"Làm quen", lv:1, q:{h:"你叫什么名字？你是哪国人？",p:"nǐ jiào shén me míng zi nǐ shì nǎ guó rén",n:"Bạn tên gì? Bạn là người nước nào?"}, tu:["叫","是","越南人"], t:45 },
  { chu:"Gia đình", lv:1, q:{h:"你家有几口人？",p:"nǐ jiā yǒu jǐ kǒu rén",n:"Nhà bạn có mấy người?"}, tu:["有","爸爸","妈妈","和"], t:45 },
  { chu:"Ăn uống", lv:1, q:{h:"你喜欢吃什么？",p:"nǐ xǐ huan chī shén me",n:"Bạn thích ăn gì?"}, tu:["喜欢","米饭","水果","好吃"], t:45 },
  { chu:"Thời gian", lv:1, q:{h:"你每天几点起床？",p:"nǐ měi tiān jǐ diǎn qǐ chuáng",n:"Mỗi ngày bạn dậy lúc mấy giờ?"}, tu:["点","起床","上班","睡觉"], t:45 },
  { chu:"Thời tiết", lv:2, q:{h:"今天天气怎么样？",p:"jīn tiān tiān qì zěn me yàng",n:"Hôm nay thời tiết thế nào?"}, tu:["很","比","冷","下雨"], t:60 },
  { chu:"Mua sắm", lv:2, q:{h:"你常常去哪里买东西？",p:"nǐ cháng cháng qù nǎ lǐ mǎi dōng xi",n:"Bạn hay đi mua đồ ở đâu?"}, tu:["商店","便宜","因为","所以"], t:60 }
);

/* Thêm vào cuối, không chèn giữa: nháp câu nói lưu theo chỉ số trong SPEAKING */
SPEAKING.push(
  { chu:"Học tập", lv:1, q:{h:"你在哪里学习汉语？",p:"nǐ zài nǎ lǐ xué xí hàn yǔ",n:"Bạn học tiếng Trung ở đâu?"}, tu:["在","学习","每天","小时"], t:45 },
  { chu:"Công việc", lv:1, q:{h:"你做什么工作？",p:"nǐ zuò shén me gōng zuò",n:"Bạn làm nghề gì?"}, tu:["是","在","公司","喜欢"], t:45 },
  { chu:"Sở thích", lv:1, q:{h:"你喜欢做什么？",p:"nǐ xǐ huan zuò shén me",n:"Bạn thích làm gì?"}, tu:["喜欢","不喜欢","看书","运动"], t:45 },
  { chu:"Mua sắm", lv:1, q:{h:"你想买什么？",p:"nǐ xiǎng mǎi shén me",n:"Bạn muốn mua gì?"}, tu:["想","买","一件","多少钱"], t:45 },
  { chu:"Đi lại", lv:1, q:{h:"你怎么去学校？",p:"nǐ zěn me qù xué xiào",n:"Bạn đến trường bằng gì?"}, tu:["坐","公交车","地铁","步行"], t:45 },
  { chu:"Thời tiết", lv:1, q:{h:"今天天气好吗？",p:"jīn tiān tiān qì hǎo ma",n:"Hôm nay thời tiết có đẹp không?"}, tu:["今天","很","热","下雨"], t:45 },
  { chu:"Sức khỏe", lv:1, q:{h:"你今天累吗？",p:"nǐ jīn tiān lèi ma",n:"Hôm nay bạn có mệt không?"}, tu:["有点儿","累","很好","休息"], t:45 },
  { chu:"Lời mời", lv:1, q:{h:"我们一起去看电影，好吗？",p:"wǒ men yì qǐ qù kàn diàn yǐng hǎo ma",n:"Chúng ta cùng đi xem phim nhé?"}, tu:["好的","一起","吧","什么时候"], t:45 }
);

/* ---------- Nghe ---------- */
LISTENING[0].lv = 4; LISTENING[1].lv = 3; LISTENING[2].lv = 4;
LISTENING.unshift(
  { id:"lsa", lv:1, ten:"Gọi món ở quán ăn", chu:"Ăn uống",
    lines:[
      { ai:"nu", h:"你好，你想吃什么？", p:"nǐ hǎo nǐ xiǎng chī shén me", n:"Chào anh, anh muốn ăn gì?" },
      { ai:"nam", h:"我想吃米饭，喝一杯茶。", p:"wǒ xiǎng chī mǐ fàn hē yì bēi chá", n:"Tôi muốn ăn cơm, uống một cốc trà." },
      { ai:"nu", h:"好的。一共二十八块。", p:"hǎo de yí gòng èr shí bā kuài", n:"Vâng. Tổng cộng 28 tệ." },
      { ai:"nam", h:"谢谢！", p:"xiè xie", n:"Cảm ơn!" } ],
    qs:[
      { k:"mc", q:{h:"他想喝什么？",p:"tā xiǎng hē shén me",n:"Anh ấy muốn uống gì?"}, o:[["茶","chá"],["咖啡","kā fēi"],["水","shuǐ"],["牛奶","niú nǎi"]], a:0, gt:"喝一杯茶 — uống một cốc trà." },
      { k:"mc", q:{h:"一共多少钱？",p:"yí gòng duō shao qián",n:"Tổng cộng bao nhiêu tiền?"}, o:[["二十八块","èr shí bā kuài"],["十八块","shí bā kuài"],["八块","bā kuài"],["二十块","èr shí kuài"]], a:0, gt:"二十八 = 2 × 10 + 8 = 28." },
      { k:"fill", q:{h:"他想吃___。",n:"Anh ấy muốn ăn ___."}, a:["米饭","mifan"], gt:"米饭 mǐfàn — cơm." } ] },
  { id:"lsb", lv:2, ten:"Hỏi đường đến ga tàu", chu:"Đi lại",
    lines:[
      { ai:"nam", h:"请问，火车站怎么走？", p:"qǐng wèn huǒ chē zhàn zěn me zǒu", n:"Xin hỏi, đến ga tàu đi thế nào?" },
      { ai:"nu", h:"一直往前走，到第二个路口往左。", p:"yì zhí wǎng qián zǒu dào dì èr ge lù kǒu wǎng zuǒ", n:"Cứ đi thẳng, đến ngã tư thứ hai thì rẽ trái." },
      { ai:"nam", h:"离这里远吗？", p:"lí zhè lǐ yuǎn ma", n:"Có xa đây không?" },
      { ai:"nu", h:"不太远，走路十分钟就到了。", p:"bú tài yuǎn zǒu lù shí fēn zhōng jiù dào le", n:"Không xa lắm, đi bộ 10 phút là đến." } ],
    qs:[
      { k:"mc", q:{h:"男的要去哪里？",p:"nán de yào qù nǎ lǐ",n:"Người nam muốn đi đâu?"}, o:[["火车站","huǒ chē zhàn"],["机场","jī chǎng"],["医院","yī yuàn"],["学校","xué xiào"]], a:0, gt:"火车站 — ga tàu hỏa." },
      { k:"mc", q:{h:"走路要多长时间？",p:"zǒu lù yào duō cháng shí jiān",n:"Đi bộ mất bao lâu?"}, o:[["十分钟","shí fēn zhōng"],["两分钟","liǎng fēn zhōng"],["一个小时","yí ge xiǎo shí"],["二十分钟","èr shí fēn zhōng"]], a:0, gt:"走路十分钟就到了." },
      { k:"fill", q:{h:"到第二个路口往___。",n:"Đến ngã tư thứ hai thì rẽ ___."}, a:["左","zuo"], gt:"往左 — rẽ trái; 往右 — rẽ phải." } ] }
);

LISTENING.push(
  { id:"lsc", lv:1, ten:"Làm quen bạn mới", chu:"Làm quen",
    lines:[
      { ai:"nu", h:"你好！你叫什么名字？", p:"nǐ hǎo nǐ jiào shén me míng zi", n:"Chào bạn! Bạn tên là gì?" },
      { ai:"nam", h:"你好！我叫小明。你呢？", p:"nǐ hǎo wǒ jiào xiǎo míng nǐ ne", n:"Chào bạn! Mình tên là Tiểu Minh. Còn bạn?" },
      { ai:"nu", h:"我叫小红。你是学生吗？", p:"wǒ jiào xiǎo hóng nǐ shì xué sheng ma", n:"Mình tên là Tiểu Hồng. Bạn là sinh viên à?" },
      { ai:"nam", h:"是的，我是学生。你在哪里学习？", p:"shì de wǒ shì xué sheng nǐ zài nǎ lǐ xué xí", n:"Đúng rồi, mình là sinh viên. Bạn học ở đâu?" },
      { ai:"nu", h:"我在北京大学学习。", p:"wǒ zài běi jīng dà xué xué xí", n:"Mình học ở Đại học Bắc Kinh." } ],
    qs:[
      { k:"mc", q:{h:"男的叫什么名字？",p:"nán de jiào shén me míng zi",n:"Bạn nam tên là gì?"}, o:[["小红","xiǎo hóng"],["小明","xiǎo míng"],["小王","xiǎo wáng"],["小李","xiǎo lǐ"]], a:1, gt:"我叫小明. 小红 là tên bạn nữ." },
      { k:"mc", q:{h:"小红在哪里学习？",p:"xiǎo hóng zài nǎ lǐ xué xí",n:"Tiểu Hồng học ở đâu?"}, o:[["医院","yī yuàn"],["商店","shāng diàn"],["北京大学","běi jīng dà xué"],["公司","gōng sī"]], a:2, gt:"我在北京大学学习 — nơi chốn đứng trước động từ." },
      { k:"fill", q:{h:"小明是___。",n:"Tiểu Minh là ___."}, a:["学生","xuesheng"], gt:"学生 xuésheng — học sinh, sinh viên." } ] },
  { id:"lsd", lv:1, ten:"Mua quần áo", chu:"Mua sắm",
    lines:[
      { ai:"nam", h:"你好，我想买一件衣服。", p:"nǐ hǎo wǒ xiǎng mǎi yí jiàn yī fu", n:"Chào chị, tôi muốn mua một cái áo." },
      { ai:"nu", h:"你喜欢这件吗？", p:"nǐ xǐ huan zhè jiàn ma", n:"Anh có thích cái này không?" },
      { ai:"nam", h:"很漂亮！多少钱？", p:"hěn piào liang duō shao qián", n:"Đẹp quá! Bao nhiêu tiền?" },
      { ai:"nu", h:"八十块。", p:"bā shí kuài", n:"80 tệ." },
      { ai:"nam", h:"好的，我买这件。", p:"hǎo de wǒ mǎi zhè jiàn", n:"Được, tôi mua cái này." } ],
    qs:[
      { k:"mc", q:{h:"男的想买什么？",p:"nán de xiǎng mǎi shén me",n:"Người nam muốn mua gì?"}, o:[["水果","shuǐ guǒ"],["杯子","bēi zi"],["书","shū"],["衣服","yī fu"]], a:3, gt:"一件衣服 — một cái áo. 件 là lượng từ của quần áo." },
      { k:"mc", q:{h:"这件衣服多少钱？",p:"zhè jiàn yī fu duō shao qián",n:"Cái áo này bao nhiêu tiền?"}, o:[["八十块","bā shí kuài"],["十八块","shí bā kuài"],["八块","bā kuài"],["四十块","sì shí kuài"]], a:0, gt:"八十 = 80, 十八 = 18." },
      { k:"fill", q:{h:"这件衣服很___。",n:"Cái áo này rất ___."}, a:["漂亮","piaoliang"], gt:"漂亮 piàoliang — đẹp." } ] }
);

/* ---------- Đọc ---------- */
READING[0].lv = 3; READING[1].lv = 4;
READING.unshift(
  { id:"rda", lv:1, ten:"Gia đình tôi", chu:"Gia đình",
    t:[["我","wǒ","tôi"],["叫","jiào","tên là"],["王小明","wáng xiǎo míng","Vương Tiểu Minh"],"。",["我","wǒ","tôi"],["家","jiā","nhà"],["有","yǒu","có"],["四","sì","bốn"],["口","kǒu","(lượng từ chỉ người)"],["人","rén","người"],"：",
       ["爸爸","bà ba","bố"],"、",["妈妈","mā ma","mẹ"],"、",["姐姐","jiě jie","chị"],["和","hé","và"],["我","wǒ","tôi"],"。",
       ["爸爸","bà ba","bố"],["是","shì","là"],["医生","yī shēng","bác sĩ"],"，",["妈妈","mā ma","mẹ"],["是","shì","là"],["老师","lǎo shī","giáo viên"],"。",
       ["姐姐","jiě jie","chị"],["在","zài","ở"],["北京","běi jīng","Bắc Kinh"],["工作","gōng zuò","làm việc"],"。",
       ["我","wǒ","tôi"],["是","shì","là"],["学生","xué sheng","học sinh"],"，",["我","wǒ","tôi"],["很","hěn","rất"],["喜欢","xǐ huan","thích"],["学习","xué xí","học"],["汉语","hàn yǔ","tiếng Trung"],"。"],
    dich:"Tôi tên là Vương Tiểu Minh. Nhà tôi có bốn người: bố, mẹ, chị gái và tôi. Bố là bác sĩ, mẹ là giáo viên. Chị tôi làm việc ở Bắc Kinh. Tôi là học sinh, tôi rất thích học tiếng Trung.",
    qs:[
      { k:"mc", q:{h:"他家有几口人？",p:"tā jiā yǒu jǐ kǒu rén",n:"Nhà anh ấy có mấy người?"}, o:[["四口","sì kǒu"],["三口","sān kǒu"],["五口","wǔ kǒu"],["两口","liǎng kǒu"]], a:0, gt:"我家有四口人." },
      { k:"tf", q:{h:"妈妈是医生。",p:"mā ma shì yī shēng",n:"Mẹ là bác sĩ."}, a:false, gt:"妈妈是老师, bố mới là bác sĩ." },
      { k:"tf", q:{h:"姐姐在北京工作。",p:"jiě jie zài běi jīng gōng zuò",n:"Chị gái làm việc ở Bắc Kinh."}, a:true, gt:"姐姐在北京工作." },
      { k:"word", q:{h:"我很___学习汉语。",n:"Tôi rất ___ học tiếng Trung."}, o:["喜欢","漂亮","高兴","大"], a:0, gt:"喜欢 + động từ: thích làm gì." },
      { k:"order", q:{n:"Sắp xếp các câu theo đúng thứ tự trong bài"}, s:["我叫王小明","爸爸是医生","我是学生"], gt:"Giới thiệu tên → gia đình → bản thân." } ] },
  { id:"rdb", lv:2, ten:"Một ngày của tôi", chu:"Cuộc sống",
    t:[["我","wǒ","tôi"],["每天","měi tiān","mỗi ngày"],["早上","zǎo shang","buổi sáng"],["六点","liù diǎn","6 giờ"],["起床","qǐ chuáng","thức dậy"],"，",["先","xiān","trước tiên"],["跑步","pǎo bù","chạy bộ"],["半个","bàn ge","nửa"],["小时","xiǎo shí","tiếng (giờ)"],"，",["然后","rán hòu","sau đó"],["吃","chī","ăn"],["早饭","zǎo fàn","bữa sáng"],"。",
       ["公司","gōng sī","công ty"],["离","lí","cách"],["我家","wǒ jiā","nhà tôi"],["不","bù","không"],["远","yuǎn","xa"],"，",["我","wǒ","tôi"],["坐","zuò","đi (xe)"],["公共汽车","gōng gòng qì chē","xe buýt"],["去","qù","đi"],["上班","shàng bān","làm việc"],"。",
       ["中午","zhōng wǔ","buổi trưa"],["我","wǒ","tôi"],["和","hé","và"],["同事","tóng shì","đồng nghiệp"],["一起","yì qǐ","cùng nhau"],["吃饭","chī fàn","ăn cơm"],"。",
       ["晚上","wǎn shang","buổi tối"],["我","wǒ","tôi"],["一边","yì biān","vừa"],["听","tīng","nghe"],["音乐","yīn yuè","âm nhạc"],["一边","yì biān","vừa"],["做饭","zuò fàn","nấu cơm"],"，",["十一点","shí yī diǎn","11 giờ"],["睡觉","shuì jiào","đi ngủ"],"。"],
    dich:"Mỗi ngày tôi dậy lúc 6 giờ sáng, chạy bộ nửa tiếng trước, sau đó ăn sáng. Công ty cách nhà tôi không xa, tôi đi xe buýt đi làm. Buổi trưa tôi ăn cơm cùng đồng nghiệp. Buổi tối tôi vừa nghe nhạc vừa nấu cơm, 11 giờ thì đi ngủ.",
    qs:[
      { k:"mc", q:{h:"他早上先做什么？",p:"tā zǎo shang xiān zuò shén me",n:"Buổi sáng anh ấy làm gì trước?"}, o:[["跑步","pǎo bù"],["吃早饭","chī zǎo fàn"],["上班","shàng bān"],["做饭","zuò fàn"]], a:0, gt:"先跑步半个小时，然后吃早饭." },
      { k:"tf", q:{h:"他开车去上班。",p:"tā kāi chē qù shàng bān",n:"Anh ấy lái xe đi làm."}, a:false, gt:"坐公共汽车 — đi xe buýt." },
      { k:"tf", q:{h:"他晚上十一点睡觉。",p:"tā wǎn shang shí yī diǎn shuì jiào",n:"Anh ấy ngủ lúc 11 giờ tối."}, a:true, gt:"十一点睡觉." },
      { k:"word", q:{h:"公司___我家不远。",n:"Công ty ___ nhà tôi không xa."}, o:["离","从","在","到"], a:0, gt:"A 离 B + 远/近: nói khoảng cách." },
      { k:"order", q:{n:"Sắp xếp các câu theo đúng thứ tự trong bài"}, s:["我每天早上六点起床","中午我和同事一起吃饭","晚上十一点睡觉"], gt:"Kể theo thời gian trong ngày: sáng → trưa → tối." } ] }
);
READING.push(
  { id:"rdc", lv:1, ten:"Một ngày của Tiểu Hồng", chu:"Cuộc sống",
    t:[["我","wǒ","tôi"],["叫","jiào","tên là"],["小红","xiǎo hóng","Tiểu Hồng"],"，",["今年","jīn nián","năm nay"],["二十","èr shí","hai mươi"],["岁","suì","tuổi"],"。",
       ["我","wǒ","tôi"],["来自","lái zì","đến từ"],["越南","yuè nán","Việt Nam"],"，",["现在","xiàn zài","bây giờ"],["在","zài","ở"],["北京","běi jīng","Bắc Kinh"],["学习","xué xí","học"],["汉语","hàn yǔ","tiếng Trung"],"。",
       ["我","wǒ","tôi"],["每天","měi tiān","mỗi ngày"],["坐","zuò","đi (xe)"],["公交车","gōng jiāo chē","xe buýt"],["去","qù","đi"],["学校","xué xiào","trường học"],"。",
       ["今天","jīn tiān","hôm nay"],["天气","tiān qì","thời tiết"],["很","hěn","rất"],["好","hǎo","đẹp, tốt"],"，",["我","wǒ","tôi"],["和","hé","và, cùng"],["朋友","péng you","bạn"],["一起","yì qǐ","cùng nhau"],["去","qù","đi"],["商店","shāng diàn","cửa hàng"],"。",
       ["我","wǒ","tôi"],["想","xiǎng","muốn"],["买","mǎi","mua"],["一","yí","một"],["件","jiàn","(lượng từ quần áo)"],["衣服","yī fu","quần áo"],"，",["朋友","péng you","bạn"],["想","xiǎng","muốn"],["买","mǎi","mua"],["一","yì","một"],["本","běn","quyển"],["书","shū","sách"],"。"],
    dich:"Tôi tên là Tiểu Hồng, năm nay hai mươi tuổi. Tôi đến từ Việt Nam, hiện đang học tiếng Trung ở Bắc Kinh. Mỗi ngày tôi đi xe buýt đến trường. Hôm nay thời tiết rất đẹp, tôi cùng bạn đi cửa hàng. Tôi muốn mua một cái áo, bạn tôi muốn mua một quyển sách.",
    qs:[
      { k:"mc", q:{h:"小红在哪里学习汉语？",p:"xiǎo hóng zài nǎ lǐ xué xí hàn yǔ",n:"Tiểu Hồng học tiếng Trung ở đâu?"}, o:[["越南","yuè nán"],["北京","běi jīng"],["商店","shāng diàn"],["医院","yī yuàn"]], a:1, gt:"现在在北京学习汉语. 越南 là nơi Tiểu Hồng đến từ." },
      { k:"tf", q:{h:"小红坐出租车去学校。",p:"xiǎo hóng zuò chū zū chē qù xué xiào",n:"Tiểu Hồng đi taxi đến trường."}, a:false, gt:"坐公交车 — đi xe buýt." },
      { k:"tf", q:{h:"朋友想买一本书。",p:"péng you xiǎng mǎi yì běn shū",n:"Người bạn muốn mua một quyển sách."}, a:true, gt:"朋友想买一本书." },
      { k:"word", q:{h:"我和朋友___去商店。",n:"Tôi cùng bạn ___ đi cửa hàng."}, o:["多少","漂亮","一起","怎么样"], a:2, gt:"A 和 B 一起 + động từ: cùng nhau làm gì." },
      { k:"order", q:{n:"Sắp xếp các câu theo đúng thứ tự trong bài"}, s:["我叫小红","我每天坐公交车去学校","我想买一件衣服"], gt:"Giới thiệu → việc hằng ngày → hôm nay đi mua đồ." } ] }
);
