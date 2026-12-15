// Trắc nghiệm Thực vật học – Hình thái, giải phẫu và Phân loại (138 câu)
const DATA_TVTN = [
 {
  "id": 1,
  "title": "Phần I – Các loại mô thực vật",
  "qs": [
   {
    "q": "Mô thực vật là:",
    "o": [
     "Tập hợp nhiều cơ quan cùng thực hiện một chức năng",
     "Nhóm tế bào có cấu trúc khác nhau, đảm nhiệm nhiều chức năng",
     "Nhóm tế bào phân hóa giống nhau về cấu trúc, cùng đảm nhiệm một chức năng",
     "Một tế bào đã chuyên hóa cao"
    ],
    "a": 2
   },
   {
    "q": "Theo chức năng, thực vật có bao nhiêu loại mô?",
    "o": [
     "6",
     "4",
     "5",
     "8"
    ],
    "a": 0
   },
   {
    "q": "Mô phân sinh thứ cấp gồm:",
    "o": [
     "Biểu bì và chu bì",
     "Tầng sinh bần – lục bì và tượng tầng",
     "Mô dày và mô cứng",
     "Libe và gỗ"
    ],
    "a": 1
   },
   {
    "q": "Đặc điểm của tế bào mô phân sinh là:",
    "o": [
     "Vách mỏng, tế bào chất đặc, nhân lớn, không bào nhỏ, gian bào hẹp",
     "Vách dày hóa gỗ, không bào lớn, nhân nhỏ",
     "Vách mỏng, không bào lớn, gian bào rộng, nhiều lỗ đơn",
     "Vách thứ cấp dày, nhân tiêu biến"
    ],
    "a": 0
   },
   {
    "q": "Chức năng của mô phân sinh sơ cấp là:",
    "o": [
     "Tăng bề ngang của thân và rễ",
     "Bảo vệ cơ thể",
     "Dự trữ chất dinh dưỡng",
     "Tăng chiều cao thân và chiều dài rễ"
    ],
    "a": 3
   },
   {
    "q": "Chu bì bao gồm:",
    "o": [
     "Bần, tầng sinh bần – lục bì, lục bì",
     "Biểu bì, lông, lỗ khí",
     "Libe, tượng tầng, gỗ",
     "Ngoại bì, nhu mô vỏ, nội bì"
    ],
    "a": 0
   },
   {
    "q": "Mô nào có chức năng bảo vệ, đồng hóa, dự trữ và hàn gắn vết thương?",
    "o": [
     "Mô cơ",
     "Mô dẫn",
     "Mô mềm (nhu mô)",
     "Mô tiết"
    ],
    "a": 2
   },
   {
    "q": "Mô dày (hậu mô) có đặc điểm:",
    "o": [
     "Vách thứ cấp dày, hóa gỗ",
     "Vách mỏng, đa giác đều, nhiều lỗ đơn",
     "Vách ngoài dày, không có lục lạp, luôn có vô sắc lạp",
     "Tế bào sống, vách sơ cấp dày, không hóa gỗ, có lục lạp"
    ],
    "a": 3
   },
   {
    "q": "Mô tiết trong gồm:",
    "o": [
     "Tế bào tiết, túi tiết, ống tiết, ống nhựa mủ",
     "Lông tiết, tuyến mật, tuyến thơm, lỗ nước",
     "Mô giậu, mô xốp",
     "Tế bào kèm, ống rây"
    ],
    "a": 0
   }
  ]
 },
 {
  "id": 2,
  "title": "Phần I – Bó dẫn",
  "qs": [
   {
    "q": "Libe có chức năng dẫn:",
    "o": [
     "Nước và muối khoáng (nhựa nguyên) từ rễ lên",
     "Chỉ dẫn nước",
     "Chất hữu cơ (nhựa luyện) từ cơ quan đồng hóa",
     "Chỉ dẫn muối khoáng"
    ],
    "a": 2
   },
   {
    "q": "Yếu tố dẫn của gỗ gồm:",
    "o": [
     "Ống rây và tế bào kèm",
     "Sợi gỗ và tia gỗ",
     "Mô mềm gỗ và sợi libe",
     "Quản bào và mạch gỗ"
    ],
    "a": 3
   },
   {
    "q": "Yếu tố dẫn của libe gồm:",
    "o": [
     "Quản bào và mạch gỗ",
     "Ống rây (mạch rây) và tế bào kèm",
     "Sợi libe và mô mềm libe",
     "Tia gỗ và sợi gỗ"
    ],
    "a": 1
   },
   {
    "q": "Bó dẫn kín (không có tượng tầng) thường gặp ở:",
    "o": [
     "Thân Hai lá mầm",
     "Bó thứ cấp của rễ",
     "Thân Ngô, lá Một lá mầm",
     "Thân cây gỗ lâu năm"
    ],
    "a": 2
   },
   {
    "q": "Bó dẫn hở gồm:",
    "o": [
     "Libe + gỗ",
     "Chỉ có libe",
     "Chỉ có gỗ",
     "Libe + tượng tầng + gỗ"
    ],
    "a": 3
   },
   {
    "q": "Bó dẫn thiếu (chỉ có libe hoặc chỉ có gỗ) thường gặp ở:",
    "o": [
     "Hoa, lá",
     "Thân",
     "Rễ",
     "Thân và rễ"
    ],
    "a": 0
   },
   {
    "q": "Bó dẫn xen kẽ (libe và gỗ nằm trên các bán kính khác nhau) điển hình ở:",
    "o": [
     "Thân Ngô",
     "Thân thứ cấp Hai lá mầm",
     "Rễ sơ cấp",
     "Lá Hai lá mầm"
    ],
    "a": 2
   },
   {
    "q": "Bó dẫn thứ cấp có nguồn gốc từ:",
    "o": [
     "Mô phân sinh sơ cấp (tầng trước phát sinh)",
     "Tầng sinh bần – lục bì",
     "Tượng tầng (mô phân sinh thứ cấp)",
     "Biểu bì"
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 3,
  "title": "Phần I – Rễ cây",
  "qs": [
   {
    "q": "Hệ rễ chùm đặc trưng cho nhóm cây:",
    "o": [
     "Hai lá mầm",
     "Một lá mầm",
     "Cả hai lớp như nhau",
     "Chỉ cây thân gỗ"
    ],
    "a": 1
   },
   {
    "q": "Miền nào của rễ có mô phân sinh sơ cấp, làm rễ dài ra?",
    "o": [
     "Miền sinh trưởng",
     "Miền hấp thụ",
     "Miền phân hóa",
     "Cả miền hấp thụ và miền phân hóa"
    ],
    "a": 0
   },
   {
    "q": "Lông hút của rễ là:",
    "o": [
     "Tế bào nội bì có đai Caspari",
     "Tế bào trụ bì",
     "Lông đa bào của biểu bì",
     "Tế bào biểu bì kéo dài, đơn bào"
    ],
    "a": 3
   },
   {
    "q": "Đai Caspari có ở:",
    "o": [
     "Ngoại bì",
     "Nội bì",
     "Trụ bì",
     "Biểu bì"
    ],
    "a": 1
   },
   {
    "q": "Trụ bì có chức năng:",
    "o": [
     "Sinh rễ bên và chồi phụ",
     "Hút nước",
     "Dự trữ tinh bột",
     "Tạo đai Caspari"
    ],
    "a": 0
   },
   {
    "q": "Rễ sơ cấp Hai lá mầm có đặc điểm:",
    "o": [
     "Có mô mềm ruột lớn ở trung tâm",
     "Bó gỗ hình sao, nhu mô ruột hầu như không có",
     "Bó libe và gỗ xếp chồng chất",
     "Không có nội bì"
    ],
    "a": 1
   },
   {
    "q": "Rễ Một lá mầm có cấu tạo thứ cấp như thế nào?",
    "o": [
     "Luôn có do tượng tầng hoạt động",
     "Đa số không có (chỉ vài cây, ví dụ Huyết dụ)",
     "Luôn có do tầng sinh bần",
     "Phát triển mạnh hơn Hai lá mầm"
    ],
    "a": 1
   },
   {
    "q": "Ở rễ thứ cấp Hai lá mầm, số bó dẫn thứ cấp so với số bó sơ cấp:",
    "o": [
     "Bằng nhau",
     "Gấp đôi",
     "Ít hơn một nửa",
     "Gấp ba"
    ],
    "a": 0
   },
   {
    "q": "Tượng tầng hoạt động sinh ra:",
    "o": [
     "Libe thứ cấp phía ngoài và gỗ thứ cấp phía trong (gỗ sinh nhiều hơn)",
     "Gỗ thứ cấp phía ngoài và libe thứ cấp phía trong",
     "Chỉ có gỗ thứ cấp",
     "Bần phía ngoài và lục bì phía trong"
    ],
    "a": 0
   }
  ]
 },
 {
  "id": 4,
  "title": "Phần I – Chồi, kiểu phân cành, dạng cây",
  "qs": [
   {
    "q": "Chồi sinh sản là chồi:",
    "o": [
     "Mầm của hoa hoặc cụm hoa",
     "Phát triển thành cành bên",
     "Mọc ở tận cùng thân",
     "Nghỉ không thời hạn"
    ],
    "a": 0
   },
   {
    "q": "Chồi nghỉ không thời hạn, chỉ phát triển khi phần thân trên bị chặt hoặc gãy là:",
    "o": [
     "Chồi đông",
     "Chồi nách",
     "Chồi ngọn",
     "Chồi ngủ"
    ],
    "a": 3
   },
   {
    "q": "Chồi đông có đặc điểm:",
    "o": [
     "Mọc trên mọi cơ quan",
     "Nghỉ kéo dài mùa đông, có vảy cứng che chở",
     "Phát triển từ u thứ cấp của chồi ngọn",
     "Chỉ là mầm của hoa"
    ],
    "a": 1
   },
   {
    "q": "Kiểu phân cành hợp trục gặp ở:",
    "o": [
     "Bạch đàn, Ngọc lan",
     "Ổi",
     "Cà chua, Khoai tây",
     "Rau cải"
    ],
    "a": 2
   },
   {
    "q": "Cây nào sau đây là cây bụi?",
    "o": [
     "Chò",
     "Sưa",
     "Rau cải",
     "Dâm bụt"
    ],
    "a": 3
   }
  ]
 },
 {
  "id": 5,
  "title": "Phần I – Thân cây",
  "qs": [
   {
    "q": "Thân Một lá mầm (Ngô) có bó dẫn:",
    "o": [
     "Xếp thành đai liên tục, thường là bó hở",
     "Nhiều bó riêng rẽ, rải rác, thường là bó kín",
     "Chỉ có một bó ở trung tâm",
     "Xếp xen kẽ libe và gỗ"
    ],
    "a": 1
   },
   {
    "q": "Thân Ngô phần lớn chỉ có cấu tạo sơ cấp vì:",
    "o": [
     "Thiếu biểu bì",
     "Thiếu bó dẫn",
     "Có quá nhiều tượng tầng",
     "Thiếu tượng tầng"
    ],
    "a": 3
   },
   {
    "q": "Nội bì ở thân sơ cấp Hai lá mầm có đặc điểm:",
    "o": [
     "Chứa vòng tinh bột",
     "Có đai Caspari",
     "Có lông hút",
     "Có lỗ khí"
    ],
    "a": 0
   },
   {
    "q": "Gỗ lõi khác gỗ giác ở chỗ:",
    "o": [
     "Gỗ lõi màu nhạt, bên ngoài; gỗ giác màu sẫm, bên trong",
     "Gỗ lõi màu sẫm, nằm bên trong; gỗ giác màu nhạt, nằm bên ngoài",
     "Gỗ lõi do tượng tầng, gỗ giác do tầng sinh bần",
     "Gỗ lõi chỉ gặp ở cây thảo"
    ],
    "a": 1
   },
   {
    "q": "Nhóm Một lá mầm nào sau đây có sinh trưởng thứ cấp?",
    "o": [
     "Lúa, Ngô, Mía",
     "Họ Bầu bí",
     "Long huyết, Cau – Dừa, bộ Hành",
     "Họ Cải"
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 6,
  "title": "Phần I – Lá",
  "qs": [
   {
    "q": "Điểm phân biệt lá đơn với lá chét của lá kép là:",
    "o": [
     "Lá đơn không có tầng rời",
     "Lá chét có chồi nách",
     "Lá đơn có nhiều phiến trên một cuống",
     "Lá đơn có chồi nách ở nách lá, lá chét thì không"
    ],
    "a": 3
   },
   {
    "q": "Lá xẻ thùy là lá có mép lõm sâu:",
    "o": [
     "Đến 1/3 nửa phiến",
     "Từ 1/3 đến 2/3 nửa phiến",
     "Chỉ ở gốc phiến",
     "Từ 2/3 nửa phiến trở lên"
    ],
    "a": 3
   },
   {
    "q": "Lá chia thùy có mép lõm:",
    "o": [
     "Đến 1/3 nửa phiến",
     "Từ 1/3 đến 2/3 nửa phiến",
     "Từ 2/3 nửa phiến trở lên",
     "Không lõm"
    ],
    "a": 1
   },
   {
    "q": "Lá mọc vòng là kiểu mọc có:",
    "o": [
     "Từ 3 lá trở lên trên một mấu",
     "1 lá trên một mấu",
     "2 lá trên một mấu",
     "Lá xếp xen kẽ hai bên thân"
    ],
    "a": 0
   },
   {
    "q": "Lá Hai lá mầm thường có:",
    "o": [
     "Gân song song, gốc thành bẹ",
     "Gân hình mạng, thường có cuống",
     "Gân hình cung, không phân cuống – phiến",
     "Nhiều vết lá, không có cuống"
    ],
    "a": 1
   },
   {
    "q": "Mô đồng hóa ở phiến lá Hai lá mầm gồm:",
    "o": [
     "Mô dày và mô cứng",
     "Mô giậu và mô xốp",
     "Libe và gỗ",
     "Biểu bì trên và biểu bì dưới"
    ],
    "a": 1
   },
   {
    "q": "Ở phiến lá Ngô, biểu bì trên có đặc điểm nào sau đây?",
    "o": [
     "Có nhiều khí khổng hơn biểu bì dưới",
     "Có lông hút",
     "Có nhóm tế bào trương nước xen kẽ",
     "Có tầng sinh bần"
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 7,
  "title": "Phần I – Biến thái của rễ, thân, lá",
  "qs": [
   {
    "q": "Cây nào có rễ biến thái thành rễ củ?",
    "o": [
     "Khoai tây",
     "Gừng",
     "Cà rốt",
     "Hành"
    ],
    "a": 2
   },
   {
    "q": "Vi khuẩn cộng sinh ở nốt rễ có khả năng cố định nitơ là:",
    "o": [
     "Rhizobium",
     "Nấm rễ ngoài",
     "Nấm rễ trong",
     "Vi khuẩn lam"
    ],
    "a": 0
   },
   {
    "q": "Thân biến thái thành thân củ ở:",
    "o": [
     "Cà rốt, Khoai lang",
     "Khoai tây, Su hào",
     "Gừng, Hành",
     "Xương rồng, Chanh"
    ],
    "a": 1
   },
   {
    "q": "Gừng là biến thái của:",
    "o": [
     "Thân hành",
     "Thân củ",
     "Thân rễ",
     "Rễ củ"
    ],
    "a": 2
   },
   {
    "q": "Lá bắc biến thái thành dạng cánh hoa ở:",
    "o": [
     "Cau",
     "Dừa",
     "Hoa giấy",
     "Nắp ấm"
    ],
    "a": 2
   },
   {
    "q": "Cây nào có lá biến thái để tiêu hóa protein?",
    "o": [
     "Đậu Hà Lan",
     "Xương rồng",
     "Nắp ấm",
     "Hoa giấy"
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 8,
  "title": "Phần I – Hoa",
  "qs": [
   {
    "q": "Trong hoa thức, kí hiệu G chỉ:",
    "o": [
     "Bộ nhị",
     "Bao hoa",
     "Đài",
     "Bộ nhụy"
    ],
    "a": 3
   },
   {
    "q": "Trong hoa thức, số trong ngoặc đơn như K(5) cho biết:",
    "o": [
     "Các thành phần hợp (dính) nhau",
     "Các thành phần rời nhau",
     "Số vòng của bộ phận",
     "Số lượng không xác định"
    ],
    "a": 0
   },
   {
    "q": "Hoa đồ là:",
    "o": [
     "Công thức viết thành phần hoa bằng kí hiệu",
     "Hình vẽ mặt cắt dọc của bầu",
     "Hình vẽ mặt cắt ngang của hoa theo kí hiệu chung",
     "Bảng so sánh các loại hoa"
    ],
    "a": 2
   },
   {
    "q": "Tiền khai cờ là đặc trưng của họ:",
    "o": [
     "Vang",
     "Đậu",
     "Cải",
     "Hoa hồng"
    ],
    "a": 1
   },
   {
    "q": "Theo tài liệu, hoa Cải có kiểu tiền khai:",
    "o": [
     "Vặn",
     "Thìa",
     "Van",
     "Cờ"
    ],
    "a": 2
   },
   {
    "q": "Kiểu đính noãn trung trụ gặp ở:",
    "o": [
     "Cà chua, họ Cam",
     "Họ Cải, họ Đu đủ",
     "Họ Bầu bí",
     "Cẩm chướng"
    ],
    "a": 0
   },
   {
    "q": "Kiểu đính noãn giả bên đặc trưng của họ:",
    "o": [
     "Bầu bí",
     "Cải",
     "Đậu",
     "Cẩm chướng"
    ],
    "a": 0
   },
   {
    "q": "Đính noãn giữa (trung tâm) khác đính noãn trung trụ ở chỗ:",
    "o": [
     "Bầu một ô, giá noãn là cột giữa, không có vách ngăn",
     "Bầu nhiều ô, noãn ở trục nơi các vách gặp nhau",
     "Noãn đính vào vách bầu",
     "Noãn đính ở mép lá noãn"
    ],
    "a": 0
   },
   {
    "q": "Bầu dưới là bầu:",
    "o": [
     "Nằm trên đế hoa và các thành phần khác",
     "Chỉ dính đế hoa ở phần dưới, phần trên tự do",
     "Chìm trong đế hoa, nằm dưới các thành phần khác",
     "Không có đế hoa"
    ],
    "a": 2
   },
   {
    "q": "Cây nào sau đây có bầu dưới?",
    "o": [
     "Dâm bụt",
     "Muồng lá ổi",
     "Mua",
     "Ổi"
    ],
    "a": 3
   }
  ]
 },
 {
  "id": 9,
  "title": "Phần I – Cụm hoa",
  "qs": [
   {
    "q": "Cụm hoa vô hạn có đặc điểm:",
    "o": [
     "Đầu trục chính không mang hoa, hoa nở từ dưới lên hoặc từ ngoài vào",
     "Đầu trục chính mang hoa, hoa nở từ trên xuống",
     "Hoa nở từ trong ra ngoài",
     "Cuống chính không phân nhánh"
    ],
    "a": 0
   },
   {
    "q": "Cụm hoa nào sau đây là cụm hoa hữu hạn?",
    "o": [
     "Xim",
     "Chùm",
     "Bông",
     "Tán"
    ],
    "a": 0
   },
   {
    "q": "Cụm hoa có hoa không cuống, đính trực tiếp trên trục chính gọi là:",
    "o": [
     "Bông",
     "Chùm",
     "Ngù",
     "Tán"
    ],
    "a": 0
   },
   {
    "q": "Trong cụm hoa tán, các hoa có cuống xuất phát:",
    "o": [
     "Từ các điểm khác nhau trên trục chính, tập hợp trên một mặt phẳng",
     "Trực tiếp từ trục, không có cuống",
     "Từ một điểm ở đầu trục, tập hợp trên một mặt phẳng",
     "Từ phần phình ra của trục, tạo hình cầu"
    ],
    "a": 2
   },
   {
    "q": "Cụm hoa đầu trạng đặc trưng của họ:",
    "o": [
     "Trinh nữ",
     "Hoa tán",
     "Cải",
     "Cúc"
    ],
    "a": 3
   }
  ]
 },
 {
  "id": 10,
  "title": "Phần I – Quả",
  "qs": [
   {
    "q": "Quả phức là quả:",
    "o": [
     "Hình thành từ một hoa có nhiều lá noãn rời",
     "Hình thành từ một cụm hoa",
     "Hình thành từ một hoa có các lá noãn dính liền",
     "Chỉ do bầu phát triển"
    ],
    "a": 1
   },
   {
    "q": "Quả nào sau đây là quả kép?",
    "o": [
     "Mít",
     "Sung",
     "Cà chua",
     "Dâu tây"
    ],
    "a": 3
   },
   {
    "q": "Quả giả là quả:",
    "o": [
     "Chỉ do bầu phát triển",
     "Có thành phần khác ngoài bầu (đế hoa) tham gia",
     "Hình thành từ một cụm hoa",
     "Không có hạt"
    ],
    "a": 1
   },
   {
    "q": "Quả mọng kiểu cam quýt có vỏ ngoài chứa:",
    "o": [
     "Mô sụn",
     "Mô mềm mọng nước",
     "Tế bào đá",
     "Tinh dầu"
    ],
    "a": 3
   },
   {
    "q": "Quả hạch có đặc điểm:",
    "o": [
     "Vỏ ngoài và vỏ giữa khô cứng",
     "Tự mở bằng nhiều kẽ nứt",
     "Vỏ trong dày cứng (tế bào đá), vỏ ngoài và vỏ giữa mềm",
     "Vỏ quả dính vỏ hạt"
    ],
    "a": 2
   },
   {
    "q": "Quả cải mở bằng:",
    "o": [
     "2 kẽ nứt",
     "Đường vòng quanh quả",
     "1 khe nứt ở mép lá noãn",
     "4 kẽ nứt, tách thành 2 mảnh vỏ và khung mang hạt"
    ],
    "a": 3
   },
   {
    "q": "Quả hộp (ví dụ Rau sam) mở:",
    "o": [
     "Theo đường vòng quanh quả",
     "Bằng 4 kẽ nứt",
     "Bằng 2 kẽ nứt",
     "Không tự mở"
    ],
    "a": 0
   },
   {
    "q": "Quả bế đôi gặp ở họ:",
    "o": [
     "Cúc",
     "Hoa môi",
     "Hòa thảo",
     "Hoa tán"
    ],
    "a": 3
   },
   {
    "q": "Quả dĩnh (thóc) có đặc điểm:",
    "o": [
     "Quả khô tự mở, 1 lá noãn",
     "Quả khô không tự mở, vỏ quả dính vỏ hạt",
     "Quả thịt, vỏ trong hóa đá",
     "Quả mọng do đế hoa tạo thành"
    ],
    "a": 1
   }
  ]
 },
 {
  "id": 11,
  "title": "Phần I – So sánh lớp Hai lá mầm và Một lá mầm",
  "qs": [
   {
    "q": "Hoa của lớp Một lá mầm thường có mẫu:",
    "o": [
     "5",
     "4",
     "3",
     "Mẫu 5 hoặc 4 tùy loài"
    ],
    "a": 2
   },
   {
    "q": "Theo Takhtajan, lớp Một lá mầm có:",
    "o": [
     "66 họ, 20 bộ, 4 phân lớp",
     "265 họ, 75 bộ, 7 phân lớp",
     "66 họ, 75 bộ, 7 phân lớp",
     "265 họ, 20 bộ, 4 phân lớp"
    ],
    "a": 0
   }
  ]
 },
 {
  "id": 12,
  "title": "Phần II – Phương pháp phân loại và các đơn vị phân loại",
  "qs": [
   {
    "q": "Phương pháp phân loại dựa vào số lượng nhiễm sắc thể thuộc nhóm:",
    "o": [
     "Phương pháp tế bào",
     "Phương pháp hóa sinh",
     "Phương pháp giải phẫu",
     "Phương pháp hình thái so sánh"
    ],
    "a": 0
   },
   {
    "q": "Phương pháp phân loại kinh điển nhất là:",
    "o": [
     "Hóa sinh",
     "Tế bào",
     "Phấn hoa",
     "Hình thái so sánh"
    ],
    "a": 3
   },
   {
    "q": "Cơ quan sinh sản có giá trị phân loại cao hơn cơ quan sinh dưỡng vì:",
    "o": [
     "Dễ quan sát hơn",
     "Luôn có kích thước lớn hơn",
     "Ít biến đổi theo môi trường",
     "Có ở mọi loài"
    ],
    "a": 2
   },
   {
    "q": "Phương pháp hóa sinh chứng minh sự gần gũi giữa các loài nhờ:",
    "o": [
     "Số lượng nhiễm sắc thể",
     "Hình thái hoa",
     "Vùng phân bố địa lí",
     "Thành phần hóa học giống nhau (protein, isozym...)"
    ],
    "a": 3
   },
   {
    "q": "Thứ tự các đơn vị phân loại từ cao xuống thấp là:",
    "o": [
     "Giới – Lớp – Ngành – Bộ – Họ – Chi – Loài",
     "Giới – Ngành – Lớp – Bộ – Họ – Chi – Loài",
     "Giới – Ngành – Lớp – Họ – Bộ – Chi – Loài",
     "Giới – Ngành – Bộ – Lớp – Họ – Chi – Loài"
    ],
    "a": 1
   },
   {
    "q": "Các đơn vị dưới loài theo thứ tự từ cao xuống thấp là:",
    "o": [
     "Thứ – phân loài – dạng – giống",
     "Dạng – thứ – phân loài – giống",
     "Giống – dạng – thứ – phân loài",
     "Phân loài – thứ – dạng – loại (giống)"
    ],
    "a": 3
   }
  ]
 },
 {
  "id": 13,
  "title": "Phần II – Danh pháp và tên khoa học",
  "qs": [
   {
    "q": "Danh pháp đôi bằng tiếng Latinh do ai đề xướng (năm 1753)?",
    "o": [
     "Takhtajan",
     "Tanaka",
     "C. Linnaeus",
     "Lamarck"
    ],
    "a": 2
   },
   {
    "q": "Trong tên khoa học của loài, từ thứ nhất là:",
    "o": [
     "Tính ngữ loài (viết hoa)",
     "Tên tác giả",
     "Tên họ",
     "Tên chi (viết hoa chữ đầu)"
    ],
    "a": 3
   },
   {
    "q": "Loài chưa xác định được tên cụ thể được viết bằng:",
    "o": [
     "Tên chi + var.",
     "Tên chi + ×",
     "Tên họ + sp.",
     "Tên chi + sp."
    ],
    "a": 3
   },
   {
    "q": "Kí hiệu × trong tên khoa học (Musa × paradisiaca L.) chỉ:",
    "o": [
     "Loài chưa xác định",
     "Thứ",
     "Loài lai",
     "Phân loài"
    ],
    "a": 2
   },
   {
    "q": "Trong tên Oryza sativa L. var. glutinosa Tanaka, từ “glutinosa” là:",
    "o": [
     "Tên chi",
     "Tính ngữ của thứ",
     "Tính ngữ của loài",
     "Tên tác giả"
    ],
    "a": 1
   },
   {
    "q": "Tên họ thực vật được đặt bằng cách:",
    "o": [
     "Tên chi chính + ales",
     "Tên bộ + aceae",
     "Tên lớp + ae",
     "Tên chi chính + aceae"
    ],
    "a": 3
   },
   {
    "q": "Tên bộ thực vật có đuôi:",
    "o": [
     "aceae",
     "ae",
     "ales",
     "sp."
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 14,
  "title": "Phần II – Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "qs": [
   {
    "q": "Họ Chè có quả:",
    "o": [
     "Quả cải",
     "Quả bế",
     "Quả dĩnh",
     "Nang nhiều ô"
    ],
    "a": 3
   },
   {
    "q": "Cây nào thuộc họ Chè được dùng lấy dầu từ hạt?",
    "o": [
     "Chè xanh",
     "Hải đường",
     "Chè tuyết",
     "Sở"
    ],
    "a": 3
   },
   {
    "q": "Nhựa mủ chứa papain là đặc trưng của họ:",
    "o": [
     "Khoai lang",
     "Bầu bí",
     "Cà",
     "Đu đủ"
    ],
    "a": 3
   },
   {
    "q": "Họ Bầu bí có đặc điểm nào sau đây?",
    "o": [
     "Cây gỗ, lá có lá kèm",
     "Hoa mẫu 4, cánh xếp hình chữ thập",
     "Có tua cuốn, bầu dưới, đính noãn giả bên",
     "Thân 4 cạnh, lá mọc đối chéo chữ thập"
    ],
    "a": 2
   },
   {
    "q": "Mướp thuộc chi:",
    "o": [
     "Cucurbita",
     "Citrullus",
     "Luffa",
     "Sechium"
    ],
    "a": 2
   },
   {
    "q": "Su su thuộc chi:",
    "o": [
     "Cucurbita",
     "Sechium",
     "Luffa",
     "Cucumis"
    ],
    "a": 1
   }
  ]
 },
 {
  "id": 15,
  "title": "Phần II – Họ Cải, Họ Hoa hồng",
  "qs": [
   {
    "q": "Hoa thức của họ Cải là:",
    "o": [
     "*⚥ K(5) C5 A∞ G∞",
     "*⚥ K2+2 C4 A2+4 G(2)",
     "↑ K5 C5 A5+5 G(1)",
     "*⚥ K5 C(5) A5 G(2)"
    ],
    "a": 1
   },
   {
    "q": "Cánh hoa của họ Cải xếp thành hình:",
    "o": [
     "Hình bướm",
     "Chữ thập",
     "Hình môi",
     "Hình chuông"
    ],
    "a": 1
   },
   {
    "q": "Chi Raphanus (Cải củ) khác Brassica ở chỗ:",
    "o": [
     "Quả dài, tự mở",
     "Quả thắt đốt, không tự mở, rễ thành củ",
     "Quả mọng",
     "Hoa mẫu 5"
    ],
    "a": 1
   },
   {
    "q": "Họ Hoa hồng có đặc điểm nổi bật:",
    "o": [
     "Không lá kèm, lá mọc đối",
     "Thân 4 cạnh",
     "Có lá kèm; đế hoa thường lõm hình chén",
     "Quả bế 4 hạt"
    ],
    "a": 2
   },
   {
    "q": "Phân họ Táo tây (Maloideae) có quả:",
    "o": [
     "Quả giả (bầu hạ, 2–5 lá noãn hợp)",
     "Quả hạch",
     "Quả kép gồm nhiều đại",
     "Quả bế"
    ],
    "a": 0
   },
   {
    "q": "Quả hạch của Mơ, Đào, Mận thuộc phân họ:",
    "o": [
     "Hoa hồng (Rosoideae)",
     "Mận (Prunoideae)",
     "Táo tây (Maloideae)",
     "Cả ba phân họ"
    ],
    "a": 1
   }
  ]
 },
 {
  "id": 16,
  "title": "Phần II – Họ Trinh nữ, Họ Vang, Họ Đậu",
  "qs": [
   {
    "q": "Họ nào có cụm hoa đầu hoặc bông, hoa đều, quả đậu?",
    "o": [
     "Trinh nữ",
     "Vang",
     "Đậu",
     "Cúc"
    ],
    "a": 0
   },
   {
    "q": "Cây Trinh nữ (Mimosa) có lá chét:",
    "o": [
     "Dính nhau như móng bò",
     "Có tuyến tiết keo",
     "Cử động khi va chạm",
     "Mọc vòng"
    ],
    "a": 2
   },
   {
    "q": "Đài loan tương tư (họ Trinh nữ) có giá trị:",
    "o": [
     "Hạt tẩy giun",
     "Cho gỗ quý",
     "Là cây chủ để thả cánh kiến đỏ",
     "Lấy tinh dầu"
    ],
    "a": 2
   },
   {
    "q": "Họ Vang có hoa:",
    "o": [
     "Đều, tiền khai cờ",
     "Không đều, tiền khai thìa",
     "Đều, tiền khai van",
     "Không đều, tiền khai xoắn ốc"
    ],
    "a": 1
   },
   {
    "q": "Chi Bauhinia (Móng bò) có đặc điểm:",
    "o": [
     "Thân thường có gai, chỉ nhị có lông",
     "Không ống đài, nhị rời, cây không gai",
     "Cụm hoa đầu",
     "Lá gồm 2 lá chét dính như móng bò"
    ],
    "a": 3
   },
   {
    "q": "Rễ của họ Đậu có nốt sần giúp:",
    "o": [
     "Hút nước",
     "Dự trữ tinh bột",
     "Quang hợp",
     "Cố định nitơ, cải tạo đất"
    ],
    "a": 3
   },
   {
    "q": "Lạc thuộc chi nào của họ Đậu?",
    "o": [
     "Glycine",
     "Phaseolus",
     "Arachis",
     "Vigna"
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 17,
  "title": "Phần II – Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "qs": [
   {
    "q": "Họ Cam có đặc điểm nhận biết:",
    "o": [
     "Có tua cuốn; quả mọng kiểu bầu bí",
     "Có túi tiết tinh dầu; quả mọng kiểu cam",
     "Có nhựa mủ papain",
     "Thân 4 cạnh; quả bế 4 hạt"
    ],
    "a": 1
   },
   {
    "q": "Họ Hoa tán có quả:",
    "o": [
     "Bế tư",
     "Bế đôi, chín tách thành 2 phần",
     "Nang",
     "Dĩnh"
    ],
    "a": 1
   },
   {
    "q": "Cà rốt thuộc họ:",
    "o": [
     "Hoa tán",
     "Cúc",
     "Cải",
     "Cà"
    ],
    "a": 0
   },
   {
    "q": "Họ Cà phê có lá:",
    "o": [
     "Mọc cách, không lá kèm",
     "Mọc đối, luôn có lá kèm",
     "Mọc vòng, không lá kèm",
     "Mọc đối chéo chữ thập, không lá kèm"
    ],
    "a": 1
   },
   {
    "q": "Hoạt chất quinin chữa sốt rét lấy từ cây:",
    "o": [
     "Cà phê chè",
     "Canh ki na (Cinchona)",
     "Dành dành",
     "Ba kích"
    ],
    "a": 1
   },
   {
    "q": "Hạt cà phê chứa cafein có tác dụng:",
    "o": [
     "Chữa sốt rét",
     "Kích thích thần kinh trung ương, tăng hoạt động tim",
     "Tẩy giun",
     "Cầm máu"
    ],
    "a": 1
   },
   {
    "q": "Họ Khoai lang có đặc điểm:",
    "o": [
     "Có alkaloid solanin, đài đồng trưởng",
     "Có inulin, cụm đầu trạng",
     "Thân 4 cạnh, lá mọc đối chéo",
     "Có nhựa mủ trắng, quả nang"
    ],
    "a": 3
   },
   {
    "q": "Rau muống thuộc chi:",
    "o": [
     "Ipomoea",
     "Mentha",
     "Solanum",
     "Brassica"
    ],
    "a": 0
   }
  ]
 },
 {
  "id": 18,
  "title": "Phần II – Họ Hoa môi, Họ Cúc",
  "qs": [
   {
    "q": "Họ Hoa môi có thân và lá:",
    "o": [
     "Thân 3 cạnh, lá xếp 3 dãy",
     "Thân rạ, lá có thìa lìa",
     "Thân 4 cạnh, lá mọc đối chéo chữ thập",
     "Thân giả do bẹ lá"
    ],
    "a": 2
   },
   {
    "q": "Quả của họ Hoa môi là:",
    "o": [
     "Quả bế đôi",
     "Quả nang",
     "Quả dĩnh",
     "Quả bế 4 hạt"
    ],
    "a": 3
   },
   {
    "q": "Tía tô (Perilla) được dùng để:",
    "o": [
     "Chữa sốt rét",
     "Lấy sợi",
     "Cố định nitơ",
     "Chữa cảm, ngộ độc cua cá, an thai"
    ],
    "a": 3
   },
   {
    "q": "Họ Cúc đặc trưng bởi chất:",
    "o": [
     "Papain",
     "Quinin",
     "Nicotin",
     "Inulin"
    ],
    "a": 3
   },
   {
    "q": "Cụm hoa của họ Cúc là:",
    "o": [
     "Đầu trạng",
     "Đầu",
     "Tán",
     "Bông mo"
    ],
    "a": 0
   },
   {
    "q": "Đầu trạng dị giao có:",
    "o": [
     "Toàn hoa ống",
     "Hoa ống lưỡng tính ở trong, hoa thìa đơn tính hoặc vô tính ở ngoài",
     "Toàn hoa thìa",
     "Hoa ống ở ngoài, hoa thìa ở trong"
    ],
    "a": 1
   },
   {
    "q": "Hướng dương thuộc nhóm:",
    "o": [
     "Hoa hình ống",
     "Hoa tỏa tròn",
     "Hoa thìa lìa",
     "Hoa môi"
    ],
    "a": 1
   },
   {
    "q": "Ngải cứu thuộc nhóm:",
    "o": [
     "Hoa thìa lìa",
     "Hoa tỏa tròn",
     "Hoa hình ống",
     "Hoa môi"
    ],
    "a": 2
   }
  ]
 },
 {
  "id": 19,
  "title": "Phần II – Họ Hành, Họ Chuối, Họ Gừng",
  "qs": [
   {
    "q": "Hoa thức của họ Hành là:",
    "o": [
     "*P3+3 A3+3 G(3)",
     "K(3) C(3) A1 G(3)",
     "P(5)+1 A5 G(3)",
     "P0 A6–3 G(2)"
    ],
    "a": 0
   },
   {
    "q": "Chi Allium (Hành, Tỏi, Hẹ) có đặc điểm:",
    "o": [
     "Hoa to, thân hành có vảy",
     "Có mùi đặc biệt, lá hẹp, cụm đầu hoặc tán",
     "Quả mọng",
     "Cụm hoa đầu trạng"
    ],
    "a": 1
   },
   {
    "q": "Thân giả của Chuối do:",
    "o": [
     "Các bẹ lá ôm nhau tạo thành",
     "Thân rễ phình to",
     "Thân củ nổi trên mặt đất",
     "Các cuống hoa hợp lại"
    ],
    "a": 0
   },
   {
    "q": "Chuối sợi (Musa textilis) có giá trị:",
    "o": [
     "Quả ăn ngon",
     "Làm thuốc sốt rét",
     "Cho sợi đan thủ công, quả không ăn được",
     "Lấy tinh dầu"
    ],
    "a": 2
   },
   {
    "q": "Họ Gừng có đặc điểm nhận biết:",
    "o": [
     "Thân hành; hoa không có bao hoa",
     "Thân 3 cạnh; lá 3 dãy",
     "Cây leo có tua cuốn",
     "Thân rễ; 3 nhị bất thụ hợp thành cánh môi"
    ],
    "a": 3
   },
   {
    "q": "Nghệ thuộc chi nào và chứa hoạt chất gì?",
    "o": [
     "Curcuma – curcumin",
     "Zingiber – curcumin",
     "Alpinia – capsicin",
     "Amomum – nicotin"
    ],
    "a": 0
   },
   {
    "q": "Chi có bao phấn với phần phụ ở ngọn là:",
    "o": [
     "Zingiber (Gừng)",
     "Alpinia (Riềng)",
     "Curcuma (Nghệ)",
     "Amomum (Sa nhân)"
    ],
    "a": 0
   }
  ]
 },
 {
  "id": 20,
  "title": "Phần II – Họ Cói, Họ Hòa thảo, Họ Cà",
  "qs": [
   {
    "q": "Thân của họ Cói có đặc điểm:",
    "o": [
     "Thân rạ, gióng rỗng; lá có thìa lìa",
     "Thân 4 cạnh; lá đối chéo chữ thập",
     "Không đốt, 3 cạnh; lá xếp 3 dãy, không có lưỡi",
     "Thân giả do bẹ lá"
    ],
    "a": 2
   },
   {
    "q": "Cói (Cyperus malaccensis) được dùng để:",
    "o": [
     "Lấy đường",
     "Đan chiếu, làm hàng thủ công",
     "Làm gia vị",
     "Làm lương thực"
    ],
    "a": 1
   },
   {
    "q": "Họ Hòa thảo có quả:",
    "o": [
     "Quả bế 4 hạt",
     "Quả dĩnh",
     "Quả nang",
     "Quả hạch"
    ],
    "a": 1
   },
   {
    "q": "Bao hoa khô xác của họ Hòa thảo gọi là:",
    "o": [
     "Mày hoa",
     "Thìa lìa",
     "Lá bắc tổng bao",
     "Cánh môi"
    ],
    "a": 0
   },
   {
    "q": "Bông chét 1 hoa lưỡng tính, nhị 6 là đặc điểm của tông:",
    "o": [
     "Tông Ngô",
     "Tông Mía",
     "Tre nứa",
     "Tông Lúa"
    ],
    "a": 3
   },
   {
    "q": "Họ Cà đặc trưng bởi:",
    "o": [
     "Có nhiều alkaloid (solanin, nicotin, atropin...)",
     "Có papain",
     "Có inulin",
     "Có túi tiết tinh dầu"
    ],
    "a": 0
   },
   {
    "q": "Vị cay của Ớt do hoạt chất:",
    "o": [
     "Capsicin",
     "Nicotin",
     "Solanin",
     "Curcumin"
    ],
    "a": 0
   },
   {
    "q": "Khoai tây và Cà chua thuộc chi:",
    "o": [
     "Capsicum",
     "Nicotiana",
     "Solanum",
     "Ipomoea"
    ],
    "a": 2
   }
  ]
 }
];
