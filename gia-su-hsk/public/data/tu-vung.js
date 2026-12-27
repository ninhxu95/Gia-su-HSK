/* Dữ liệu từ vựng: TOPICS (từ chi tiết theo chủ đề), LOOKALIKES (chữ dễ nhầm), HSK_RAW (danh sách HSK 1–4). */

/* ============================================================
   DỮ LIỆU MẪU — thêm nội dung tại đây.
   Quy ước pinyin: viết TÁCH TỪNG ÂM TIẾT bằng dấu cách, số âm tiết
   = số chữ Hán (không tính dấu câu) để hiện pinyin trên từng chữ.
   l = cấp HSK, hv = âm Hán Việt, n = nghĩa, vd = câu ví dụ,
   cum = cụm từ hay đi kèm, bo = tách bộ thủ, meo = mẹo nhớ.
   ============================================================ */

const TOPICS = [
  { id: "banthan", ten: "Bản thân & gia đình", icon: "家", words: [
    { h:"介绍", p:"jiè shào", hv:"giới thiệu", n:"giới thiệu", l:2,
      vd:{h:"我来介绍一下，这是我的朋友。", p:"wǒ lái jiè shào yí xià zhè shì wǒ de péng you", n:"Để tôi giới thiệu một chút, đây là bạn tôi."},
      cum:["自我介绍 — tự giới thiệu","介绍一下 — giới thiệu một chút"], bo:"介 = 人 (người) + 丿丨 · 绍 = 纟(tơ) + 召 (gọi)", meo:"Sợi tơ 纟 nối hai người lại với nhau → giới thiệu." },
    { h:"性格", p:"xìng gé", hv:"tính cách", n:"tính cách", l:4,
      vd:{h:"他的性格很开朗。", p:"tā de xìng gé hěn kāi lǎng", n:"Tính cách anh ấy rất cởi mở."},
      cum:["性格开朗 — tính cách cởi mở","性格内向 — tính hướng nội"], bo:"性 = 忄(tâm) + 生 (sinh) · 格 = 木 (mộc) + 各", meo:"Tính cách là thứ sinh 生 ra từ trái tim 忄." },
    { h:"父亲", p:"fù qin", hv:"phụ thân", n:"bố, cha", l:4,
      vd:{h:"我父亲是一名医生。", p:"wǒ fù qin shì yì míng yī shēng", n:"Bố tôi là bác sĩ."},
      cum:["父亲节 — Ngày của Cha","母亲 — mẹ"], bo:"父 (phụ) · 亲 = 立 (lập) + 朩", meo:"父 giống hai cây gậy bắt chéo — người cha cầm roi dạy con." },
    { h:"孙子", p:"sūn zi", hv:"tôn tử", n:"cháu nội (trai)", l:4,
      vd:{h:"奶奶很爱她的孙子。", p:"nǎi nai hěn ài tā de sūn zi", n:"Bà rất yêu cháu trai của bà."},
      cum:["孙女 — cháu gái","爷爷和孙子 — ông và cháu"], bo:"孙 = 子 (con) + 小 (nhỏ)", meo:"Con 子 của con, nhỏ 小 hơn một bậc → cháu." },
    { h:"结婚", p:"jié hūn", hv:"kết hôn", n:"kết hôn, cưới", l:3,
      vd:{h:"他们去年结婚了。", p:"tā men qù nián jié hūn le", n:"Họ cưới nhau năm ngoái."},
      cum:["跟…结婚 — cưới ai","结婚纪念日 — ngày kỷ niệm cưới"], bo:"结 = 纟 + 吉 (cát) · 婚 = 女 (nữ) + 昏 (hôn: hoàng hôn)", meo:"Ngày xưa rước dâu 女 lúc hoàng hôn 昏 → 婚." },
    { h:"年轻", p:"nián qīng", hv:"niên khinh", n:"trẻ", l:3,
      vd:{h:"你看起来很年轻。", p:"nǐ kàn qǐ lái hěn nián qīng", n:"Trông bạn rất trẻ."},
      cum:["年轻人 — người trẻ","年轻的时候 — hồi trẻ"], bo:"轻 = 车 (xa: xe) + 𢀖", meo:"Tuổi 年 còn nhẹ 轻 (khinh = nhẹ) → trẻ." },
    { h:"习惯", p:"xí guàn", hv:"tập quán", n:"thói quen; quen với", l:3,
      vd:{h:"我习惯早上喝一杯咖啡。", p:"wǒ xí guàn zǎo shang hē yì bēi kā fēi", n:"Tôi quen uống một cốc cà phê buổi sáng."},
      cum:["生活习惯 — thói quen sinh hoạt","习惯了 — quen rồi"], bo:"惯 = 忄(tâm) + 贯 (quán: xuyên suốt)", meo:"Điều lòng 忄 làm xuyên suốt 贯 mỗi ngày → thói quen." },
    { h:"骄傲", p:"jiāo ào", hv:"kiêu ngạo", n:"tự hào; kiêu ngạo", l:4,
      vd:{h:"我为你感到骄傲。", p:"wǒ wèi nǐ gǎn dào jiāo ào", n:"Tôi tự hào về bạn."},
      cum:["为…感到骄傲 — tự hào về…"], bo:"骄 = 马 (mã) + 乔 · 傲 = 亻 + 敖", meo:"Ngựa 马 ngẩng cao đầu → kiêu." },
    { h:"照顾", p:"zhào gù", hv:"chiếu cố", n:"chăm sóc", l:3,
      vd:{h:"她每天照顾生病的妈妈。", p:"tā měi tiān zhào gù shēng bìng de mā ma", n:"Cô ấy chăm sóc mẹ bị ốm mỗi ngày."},
      cum:["照顾孩子 — chăm con","照顾好自己 — chăm sóc tốt bản thân"], bo:"照 = 日 + 召 + 灬 (hỏa) · 顾 = 厄 + 页 (đầu)", meo:"Mặt trời 日 và lửa 灬 sưởi ấm → chăm sóc." },
    { h:"同意", p:"tóng yì", hv:"đồng ý", n:"đồng ý", l:3,
      vd:{h:"爸爸同意我去中国留学。", p:"bà ba tóng yì wǒ qù zhōng guó liú xué", n:"Bố đồng ý cho tôi sang Trung Quốc du học."},
      cum:["同意…的意见 — đồng ý với ý kiến…"], bo:"同 (đồng) · 意 = 音 (âm) + 心 (tâm)", meo:"Cùng 同 một tiếng lòng 音+心 → đồng ý." }
  ]},
  { id: "congviec", ten: "Công việc & học tập", icon: "工", words: [
    { h:"经理", p:"jīng lǐ", hv:"kinh lý", n:"giám đốc, quản lý", l:3,
      vd:{h:"我们经理今天不在办公室。", p:"wǒ men jīng lǐ jīn tiān bú zài bàn gōng shì", n:"Hôm nay giám đốc chúng tôi không ở văn phòng."},
      cum:["总经理 — tổng giám đốc"], bo:"经 = 纟 + 𢀖 · 理 = 王 (ngọc) + 里", meo:"Người 'lý' (sắp xếp) mọi việc → quản lý." },
    { h:"会议", p:"huì yì", hv:"hội nghị", n:"cuộc họp", l:3,
      vd:{h:"下午三点有一个会议。", p:"xià wǔ sān diǎn yǒu yí ge huì yì", n:"Ba giờ chiều có một cuộc họp."},
      cum:["参加会议 — dự họp","会议室 — phòng họp"], bo:"议 = 讠(ngôn: lời nói) + 义", meo:"Bộ 讠 = lời nói → bàn bạc." },
    { h:"加班", p:"jiā bān", hv:"gia ban", n:"tăng ca", l:4,
      vd:{h:"这个星期我天天加班。", p:"zhè ge xīng qī wǒ tiān tiān jiā bān", n:"Tuần này ngày nào tôi cũng tăng ca."},
      cum:["加班费 — tiền tăng ca"], bo:"加 = 力 + 口 · 班 = 王 + 刂 + 王", meo:"Thêm 加 ca làm 班 → tăng ca." },
    { h:"招聘", p:"zhāo pìn", hv:"chiêu sính", n:"tuyển dụng", l:4,
      vd:{h:"这家公司正在招聘翻译。", p:"zhè jiā gōng sī zhèng zài zhāo pìn fān yì", n:"Công ty này đang tuyển phiên dịch."},
      cum:["招聘广告 — quảng cáo tuyển dụng"], bo:"招 = 扌(tay) + 召 (gọi) · 聘 = 耳 (tai) + 甹", meo:"Vẫy tay 扌 gọi 召 người đến làm → tuyển." },
    { h:"复习", p:"fù xí", hv:"phục tập", n:"ôn tập", l:3,
      vd:{h:"考试以前要好好复习。", p:"kǎo shì yǐ qián yào hǎo hǎo fù xí", n:"Trước khi thi phải ôn tập thật kỹ."},
      cum:["复习课文 — ôn bài khóa","预习 — chuẩn bị bài trước"], bo:"复 = 𠂉 + 日 + 夂 · 习 (tập)", meo:"复 = lặp lại; 习 = luyện → luyện lại." },
    { h:"成绩", p:"chéng jì", hv:"thành tích", n:"điểm số, thành tích", l:3,
      vd:{h:"他的成绩越来越好。", p:"tā de chéng jì yuè lái yuè hǎo", n:"Điểm của cậu ấy ngày càng tốt."},
      cum:["考试成绩 — điểm thi","成绩单 — bảng điểm"], bo:"绩 = 纟 + 责", meo:"Dễ nhầm 绩 (thành tích) với 积 (tích lũy, bộ 禾)." },
    { h:"经验", p:"jīng yàn", hv:"kinh nghiệm", n:"kinh nghiệm", l:4,
      vd:{h:"他有很多工作经验。", p:"tā yǒu hěn duō gōng zuò jīng yàn", n:"Anh ấy có nhiều kinh nghiệm làm việc."},
      cum:["积累经验 — tích lũy kinh nghiệm"], bo:"验 = 马 (mã) + 佥", meo:"Thử ngựa 马 mới biết hay dở → nghiệm." },
    { h:"负责", p:"fù zé", hv:"phụ trách", n:"phụ trách, chịu trách nhiệm", l:4,
      vd:{h:"我负责这个项目。", p:"wǒ fù zé zhè ge xiàng mù", n:"Tôi phụ trách dự án này."},
      cum:["对…负责 — chịu trách nhiệm với…","负责人 — người phụ trách"], bo:"负 = ⺈ + 贝 (bối: tiền) · 责 = 龶 + 贝", meo:"Cả hai chữ đều có 贝 (tiền) — trách nhiệm gắn với tiền bạc." },
    { h:"提高", p:"tí gāo", hv:"đề cao", n:"nâng cao", l:3,
      vd:{h:"我想提高我的汉语水平。", p:"wǒ xiǎng tí gāo wǒ de hàn yǔ shuǐ píng", n:"Tôi muốn nâng cao trình độ tiếng Trung."},
      cum:["提高水平 — nâng cao trình độ"], bo:"提 = 扌(tay) + 是", meo:"Dùng tay 扌 nhấc lên cao 高." },
    { h:"准时", p:"zhǔn shí", hv:"chuẩn thời", n:"đúng giờ", l:4,
      vd:{h:"请大家明天准时到。", p:"qǐng dà jiā míng tiān zhǔn shí dào", n:"Mời mọi người ngày mai đến đúng giờ."},
      cum:["准时上班 — đi làm đúng giờ"], bo:"准 = 冫(băng) + 隹 (chim)", meo:"Dễ nhầm: 准 có 冫 hai chấm; 谁 có 讠 lời nói." }
  ]},
  { id: "dulich", ten: "Du lịch & giao thông", icon: "旅", words: [
    { h:"旅游", p:"lǚ yóu", hv:"lữ du", n:"du lịch", l:2,
      vd:{h:"我打算暑假去北京旅游。", p:"wǒ dǎ suàn shǔ jià qù běi jīng lǚ yóu", n:"Tôi định nghỉ hè đi Bắc Kinh du lịch."},
      cum:["去…旅游 — đi … du lịch","旅游景点 — điểm du lịch"], bo:"旅 = 方 + 𠂉 + 𧘇 · 游 = 氵(nước) + 方 + 𠂉 + 子", meo:"游 có 氵: bơi lội, rong chơi khắp nơi." },
    { h:"护照", p:"hù zhào", hv:"hộ chiếu", n:"hộ chiếu", l:3,
      vd:{h:"别忘了带护照。", p:"bié wàng le dài hù zhào", n:"Đừng quên mang hộ chiếu."},
      cum:["办护照 — làm hộ chiếu"], bo:"护 = 扌 + 户 (hộ: cửa)", meo:"Tay 扌 giữ cửa 户 → bảo hộ." },
    { h:"航班", p:"háng bān", hv:"hàng ban", n:"chuyến bay", l:4,
      vd:{h:"我的航班推迟了。", p:"wǒ de háng bān tuī chí le", n:"Chuyến bay của tôi bị hoãn."},
      cum:["航班号 — số hiệu chuyến bay"], bo:"航 = 舟 (thuyền) + 亢", meo:"舟 thuyền → đi lại trên nước/trời." },
    { h:"地铁", p:"dì tiě", hv:"địa thiết", n:"tàu điện ngầm", l:3,
      vd:{h:"坐地铁去比较快。", p:"zuò dì tiě qù bǐ jiào kuài", n:"Đi tàu điện ngầm thì nhanh hơn."},
      cum:["坐地铁 — đi tàu điện ngầm","地铁站 — ga tàu điện"], bo:"铁 = 钅(kim loại) + 失", meo:"Sắt 铁 dưới đất 地 → đường ray ngầm." },
    { h:"行李箱", p:"xíng li xiāng", hv:"hành lý tương", n:"vali", l:3,
      vd:{h:"我的行李箱太重了。", p:"wǒ de xíng li xiāng tài zhòng le", n:"Vali của tôi nặng quá."},
      cum:["收拾行李 — thu dọn hành lý"], bo:"箱 = ⺮(trúc) + 相", meo:"Hòm 箱 ngày xưa đan bằng tre ⺮." },
    { h:"景色", p:"jǐng sè", hv:"cảnh sắc", n:"phong cảnh", l:4,
      vd:{h:"这里的景色非常美。", p:"zhè lǐ de jǐng sè fēi cháng měi", n:"Phong cảnh ở đây rất đẹp."},
      cum:["景色优美 — phong cảnh tươi đẹp"], bo:"景 = 日 (mặt trời) + 京 (kinh)", meo:"Mặt trời 日 chiếu trên kinh thành 京 → cảnh đẹp." },
    { h:"导游", p:"dǎo yóu", hv:"đạo du", n:"hướng dẫn viên du lịch", l:4,
      vd:{h:"导游给我们介绍了这个城市的历史。", p:"dǎo yóu gěi wǒ men jiè shào le zhè ge chéng shì de lì shǐ", n:"Hướng dẫn viên giới thiệu cho chúng tôi lịch sử thành phố này."},
      cum:["当导游 — làm hướng dẫn viên"], bo:"导 = 巳 + 寸", meo:"导 = dẫn đường; 游 = đi chơi." },
    { h:"迷路", p:"mí lù", hv:"mê lộ", n:"lạc đường", l:4,
      vd:{h:"我第一次去上海就迷路了。", p:"wǒ dì yī cì qù shàng hǎi jiù mí lù le", n:"Lần đầu đi Thượng Hải tôi đã bị lạc."},
      cum:["在…迷路 — lạc ở…"], bo:"迷 = 辶(đi) + 米 · 路 = 足 (chân) + 各", meo:"Đi 辶 giữa ruộng lúa 米 mênh mông → lạc." },
    { h:"堵车", p:"dǔ chē", hv:"đổ xa", n:"tắc đường", l:4,
      vd:{h:"下班的时候经常堵车。", p:"xià bān de shí hou jīng cháng dǔ chē", n:"Giờ tan làm thường xuyên tắc đường."},
      cum:["堵车很厉害 — tắc rất nặng"], bo:"堵 = 土 (đất) + 者", meo:"Đất 土 chắn đường xe 车 → tắc." },
    { h:"签证", p:"qiān zhèng", hv:"thiêm chứng", n:"visa, thị thực", l:4,
      vd:{h:"办签证需要多长时间？", p:"bàn qiān zhèng xū yào duō cháng shí jiān", n:"Làm visa mất bao lâu?"},
      cum:["办签证 — làm visa"], bo:"签 = ⺮ + 佥 · 证 = 讠 + 正", meo:"Ký 签 vào giấy chứng nhận 证." }
  ]},
  { id: "sothich", ten: "Sở thích & thể thao", icon: "乐", words: [
    { h:"爱好", p:"ài hào", hv:"ái hiếu", n:"sở thích", l:3,
      vd:{h:"我的爱好是看书和游泳。", p:"wǒ de ài hào shì kàn shū hé yóu yǒng", n:"Sở thích của tôi là đọc sách và bơi."},
      cum:["有什么爱好？ — có sở thích gì?"], bo:"爱 = 爫 + 冖 + 友 · 好 = 女 + 子", meo:"Chú ý: 好 ở đây đọc hào (thanh 4), không phải hǎo." },
    { h:"游泳", p:"yóu yǒng", hv:"du vịnh", n:"bơi", l:2,
      vd:{h:"夏天我常常去游泳。", p:"xià tiān wǒ cháng cháng qù yóu yǒng", n:"Mùa hè tôi thường đi bơi."},
      cum:["游泳池 — bể bơi"], bo:"泳 = 氵 + 永 (vĩnh)", meo:"Cả hai chữ đều có 氵 nước." },
    { h:"锻炼", p:"duàn liàn", hv:"đoán luyện", n:"rèn luyện (thân thể)", l:3,
      vd:{h:"我每天早上锻炼身体。", p:"wǒ měi tiān zǎo shang duàn liàn shēn tǐ", n:"Sáng nào tôi cũng tập thể dục."},
      cum:["锻炼身体 — rèn luyện thân thể"], bo:"锻 = 钅 + 段 · 炼 = 火 + 东", meo:"Rèn sắt 钅 trong lửa 火 → rèn luyện." },
    { h:"比赛", p:"bǐ sài", hv:"tỷ tái", n:"trận đấu, cuộc thi", l:3,
      vd:{h:"昨天的足球比赛很精彩。", p:"zuó tiān de zú qiú bǐ sài hěn jīng cǎi", n:"Trận bóng đá hôm qua rất hay."},
      cum:["参加比赛 — tham gia thi đấu"], bo:"比 = 两个匕 · 赛 = 宀 + 𠀎 + 贝", meo:"比 hai người đứng cạnh nhau → so sánh, thi." },
    { h:"音乐", p:"yīn yuè", hv:"âm nhạc", n:"âm nhạc", l:3,
      vd:{h:"我喜欢听中国音乐。", p:"wǒ xǐ huan tīng zhōng guó yīn yuè", n:"Tôi thích nghe nhạc Trung Quốc."},
      cum:["听音乐 — nghe nhạc","音乐会 — buổi hòa nhạc"], bo:"音 = 立 + 日 · 乐 (lạc/nhạc)", meo:"乐 có 2 âm: yuè (nhạc) và lè (vui, 快乐)." },
    { h:"弹钢琴", p:"tán gāng qín", hv:"đàn cương cầm", n:"chơi đàn piano", l:4,
      vd:{h:"她五岁开始学弹钢琴。", p:"tā wǔ suì kāi shǐ xué tán gāng qín", n:"Cô ấy bắt đầu học piano từ năm 5 tuổi."},
      cum:["弹吉他 — chơi guitar"], bo:"弹 = 弓 (cung) + 单 · 琴 = 王王 + 今", meo:"Gảy dây như dây cung 弓 → 弹." },
    { h:"兴趣", p:"xìng qù", hv:"hứng thú", n:"hứng thú", l:3,
      vd:{h:"我对中国文化很感兴趣。", p:"wǒ duì zhōng guó wén huà hěn gǎn xìng qù", n:"Tôi rất hứng thú với văn hóa Trung Quốc."},
      cum:["对…感兴趣 — có hứng thú với…"], bo:"兴 · 趣 = 走 (tẩu: đi) + 取", meo:"兴 ở đây đọc xìng (thanh 4), khác 高兴 gāoxìng." },
    { h:"散步", p:"sàn bù", hv:"tản bộ", n:"đi dạo", l:4,
      vd:{h:"晚饭后我们去公园散步吧。", p:"wǎn fàn hòu wǒ men qù gōng yuán sàn bù ba", n:"Ăn tối xong chúng mình ra công viên đi dạo nhé."},
      cum:["去公园散步 — đi dạo công viên"], bo:"步 = 止 (chỉ: bàn chân) + 少 (biến thể)", meo:"步 phía dưới KHÔNG có chấm như 少." },
    { h:"照片", p:"zhào piàn", hv:"chiếu phiến", n:"ảnh, tấm ảnh", l:3,
      vd:{h:"这张照片是在长城拍的。", p:"zhè zhāng zhào piàn shì zài cháng chéng pāi de", n:"Tấm ảnh này chụp ở Vạn Lý Trường Thành."},
      cum:["拍照片 — chụp ảnh","一张照片 — một tấm ảnh"], bo:"照 = 日 + 召 + 灬 · 片 (phiến)", meo:"Lượng từ cho ảnh là 张." },
    { h:"精彩", p:"jīng cǎi", hv:"tinh thái", n:"đặc sắc, hay", l:4,
      vd:{h:"这个电影非常精彩。", p:"zhè ge diàn yǐng fēi cháng jīng cǎi", n:"Bộ phim này rất đặc sắc."},
      cum:["精彩的表演 — màn biểu diễn đặc sắc"], bo:"精 = 米 + 青 · 彩 = 采 + 彡 (lông, sắc)", meo:"彡 ba nét xiên = màu sắc rực rỡ." }
  ]},
  { id: "suckhoe", ten: "Sức khỏe & cuộc sống", icon: "健", words: [
    { h:"感冒", p:"gǎn mào", hv:"cảm mạo", n:"bị cảm", l:3,
      vd:{h:"我感冒了，还有点发烧。", p:"wǒ gǎn mào le hái yǒu diǎn fā shāo", n:"Tôi bị cảm, còn hơi sốt."},
      cum:["得感冒 — bị cảm"], bo:"感 = 咸 + 心 · 冒 = 冃 (mũ) + 目 (mắt)", meo:"冒: trên là 冃 (mũ), KHÔNG phải 日." },
    { h:"健康", p:"jiàn kāng", hv:"kiện khang", n:"khỏe mạnh", l:3,
      vd:{h:"祝你身体健康！", p:"zhù nǐ shēn tǐ jiàn kāng", n:"Chúc bạn sức khỏe!"},
      cum:["身体健康 — thân thể khỏe mạnh"], bo:"健 = 亻 + 建 (kiến)", meo:"Người 亻 có nền móng vững 建 → khỏe." },
    { h:"打针", p:"dǎ zhēn", hv:"đả châm", n:"tiêm", l:4,
      vd:{h:"医生给我打了一针。", p:"yī shēng gěi wǒ dǎ le yì zhēn", n:"Bác sĩ tiêm cho tôi một mũi."},
      cum:["打针吃药 — tiêm và uống thuốc"], bo:"针 = 钅(kim loại) + 十", meo:"Kim 钅 nhọn hình chữ thập 十." },
    { h:"咳嗽", p:"ké sou", hv:"khái thấu", n:"ho", l:4,
      vd:{h:"他咳嗽得很厉害。", p:"tā ké sou de hěn lì hai", n:"Anh ấy ho rất nặng."},
      cum:["咳嗽药 — thuốc ho"], bo:"咳 = 口 + 亥 · 嗽 = 口 + 欶", meo:"Cả hai đều có 口 miệng." },
    { h:"减肥", p:"jiǎn féi", hv:"giảm phì", n:"giảm cân", l:4,
      vd:{h:"为了减肥，她不吃晚饭。", p:"wèi le jiǎn féi tā bù chī wǎn fàn", n:"Để giảm cân, cô ấy không ăn tối."},
      cum:["为了减肥 — để giảm cân"], bo:"减 = 冫 + 咸 · 肥 = 月 (nhục: thịt) + 巴", meo:"月 bên trái thường là 'thịt' → béo 肥." },
    { h:"打扫", p:"dǎ sǎo", hv:"đả tảo", n:"quét dọn", l:3,
      vd:{h:"周末我要打扫房间。", p:"zhōu mò wǒ yào dǎ sǎo fáng jiān", n:"Cuối tuần tôi phải dọn phòng."},
      cum:["打扫房间 — dọn phòng"], bo:"扫 = 扌 + 彐 (cây chổi)", meo:"Tay 扌 cầm chổi 彐." },
    { h:"冰箱", p:"bīng xiāng", hv:"băng tương", n:"tủ lạnh", l:3,
      vd:{h:"冰箱里还有牛奶。", p:"bīng xiāng lǐ hái yǒu niú nǎi", n:"Trong tủ lạnh vẫn còn sữa."},
      cum:["放进冰箱 — cho vào tủ lạnh"], bo:"冰 = 冫 + 水 · 箱 = ⺮ + 相", meo:"Nước 水 đông thành băng 冫 → 冰." },
    { h:"环境", p:"huán jìng", hv:"hoàn cảnh", n:"môi trường", l:3,
      vd:{h:"我们要保护环境。", p:"wǒ men yào bǎo hù huán jìng", n:"Chúng ta phải bảo vệ môi trường."},
      cum:["保护环境 — bảo vệ môi trường","环境污染 — ô nhiễm môi trường"], bo:"环 = 王 + 不 · 境 = 土 + 竟", meo:"Vòng 环 đất 境 quanh ta → môi trường." },
    { h:"压力", p:"yā lì", hv:"áp lực", n:"áp lực", l:4,
      vd:{h:"最近工作压力很大。", p:"zuì jìn gōng zuò yā lì hěn dà", n:"Dạo này áp lực công việc rất lớn."},
      cum:["压力大 — áp lực lớn","减轻压力 — giảm áp lực"], bo:"压 = 厂 + 土 + 丶 · 力 (lực)", meo:"Đất 土 đè dưới mái 厂 → ép." },
    { h:"放松", p:"fàng sōng", hv:"phóng tùng", n:"thư giãn", l:4,
      vd:{h:"周末好好放松一下。", p:"zhōu mò hǎo hǎo fàng sōng yí xià", n:"Cuối tuần thư giãn cho thoải mái nhé."},
      cum:["放松一下 — thư giãn một chút"], bo:"放 = 方 + 攵 · 松 = 木 + 公", meo:"Thả 放 lỏng 松 như cành thông 松 đung đưa." }
  ]}
];

/* Chữ dễ nhầm */
const LOOKALIKES = [
  { set:["己","已","巳"], p:["jǐ","yǐ","sì"], note:"己 (kỷ, mình): nét cuối hở hoàn toàn · 已 (dĩ, đã): hở một nửa · 巳 (tỵ): khép kín." },
  { set:["未","末"], p:["wèi","mò"], note:"未 (vị, chưa): nét ngang trên NGẮN · 末 (mạt, cuối): nét ngang trên DÀI." },
  { set:["人","入"], p:["rén","rù"], note:"人 (nhân): nét phẩy trái cao hơn · 入 (nhập): nét mác phải cao hơn." },
  { set:["买","卖"], p:["mǎi","mài"], note:"买 (mãi, mua) · 卖 (mại, bán) có thêm 十 ở trên: có thêm hàng mới bán được. Thanh 3 → 4!" },
  { set:["天","夫"], p:["tiān","fū"], note:"天 (thiên): nét ngang trên ngắn, không xuyên · 夫 (phu): nét sổ xuyên qua đầu." },
  { set:["大","太","犬"], p:["dà","tài","quǎn"], note:"大 (đại) · 太 (thái): chấm ở dưới · 犬 (khuyển, chó): chấm ở trên phải." },
  { set:["鸟","乌"], p:["niǎo","wū"], note:"鸟 (điểu, chim) có chấm mắt · 乌 (ô, quạ đen) không có mắt vì lông đen quá." },
  { set:["准","谁"], p:["zhǔn","shéi"], note:"准: bộ 冫 hai chấm · 谁: bộ 讠 lời nói (hỏi 'ai?')." }
];

/* ============================================================
   TỪ VỰNG HSK 2.0 CHÍNH THỨC (HSK 1 → HSK 4, tổng 1.200 từ)
   Mỗi dòng: chữ Hán | pinyin (tách âm tiết) | Hán Việt | nghĩa
   Từ đã có trong TOPICS (bản chi tiết) sẽ được giữ bản chi tiết.
   ============================================================ */
const HSK_RAW = {};
HSK_RAW[1] = `
我|wǒ|ngã|tôi
我们|wǒ men|ngã môn|chúng tôi
你|nǐ|nhĩ|bạn
他|tā|tha|anh ấy
她|tā|tha|cô ấy
这|zhè|giá|này, đây
那|nà|na|kia, đó
哪|nǎ||nào
哪儿|nǎr||ở đâu
谁|shéi|thùy|ai
什么|shén me|thập ma|cái gì
多少|duō shao|đa thiểu|bao nhiêu
几|jǐ|kỷ|mấy
怎么|zěn me|chẩm ma|thế nào, sao
怎么样|zěn me yàng|chẩm ma dạng|thế nào
一|yī|nhất|một
二|èr|nhị|hai
三|sān|tam|ba
四|sì|tứ|bốn
五|wǔ|ngũ|năm
六|liù|lục|sáu
七|qī|thất|bảy
八|bā|bát|tám
九|jiǔ|cửu|chín
十|shí|thập|mười
个|gè|cá|cái, chiếc (lượng từ chung)
岁|suì|tuế|tuổi
本|běn|bản|quyển (lượng từ sách)
些|xiē|ta|một vài, những
块|kuài|khối|miếng; đồng (tiền)
不|bù|bất|không
没|méi|một|không, chưa
很|hěn|ngận|rất
太|tài|thái|quá
都|dōu|đô|đều
一点儿|yì diǎnr|nhất điểm nhi|một chút
和|hé|hòa|và
在|zài|tại|ở, tại; đang
的|de|đích|(trợ từ sở hữu)
了|le|liễu|(trợ từ hoàn thành)
吗|ma||(trợ từ nghi vấn)
呢|ne||(trợ từ: còn…thì sao)
喂|wéi||alô
家|jiā|gia|nhà
学校|xué xiào|học hiệu|trường học
饭店|fàn diàn|phạn điếm|nhà hàng, khách sạn
商店|shāng diàn|thương điếm|cửa hàng
医院|yī yuàn|y viện|bệnh viện
中国|zhōng guó|trung quốc|Trung Quốc
北京|běi jīng|bắc kinh|Bắc Kinh
上|shàng|thượng|trên
下|xià|hạ|dưới
前面|qián miàn|tiền diện|phía trước
后面|hòu miàn|hậu diện|phía sau
里|lǐ|lý|trong
今天|jīn tiān|kim thiên|hôm nay
明天|míng tiān|minh thiên|ngày mai
昨天|zuó tiān|tạc thiên|hôm qua
上午|shàng wǔ|thượng ngọ|buổi sáng
中午|zhōng wǔ|trung ngọ|buổi trưa
下午|xià wǔ|hạ ngọ|buổi chiều
年|nián|niên|năm
月|yuè|nguyệt|tháng
号|hào|hiệu|ngày; số
星期|xīng qī|tinh kỳ|tuần, thứ
点|diǎn|điểm|giờ
分钟|fēn zhōng|phân chung|phút
现在|xiàn zài|hiện tại|bây giờ
时候|shí hou|thời hậu|lúc, khi
爸爸|bà ba|ba ba|bố
妈妈|mā ma|ma ma|mẹ
儿子|ér zi|nhi tử|con trai
女儿|nǚ ér|nữ nhi|con gái
老师|lǎo shī|lão sư|thầy cô giáo
学生|xué sheng|học sinh|học sinh
同学|tóng xué|đồng học|bạn học
朋友|péng you|bằng hữu|bạn bè
医生|yī shēng|y sinh|bác sĩ
先生|xiān sheng|tiên sinh|ông, ngài
小姐|xiǎo jiě|tiểu thư|cô (gọi phụ nữ trẻ)
衣服|yī fu|y phục|quần áo
水|shuǐ|thủy|nước
菜|cài|thái|món ăn, rau
米饭|mǐ fàn|mễ phạn|cơm
水果|shuǐ guǒ|thủy quả|hoa quả
苹果|píng guǒ|bình quả|táo
茶|chá|trà|trà
杯子|bēi zi|bôi tử|cái cốc
钱|qián|tiền|tiền
飞机|fēi jī|phi cơ|máy bay
出租车|chū zū chē|xuất tô xa|taxi
电视|diàn shì|điện thị|ti vi
电脑|diàn nǎo|điện não|máy tính
电影|diàn yǐng|điện ảnh|phim
天气|tiān qì|thiên khí|thời tiết
猫|māo|miêu|con mèo
狗|gǒu|cẩu|con chó
东西|dōng xi|đông tây|đồ vật
人|rén|nhân|người
名字|míng zi|danh tự|tên
书|shū|thư|sách
汉语|hàn yǔ|hán ngữ|tiếng Trung
字|zì|tự|chữ
桌子|zhuō zi|trác tử|cái bàn
椅子|yǐ zi|ỷ tử|cái ghế
谢谢|xiè xie|tạ tạ|cảm ơn
不客气|bú kè qi|bất khách khí|không có gì
再见|zài jiàn|tái kiến|tạm biệt
请|qǐng|thỉnh|mời; xin
对不起|duì bu qǐ|đối bất khởi|xin lỗi
没关系|méi guān xi|một quan hệ|không sao
是|shì|thị|là
有|yǒu|hữu|có
看|kàn|khán|xem, nhìn
听|tīng|thính|nghe
说|shuō|thuyết|nói
读|dú|độc|đọc
写|xiě|tả|viết
看见|kàn jiàn|khán kiến|nhìn thấy
叫|jiào|khiếu|gọi, tên là
来|lái|lai|đến
回|huí|hồi|về
去|qù|khứ|đi
吃|chī|ngật|ăn
喝|hē|hát|uống
睡觉|shuì jiào||ngủ
打电话|dǎ diàn huà|đả điện thoại|gọi điện thoại
做|zuò|tố|làm
买|mǎi|mãi|mua
开|kāi|khai|mở; lái
坐|zuò|tọa|ngồi; đi (xe)
住|zhù|trú|ở, sống
学习|xué xí|học tập|học
工作|gōng zuò|công tác|làm việc, công việc
下雨|xià yǔ|hạ vũ|mưa
爱|ài|ái|yêu
喜欢|xǐ huan|hỉ hoan|thích
想|xiǎng|tưởng|muốn; nhớ; nghĩ
认识|rèn shi|nhận thức|quen biết
会|huì|hội|biết (làm); sẽ
能|néng|năng|có thể
好|hǎo|hảo|tốt, khỏe
大|dà|đại|to, lớn
小|xiǎo|tiểu|nhỏ
多|duō|đa|nhiều
少|shǎo|thiểu|ít
冷|lěng|lãnh|lạnh
热|rè|nhiệt|nóng
高兴|gāo xìng|cao hứng|vui
漂亮|piào liang||đẹp
你好|nǐ hǎo|nhĩ hảo|xin chào
没有|méi yǒu|một hữu|không có; chưa có
哪里|nǎ lǐ||ở đâu
每天|měi tiān|mỗi thiên|mỗi ngày
今年|jīn nián|kim niên|năm nay
常常|cháng cháng|thường thường|thường xuyên
有时候|yǒu shí hou|hữu thời hậu|có lúc, đôi khi
有点儿|yǒu diǎnr|hữu điểm nhi|hơi, có chút
有意思|yǒu yì si||thú vị
步行|bù xíng|bộ hành|đi bộ
公交车|gōng jiāo chē|công giao xa|xe buýt
前|qián|tiền|phía trước
后|hòu|hậu|phía sau
笔|bǐ|bút|bút
杯|bēi|bôi|cốc, ly (lượng từ)
支|zhī|chi|cây (lượng từ bút)
部|bù|bộ|chiếc, bộ (lượng từ điện thoại, phim)
名|míng|danh|(lượng từ chỉ người theo nghề)
`;
HSK_RAW[2] = `
您|nín|nâm|ngài, ông bà (kính trọng)
它|tā|tha|nó (đồ vật, con vật)
大家|dà jiā|đại gia|mọi người
每|měi|mỗi|mỗi
为什么|wèi shén me|vị thập ma|tại sao
零|líng|linh|số không
两|liǎng|lưỡng|hai (trước lượng từ)
百|bǎi|bách|trăm
千|qiān|thiên|nghìn
第一|dì yī|đệ nhất|thứ nhất
次|cì|thứ|lần
件|jiàn|kiện|cái, chiếc (áo, việc)
别|bié|biệt|đừng
非常|fēi cháng|phi thường|vô cùng, rất
也|yě|dã|cũng
还|hái|hoàn|vẫn, còn
最|zuì|tối|nhất
真|zhēn|chân|thật, thật là
正在|zhèng zài|chính tại|đang
已经|yǐ jīng|dĩ kinh|đã
一起|yì qǐ|nhất khởi|cùng nhau
再|zài|tái|lại, nữa
就|jiù|tựu|thì, liền, ngay
因为…所以…|yīn wèi suǒ yǐ|nhân vị… sở dĩ…|vì… nên…
虽然…但是…|suī rán dàn shì|tuy nhiên… đãn thị…|tuy… nhưng…
从|cóng|tòng|từ
比|bǐ|tỷ|so với, hơn
往|wǎng|vãng|về phía
离|lí|ly|cách (khoảng cách)
得|de|đắc|(trợ từ bổ ngữ)
着|zhe|trước|(trợ từ trạng thái)
过|guo|quá|(trợ từ kinh nghiệm)
吧|ba||nhé, đi (trợ từ)
机场|jī chǎng|cơ trường|sân bay
教室|jiào shì|giáo thất|phòng học
房间|fáng jiān|phòng gian|căn phòng
路|lù|lộ|đường
左边|zuǒ bian|tả biên|bên trái
右边|yòu bian|hữu biên|bên phải
外|wài|ngoại|ngoài
旁边|páng biān|bàng biên|bên cạnh
一下|yí xià|nhất hạ|một chút, một lát
早上|zǎo shang|tảo thượng|buổi sáng sớm
晚上|wǎn shang|vãn thượng|buổi tối
小时|xiǎo shí|tiểu thời|giờ, tiếng đồng hồ
时间|shí jiān|thời gian|thời gian
去年|qù nián|khứ niên|năm ngoái
日|rì|nhật|ngày
生日|shēng rì|sinh nhật|sinh nhật
哥哥|gē ge|ca ca|anh trai
姐姐|jiě jie|thư thư|chị gái
弟弟|dì di|đệ đệ|em trai
妹妹|mèi mei|muội muội|em gái
丈夫|zhàng fu|trượng phu|chồng
妻子|qī zi|thê tử|vợ
孩子|hái zi|hài tử|đứa trẻ, con
男人|nán rén|nam nhân|đàn ông
女人|nǚ rén|nữ nhân|phụ nữ
服务员|fú wù yuán|phục vụ viên|nhân viên phục vụ
鱼|yú|ngư|cá
羊肉|yáng ròu|dương nhục|thịt dê, cừu
牛奶|niú nǎi|ngưu nãi|sữa bò
鸡蛋|jī dàn|kê đản|trứng gà
西瓜|xī guā|tây qua|dưa hấu
咖啡|kā fēi||cà phê
雪|xuě|tuyết|tuyết
药|yào|dược|thuốc
手机|shǒu jī|thủ cơ|điện thoại di động
手表|shǒu biǎo|thủ biểu|đồng hồ đeo tay
眼睛|yǎn jing|nhãn tinh|mắt
身体|shēn tǐ|thân thể|cơ thể, sức khỏe
公共汽车|gōng gòng qì chē|công cộng khí xa|xe buýt
报纸|bào zhǐ|báo chỉ|báo giấy
门|mén|môn|cửa
题|tí|đề|đề, câu hỏi
课|kè|khóa|bài học, tiết học
姓|xìng|tính|họ
问题|wèn tí|vấn đề|câu hỏi, vấn đề
事情|shì qing|sự tình|sự việc
考试|kǎo shì|khảo thí|thi, kỳ thi
票|piào|phiếu|vé
意思|yì si||ý nghĩa
颜色|yán sè|nhan sắc|màu sắc
铅笔|qiān bǐ|duyên bút|bút chì
面条|miàn tiáo|miến điều|mì sợi
火车站|huǒ chē zhàn|hỏa xa trạm|ga tàu hỏa
公司|gōng sī|công ty|công ty
宾馆|bīn guǎn|tân quán|khách sạn
说话|shuō huà|thuyết thoại|nói chuyện
卖|mài|mại|bán
问|wèn|vấn|hỏi
走|zǒu|tẩu|đi bộ; rời đi
进|jìn|tiến|vào
出|chū|xuất|ra
跑步|pǎo bù|bào bộ|chạy bộ
到|dào|đáo|đến
穿|chuān|xuyên|mặc
洗|xǐ|tẩy|rửa, giặt
给|gěi|cấp|cho, đưa
找|zhǎo|trảo|tìm
懂|dǒng|đổng|hiểu
笑|xiào|tiếu|cười
告诉|gào su|cáo tố|nói cho biết
准备|zhǔn bèi|chuẩn bị|chuẩn bị
开始|kāi shǐ|khai thủy|bắt đầu
帮助|bāng zhù|bang trợ|giúp đỡ
玩|wán|ngoạn|chơi
送|sòng|tống|tặng; tiễn
等|děng|đẳng|đợi; vân vân
让|ràng|nhượng|để, bảo, khiến
起床|qǐ chuáng|khởi sàng|thức dậy
唱歌|chàng gē|xướng ca|hát
跳舞|tiào wǔ|khiêu vũ|nhảy múa
上班|shàng bān|thượng ban|đi làm
生病|shēng bìng|sinh bệnh|bị ốm
休息|xiū xi|hưu tức|nghỉ ngơi
运动|yùn dòng|vận động|vận động, thể thao
踢足球|tī zú qiú|thích túc cầu|đá bóng
打篮球|dǎ lán qiú|đả lam cầu|chơi bóng rổ
完|wán|hoàn|xong
觉得|jué de|giác đắc|cảm thấy
知道|zhī dao|tri đạo|biết
希望|xī wàng|hy vọng|hy vọng
可以|kě yǐ|khả dĩ|có thể, được
要|yào|yếu|muốn; cần; sắp
可能|kě néng|khả năng|có thể, có lẽ
高|gāo|cao|cao
红|hóng|hồng|đỏ
白|bái|bạch|trắng
黑|hēi|hắc|đen
忙|máng|mang|bận
快|kuài|khoái|nhanh
慢|màn|mạn|chậm
远|yuǎn|viễn|xa
近|jìn|cận|gần
好吃|hǎo chī|hảo ngật|ngon
累|lèi|lụy|mệt
长|cháng|trường|dài
新|xīn|tân|mới
贵|guì|quý|đắt
便宜|pián yi|tiện nghi|rẻ
晴|qíng|tình|nắng, trời quang
阴|yīn|âm|râm, nhiều mây
错|cuò|thác|sai
快乐|kuài lè|khoái lạc|vui vẻ
对|duì|đối|đúng; đối với
`;
HSK_RAW[3] = `
阿姨|ā yí|a di|cô, dì; người giúp việc
啊|a||à, a (trợ từ cảm thán)
矮|ǎi|ải|thấp, lùn
安静|ān jìng|an tĩnh|yên tĩnh
把|bǎ|bả|(giới từ 把); cái (lượng từ)
班|bān|ban|lớp; ca làm
搬|bān|ban|chuyển, dọn
半|bàn|bán|một nửa
办法|bàn fǎ|biện pháp|cách, biện pháp
办公室|bàn gōng shì|biện công thất|văn phòng
帮忙|bāng máng|bang mang|giúp đỡ
包|bāo|bao|túi; gói
饱|bǎo|bão|no
北方|běi fāng|bắc phương|miền Bắc
被|bèi|bị|bị (bị động); chăn
鼻子|bí zi|tỵ tử|mũi
比较|bǐ jiào|tỷ giảo|tương đối; so sánh
笔记本|bǐ jì běn|bút ký bản|sổ ghi chép; laptop
必须|bì xū|tất tu|bắt buộc phải
变化|biàn huà|biến hóa|thay đổi
别人|bié ren|biệt nhân|người khác
菜单|cài dān|thái đơn|thực đơn
参加|cān jiā|tham gia|tham gia
草|cǎo|thảo|cỏ
层|céng|tằng|tầng
差|chà|sai|kém; thiếu
超市|chāo shì|siêu thị|siêu thị
衬衫|chèn shān|sấn sam|áo sơ mi
城市|chéng shì|thành thị|thành phố
迟到|chí dào|trì đáo|đến muộn
除了|chú le|trừ liễu|ngoài… ra
船|chuán|thuyền|thuyền, tàu thủy
春|chūn|xuân|mùa xuân
词典|cí diǎn|từ điển|từ điển
聪明|cōng ming|thông minh|thông minh
打算|dǎ suàn|đả toán|dự định
带|dài|đới|mang theo
担心|dān xīn|đảm tâm|lo lắng
蛋糕|dàn gāo|đản cao|bánh ga-tô
当然|dāng rán|đương nhiên|đương nhiên
地|de|địa|(trợ từ trạng ngữ)
灯|dēng|đăng|đèn
地方|dì fang|địa phương|nơi, chỗ
地图|dì tú|địa đồ|bản đồ
电梯|diàn tī|điện thê|thang máy
电子邮件|diàn zǐ yóu jiàn|điện tử bưu kiện|email
东|dōng|đông|phía đông
冬|dōng|đông|mùa đông
动物|dòng wù|động vật|động vật
短|duǎn|đoản|ngắn
段|duàn|đoạn|đoạn
多么|duō me|đa ma|biết bao
饿|è|ngạ|đói
不但…而且…|bú dàn ér qiě|bất đãn… nhi thả…|không những… mà còn…
耳朵|ěr duo|nhĩ đóa|tai
发|fā|phát|gửi; phát
发烧|fā shāo|phát thiêu|sốt
发现|fā xiàn|phát hiện|phát hiện
方便|fāng biàn|phương tiện|tiện lợi
放|fàng|phóng|đặt, để; thả
放心|fàng xīn|phóng tâm|yên tâm
分|fēn|phân|phút; điểm; chia
附近|fù jìn|phụ cận|gần đây
干净|gān jìng|can tịnh|sạch sẽ
感兴趣|gǎn xìng qù|cảm hứng thú|có hứng thú
刚才|gāng cái|cương tài|vừa nãy
个子|gè zi|cá tử|vóc dáng, chiều cao
跟|gēn|cân|với, cùng
根据|gēn jù|căn cứ|căn cứ vào
更|gèng|cánh|càng, hơn
公斤|gōng jīn|công cân|kilôgam
公园|gōng yuán|công viên|công viên
故事|gù shi|cố sự|câu chuyện
刮风|guā fēng|quát phong|nổi gió
关|guān|quan|đóng, tắt
关系|guān xi|quan hệ|quan hệ
关心|guān xīn|quan tâm|quan tâm
关于|guān yú|quan vu|về, liên quan đến
国家|guó jiā|quốc gia|đất nước
过去|guò qù|quá khứ|đi qua; quá khứ
还是|hái shi|hoàn thị|hay là; vẫn
害怕|hài pà|hại phạ|sợ
黑板|hēi bǎn|hắc bản|bảng đen
后来|hòu lái|hậu lai|sau đó
花|huā|hoa|hoa; tiêu (tiền, thời gian)
画|huà|họa|vẽ; bức tranh
坏|huài|hoại|hỏng; xấu
欢迎|huān yíng|hoan nghênh|chào mừng
黄河|huáng hé|hoàng hà|sông Hoàng Hà
回答|huí dá|hồi đáp|trả lời
或者|huò zhě|hoặc giả|hoặc
几乎|jī hū|cơ hồ|hầu như
机会|jī huì|cơ hội|cơ hội
极|jí|cực|cực kỳ
记得|jì de|ký đắc|nhớ
季节|jì jié|quý tiết|mùa
检查|jiǎn chá|kiểm tra|kiểm tra
简单|jiǎn dān|giản đơn|đơn giản
见面|jiàn miàn|kiến diện|gặp mặt
讲|jiǎng|giảng|nói, giảng
教|jiāo|giáo|dạy
角|jiǎo|giác|góc; hào (tiền)
脚|jiǎo|cước|bàn chân
接|jiē|tiếp|đón; nhận
街道|jiē dào|nhai đạo|đường phố
结束|jié shù|kết thúc|kết thúc
节目|jié mù|tiết mục|chương trình
节日|jié rì|tiết nhật|ngày lễ
解决|jiě jué|giải quyết|giải quyết
借|jiè|tá|mượn; cho mượn
经常|jīng cháng|kinh thường|thường xuyên
经过|jīng guò|kinh quá|đi qua; trải qua
久|jiǔ|cửu|lâu
旧|jiù|cựu|cũ
句子|jù zi|cú tử|câu
决定|jué dìng|quyết định|quyết định
渴|kě|khát|khát
可爱|kě ài|khả ái|đáng yêu
刻|kè|khắc|15 phút; khắc
客人|kè rén|khách nhân|khách
空调|kōng tiáo|không điều|điều hòa
口|kǒu|khẩu|miệng; (lượng từ người trong nhà)
哭|kū|khốc|khóc
裤子|kù zi|khố tử|quần
筷子|kuài zi|khoái tử|đũa
蓝|lán|lam|xanh lam
老|lǎo|lão|già; cũ
离开|lí kāi|ly khai|rời khỏi
礼物|lǐ wù|lễ vật|quà
历史|lì shǐ|lịch sử|lịch sử
脸|liǎn|kiểm|mặt
聊天|liáo tiān|liêu thiên|tán gẫu
练习|liàn xí|luyện tập|luyện tập
辆|liàng|lượng|chiếc (xe)
了解|liǎo jiě|liễu giải|hiểu rõ
邻居|lín jū|lân cư|hàng xóm
留学|liú xué|lưu học|du học
楼|lóu|lâu|tòa nhà; tầng
绿|lǜ|lục|xanh lá
马|mǎ|mã|ngựa
马上|mǎ shàng|mã thượng|ngay lập tức
满意|mǎn yì|mãn ý|hài lòng
帽子|mào zi|mạo tử|mũ
米|mǐ|mễ|gạo; mét
面包|miàn bāo|miến bao|bánh mì
明白|míng bai|minh bạch|hiểu
拿|ná|nã|cầm, lấy
奶奶|nǎi nai|nãi nãi|bà nội
南|nán|nam|phía nam
难|nán|nan|khó
难过|nán guò|nan quá|buồn
年级|nián jí|niên cấp|lớp, khối
鸟|niǎo|điểu|chim
努力|nǔ lì|nỗ lực|cố gắng
爬山|pá shān|ba sơn|leo núi
盘子|pán zi|bàn tử|cái đĩa
胖|pàng|bàn|béo
啤酒|pí jiǔ||bia
皮鞋|pí xié|bì hài|giày da
瓶子|píng zi|bình tử|cái chai
其实|qí shí|kỳ thực|thực ra
其他|qí tā|kỳ tha|khác
骑|qí|kỵ|cưỡi, đi (xe đạp)
奇怪|qí guài|kỳ quái|kỳ lạ
起来|qǐ lái|khởi lai|đứng dậy; (bổ ngữ)
起飞|qǐ fēi|khởi phi|cất cánh
清楚|qīng chu|thanh sở|rõ ràng
请假|qǐng jià|thỉnh giả|xin nghỉ
秋|qiū|thu|mùa thu
裙子|qún zi|quần tử|váy
然后|rán hòu|nhiên hậu|sau đó
热情|rè qíng|nhiệt tình|nhiệt tình
认为|rèn wéi|nhận vi|cho rằng
认真|rèn zhēn|nhận chân|chăm chỉ, nghiêm túc
容易|róng yì|dung dị|dễ
如果|rú guǒ|như quả|nếu
伞|sǎn|tán|cái ô
上网|shàng wǎng|thượng võng|lên mạng
生气|shēng qì|sinh khí|tức giận
声音|shēng yīn|thanh âm|âm thanh, giọng
试|shì|thí|thử
世界|shì jiè|thế giới|thế giới
瘦|shòu|sấu|gầy
舒服|shū fu|thư phục|dễ chịu
叔叔|shū shu|thúc thúc|chú
树|shù|thụ|cây
数学|shù xué|số học|toán học
刷牙|shuā yá|loát nha|đánh răng
双|shuāng|song|đôi
水平|shuǐ píng|thủy bình|trình độ
司机|sī jī|tư cơ|tài xế
太阳|tài yáng|thái dương|mặt trời
特别|tè bié|đặc biệt|đặc biệt
疼|téng|đông|đau
体育|tǐ yù|thể dục|thể thao
甜|tián|điềm|ngọt
条|tiáo|điều|(lượng từ vật dài); điều
同事|tóng shì|đồng sự|đồng nghiệp
头发|tóu fa|đầu phát|tóc
突然|tū rán|đột nhiên|đột nhiên
图书馆|tú shū guǎn|đồ thư quán|thư viện
腿|tuǐ|thối|chân (cẳng chân)
完成|wán chéng|hoàn thành|hoàn thành
碗|wǎn|oản|cái bát
万|wàn|vạn|mười nghìn
忘记|wàng jì|vong ký|quên
为|wèi|vị|vì, cho
为了|wèi le|vị liễu|để, nhằm
位|wèi|vị|vị (lượng từ người, kính trọng)
文化|wén huà|văn hóa|văn hóa
西|xī|tây|phía tây
洗手间|xǐ shǒu jiān|tẩy thủ gian|nhà vệ sinh
洗澡|xǐ zǎo|tẩy táo|tắm
夏|xià|hạ|mùa hè
先|xiān|tiên|trước
香蕉|xiāng jiāo|hương tiêu|chuối
相信|xiāng xìn|tương tín|tin tưởng
向|xiàng|hướng|về phía
像|xiàng|tượng|giống
小心|xiǎo xīn|tiểu tâm|cẩn thận
校长|xiào zhǎng|hiệu trưởng|hiệu trưởng
新闻|xīn wén|tân văn|tin tức
新鲜|xīn xiān|tân tiên|tươi
信用卡|xìn yòng kǎ||thẻ tín dụng
熊猫|xióng māo|hùng miêu|gấu trúc
需要|xū yào|nhu yếu|cần
选择|xuǎn zé|tuyển trạch|lựa chọn
要求|yāo qiú|yêu cầu|yêu cầu
爷爷|yé ye|gia gia|ông nội
一定|yí dìng|nhất định|nhất định
一共|yí gòng|nhất cộng|tổng cộng
一会儿|yí huìr|nhất hội nhi|một lát
一样|yí yàng|nhất dạng|giống nhau
以前|yǐ qián|dĩ tiền|trước đây
一般|yì bān|nhất ban|thông thường
一边|yì biān|nhất biên|vừa… vừa…; một bên
一直|yì zhí|nhất trực|luôn luôn; thẳng
银行|yín háng|ngân hàng|ngân hàng
饮料|yǐn liào|ẩm liệu|đồ uống
应该|yīng gāi|ứng cai|nên
影响|yǐng xiǎng|ảnh hưởng|ảnh hưởng
用|yòng|dụng|dùng
游戏|yóu xì|du hí|trò chơi
有名|yǒu míng|hữu danh|nổi tiếng
又|yòu|hựu|lại
遇到|yù dào|ngộ đáo|gặp phải
元|yuán|nguyên|đồng (tiền tệ)
愿意|yuàn yì|nguyện ý|bằng lòng
月亮|yuè liang|nguyệt lượng|mặt trăng
越|yuè|việt|càng
站|zhàn|trạm|đứng; trạm, ga
张|zhāng|trương|tờ, tấm; họ Trương
着急|zháo jí|trước cấp|sốt ruột
照相机|zhào xiàng jī|chiếu tướng cơ|máy ảnh
只|zhǐ|chỉ|chỉ; (zhī) con (lượng từ)
只有…才…|zhǐ yǒu cái|chỉ hữu… tài…|chỉ có… mới…
中文|zhōng wén|trung văn|tiếng Trung
中间|zhōng jiān|trung gian|ở giữa
终于|zhōng yú|chung vu|cuối cùng
种|zhǒng|chủng|loại
重要|zhòng yào|trọng yếu|quan trọng
周末|zhōu mò|chu mạt|cuối tuần
主要|zhǔ yào|chủ yếu|chủ yếu
注意|zhù yì|chú ý|chú ý
自己|zì jǐ|tự kỷ|bản thân
自行车|zì xíng chē|tự hành xa|xe đạp
总是|zǒng shì|tổng thị|luôn luôn
嘴|zuǐ|chủy|miệng
最后|zuì hòu|tối hậu|cuối cùng
最近|zuì jìn|tối cận|gần đây
作业|zuò yè|tác nghiệp|bài tập về nhà
以后|yǐ hòu|dĩ hậu|sau này; sau khi
`;
HSK_RAW[4] = `
爱情|ài qíng|ái tình|tình yêu
安排|ān pái|an bài|sắp xếp
安全|ān quán|an toàn|an toàn
按时|àn shí|án thời|đúng giờ, đúng hạn
按照|àn zhào|án chiếu|theo, dựa theo
百分之|bǎi fēn zhī|bách phân chi|phần trăm
棒|bàng|bổng|giỏi, tuyệt; cái gậy
包子|bāo zi|bao tử|bánh bao
保护|bǎo hù|bảo hộ|bảo vệ
保证|bǎo zhèng|bảo chứng|bảo đảm
抱|bào|bão|ôm, bế
抱歉|bào qiàn|bão khiểm|xin lỗi, áy náy
报名|bào míng|báo danh|đăng ký
倍|bèi|bội|lần (gấp)
本来|běn lái|bản lai|vốn dĩ
笨|bèn|bổn|ngốc, vụng
比如|bǐ rú|tỷ như|ví dụ như
毕业|bì yè|tất nghiệp|tốt nghiệp
遍|biàn|biến|lượt, lần (từ đầu đến cuối)
标准|biāo zhǔn|tiêu chuẩn|tiêu chuẩn; chuẩn
表格|biǎo gé|biểu cách|bảng biểu, mẫu đơn
表示|biǎo shì|biểu thị|biểu thị, tỏ ý
表演|biǎo yǎn|biểu diễn|biểu diễn
表扬|biǎo yáng|biểu dương|khen ngợi
饼干|bǐng gān|bính can|bánh quy
并且|bìng qiě|tịnh thả|và, hơn nữa
博士|bó shì|bác sĩ|tiến sĩ
不过|bú guò|bất quá|nhưng, có điều
不得不|bù dé bù|bất đắc bất|đành phải
不管|bù guǎn|bất quản|bất kể
不仅|bù jǐn|bất cận|không chỉ
部分|bù fen|bộ phận|bộ phận, phần
擦|cā|sát|lau, chùi
猜|cāi|sai|đoán
材料|cái liào|tài liệu|tài liệu; vật liệu
参观|cān guān|tham quan|tham quan
餐厅|cān tīng|xan sảnh|nhà hàng
差不多|chà bu duō|sai bất đa|gần như, xấp xỉ
尝|cháng|thường|nếm
长城|cháng chéng|trường thành|Vạn Lý Trường Thành
长江|cháng jiāng|trường giang|sông Trường Giang
场|chǎng|trường|trận, buổi; bãi
超过|chāo guò|siêu quá|vượt quá
厕所|cè suǒ|xí sở|nhà vệ sinh
成功|chéng gōng|thành công|thành công
成为|chéng wéi|thành vi|trở thành
诚实|chéng shí|thành thực|trung thực
乘坐|chéng zuò|thừa tọa|đi (phương tiện)
吃惊|chī jīng|ngật kinh|ngạc nhiên
重新|chóng xīn|trùng tân|làm lại, lại từ đầu
抽烟|chōu yān|trừu yên|hút thuốc
出差|chū chāi|xuất sai|đi công tác
出发|chū fā|xuất phát|xuất phát
出生|chū shēng|xuất sinh|sinh ra
出现|chū xiàn|xuất hiện|xuất hiện
厨房|chú fáng|trù phòng|nhà bếp
传真|chuán zhēn|truyền chân|fax
窗户|chuāng hu|song hộ|cửa sổ
词语|cí yǔ|từ ngữ|từ ngữ
从来|cóng lái|tòng lai|từ trước đến nay
粗心|cū xīn|thô tâm|cẩu thả
存|cún|tồn|gửi (tiền), lưu
错误|cuò wù|thác ngộ|sai lầm
答案|dá àn|đáp án|đáp án
打招呼|dǎ zhāo hu|đả chiêu hô|chào hỏi
打扮|dǎ ban||trang điểm, ăn diện
打扰|dǎ rǎo|đả nhiễu|làm phiền
打印|dǎ yìn|đả ấn|in
打折|dǎ zhé|đả chiết|giảm giá
大概|dà gài|đại khái|khoảng, có lẽ
大使馆|dà shǐ guǎn|đại sứ quán|đại sứ quán
大约|dà yuē|đại ước|khoảng chừng
戴|dài|đái|đeo, đội
大夫|dài fu|đại phu|bác sĩ
当|dāng|đương|làm; khi
当时|dāng shí|đương thời|lúc đó
刀|dāo|đao|con dao
倒|dào|đảo|đổ, rót; ngược lại
到处|dào chù|đáo xứ|khắp nơi
到底|dào dǐ|đáo để|rốt cuộc
道歉|dào qiàn|đạo khiểm|xin lỗi
得意|dé yì|đắc ý|đắc ý
地点|dì diǎn|địa điểm|địa điểm
登机牌|dēng jī pái|đăng cơ bài|thẻ lên máy bay
低|dī|đê|thấp
底|dǐ|để|đáy, cuối
地球|dì qiú|địa cầu|trái đất
地址|dì zhǐ|địa chỉ|địa chỉ
掉|diào|điệu|rơi; mất
调查|diào chá|điều tra|điều tra
丢|diū|đâu|mất, đánh rơi
动作|dòng zuò|động tác|động tác
肚子|dù zi|đỗ tử|bụng
短信|duǎn xìn|đoản tín|tin nhắn
对于|duì yú|đối vu|đối với
对话|duì huà|đối thoại|đối thoại
对面|duì miàn|đối diện|đối diện
而|ér|nhi|mà, và
儿童|ér tóng|nhi đồng|trẻ em
发生|fā shēng|phát sinh|xảy ra
发展|fā zhǎn|phát triển|phát triển
法律|fǎ lǜ|pháp luật|pháp luật
翻译|fān yì|phiên dịch|phiên dịch
烦恼|fán nǎo|phiền não|phiền muộn
反对|fǎn duì|phản đối|phản đối
方法|fāng fǎ|phương pháp|phương pháp
方面|fāng miàn|phương diện|phương diện
方向|fāng xiàng|phương hướng|phương hướng
房东|fáng dōng|phòng đông|chủ nhà
放弃|fàng qì|phóng khí|từ bỏ
放暑假|fàng shǔ jià|phóng thử giả|nghỉ hè
份|fèn|phần|phần, bản
丰富|fēng fù|phong phú|phong phú
否则|fǒu zé|phủ tắc|nếu không thì
符合|fú hé|phù hợp|phù hợp
富|fù|phú|giàu
付款|fù kuǎn|phó khoản|trả tiền
复印|fù yìn|phục ấn|photo, sao chụp
复杂|fù zá|phức tạp|phức tạp
改变|gǎi biàn|cải biến|thay đổi
干杯|gān bēi|can bôi|cạn ly
赶|gǎn|cản|đuổi kịp; vội
敢|gǎn|cảm|dám
感动|gǎn dòng|cảm động|cảm động
感觉|gǎn jué|cảm giác|cảm giác, cảm thấy
感情|gǎn qíng|cảm tình|tình cảm
感谢|gǎn xiè|cảm tạ|cảm ơn
干|gān|can|khô; (gàn) làm
刚|gāng|cương|vừa mới
高速公路|gāo sù gōng lù|cao tốc công lộ|đường cao tốc
胳膊|gē bo||cánh tay
各|gè|các|các, mỗi
公里|gōng lǐ|công lý|kilômét
工资|gōng zī|công tư|tiền lương
功夫|gōng fu|công phu|công phu; võ thuật
共同|gòng tóng|cộng đồng|chung, cùng
够|gòu||đủ
购物|gòu wù|cấu vật|mua sắm
估计|gū jì|cổ kế|ước tính, đoán
鼓励|gǔ lì|cổ lệ|khích lệ
顾客|gù kè|cố khách|khách hàng
故意|gù yì|cố ý|cố ý
挂|guà|quải|treo
关键|guān jiàn|quan kiện|then chốt
观众|guān zhòng|quan chúng|khán giả
管理|guǎn lǐ|quản lý|quản lý
光|guāng|quang|ánh sáng; hết sạch
广播|guǎng bō|quảng bá|phát thanh
广告|guǎng gào|quảng cáo|quảng cáo
逛|guàng|cuống|dạo chơi
规定|guī dìng|quy định|quy định
国际|guó jì|quốc tế|quốc tế
国籍|guó jí|quốc tịch|quốc tịch
果汁|guǒ zhī|quả trấp|nước ép hoa quả
过程|guò chéng|quá trình|quá trình
海洋|hǎi yáng|hải dương|biển, đại dương
害羞|hài xiū|hại tu|xấu hổ, ngại
寒假|hán jià|hàn giả|nghỉ đông
汗|hàn|hãn|mồ hôi
好处|hǎo chu|hảo xứ|lợi ích
好像|hǎo xiàng|hảo tượng|hình như
号码|hào mǎ|hiệu mã|số (điện thoại…)
合格|hé gé|hợp cách|đạt chuẩn
合适|hé shì|hợp thích|phù hợp, vừa
盒子|hé zi|hạp tử|cái hộp
厚|hòu|hậu|dày
后悔|hòu huǐ|hậu hối|hối hận
护士|hù shi|hộ sĩ|y tá
互联网|hù lián wǎng|hỗ liên võng|internet
互相|hù xiāng|hỗ tương|lẫn nhau
怀疑|huái yí|hoài nghi|nghi ngờ
回忆|huí yì|hồi ức|hồi ức, nhớ lại
活动|huó dòng|hoạt động|hoạt động
活泼|huó po|hoạt bát|hoạt bát
火|huǒ|hỏa|lửa
获得|huò dé|hoạch đắc|đạt được
基础|jī chǔ|cơ sở|nền tảng
激动|jī dòng|kích động|xúc động
积极|jī jí|tích cực|tích cực
积累|jī lěi|tích lũy|tích lũy
及时|jí shí|cập thời|kịp thời
即使|jí shǐ|tức sử|cho dù
寄|jì|ký|gửi (thư, đồ)
记者|jì zhě|ký giả|phóng viên
计划|jì huà|kế hoạch|kế hoạch
既然|jì rán|ký nhiên|đã… thì
技术|jì shù|kỹ thuật|kỹ thuật
继续|jì xù|kế tục|tiếp tục
家具|jiā jù|gia cụ|đồ nội thất
加油站|jiā yóu zhàn|gia du trạm|trạm xăng
假|jiǎ|giả|giả; (jià) kỳ nghỉ
价格|jià gé|giá cách|giá cả
坚持|jiān chí|kiên trì|kiên trì
减少|jiǎn shǎo|giảm thiểu|giảm bớt
建议|jiàn yì|kiến nghị|đề xuất, gợi ý
将来|jiāng lái|tương lai|tương lai
奖金|jiǎng jīn|tưởng kim|tiền thưởng
降低|jiàng dī|giáng đê|hạ thấp
降落|jiàng luò|giáng lạc|hạ cánh
交|jiāo|giao|nộp, giao; kết (bạn)
交流|jiāo liú|giao lưu|giao lưu
交通|jiāo tōng|giao thông|giao thông
郊区|jiāo qū|giao khu|ngoại ô
饺子|jiǎo zi|giảo tử|sủi cảo
教授|jiào shòu|giáo thụ|giáo sư
教育|jiào yù|giáo dục|giáo dục
接受|jiē shòu|tiếp thụ|tiếp nhận
接着|jiē zhe||tiếp theo
结果|jié guǒ|kết quả|kết quả
节|jié|tiết|tiết (học); lễ
节约|jié yuē|tiết ước|tiết kiệm
解释|jiě shì|giải thích|giải thích
尽管|jǐn guǎn||mặc dù
紧张|jǐn zhāng|khẩn trương|căng thẳng
进行|jìn xíng|tiến hành|tiến hành
禁止|jìn zhǐ|cấm chỉ|cấm
经济|jīng jì|kinh tế|kinh tế
经历|jīng lì|kinh lịch|trải qua, trải nghiệm
京剧|jīng jù|kinh kịch|Kinh kịch
警察|jǐng chá|cảnh sát|cảnh sát
竟然|jìng rán|cánh nhiên|không ngờ
竞争|jìng zhēng|cạnh tranh|cạnh tranh
镜子|jìng zi|kính tử|cái gương
究竟|jiū jìng|cứu cánh|rốt cuộc
举|jǔ|cử|giơ lên
举办|jǔ bàn|cử biện|tổ chức
举行|jǔ xíng|cử hành|cử hành, tổ chức
拒绝|jù jué|cự tuyệt|từ chối
距离|jù lí|cự ly|khoảng cách
聚会|jù huì|tụ hội|buổi tụ họp
开玩笑|kāi wán xiào|khai ngoạn tiếu|nói đùa
开心|kāi xīn|khai tâm|vui vẻ
看法|kàn fǎ|khán pháp|quan điểm
考虑|kǎo lǜ|khảo lự|cân nhắc
烤鸭|kǎo yā|khảo áp|vịt quay
棵|kē|khỏa|cây (lượng từ)
科学|kē xué|khoa học|khoa học
可怜|kě lián|khả liên|đáng thương
可是|kě shì|khả thị|nhưng
可惜|kě xī|khả tích|đáng tiếc
客厅|kè tīng|khách sảnh|phòng khách
肯定|kěn dìng|khẳng định|chắc chắn
空|kōng|không|trống, rỗng; (kòng) rảnh
空气|kōng qì|không khí|không khí
恐怕|kǒng pà|khủng phạ|e rằng
苦|kǔ|khổ|đắng; khổ
矿泉水|kuàng quán shuǐ|khoáng tuyền thủy|nước khoáng
困|kùn|khốn|buồn ngủ
困难|kùn nan|khốn nan|khó khăn
拉|lā|lạp|kéo
垃圾桶|lā jī tǒng|lạp ngập dũng|thùng rác
辣|là|lạt|cay
来自|lái zì|lai tự|đến từ
来不及|lái bu jí|lai bất cập|không kịp
来得及|lái de jí|lai đắc cập|kịp
懒|lǎn|lãn|lười
浪费|làng fèi|lãng phí|lãng phí
浪漫|làng màn|lãng mạn|lãng mạn
老虎|lǎo hǔ|lão hổ|con hổ
冷静|lěng jìng|lãnh tĩnh|bình tĩnh
理发|lǐ fà|lý phát|cắt tóc
理解|lǐ jiě|lý giải|thấu hiểu
理想|lǐ xiǎng|lý tưởng|lý tưởng, ước mơ
礼貌|lǐ mào|lễ mạo|lễ phép
礼拜天|lǐ bài tiān|lễ bái thiên|chủ nhật
厉害|lì hai|lệ hại|lợi hại, giỏi
力气|lì qi|lực khí|sức lực
例如|lì rú|lệ như|ví dụ
俩|liǎ|lưỡng|hai (người)
连|lián|liên|ngay cả; liền
联系|lián xì|liên hệ|liên lạc
凉快|liáng kuai|lương khoái|mát mẻ
零钱|líng qián|linh tiền|tiền lẻ
另外|lìng wài|lánh ngoại|ngoài ra
留|liú|lưu|ở lại; để lại
流利|liú lì|lưu lợi|lưu loát
流行|liú xíng|lưu hành|thịnh hành
乱|luàn|loạn|lộn xộn
旅行|lǚ xíng|lữ hành|du lịch
律师|lǜ shī|luật sư|luật sư
麻烦|má fan|ma phiền|phiền phức; làm phiền
马虎|mǎ hu|mã hổ|qua loa, cẩu thả
满|mǎn|mãn|đầy
毛|máo|mao|lông; hào (tiền)
毛巾|máo jīn|mao cân|khăn mặt
美丽|měi lì|mỹ lệ|xinh đẹp
梦|mèng|mộng|giấc mơ
密码|mì mǎ|mật mã|mật khẩu
免费|miǎn fèi|miễn phí|miễn phí
秒|miǎo|miểu|giây
民族|mín zú|dân tộc|dân tộc
母亲|mǔ qin|mẫu thân|mẹ
目的|mù dì|mục đích|mục đích
耐心|nài xīn|nại tâm|kiên nhẫn
难道|nán dào|nan đạo|lẽ nào
难受|nán shòu|nan thụ|khó chịu
内|nèi|nội|trong
内容|nèi róng|nội dung|nội dung
能力|néng lì|năng lực|năng lực
年龄|nián líng|niên linh|tuổi tác
弄|nòng|lộng|làm, gây ra
暖和|nuǎn huo|noãn hòa|ấm áp
偶尔|ǒu ěr|ngẫu nhĩ|thỉnh thoảng
`;
HSK_RAW[4] += `
排队|pái duì|bài đội|xếp hàng
排列|pái liè|bài liệt|sắp xếp theo thứ tự
判断|pàn duàn|phán đoán|phán đoán
陪|péi|bồi|đi cùng, kèm
批评|pī píng|phê bình|phê bình
皮肤|pí fū|bì phu|da
脾气|pí qi|tỳ khí|tính khí
篇|piān|thiên|bài (lượng từ văn bản)
骗|piàn|phiến|lừa
乒乓球|pīng pāng qiú|binh bàng cầu|bóng bàn
平时|píng shí|bình thời|ngày thường
破|pò|phá|rách, vỡ
葡萄|pú tao|bồ đào|nho
普遍|pǔ biàn|phổ biến|phổ biến
普通话|pǔ tōng huà|phổ thông thoại|tiếng phổ thông
其次|qí cì|kỳ thứ|tiếp theo, thứ hai là
其中|qí zhōng|kỳ trung|trong đó
气候|qì hòu|khí hậu|khí hậu
千万|qiān wàn|thiên vạn|nhất định, ngàn vạn lần
敲|qiāo|xao|gõ
桥|qiáo|kiều|cây cầu
巧克力|qiǎo kè lì|xảo khắc lực|sô-cô-la
亲戚|qīn qi|thân thích|họ hàng
轻|qīng|khinh|nhẹ
轻松|qīng sōng|khinh tùng|nhẹ nhõm, thoải mái
情况|qíng kuàng|tình huống|tình hình
穷|qióng|cùng|nghèo
区别|qū bié|khu biệt|khác biệt
取|qǔ|thủ|lấy, rút (tiền)
全部|quán bù|toàn bộ|toàn bộ
缺点|quē diǎn|khuyết điểm|khuyết điểm
缺少|quē shǎo|khuyết thiểu|thiếu
却|què|khước|nhưng lại
确实|què shí|xác thực|quả thật
然而|rán ér|nhiên nhi|tuy nhiên
热闹|rè nao|nhiệt náo|náo nhiệt
任何|rèn hé|nhậm hà|bất kỳ
任务|rèn wu|nhậm vụ|nhiệm vụ
扔|rēng|nhưng|ném, vứt
仍然|réng rán|nhưng nhiên|vẫn
日记|rì jì|nhật ký|nhật ký
入口|rù kǒu|nhập khẩu|lối vào
森林|sēn lín|sâm lâm|rừng
沙发|shā fā|sa phát|ghế sô-pha
商量|shāng liang|thương lượng|bàn bạc
伤心|shāng xīn|thương tâm|đau lòng
稍微|shāo wēi|sảo vi|hơi, một chút
勺子|sháo zi|thược tử|cái thìa
社会|shè huì|xã hội|xã hội
深|shēn|thâm|sâu; đậm
申请|shēn qǐng|thân thỉnh|xin, nộp đơn
甚至|shèn zhì|thậm chí|thậm chí
生活|shēng huó|sinh hoạt|cuộc sống
生命|shēng mìng|sinh mệnh|sinh mệnh
生意|shēng yi|sinh ý|việc buôn bán
省|shěng|tỉnh|tỉnh; tiết kiệm
剩|shèng|thặng|còn thừa
失败|shī bài|thất bại|thất bại
失望|shī wàng|thất vọng|thất vọng
师傅|shī fu|sư phó|bác (thợ), sư phụ
十分|shí fēn|thập phân|vô cùng
实际|shí jì|thực tế|thực tế
实在|shí zài|thực tại|thật sự
使|shǐ|sử|khiến, làm cho
使用|shǐ yòng|sử dụng|sử dụng
是否|shì fǒu|thị phủ|có hay không
适合|shì hé|thích hợp|thích hợp
适应|shì yìng|thích ứng|thích nghi
世纪|shì jì|thế kỷ|thế kỷ
收|shōu|thu|nhận, thu
收入|shōu rù|thu nhập|thu nhập
收拾|shōu shi|thu thập|dọn dẹp
首都|shǒu dū|thủ đô|thủ đô
首先|shǒu xiān|thủ tiên|trước tiên
受不了|shòu bu liǎo|thụ bất liễu|không chịu nổi
受到|shòu dào|thụ đáo|nhận được, bị
售货员|shòu huò yuán|thụ hóa viên|nhân viên bán hàng
输|shū|thâu|thua
熟悉|shú xī|thục tất|quen thuộc
数量|shù liàng|số lượng|số lượng
数字|shù zì|số tự|con số
帅|shuài|soái|đẹp trai
顺便|shùn biàn|thuận tiện|tiện thể
顺利|shùn lì|thuận lợi|thuận lợi
顺序|shùn xù|thuận tự|thứ tự
说明|shuō míng|thuyết minh|giải thích, thuyết minh
硕士|shuò shì|thạc sĩ|thạc sĩ
死|sǐ|tử|chết
速度|sù dù|tốc độ|tốc độ
塑料袋|sù liào dài|tố liệu đại|túi ni-lông
酸|suān|toan|chua
随便|suí biàn|tùy tiện|tùy ý
随着|suí zhe||cùng với
所有|suǒ yǒu|sở hữu|tất cả
台|tái|đài|bục, đài; (lượng từ máy)
抬|tái|đài|nâng, khiêng
态度|tài du|thái độ|thái độ
谈|tán|đàm|nói chuyện, bàn
汤|tāng|thang|canh, súp
糖|táng|đường|đường, kẹo
躺|tǎng|thảng|nằm
趟|tàng|thảng|chuyến, lượt
讨论|tǎo lùn|thảo luận|thảo luận
讨厌|tǎo yàn|thảo yếm|ghét
特点|tè diǎn|đặc điểm|đặc điểm
提|tí|đề|xách; nhắc đến
提供|tí gōng|đề cung|cung cấp
提前|tí qián|đề tiền|trước thời hạn
提醒|tí xǐng|đề tỉnh|nhắc nhở
填空|tián kòng||điền vào chỗ trống
条件|tiáo jiàn|điều kiện|điều kiện
停|tíng|đình|dừng; đỗ
挺|tǐng|đĩnh|khá, rất
通过|tōng guò|thông quá|thông qua
通知|tōng zhī|thông tri|thông báo
同时|tóng shí|đồng thời|đồng thời
同情|tóng qíng|đồng tình|thông cảm
推|tuī|thôi|đẩy
推迟|tuī chí|thôi trì|hoãn lại
脱|tuō|thoát|cởi
袜子|wà zi|miệt tử|tất
完全|wán quán|hoàn toàn|hoàn toàn
往往|wǎng wǎng|vãng vãng|thường thường
网球|wǎng qiú|võng cầu|quần vợt
网站|wǎng zhàn|võng trạm|trang web
危险|wēi xiǎn|nguy hiểm|nguy hiểm
味道|wèi dao|vị đạo|mùi vị
卫生间|wèi shēng jiān|vệ sinh gian|nhà vệ sinh
温度|wēn dù|ôn độ|nhiệt độ
文章|wén zhāng|văn chương|bài văn
污染|wū rǎn|ô nhiễm|ô nhiễm
无|wú|vô|không có
无聊|wú liáo|vô liêu|nhàm chán
无论|wú lùn|vô luận|bất kể
误会|wù huì|ngộ hội|hiểu lầm
西红柿|xī hóng shì|tây hồng thị|cà chua
吸引|xī yǐn|hấp dẫn|thu hút
咸|xián|hàm|mặn
现金|xiàn jīn|hiện kim|tiền mặt
羡慕|xiàn mù|tiện mộ|ngưỡng mộ
香|xiāng|hương|thơm
相反|xiāng fǎn|tương phản|ngược lại
相同|xiāng tóng|tương đồng|giống nhau
详细|xiáng xì|tường tế|tỉ mỉ, chi tiết
响|xiǎng|hưởng|kêu, reo
橡皮|xiàng pí|tượng bì|cục tẩy
消息|xiāo xi|tiêu tức|tin tức
小吃|xiǎo chī|tiểu ngật|món ăn vặt
小伙子|xiǎo huǒ zi|tiểu hỏa tử|chàng trai
小说|xiǎo shuō|tiểu thuyết|tiểu thuyết
笑话|xiào hua|tiếu thoại|chuyện cười; chê cười
效果|xiào guǒ|hiệu quả|hiệu quả
辛苦|xīn kǔ|tân khổ|vất vả
心情|xīn qíng|tâm tình|tâm trạng
信封|xìn fēng|tín phong|phong bì
信息|xìn xī|tín tức|thông tin
信心|xìn xīn|tín tâm|lòng tin
兴奋|xīng fèn|hưng phấn|phấn khích
行|xíng|hành|được, ổn; đi
醒|xǐng|tỉnh|tỉnh dậy
性别|xìng bié|tính biệt|giới tính
幸福|xìng fú|hạnh phúc|hạnh phúc
修理|xiū lǐ|tu lý|sửa chữa
许多|xǔ duō|hứa đa|rất nhiều
学期|xué qī|học kỳ|học kỳ
牙膏|yá gāo|nha cao|kem đánh răng
亚洲|yà zhōu|á châu|châu Á
呀|ya|nha|à, nhé (trợ từ)
盐|yán|diêm|muối
严格|yán gé|nghiêm cách|nghiêm khắc
严重|yán zhòng|nghiêm trọng|nghiêm trọng
研究|yán jiū|nghiên cứu|nghiên cứu
演出|yǎn chū|diễn xuất|biểu diễn
演员|yǎn yuán|diễn viên|diễn viên
眼镜|yǎn jìng|nhãn kính|kính mắt
阳光|yáng guāng|dương quang|ánh nắng
养成|yǎng chéng|dưỡng thành|hình thành (thói quen)
样子|yàng zi|dạng tử|dáng vẻ
邀请|yāo qǐng|yêu thỉnh|mời
要是|yào shi|yếu thị|nếu như
钥匙|yào shi|thược thi|chìa khóa
也许|yě xǔ|dã hứa|có lẽ
页|yè|hiệt|trang
叶子|yè zi|diệp tử|lá cây
一切|yí qiè|nhất thiết|tất cả
以|yǐ|dĩ|lấy, bằng; để
以为|yǐ wéi|dĩ vi|tưởng rằng
意见|yì jiàn|ý kiến|ý kiến
艺术|yì shù|nghệ thuật|nghệ thuật
因此|yīn cǐ|nhân thử|vì vậy
引起|yǐn qǐ|dẫn khởi|gây ra
印象|yìn xiàng|ấn tượng|ấn tượng
应聘|yìng pìn|ứng sính|ứng tuyển
赢|yíng|doanh|thắng
勇敢|yǒng gǎn|dũng cảm|dũng cảm
永远|yǒng yuǎn|vĩnh viễn|mãi mãi
优点|yōu diǎn|ưu điểm|ưu điểm
优秀|yōu xiù|ưu tú|xuất sắc
幽默|yōu mò|u mặc|hài hước
由|yóu|do|do, từ
由于|yóu yú|do vu|do, bởi vì
邮局|yóu jú|bưu cục|bưu điện
尤其|yóu qí|vưu kỳ|đặc biệt là
有趣|yǒu qù|hữu thú|thú vị
友好|yǒu hǎo|hữu hảo|thân thiện
友谊|yǒu yì|hữu nghị|tình bạn
愉快|yú kuài|du khoái|vui vẻ
于是|yú shì|vu thị|thế là
与|yǔ|dữ|và, với
语法|yǔ fǎ|ngữ pháp|ngữ pháp
语言|yǔ yán|ngữ ngôn|ngôn ngữ
羽毛球|yǔ máo qiú|vũ mao cầu|cầu lông
预习|yù xí|dự tập|chuẩn bị bài trước
原来|yuán lái|nguyên lai|hóa ra; vốn là
原谅|yuán liàng|nguyên lượng|tha thứ
原因|yuán yīn|nguyên nhân|nguyên nhân
约会|yuē huì|ước hội|hẹn hò
阅读|yuè dú|duyệt độc|đọc hiểu
云|yún|vân|mây
允许|yǔn xǔ|duẫn hứa|cho phép
杂志|zá zhì|tạp chí|tạp chí
咱们|zán men||chúng ta
暂时|zàn shí|tạm thời|tạm thời
脏|zāng||bẩn
责任|zé rèn|trách nhiệm|trách nhiệm
增加|zēng jiā|tăng gia|tăng thêm
占线|zhàn xiàn|chiếm tuyến|máy bận
照|zhào|chiếu|chiếu; chụp; soi
真正|zhēn zhèng|chân chính|thật sự
整理|zhěng lǐ|chỉnh lý|sắp xếp, chỉnh lý
正常|zhèng cháng|chính thường|bình thường
正好|zhèng hǎo|chính hảo|vừa đúng
正确|zhèng què|chính xác|đúng đắn
正式|zhèng shì|chính thức|chính thức
证明|zhèng míng|chứng minh|chứng minh
之|zhī|chi|của (văn viết)
支持|zhī chí|chi trì|ủng hộ
知识|zhī shi|tri thức|kiến thức
值得|zhí de|trị đắc|đáng
直接|zhí jiē|trực tiếp|trực tiếp
植物|zhí wù|thực vật|thực vật
职业|zhí yè|chức nghiệp|nghề nghiệp
指|zhǐ|chỉ|chỉ; ngón tay
只好|zhǐ hǎo|chỉ hảo|đành phải
只要|zhǐ yào|chỉ yếu|chỉ cần
质量|zhì liàng|chất lượng|chất lượng
至少|zhì shǎo|chí thiểu|ít nhất
重|zhòng|trọng|nặng
重点|zhòng diǎn|trọng điểm|trọng điểm
重视|zhòng shì|trọng thị|coi trọng
周围|zhōu wéi|chu vi|xung quanh
主意|zhǔ yi|chủ ý|ý kiến, ý tưởng
祝贺|zhù hè|chúc hạ|chúc mừng
著名|zhù míng|trứ danh|nổi tiếng
专门|zhuān mén|chuyên môn|chuyên, riêng
专业|zhuān yè|chuyên nghiệp|chuyên ngành
转|zhuǎn|chuyển|chuyển, rẽ
赚|zhuàn|trám|kiếm (tiền)
准确|zhǔn què|chuẩn xác|chính xác
仔细|zǐ xì|tử tế|cẩn thận, kỹ lưỡng
自然|zì rán|tự nhiên|tự nhiên
自信|zì xìn|tự tín|tự tin
总结|zǒng jié|tổng kết|tổng kết
租|zū|tô|thuê
最好|zuì hǎo|tối hảo|tốt nhất là
尊重|zūn zhòng|tôn trọng|tôn trọng
左右|zuǒ yòu|tả hữu|khoảng; trái phải
座|zuò|tọa|(lượng từ núi, tòa nhà)
作家|zuò jiā|tác gia|nhà văn
座位|zuò wèi|tọa vị|chỗ ngồi
作用|zuò yòng|tác dụng|tác dụng
作者|zuò zhě|tác giả|tác giả
`;

