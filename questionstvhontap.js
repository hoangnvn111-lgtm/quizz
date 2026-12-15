// Ngân hàng câu hỏi trắc nghiệm Thực vật học (138 câu)
// Phần I: Hình thái - Giải phẫu | Phần II: Phân loại thực vật
const QUESTIONS = [
 {
  "id": 1,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Mô thực vật là:",
  "options": {
   "A": "Tập hợp nhiều cơ quan cùng thực hiện một chức năng",
   "B": "Nhóm tế bào có cấu trúc khác nhau, đảm nhiệm nhiều chức năng",
   "C": "Nhóm tế bào phân hóa giống nhau về cấu trúc, cùng đảm nhiệm một chức năng",
   "D": "Một tế bào đã chuyên hóa cao"
  },
  "answer": "C",
  "explanation": "Nhóm tế bào phân hóa giống nhau về cấu trúc, cùng đảm nhiệm một chức năng"
 },
 {
  "id": 2,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Theo chức năng, thực vật có bao nhiêu loại mô?",
  "options": {
   "A": "6",
   "B": "4",
   "C": "5",
   "D": "8"
  },
  "answer": "A",
  "explanation": "6"
 },
 {
  "id": 3,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Mô phân sinh thứ cấp gồm:",
  "options": {
   "A": "Biểu bì và chu bì",
   "B": "Tầng sinh bần – lục bì và tượng tầng",
   "C": "Mô dày và mô cứng",
   "D": "Libe và gỗ"
  },
  "answer": "B",
  "explanation": "Tầng sinh bần – lục bì và tượng tầng"
 },
 {
  "id": 4,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Đặc điểm của tế bào mô phân sinh là:",
  "options": {
   "A": "Vách mỏng, tế bào chất đặc, nhân lớn, không bào nhỏ, gian bào hẹp",
   "B": "Vách dày hóa gỗ, không bào lớn, nhân nhỏ",
   "C": "Vách mỏng, không bào lớn, gian bào rộng, nhiều lỗ đơn",
   "D": "Vách thứ cấp dày, nhân tiêu biến"
  },
  "answer": "A",
  "explanation": "Vách mỏng, tế bào chất đặc, nhân lớn, không bào nhỏ, gian bào hẹp"
 },
 {
  "id": 5,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Chức năng của mô phân sinh sơ cấp là:",
  "options": {
   "A": "Tăng bề ngang của thân và rễ",
   "B": "Bảo vệ cơ thể",
   "C": "Dự trữ chất dinh dưỡng",
   "D": "Tăng chiều cao thân và chiều dài rễ"
  },
  "answer": "D",
  "explanation": "Tăng chiều cao thân và chiều dài rễ"
 },
 {
  "id": 6,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Chu bì bao gồm:",
  "options": {
   "A": "Bần, tầng sinh bần – lục bì, lục bì",
   "B": "Biểu bì, lông, lỗ khí",
   "C": "Libe, tượng tầng, gỗ",
   "D": "Ngoại bì, nhu mô vỏ, nội bì"
  },
  "answer": "A",
  "explanation": "Bần, tầng sinh bần – lục bì, lục bì"
 },
 {
  "id": 7,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Mô nào có chức năng bảo vệ, đồng hóa, dự trữ và hàn gắn vết thương?",
  "options": {
   "A": "Mô cơ",
   "B": "Mô dẫn",
   "C": "Mô mềm (nhu mô)",
   "D": "Mô tiết"
  },
  "answer": "C",
  "explanation": "Mô mềm (nhu mô)"
 },
 {
  "id": 8,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Mô dày (hậu mô) có đặc điểm:",
  "options": {
   "A": "Vách thứ cấp dày, hóa gỗ",
   "B": "Vách mỏng, đa giác đều, nhiều lỗ đơn",
   "C": "Vách ngoài dày, không có lục lạp, luôn có vô sắc lạp",
   "D": "Tế bào sống, vách sơ cấp dày, không hóa gỗ, có lục lạp"
  },
  "answer": "D",
  "explanation": "Tế bào sống, vách sơ cấp dày, không hóa gỗ, có lục lạp"
 },
 {
  "id": 9,
  "part": "I",
  "topic": "Các loại mô thực vật",
  "question": "Mô tiết trong gồm:",
  "options": {
   "A": "Tế bào tiết, túi tiết, ống tiết, ống nhựa mủ",
   "B": "Lông tiết, tuyến mật, tuyến thơm, lỗ nước",
   "C": "Mô giậu, mô xốp",
   "D": "Tế bào kèm, ống rây"
  },
  "answer": "A",
  "explanation": "Tế bào tiết, túi tiết, ống tiết, ống nhựa mủ"
 },
 {
  "id": 10,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Libe có chức năng dẫn:",
  "options": {
   "A": "Nước và muối khoáng (nhựa nguyên) từ rễ lên",
   "B": "Chỉ dẫn nước",
   "C": "Chất hữu cơ (nhựa luyện) từ cơ quan đồng hóa",
   "D": "Chỉ dẫn muối khoáng"
  },
  "answer": "C",
  "explanation": "Chất hữu cơ (nhựa luyện) từ cơ quan đồng hóa"
 },
 {
  "id": 11,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Yếu tố dẫn của gỗ gồm:",
  "options": {
   "A": "Ống rây và tế bào kèm",
   "B": "Sợi gỗ và tia gỗ",
   "C": "Mô mềm gỗ và sợi libe",
   "D": "Quản bào và mạch gỗ"
  },
  "answer": "D",
  "explanation": "Quản bào và mạch gỗ"
 },
 {
  "id": 12,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Yếu tố dẫn của libe gồm:",
  "options": {
   "A": "Quản bào và mạch gỗ",
   "B": "Ống rây (mạch rây) và tế bào kèm",
   "C": "Sợi libe và mô mềm libe",
   "D": "Tia gỗ và sợi gỗ"
  },
  "answer": "B",
  "explanation": "Ống rây (mạch rây) và tế bào kèm"
 },
 {
  "id": 13,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Bó dẫn kín (không có tượng tầng) thường gặp ở:",
  "options": {
   "A": "Thân Hai lá mầm",
   "B": "Bó thứ cấp của rễ",
   "C": "Thân Ngô, lá Một lá mầm",
   "D": "Thân cây gỗ lâu năm"
  },
  "answer": "C",
  "explanation": "Thân Ngô, lá Một lá mầm"
 },
 {
  "id": 14,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Bó dẫn hở gồm:",
  "options": {
   "A": "Libe + gỗ",
   "B": "Chỉ có libe",
   "C": "Chỉ có gỗ",
   "D": "Libe + tượng tầng + gỗ"
  },
  "answer": "D",
  "explanation": "Libe + tượng tầng + gỗ"
 },
 {
  "id": 15,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Bó dẫn thiếu (chỉ có libe hoặc chỉ có gỗ) thường gặp ở:",
  "options": {
   "A": "Hoa, lá",
   "B": "Thân",
   "C": "Rễ",
   "D": "Thân và rễ"
  },
  "answer": "A",
  "explanation": "Hoa, lá"
 },
 {
  "id": 16,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Bó dẫn xen kẽ (libe và gỗ nằm trên các bán kính khác nhau) điển hình ở:",
  "options": {
   "A": "Thân Ngô",
   "B": "Thân thứ cấp Hai lá mầm",
   "C": "Rễ sơ cấp",
   "D": "Lá Hai lá mầm"
  },
  "answer": "C",
  "explanation": "Rễ sơ cấp"
 },
 {
  "id": 17,
  "part": "I",
  "topic": "Bó dẫn",
  "question": "Bó dẫn thứ cấp có nguồn gốc từ:",
  "options": {
   "A": "Mô phân sinh sơ cấp (tầng trước phát sinh)",
   "B": "Tầng sinh bần – lục bì",
   "C": "Tượng tầng (mô phân sinh thứ cấp)",
   "D": "Biểu bì"
  },
  "answer": "C",
  "explanation": "Tượng tầng (mô phân sinh thứ cấp)"
 },
 {
  "id": 18,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Hệ rễ chùm đặc trưng cho nhóm cây:",
  "options": {
   "A": "Hai lá mầm",
   "B": "Một lá mầm",
   "C": "Cả hai lớp như nhau",
   "D": "Chỉ cây thân gỗ"
  },
  "answer": "B",
  "explanation": "Một lá mầm"
 },
 {
  "id": 19,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Miền nào của rễ có mô phân sinh sơ cấp, làm rễ dài ra?",
  "options": {
   "A": "Miền sinh trưởng",
   "B": "Miền hấp thụ",
   "C": "Miền phân hóa",
   "D": "Cả miền hấp thụ và miền phân hóa"
  },
  "answer": "A",
  "explanation": "Miền sinh trưởng"
 },
 {
  "id": 20,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Lông hút của rễ là:",
  "options": {
   "A": "Tế bào nội bì có đai Caspari",
   "B": "Tế bào trụ bì",
   "C": "Lông đa bào của biểu bì",
   "D": "Tế bào biểu bì kéo dài, đơn bào"
  },
  "answer": "D",
  "explanation": "Tế bào biểu bì kéo dài, đơn bào"
 },
 {
  "id": 21,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Đai Caspari có ở:",
  "options": {
   "A": "Ngoại bì",
   "B": "Nội bì",
   "C": "Trụ bì",
   "D": "Biểu bì"
  },
  "answer": "B",
  "explanation": "Nội bì"
 },
 {
  "id": 22,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Trụ bì có chức năng:",
  "options": {
   "A": "Sinh rễ bên và chồi phụ",
   "B": "Hút nước",
   "C": "Dự trữ tinh bột",
   "D": "Tạo đai Caspari"
  },
  "answer": "A",
  "explanation": "Sinh rễ bên và chồi phụ"
 },
 {
  "id": 23,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Rễ sơ cấp Hai lá mầm có đặc điểm:",
  "options": {
   "A": "Có mô mềm ruột lớn ở trung tâm",
   "B": "Bó gỗ hình sao, nhu mô ruột hầu như không có",
   "C": "Bó libe và gỗ xếp chồng chất",
   "D": "Không có nội bì"
  },
  "answer": "B",
  "explanation": "Bó gỗ hình sao, nhu mô ruột hầu như không có"
 },
 {
  "id": 24,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Rễ Một lá mầm có cấu tạo thứ cấp như thế nào?",
  "options": {
   "A": "Luôn có do tượng tầng hoạt động",
   "B": "Đa số không có (chỉ vài cây, ví dụ Huyết dụ)",
   "C": "Luôn có do tầng sinh bần",
   "D": "Phát triển mạnh hơn Hai lá mầm"
  },
  "answer": "B",
  "explanation": "Đa số không có (chỉ vài cây, ví dụ Huyết dụ)"
 },
 {
  "id": 25,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Ở rễ thứ cấp Hai lá mầm, số bó dẫn thứ cấp so với số bó sơ cấp:",
  "options": {
   "A": "Bằng nhau",
   "B": "Gấp đôi",
   "C": "Ít hơn một nửa",
   "D": "Gấp ba"
  },
  "answer": "A",
  "explanation": "Bằng nhau"
 },
 {
  "id": 26,
  "part": "I",
  "topic": "Rễ cây",
  "question": "Tượng tầng hoạt động sinh ra:",
  "options": {
   "A": "Libe thứ cấp phía ngoài và gỗ thứ cấp phía trong (gỗ sinh nhiều hơn)",
   "B": "Gỗ thứ cấp phía ngoài và libe thứ cấp phía trong",
   "C": "Chỉ có gỗ thứ cấp",
   "D": "Bần phía ngoài và lục bì phía trong"
  },
  "answer": "A",
  "explanation": "Libe thứ cấp phía ngoài và gỗ thứ cấp phía trong (gỗ sinh nhiều hơn)"
 },
 {
  "id": 27,
  "part": "I",
  "topic": "Chồi, kiểu phân cành, dạng cây",
  "question": "Chồi sinh sản là chồi:",
  "options": {
   "A": "Mầm của hoa hoặc cụm hoa",
   "B": "Phát triển thành cành bên",
   "C": "Mọc ở tận cùng thân",
   "D": "Nghỉ không thời hạn"
  },
  "answer": "A",
  "explanation": "Mầm của hoa hoặc cụm hoa"
 },
 {
  "id": 28,
  "part": "I",
  "topic": "Chồi, kiểu phân cành, dạng cây",
  "question": "Chồi nghỉ không thời hạn, chỉ phát triển khi phần thân trên bị chặt hoặc gãy là:",
  "options": {
   "A": "Chồi đông",
   "B": "Chồi nách",
   "C": "Chồi ngọn",
   "D": "Chồi ngủ"
  },
  "answer": "D",
  "explanation": "Chồi ngủ"
 },
 {
  "id": 29,
  "part": "I",
  "topic": "Chồi, kiểu phân cành, dạng cây",
  "question": "Chồi đông có đặc điểm:",
  "options": {
   "A": "Mọc trên mọi cơ quan",
   "B": "Nghỉ kéo dài mùa đông, có vảy cứng che chở",
   "C": "Phát triển từ u thứ cấp của chồi ngọn",
   "D": "Chỉ là mầm của hoa"
  },
  "answer": "B",
  "explanation": "Nghỉ kéo dài mùa đông, có vảy cứng che chở"
 },
 {
  "id": 30,
  "part": "I",
  "topic": "Chồi, kiểu phân cành, dạng cây",
  "question": "Kiểu phân cành hợp trục gặp ở:",
  "options": {
   "A": "Bạch đàn, Ngọc lan",
   "B": "Ổi",
   "C": "Cà chua, Khoai tây",
   "D": "Rau cải"
  },
  "answer": "C",
  "explanation": "Cà chua, Khoai tây"
 },
 {
  "id": 31,
  "part": "I",
  "topic": "Chồi, kiểu phân cành, dạng cây",
  "question": "Cây nào sau đây là cây bụi?",
  "options": {
   "A": "Chò",
   "B": "Sưa",
   "C": "Rau cải",
   "D": "Dâm bụt"
  },
  "answer": "D",
  "explanation": "Dâm bụt"
 },
 {
  "id": 32,
  "part": "I",
  "topic": "Thân cây",
  "question": "Thân Một lá mầm (Ngô) có bó dẫn:",
  "options": {
   "A": "Xếp thành đai liên tục, thường là bó hở",
   "B": "Nhiều bó riêng rẽ, rải rác, thường là bó kín",
   "C": "Chỉ có một bó ở trung tâm",
   "D": "Xếp xen kẽ libe và gỗ"
  },
  "answer": "B",
  "explanation": "Nhiều bó riêng rẽ, rải rác, thường là bó kín"
 },
 {
  "id": 33,
  "part": "I",
  "topic": "Thân cây",
  "question": "Thân Ngô phần lớn chỉ có cấu tạo sơ cấp vì:",
  "options": {
   "A": "Thiếu biểu bì",
   "B": "Thiếu bó dẫn",
   "C": "Có quá nhiều tượng tầng",
   "D": "Thiếu tượng tầng"
  },
  "answer": "D",
  "explanation": "Thiếu tượng tầng"
 },
 {
  "id": 34,
  "part": "I",
  "topic": "Thân cây",
  "question": "Nội bì ở thân sơ cấp Hai lá mầm có đặc điểm:",
  "options": {
   "A": "Chứa vòng tinh bột",
   "B": "Có đai Caspari",
   "C": "Có lông hút",
   "D": "Có lỗ khí"
  },
  "answer": "A",
  "explanation": "Chứa vòng tinh bột"
 },
 {
  "id": 35,
  "part": "I",
  "topic": "Thân cây",
  "question": "Gỗ lõi khác gỗ giác ở chỗ:",
  "options": {
   "A": "Gỗ lõi màu nhạt, bên ngoài; gỗ giác màu sẫm, bên trong",
   "B": "Gỗ lõi màu sẫm, nằm bên trong; gỗ giác màu nhạt, nằm bên ngoài",
   "C": "Gỗ lõi do tượng tầng, gỗ giác do tầng sinh bần",
   "D": "Gỗ lõi chỉ gặp ở cây thảo"
  },
  "answer": "B",
  "explanation": "Gỗ lõi màu sẫm, nằm bên trong; gỗ giác màu nhạt, nằm bên ngoài"
 },
 {
  "id": 36,
  "part": "I",
  "topic": "Thân cây",
  "question": "Nhóm Một lá mầm nào sau đây có sinh trưởng thứ cấp?",
  "options": {
   "A": "Lúa, Ngô, Mía",
   "B": "Họ Bầu bí",
   "C": "Long huyết, Cau – Dừa, bộ Hành",
   "D": "Họ Cải"
  },
  "answer": "C",
  "explanation": "Long huyết, Cau – Dừa, bộ Hành"
 },
 {
  "id": 37,
  "part": "I",
  "topic": "Lá",
  "question": "Điểm phân biệt lá đơn với lá chét của lá kép là:",
  "options": {
   "A": "Lá đơn không có tầng rời",
   "B": "Lá chét có chồi nách",
   "C": "Lá đơn có nhiều phiến trên một cuống",
   "D": "Lá đơn có chồi nách ở nách lá, lá chét thì không"
  },
  "answer": "D",
  "explanation": "Lá đơn có chồi nách ở nách lá, lá chét thì không"
 },
 {
  "id": 38,
  "part": "I",
  "topic": "Lá",
  "question": "Lá xẻ thùy là lá có mép lõm sâu:",
  "options": {
   "A": "Đến 1/3 nửa phiến",
   "B": "Từ 1/3 đến 2/3 nửa phiến",
   "C": "Chỉ ở gốc phiến",
   "D": "Từ 2/3 nửa phiến trở lên"
  },
  "answer": "D",
  "explanation": "Từ 2/3 nửa phiến trở lên"
 },
 {
  "id": 39,
  "part": "I",
  "topic": "Lá",
  "question": "Lá chia thùy có mép lõm:",
  "options": {
   "A": "Đến 1/3 nửa phiến",
   "B": "Từ 1/3 đến 2/3 nửa phiến",
   "C": "Từ 2/3 nửa phiến trở lên",
   "D": "Không lõm"
  },
  "answer": "B",
  "explanation": "Từ 1/3 đến 2/3 nửa phiến"
 },
 {
  "id": 40,
  "part": "I",
  "topic": "Lá",
  "question": "Lá mọc vòng là kiểu mọc có:",
  "options": {
   "A": "Từ 3 lá trở lên trên một mấu",
   "B": "1 lá trên một mấu",
   "C": "2 lá trên một mấu",
   "D": "Lá xếp xen kẽ hai bên thân"
  },
  "answer": "A",
  "explanation": "Từ 3 lá trở lên trên một mấu"
 },
 {
  "id": 41,
  "part": "I",
  "topic": "Lá",
  "question": "Lá Hai lá mầm thường có:",
  "options": {
   "A": "Gân song song, gốc thành bẹ",
   "B": "Gân hình mạng, thường có cuống",
   "C": "Gân hình cung, không phân cuống – phiến",
   "D": "Nhiều vết lá, không có cuống"
  },
  "answer": "B",
  "explanation": "Gân hình mạng, thường có cuống"
 },
 {
  "id": 42,
  "part": "I",
  "topic": "Lá",
  "question": "Mô đồng hóa ở phiến lá Hai lá mầm gồm:",
  "options": {
   "A": "Mô dày và mô cứng",
   "B": "Mô giậu và mô xốp",
   "C": "Libe và gỗ",
   "D": "Biểu bì trên và biểu bì dưới"
  },
  "answer": "B",
  "explanation": "Mô giậu và mô xốp"
 },
 {
  "id": 43,
  "part": "I",
  "topic": "Lá",
  "question": "Ở phiến lá Ngô, biểu bì trên có đặc điểm nào sau đây?",
  "options": {
   "A": "Có nhiều khí khổng hơn biểu bì dưới",
   "B": "Có lông hút",
   "C": "Có nhóm tế bào trương nước xen kẽ",
   "D": "Có tầng sinh bần"
  },
  "answer": "C",
  "explanation": "Có nhóm tế bào trương nước xen kẽ"
 },
 {
  "id": 44,
  "part": "I",
  "topic": "Biến thái của rễ, thân, lá",
  "question": "Cây nào có rễ biến thái thành rễ củ?",
  "options": {
   "A": "Khoai tây",
   "B": "Gừng",
   "C": "Cà rốt",
   "D": "Hành"
  },
  "answer": "C",
  "explanation": "Cà rốt"
 },
 {
  "id": 45,
  "part": "I",
  "topic": "Biến thái của rễ, thân, lá",
  "question": "Vi khuẩn cộng sinh ở nốt rễ có khả năng cố định nitơ là:",
  "options": {
   "A": "Rhizobium",
   "B": "Nấm rễ ngoài",
   "C": "Nấm rễ trong",
   "D": "Vi khuẩn lam"
  },
  "answer": "A",
  "explanation": "Rhizobium"
 },
 {
  "id": 46,
  "part": "I",
  "topic": "Biến thái của rễ, thân, lá",
  "question": "Thân biến thái thành thân củ ở:",
  "options": {
   "A": "Cà rốt, Khoai lang",
   "B": "Khoai tây, Su hào",
   "C": "Gừng, Hành",
   "D": "Xương rồng, Chanh"
  },
  "answer": "B",
  "explanation": "Khoai tây, Su hào"
 },
 {
  "id": 47,
  "part": "I",
  "topic": "Biến thái của rễ, thân, lá",
  "question": "Gừng là biến thái của:",
  "options": {
   "A": "Thân hành",
   "B": "Thân củ",
   "C": "Thân rễ",
   "D": "Rễ củ"
  },
  "answer": "C",
  "explanation": "Thân rễ"
 },
 {
  "id": 48,
  "part": "I",
  "topic": "Biến thái của rễ, thân, lá",
  "question": "Lá bắc biến thái thành dạng cánh hoa ở:",
  "options": {
   "A": "Cau",
   "B": "Dừa",
   "C": "Hoa giấy",
   "D": "Nắp ấm"
  },
  "answer": "C",
  "explanation": "Hoa giấy"
 },
 {
  "id": 49,
  "part": "I",
  "topic": "Biến thái của rễ, thân, lá",
  "question": "Cây nào có lá biến thái để tiêu hóa protein?",
  "options": {
   "A": "Đậu Hà Lan",
   "B": "Xương rồng",
   "C": "Nắp ấm",
   "D": "Hoa giấy"
  },
  "answer": "C",
  "explanation": "Nắp ấm"
 },
 {
  "id": 50,
  "part": "I",
  "topic": "Hoa",
  "question": "Trong hoa thức, kí hiệu G chỉ:",
  "options": {
   "A": "Bộ nhị",
   "B": "Bao hoa",
   "C": "Đài",
   "D": "Bộ nhụy"
  },
  "answer": "D",
  "explanation": "Bộ nhụy"
 },
 {
  "id": 51,
  "part": "I",
  "topic": "Hoa",
  "question": "Trong hoa thức, số trong ngoặc đơn như K(5) cho biết:",
  "options": {
   "A": "Các thành phần hợp (dính) nhau",
   "B": "Các thành phần rời nhau",
   "C": "Số vòng của bộ phận",
   "D": "Số lượng không xác định"
  },
  "answer": "A",
  "explanation": "Các thành phần hợp (dính) nhau"
 },
 {
  "id": 52,
  "part": "I",
  "topic": "Hoa",
  "question": "Hoa đồ là:",
  "options": {
   "A": "Công thức viết thành phần hoa bằng kí hiệu",
   "B": "Hình vẽ mặt cắt dọc của bầu",
   "C": "Hình vẽ mặt cắt ngang của hoa theo kí hiệu chung",
   "D": "Bảng so sánh các loại hoa"
  },
  "answer": "C",
  "explanation": "Hình vẽ mặt cắt ngang của hoa theo kí hiệu chung"
 },
 {
  "id": 53,
  "part": "I",
  "topic": "Hoa",
  "question": "Tiền khai cờ là đặc trưng của họ:",
  "options": {
   "A": "Vang",
   "B": "Đậu",
   "C": "Cải",
   "D": "Hoa hồng"
  },
  "answer": "B",
  "explanation": "Đậu"
 },
 {
  "id": 54,
  "part": "I",
  "topic": "Hoa",
  "question": "Theo tài liệu, hoa Cải có kiểu tiền khai:",
  "options": {
   "A": "Vặn",
   "B": "Thìa",
   "C": "Van",
   "D": "Cờ"
  },
  "answer": "C",
  "explanation": "Van"
 },
 {
  "id": 55,
  "part": "I",
  "topic": "Hoa",
  "question": "Kiểu đính noãn trung trụ gặp ở:",
  "options": {
   "A": "Cà chua, họ Cam",
   "B": "Họ Cải, họ Đu đủ",
   "C": "Họ Bầu bí",
   "D": "Cẩm chướng"
  },
  "answer": "A",
  "explanation": "Cà chua, họ Cam"
 },
 {
  "id": 56,
  "part": "I",
  "topic": "Hoa",
  "question": "Kiểu đính noãn giả bên đặc trưng của họ:",
  "options": {
   "A": "Bầu bí",
   "B": "Cải",
   "C": "Đậu",
   "D": "Cẩm chướng"
  },
  "answer": "A",
  "explanation": "Bầu bí"
 },
 {
  "id": 57,
  "part": "I",
  "topic": "Hoa",
  "question": "Đính noãn giữa (trung tâm) khác đính noãn trung trụ ở chỗ:",
  "options": {
   "A": "Bầu một ô, giá noãn là cột giữa, không có vách ngăn",
   "B": "Bầu nhiều ô, noãn ở trục nơi các vách gặp nhau",
   "C": "Noãn đính vào vách bầu",
   "D": "Noãn đính ở mép lá noãn"
  },
  "answer": "A",
  "explanation": "Bầu một ô, giá noãn là cột giữa, không có vách ngăn"
 },
 {
  "id": 58,
  "part": "I",
  "topic": "Hoa",
  "question": "Bầu dưới là bầu:",
  "options": {
   "A": "Nằm trên đế hoa và các thành phần khác",
   "B": "Chỉ dính đế hoa ở phần dưới, phần trên tự do",
   "C": "Chìm trong đế hoa, nằm dưới các thành phần khác",
   "D": "Không có đế hoa"
  },
  "answer": "C",
  "explanation": "Chìm trong đế hoa, nằm dưới các thành phần khác"
 },
 {
  "id": 59,
  "part": "I",
  "topic": "Hoa",
  "question": "Cây nào sau đây có bầu dưới?",
  "options": {
   "A": "Dâm bụt",
   "B": "Muồng lá ổi",
   "C": "Mua",
   "D": "Ổi"
  },
  "answer": "D",
  "explanation": "Ổi"
 },
 {
  "id": 60,
  "part": "I",
  "topic": "Cụm hoa",
  "question": "Cụm hoa vô hạn có đặc điểm:",
  "options": {
   "A": "Đầu trục chính không mang hoa, hoa nở từ dưới lên hoặc từ ngoài vào",
   "B": "Đầu trục chính mang hoa, hoa nở từ trên xuống",
   "C": "Hoa nở từ trong ra ngoài",
   "D": "Cuống chính không phân nhánh"
  },
  "answer": "A",
  "explanation": "Đầu trục chính không mang hoa, hoa nở từ dưới lên hoặc từ ngoài vào"
 },
 {
  "id": 61,
  "part": "I",
  "topic": "Cụm hoa",
  "question": "Cụm hoa nào sau đây là cụm hoa hữu hạn?",
  "options": {
   "A": "Xim",
   "B": "Chùm",
   "C": "Bông",
   "D": "Tán"
  },
  "answer": "A",
  "explanation": "Xim"
 },
 {
  "id": 62,
  "part": "I",
  "topic": "Cụm hoa",
  "question": "Cụm hoa có hoa không cuống, đính trực tiếp trên trục chính gọi là:",
  "options": {
   "A": "Bông",
   "B": "Chùm",
   "C": "Ngù",
   "D": "Tán"
  },
  "answer": "A",
  "explanation": "Bông"
 },
 {
  "id": 63,
  "part": "I",
  "topic": "Cụm hoa",
  "question": "Trong cụm hoa tán, các hoa có cuống xuất phát:",
  "options": {
   "A": "Từ các điểm khác nhau trên trục chính, tập hợp trên một mặt phẳng",
   "B": "Trực tiếp từ trục, không có cuống",
   "C": "Từ một điểm ở đầu trục, tập hợp trên một mặt phẳng",
   "D": "Từ phần phình ra của trục, tạo hình cầu"
  },
  "answer": "C",
  "explanation": "Từ một điểm ở đầu trục, tập hợp trên một mặt phẳng"
 },
 {
  "id": 64,
  "part": "I",
  "topic": "Cụm hoa",
  "question": "Cụm hoa đầu trạng đặc trưng của họ:",
  "options": {
   "A": "Trinh nữ",
   "B": "Hoa tán",
   "C": "Cải",
   "D": "Cúc"
  },
  "answer": "D",
  "explanation": "Cúc"
 },
 {
  "id": 65,
  "part": "I",
  "topic": "Quả",
  "question": "Quả phức là quả:",
  "options": {
   "A": "Hình thành từ một hoa có nhiều lá noãn rời",
   "B": "Hình thành từ một cụm hoa",
   "C": "Hình thành từ một hoa có các lá noãn dính liền",
   "D": "Chỉ do bầu phát triển"
  },
  "answer": "B",
  "explanation": "Hình thành từ một cụm hoa"
 },
 {
  "id": 66,
  "part": "I",
  "topic": "Quả",
  "question": "Quả nào sau đây là quả kép?",
  "options": {
   "A": "Mít",
   "B": "Sung",
   "C": "Cà chua",
   "D": "Dâu tây"
  },
  "answer": "D",
  "explanation": "Dâu tây"
 },
 {
  "id": 67,
  "part": "I",
  "topic": "Quả",
  "question": "Quả giả là quả:",
  "options": {
   "A": "Chỉ do bầu phát triển",
   "B": "Có thành phần khác ngoài bầu (đế hoa) tham gia",
   "C": "Hình thành từ một cụm hoa",
   "D": "Không có hạt"
  },
  "answer": "B",
  "explanation": "Có thành phần khác ngoài bầu (đế hoa) tham gia"
 },
 {
  "id": 68,
  "part": "I",
  "topic": "Quả",
  "question": "Quả mọng kiểu cam quýt có vỏ ngoài chứa:",
  "options": {
   "A": "Mô sụn",
   "B": "Mô mềm mọng nước",
   "C": "Tế bào đá",
   "D": "Tinh dầu"
  },
  "answer": "D",
  "explanation": "Tinh dầu"
 },
 {
  "id": 69,
  "part": "I",
  "topic": "Quả",
  "question": "Quả hạch có đặc điểm:",
  "options": {
   "A": "Vỏ ngoài và vỏ giữa khô cứng",
   "B": "Tự mở bằng nhiều kẽ nứt",
   "C": "Vỏ trong dày cứng (tế bào đá), vỏ ngoài và vỏ giữa mềm",
   "D": "Vỏ quả dính vỏ hạt"
  },
  "answer": "C",
  "explanation": "Vỏ trong dày cứng (tế bào đá), vỏ ngoài và vỏ giữa mềm"
 },
 {
  "id": 70,
  "part": "I",
  "topic": "Quả",
  "question": "Quả cải mở bằng:",
  "options": {
   "A": "2 kẽ nứt",
   "B": "Đường vòng quanh quả",
   "C": "1 khe nứt ở mép lá noãn",
   "D": "4 kẽ nứt, tách thành 2 mảnh vỏ và khung mang hạt"
  },
  "answer": "D",
  "explanation": "4 kẽ nứt, tách thành 2 mảnh vỏ và khung mang hạt"
 },
 {
  "id": 71,
  "part": "I",
  "topic": "Quả",
  "question": "Quả hộp (ví dụ Rau sam) mở:",
  "options": {
   "A": "Theo đường vòng quanh quả",
   "B": "Bằng 4 kẽ nứt",
   "C": "Bằng 2 kẽ nứt",
   "D": "Không tự mở"
  },
  "answer": "A",
  "explanation": "Theo đường vòng quanh quả"
 },
 {
  "id": 72,
  "part": "I",
  "topic": "Quả",
  "question": "Quả bế đôi gặp ở họ:",
  "options": {
   "A": "Cúc",
   "B": "Hoa môi",
   "C": "Hòa thảo",
   "D": "Hoa tán"
  },
  "answer": "D",
  "explanation": "Hoa tán"
 },
 {
  "id": 73,
  "part": "I",
  "topic": "Quả",
  "question": "Quả dĩnh (thóc) có đặc điểm:",
  "options": {
   "A": "Quả khô tự mở, 1 lá noãn",
   "B": "Quả khô không tự mở, vỏ quả dính vỏ hạt",
   "C": "Quả thịt, vỏ trong hóa đá",
   "D": "Quả mọng do đế hoa tạo thành"
  },
  "answer": "B",
  "explanation": "Quả khô không tự mở, vỏ quả dính vỏ hạt"
 },
 {
  "id": 74,
  "part": "I",
  "topic": "So sánh lớp Hai lá mầm và Một lá mầm",
  "question": "Hoa của lớp Một lá mầm thường có mẫu:",
  "options": {
   "A": "5",
   "B": "4",
   "C": "3",
   "D": "Mẫu 5 hoặc 4 tùy loài"
  },
  "answer": "C",
  "explanation": "3"
 },
 {
  "id": 75,
  "part": "I",
  "topic": "So sánh lớp Hai lá mầm và Một lá mầm",
  "question": "Theo Takhtajan, lớp Một lá mầm có:",
  "options": {
   "A": "66 họ, 20 bộ, 4 phân lớp",
   "B": "265 họ, 75 bộ, 7 phân lớp",
   "C": "66 họ, 75 bộ, 7 phân lớp",
   "D": "265 họ, 20 bộ, 4 phân lớp"
  },
  "answer": "A",
  "explanation": "66 họ, 20 bộ, 4 phân lớp"
 },
 {
  "id": 76,
  "part": "II",
  "topic": "Phương pháp phân loại và các đơn vị phân loại",
  "question": "Phương pháp phân loại dựa vào số lượng nhiễm sắc thể thuộc nhóm:",
  "options": {
   "A": "Phương pháp tế bào",
   "B": "Phương pháp hóa sinh",
   "C": "Phương pháp giải phẫu",
   "D": "Phương pháp hình thái so sánh"
  },
  "answer": "A",
  "explanation": "Phương pháp tế bào"
 },
 {
  "id": 77,
  "part": "II",
  "topic": "Phương pháp phân loại và các đơn vị phân loại",
  "question": "Phương pháp phân loại kinh điển nhất là:",
  "options": {
   "A": "Hóa sinh",
   "B": "Tế bào",
   "C": "Phấn hoa",
   "D": "Hình thái so sánh"
  },
  "answer": "D",
  "explanation": "Hình thái so sánh"
 },
 {
  "id": 78,
  "part": "II",
  "topic": "Phương pháp phân loại và các đơn vị phân loại",
  "question": "Cơ quan sinh sản có giá trị phân loại cao hơn cơ quan sinh dưỡng vì:",
  "options": {
   "A": "Dễ quan sát hơn",
   "B": "Luôn có kích thước lớn hơn",
   "C": "Ít biến đổi theo môi trường",
   "D": "Có ở mọi loài"
  },
  "answer": "C",
  "explanation": "Ít biến đổi theo môi trường"
 },
 {
  "id": 79,
  "part": "II",
  "topic": "Phương pháp phân loại và các đơn vị phân loại",
  "question": "Phương pháp hóa sinh chứng minh sự gần gũi giữa các loài nhờ:",
  "options": {
   "A": "Số lượng nhiễm sắc thể",
   "B": "Hình thái hoa",
   "C": "Vùng phân bố địa lí",
   "D": "Thành phần hóa học giống nhau (protein, isozym...)"
  },
  "answer": "D",
  "explanation": "Thành phần hóa học giống nhau (protein, isozym...)"
 },
 {
  "id": 80,
  "part": "II",
  "topic": "Phương pháp phân loại và các đơn vị phân loại",
  "question": "Thứ tự các đơn vị phân loại từ cao xuống thấp là:",
  "options": {
   "A": "Giới – Lớp – Ngành – Bộ – Họ – Chi – Loài",
   "B": "Giới – Ngành – Lớp – Bộ – Họ – Chi – Loài",
   "C": "Giới – Ngành – Lớp – Họ – Bộ – Chi – Loài",
   "D": "Giới – Ngành – Bộ – Lớp – Họ – Chi – Loài"
  },
  "answer": "B",
  "explanation": "Giới – Ngành – Lớp – Bộ – Họ – Chi – Loài"
 },
 {
  "id": 81,
  "part": "II",
  "topic": "Phương pháp phân loại và các đơn vị phân loại",
  "question": "Các đơn vị dưới loài theo thứ tự từ cao xuống thấp là:",
  "options": {
   "A": "Thứ – phân loài – dạng – giống",
   "B": "Dạng – thứ – phân loài – giống",
   "C": "Giống – dạng – thứ – phân loài",
   "D": "Phân loài – thứ – dạng – loại (giống)"
  },
  "answer": "D",
  "explanation": "Phân loài – thứ – dạng – loại (giống)"
 },
 {
  "id": 82,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Danh pháp đôi bằng tiếng Latinh do ai đề xướng (năm 1753)?",
  "options": {
   "A": "Takhtajan",
   "B": "Tanaka",
   "C": "C. Linnaeus",
   "D": "Lamarck"
  },
  "answer": "C",
  "explanation": "C. Linnaeus"
 },
 {
  "id": 83,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Trong tên khoa học của loài, từ thứ nhất là:",
  "options": {
   "A": "Tính ngữ loài (viết hoa)",
   "B": "Tên tác giả",
   "C": "Tên họ",
   "D": "Tên chi (viết hoa chữ đầu)"
  },
  "answer": "D",
  "explanation": "Tên chi (viết hoa chữ đầu)"
 },
 {
  "id": 84,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Loài chưa xác định được tên cụ thể được viết bằng:",
  "options": {
   "A": "Tên chi + var.",
   "B": "Tên chi + ×",
   "C": "Tên họ + sp.",
   "D": "Tên chi + sp."
  },
  "answer": "D",
  "explanation": "Tên chi + sp."
 },
 {
  "id": 85,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Kí hiệu × trong tên khoa học (Musa × paradisiaca L.) chỉ:",
  "options": {
   "A": "Loài chưa xác định",
   "B": "Thứ",
   "C": "Loài lai",
   "D": "Phân loài"
  },
  "answer": "C",
  "explanation": "Loài lai"
 },
 {
  "id": 86,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Trong tên Oryza sativa L. var. glutinosa Tanaka, từ “glutinosa” là:",
  "options": {
   "A": "Tên chi",
   "B": "Tính ngữ của thứ",
   "C": "Tính ngữ của loài",
   "D": "Tên tác giả"
  },
  "answer": "B",
  "explanation": "Tính ngữ của thứ"
 },
 {
  "id": 87,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Tên họ thực vật được đặt bằng cách:",
  "options": {
   "A": "Tên chi chính + ales",
   "B": "Tên bộ + aceae",
   "C": "Tên lớp + ae",
   "D": "Tên chi chính + aceae"
  },
  "answer": "D",
  "explanation": "Tên chi chính + aceae"
 },
 {
  "id": 88,
  "part": "II",
  "topic": "Danh pháp và tên khoa học",
  "question": "Tên bộ thực vật có đuôi:",
  "options": {
   "A": "aceae",
   "B": "ae",
   "C": "ales",
   "D": "sp."
  },
  "answer": "C",
  "explanation": "ales"
 },
 {
  "id": 89,
  "part": "II",
  "topic": "Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "question": "Họ Chè có quả:",
  "options": {
   "A": "Quả cải",
   "B": "Quả bế",
   "C": "Quả dĩnh",
   "D": "Nang nhiều ô"
  },
  "answer": "D",
  "explanation": "Nang nhiều ô"
 },
 {
  "id": 90,
  "part": "II",
  "topic": "Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "question": "Cây nào thuộc họ Chè được dùng lấy dầu từ hạt?",
  "options": {
   "A": "Chè xanh",
   "B": "Hải đường",
   "C": "Chè tuyết",
   "D": "Sở"
  },
  "answer": "D",
  "explanation": "Sở"
 },
 {
  "id": 91,
  "part": "II",
  "topic": "Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "question": "Nhựa mủ chứa papain là đặc trưng của họ:",
  "options": {
   "A": "Khoai lang",
   "B": "Bầu bí",
   "C": "Cà",
   "D": "Đu đủ"
  },
  "answer": "D",
  "explanation": "Đu đủ"
 },
 {
  "id": 92,
  "part": "II",
  "topic": "Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "question": "Họ Bầu bí có đặc điểm nào sau đây?",
  "options": {
   "A": "Cây gỗ, lá có lá kèm",
   "B": "Hoa mẫu 4, cánh xếp hình chữ thập",
   "C": "Có tua cuốn, bầu dưới, đính noãn giả bên",
   "D": "Thân 4 cạnh, lá mọc đối chéo chữ thập"
  },
  "answer": "C",
  "explanation": "Có tua cuốn, bầu dưới, đính noãn giả bên"
 },
 {
  "id": 93,
  "part": "II",
  "topic": "Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "question": "Mướp thuộc chi:",
  "options": {
   "A": "Cucurbita",
   "B": "Citrullus",
   "C": "Luffa",
   "D": "Sechium"
  },
  "answer": "C",
  "explanation": "Luffa"
 },
 {
  "id": 94,
  "part": "II",
  "topic": "Họ Chè, Họ Đu đủ, Họ Bầu bí",
  "question": "Su su thuộc chi:",
  "options": {
   "A": "Cucurbita",
   "B": "Sechium",
   "C": "Luffa",
   "D": "Cucumis"
  },
  "answer": "B",
  "explanation": "Sechium"
 },
 {
  "id": 95,
  "part": "II",
  "topic": "Họ Cải, Họ Hoa hồng",
  "question": "Hoa thức của họ Cải là:",
  "options": {
   "A": "*⚥ K(5) C5 A∞ G∞",
   "B": "*⚥ K2+2 C4 A2+4 G(2)",
   "C": "↑ K5 C5 A5+5 G(1)",
   "D": "*⚥ K5 C(5) A5 G(2)"
  },
  "answer": "B",
  "explanation": "*⚥ K2+2 C4 A2+4 G(2)"
 },
 {
  "id": 96,
  "part": "II",
  "topic": "Họ Cải, Họ Hoa hồng",
  "question": "Cánh hoa của họ Cải xếp thành hình:",
  "options": {
   "A": "Hình bướm",
   "B": "Chữ thập",
   "C": "Hình môi",
   "D": "Hình chuông"
  },
  "answer": "B",
  "explanation": "Chữ thập"
 },
 {
  "id": 97,
  "part": "II",
  "topic": "Họ Cải, Họ Hoa hồng",
  "question": "Chi Raphanus (Cải củ) khác Brassica ở chỗ:",
  "options": {
   "A": "Quả dài, tự mở",
   "B": "Quả thắt đốt, không tự mở, rễ thành củ",
   "C": "Quả mọng",
   "D": "Hoa mẫu 5"
  },
  "answer": "B",
  "explanation": "Quả thắt đốt, không tự mở, rễ thành củ"
 },
 {
  "id": 98,
  "part": "II",
  "topic": "Họ Cải, Họ Hoa hồng",
  "question": "Họ Hoa hồng có đặc điểm nổi bật:",
  "options": {
   "A": "Không lá kèm, lá mọc đối",
   "B": "Thân 4 cạnh",
   "C": "Có lá kèm; đế hoa thường lõm hình chén",
   "D": "Quả bế 4 hạt"
  },
  "answer": "C",
  "explanation": "Có lá kèm; đế hoa thường lõm hình chén"
 },
 {
  "id": 99,
  "part": "II",
  "topic": "Họ Cải, Họ Hoa hồng",
  "question": "Phân họ Táo tây (Maloideae) có quả:",
  "options": {
   "A": "Quả giả (bầu hạ, 2–5 lá noãn hợp)",
   "B": "Quả hạch",
   "C": "Quả kép gồm nhiều đại",
   "D": "Quả bế"
  },
  "answer": "A",
  "explanation": "Quả giả (bầu hạ, 2–5 lá noãn hợp)"
 },
 {
  "id": 100,
  "part": "II",
  "topic": "Họ Cải, Họ Hoa hồng",
  "question": "Quả hạch của Mơ, Đào, Mận thuộc phân họ:",
  "options": {
   "A": "Hoa hồng (Rosoideae)",
   "B": "Mận (Prunoideae)",
   "C": "Táo tây (Maloideae)",
   "D": "Cả ba phân họ"
  },
  "answer": "B",
  "explanation": "Mận (Prunoideae)"
 },
 {
  "id": 101,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Họ nào có cụm hoa đầu hoặc bông, hoa đều, quả đậu?",
  "options": {
   "A": "Trinh nữ",
   "B": "Vang",
   "C": "Đậu",
   "D": "Cúc"
  },
  "answer": "A",
  "explanation": "Trinh nữ"
 },
 {
  "id": 102,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Cây Trinh nữ (Mimosa) có lá chét:",
  "options": {
   "A": "Dính nhau như móng bò",
   "B": "Có tuyến tiết keo",
   "C": "Cử động khi va chạm",
   "D": "Mọc vòng"
  },
  "answer": "C",
  "explanation": "Cử động khi va chạm"
 },
 {
  "id": 103,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Đài loan tương tư (họ Trinh nữ) có giá trị:",
  "options": {
   "A": "Hạt tẩy giun",
   "B": "Cho gỗ quý",
   "C": "Là cây chủ để thả cánh kiến đỏ",
   "D": "Lấy tinh dầu"
  },
  "answer": "C",
  "explanation": "Là cây chủ để thả cánh kiến đỏ"
 },
 {
  "id": 104,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Họ Vang có hoa:",
  "options": {
   "A": "Đều, tiền khai cờ",
   "B": "Không đều, tiền khai thìa",
   "C": "Đều, tiền khai van",
   "D": "Không đều, tiền khai xoắn ốc"
  },
  "answer": "B",
  "explanation": "Không đều, tiền khai thìa"
 },
 {
  "id": 105,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Chi Bauhinia (Móng bò) có đặc điểm:",
  "options": {
   "A": "Thân thường có gai, chỉ nhị có lông",
   "B": "Không ống đài, nhị rời, cây không gai",
   "C": "Cụm hoa đầu",
   "D": "Lá gồm 2 lá chét dính như móng bò"
  },
  "answer": "D",
  "explanation": "Lá gồm 2 lá chét dính như móng bò"
 },
 {
  "id": 106,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Rễ của họ Đậu có nốt sần giúp:",
  "options": {
   "A": "Hút nước",
   "B": "Dự trữ tinh bột",
   "C": "Quang hợp",
   "D": "Cố định nitơ, cải tạo đất"
  },
  "answer": "D",
  "explanation": "Cố định nitơ, cải tạo đất"
 },
 {
  "id": 107,
  "part": "II",
  "topic": "Họ Trinh nữ, Họ Vang, Họ Đậu",
  "question": "Lạc thuộc chi nào của họ Đậu?",
  "options": {
   "A": "Glycine",
   "B": "Phaseolus",
   "C": "Arachis",
   "D": "Vigna"
  },
  "answer": "C",
  "explanation": "Arachis"
 },
 {
  "id": 108,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Họ Cam có đặc điểm nhận biết:",
  "options": {
   "A": "Có tua cuốn; quả mọng kiểu bầu bí",
   "B": "Có túi tiết tinh dầu; quả mọng kiểu cam",
   "C": "Có nhựa mủ papain",
   "D": "Thân 4 cạnh; quả bế 4 hạt"
  },
  "answer": "B",
  "explanation": "Có túi tiết tinh dầu; quả mọng kiểu cam"
 },
 {
  "id": 109,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Họ Hoa tán có quả:",
  "options": {
   "A": "Bế tư",
   "B": "Bế đôi, chín tách thành 2 phần",
   "C": "Nang",
   "D": "Dĩnh"
  },
  "answer": "B",
  "explanation": "Bế đôi, chín tách thành 2 phần"
 },
 {
  "id": 110,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Cà rốt thuộc họ:",
  "options": {
   "A": "Hoa tán",
   "B": "Cúc",
   "C": "Cải",
   "D": "Cà"
  },
  "answer": "A",
  "explanation": "Hoa tán"
 },
 {
  "id": 111,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Họ Cà phê có lá:",
  "options": {
   "A": "Mọc cách, không lá kèm",
   "B": "Mọc đối, luôn có lá kèm",
   "C": "Mọc vòng, không lá kèm",
   "D": "Mọc đối chéo chữ thập, không lá kèm"
  },
  "answer": "B",
  "explanation": "Mọc đối, luôn có lá kèm"
 },
 {
  "id": 112,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Hoạt chất quinin chữa sốt rét lấy từ cây:",
  "options": {
   "A": "Cà phê chè",
   "B": "Canh ki na (Cinchona)",
   "C": "Dành dành",
   "D": "Ba kích"
  },
  "answer": "B",
  "explanation": "Canh ki na (Cinchona)"
 },
 {
  "id": 113,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Hạt cà phê chứa cafein có tác dụng:",
  "options": {
   "A": "Chữa sốt rét",
   "B": "Kích thích thần kinh trung ương, tăng hoạt động tim",
   "C": "Tẩy giun",
   "D": "Cầm máu"
  },
  "answer": "B",
  "explanation": "Kích thích thần kinh trung ương, tăng hoạt động tim"
 },
 {
  "id": 114,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Họ Khoai lang có đặc điểm:",
  "options": {
   "A": "Có alkaloid solanin, đài đồng trưởng",
   "B": "Có inulin, cụm đầu trạng",
   "C": "Thân 4 cạnh, lá mọc đối chéo",
   "D": "Có nhựa mủ trắng, quả nang"
  },
  "answer": "D",
  "explanation": "Có nhựa mủ trắng, quả nang"
 },
 {
  "id": 115,
  "part": "II",
  "topic": "Họ Cam, Họ Hoa tán, Họ Cà phê, Họ Khoai lang",
  "question": "Rau muống thuộc chi:",
  "options": {
   "A": "Ipomoea",
   "B": "Mentha",
   "C": "Solanum",
   "D": "Brassica"
  },
  "answer": "A",
  "explanation": "Ipomoea"
 },
 {
  "id": 116,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Họ Hoa môi có thân và lá:",
  "options": {
   "A": "Thân 3 cạnh, lá xếp 3 dãy",
   "B": "Thân rạ, lá có thìa lìa",
   "C": "Thân 4 cạnh, lá mọc đối chéo chữ thập",
   "D": "Thân giả do bẹ lá"
  },
  "answer": "C",
  "explanation": "Thân 4 cạnh, lá mọc đối chéo chữ thập"
 },
 {
  "id": 117,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Quả của họ Hoa môi là:",
  "options": {
   "A": "Quả bế đôi",
   "B": "Quả nang",
   "C": "Quả dĩnh",
   "D": "Quả bế 4 hạt"
  },
  "answer": "D",
  "explanation": "Quả bế 4 hạt"
 },
 {
  "id": 118,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Tía tô (Perilla) được dùng để:",
  "options": {
   "A": "Chữa sốt rét",
   "B": "Lấy sợi",
   "C": "Cố định nitơ",
   "D": "Chữa cảm, ngộ độc cua cá, an thai"
  },
  "answer": "D",
  "explanation": "Chữa cảm, ngộ độc cua cá, an thai"
 },
 {
  "id": 119,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Họ Cúc đặc trưng bởi chất:",
  "options": {
   "A": "Papain",
   "B": "Quinin",
   "C": "Nicotin",
   "D": "Inulin"
  },
  "answer": "D",
  "explanation": "Inulin"
 },
 {
  "id": 120,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Cụm hoa của họ Cúc là:",
  "options": {
   "A": "Đầu trạng",
   "B": "Đầu",
   "C": "Tán",
   "D": "Bông mo"
  },
  "answer": "A",
  "explanation": "Đầu trạng"
 },
 {
  "id": 121,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Đầu trạng dị giao có:",
  "options": {
   "A": "Toàn hoa ống",
   "B": "Hoa ống lưỡng tính ở trong, hoa thìa đơn tính hoặc vô tính ở ngoài",
   "C": "Toàn hoa thìa",
   "D": "Hoa ống ở ngoài, hoa thìa ở trong"
  },
  "answer": "B",
  "explanation": "Hoa ống lưỡng tính ở trong, hoa thìa đơn tính hoặc vô tính ở ngoài"
 },
 {
  "id": 122,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Hướng dương thuộc nhóm:",
  "options": {
   "A": "Hoa hình ống",
   "B": "Hoa tỏa tròn",
   "C": "Hoa thìa lìa",
   "D": "Hoa môi"
  },
  "answer": "B",
  "explanation": "Hoa tỏa tròn"
 },
 {
  "id": 123,
  "part": "II",
  "topic": "Họ Hoa môi, Họ Cúc",
  "question": "Ngải cứu thuộc nhóm:",
  "options": {
   "A": "Hoa thìa lìa",
   "B": "Hoa tỏa tròn",
   "C": "Hoa hình ống",
   "D": "Hoa môi"
  },
  "answer": "C",
  "explanation": "Hoa hình ống"
 },
 {
  "id": 124,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Hoa thức của họ Hành là:",
  "options": {
   "A": "*P3+3 A3+3 G(3)",
   "B": "K(3) C(3) A1 G(3)",
   "C": "P(5)+1 A5 G(3)",
   "D": "P0 A6–3 G(2)"
  },
  "answer": "A",
  "explanation": "*P3+3 A3+3 G(3)"
 },
 {
  "id": 125,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Chi Allium (Hành, Tỏi, Hẹ) có đặc điểm:",
  "options": {
   "A": "Hoa to, thân hành có vảy",
   "B": "Có mùi đặc biệt, lá hẹp, cụm đầu hoặc tán",
   "C": "Quả mọng",
   "D": "Cụm hoa đầu trạng"
  },
  "answer": "B",
  "explanation": "Có mùi đặc biệt, lá hẹp, cụm đầu hoặc tán"
 },
 {
  "id": 126,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Thân giả của Chuối do:",
  "options": {
   "A": "Các bẹ lá ôm nhau tạo thành",
   "B": "Thân rễ phình to",
   "C": "Thân củ nổi trên mặt đất",
   "D": "Các cuống hoa hợp lại"
  },
  "answer": "A",
  "explanation": "Các bẹ lá ôm nhau tạo thành"
 },
 {
  "id": 127,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Chuối sợi (Musa textilis) có giá trị:",
  "options": {
   "A": "Quả ăn ngon",
   "B": "Làm thuốc sốt rét",
   "C": "Cho sợi đan thủ công, quả không ăn được",
   "D": "Lấy tinh dầu"
  },
  "answer": "C",
  "explanation": "Cho sợi đan thủ công, quả không ăn được"
 },
 {
  "id": 128,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Họ Gừng có đặc điểm nhận biết:",
  "options": {
   "A": "Thân hành; hoa không có bao hoa",
   "B": "Thân 3 cạnh; lá 3 dãy",
   "C": "Cây leo có tua cuốn",
   "D": "Thân rễ; 3 nhị bất thụ hợp thành cánh môi"
  },
  "answer": "D",
  "explanation": "Thân rễ; 3 nhị bất thụ hợp thành cánh môi"
 },
 {
  "id": 129,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Nghệ thuộc chi nào và chứa hoạt chất gì?",
  "options": {
   "A": "Curcuma – curcumin",
   "B": "Zingiber – curcumin",
   "C": "Alpinia – capsicin",
   "D": "Amomum – nicotin"
  },
  "answer": "A",
  "explanation": "Curcuma – curcumin"
 },
 {
  "id": 130,
  "part": "II",
  "topic": "Họ Hành, Họ Chuối, Họ Gừng",
  "question": "Chi có bao phấn với phần phụ ở ngọn là:",
  "options": {
   "A": "Zingiber (Gừng)",
   "B": "Alpinia (Riềng)",
   "C": "Curcuma (Nghệ)",
   "D": "Amomum (Sa nhân)"
  },
  "answer": "A",
  "explanation": "Zingiber (Gừng)"
 },
 {
  "id": 131,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Thân của họ Cói có đặc điểm:",
  "options": {
   "A": "Thân rạ, gióng rỗng; lá có thìa lìa",
   "B": "Thân 4 cạnh; lá đối chéo chữ thập",
   "C": "Không đốt, 3 cạnh; lá xếp 3 dãy, không có lưỡi",
   "D": "Thân giả do bẹ lá"
  },
  "answer": "C",
  "explanation": "Không đốt, 3 cạnh; lá xếp 3 dãy, không có lưỡi"
 },
 {
  "id": 132,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Cói (Cyperus malaccensis) được dùng để:",
  "options": {
   "A": "Lấy đường",
   "B": "Đan chiếu, làm hàng thủ công",
   "C": "Làm gia vị",
   "D": "Làm lương thực"
  },
  "answer": "B",
  "explanation": "Đan chiếu, làm hàng thủ công"
 },
 {
  "id": 133,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Họ Hòa thảo có quả:",
  "options": {
   "A": "Quả bế 4 hạt",
   "B": "Quả dĩnh",
   "C": "Quả nang",
   "D": "Quả hạch"
  },
  "answer": "B",
  "explanation": "Quả dĩnh"
 },
 {
  "id": 134,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Bao hoa khô xác của họ Hòa thảo gọi là:",
  "options": {
   "A": "Mày hoa",
   "B": "Thìa lìa",
   "C": "Lá bắc tổng bao",
   "D": "Cánh môi"
  },
  "answer": "A",
  "explanation": "Mày hoa"
 },
 {
  "id": 135,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Bông chét 1 hoa lưỡng tính, nhị 6 là đặc điểm của tông:",
  "options": {
   "A": "Tông Ngô",
   "B": "Tông Mía",
   "C": "Tre nứa",
   "D": "Tông Lúa"
  },
  "answer": "D",
  "explanation": "Tông Lúa"
 },
 {
  "id": 136,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Họ Cà đặc trưng bởi:",
  "options": {
   "A": "Có nhiều alkaloid (solanin, nicotin, atropin...)",
   "B": "Có papain",
   "C": "Có inulin",
   "D": "Có túi tiết tinh dầu"
  },
  "answer": "A",
  "explanation": "Có nhiều alkaloid (solanin, nicotin, atropin...)"
 },
 {
  "id": 137,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Vị cay của Ớt do hoạt chất:",
  "options": {
   "A": "Capsicin",
   "B": "Nicotin",
   "C": "Solanin",
   "D": "Curcumin"
  },
  "answer": "A",
  "explanation": "Capsicin"
 },
 {
  "id": 138,
  "part": "II",
  "topic": "Họ Cói, Họ Hòa thảo, Họ Cà",
  "question": "Khoai tây và Cà chua thuộc chi:",
  "options": {
   "A": "Capsicum",
   "B": "Nicotiana",
   "C": "Solanum",
   "D": "Ipomoea"
  },
  "answer": "C",
  "explanation": "Solanum"
 }
];
