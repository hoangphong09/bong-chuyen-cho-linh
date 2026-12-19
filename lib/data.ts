// Nội dung của trang. Muốn gắn video, điền link YouTube vào trường `video`.

export type RoleId = "s" | "oh" | "opp" | "mb" | "l";

export type Role = {
  id: RoleId;
  name: string;
  en: string;
  intro: string;
  jobs: string[];
  need: string;
  spot: string;
  video?: string;
};

export const roles: Role[] = [
  {
    id: "s",
    name: "Chuyền hai",
    en: "Setter",
    intro: "Bộ não của đội. Chuyền hai quyết định quả bóng tiếp theo sẽ đến tay ai.",
    jobs: [
      "Chạm bóng lần hai trong hầu hết các pha tấn công",
      "Chọn người đập và đẩy bóng đúng tầm của người đó",
      "Đánh lừa hàng chắn đối phương",
    ],
    need: "Đôi tay mềm, đọc trận đấu nhanh, bình tĩnh.",
    spot: "Sau quả đỡ đầu tiên, tìm người chạy về sát lưới và giơ hai tay chờ bóng.",
  },
  {
    id: "oh",
    name: "Chủ công",
    en: "Outside hitter",
    intro: "Tay đập cánh trái, cũng là người toàn diện nhất: vừa đập, vừa đỡ phát bóng.",
    jobs: [
      "Đập bóng từ vị trí số 4, bên trái lưới",
      "Đỡ phát bóng cùng libero",
      "Xử lý những quả bóng khó khi chuyền hai hết lựa chọn",
    ],
    need: "Bật nhảy tốt, đập nhiều hướng, đỡ bước một chắc.",
    spot: "Khi bóng được chuyền cao ra cánh trái, người chạy đà vào đập thường là chủ công.",
  },
  {
    id: "opp",
    name: "Đối chuyền",
    en: "Opposite",
    intro: "Tay ghi điểm ở cánh phải, đứng chéo với chuyền hai trong đội hình xoay vòng.",
    jobs: [
      "Đập bóng từ vị trí số 2, bên phải lưới",
      "Đập cả từ hàng sau, sau vạch 3 mét",
      "Chắn chủ công của đối phương",
    ],
    need: "Sức đập mạnh, nhảy cao. Người thuận tay trái có lợi thế.",
    spot: "Người này thường không tham gia đỡ phát bóng để dành sức tấn công.",
  },
  {
    id: "mb",
    name: "Phụ công",
    en: "Middle blocker",
    intro: "Bức tường giữa lưới. Phụ công chắn bóng và đánh những quả rất nhanh.",
    jobs: [
      "Chắn giữa lưới, chạy sang hai cánh để chắn cùng đồng đội",
      "Đập nhanh ngay sát chuyền hai",
      "Nhảy giả để kéo hàng chắn đối phương đi theo",
    ],
    need: "Chiều cao, di chuyển ngang nhanh, phán đoán tốt.",
    spot: "Thường là người cao nhất đội. Khi xuống hàng sau, phụ công hay được libero vào thay.",
  },
  {
    id: "l",
    name: "Libero",
    en: "Libero",
    intro: "Chuyên gia phòng thủ, mặc áo khác màu với cả đội.",
    jobs: [
      "Đỡ phát bóng và cứu những quả đập mạnh",
      "Chỉ chơi ở hàng sau, ra vào sân không tính lượt thay người",
      "Không được phát bóng, chắn bóng hoặc đập bóng cao hơn mép lưới",
    ],
    need: "Phản xạ nhanh, đệm bóng chuẩn, không ngại lăn ngã.",
    spot: "Nhìn màu áo là thấy ngay!",
  },
];

export const roleById = (id: RoleId) => roles.find((r) => r.id === id)!;

// ---------------------------------------------------------------------------
// Mô phỏng di chuyển theo tình huống.
// Toạ độ tính theo % của nửa sân nhà nhìn từ trên xuống: x = 0 bên trái,
// x = 100 bên phải; y = 0 là lưới, y = 100 là vạch cuối sân, y > 100 là
// khoảng trống sau vạch cuối (chỗ người phát bóng đứng).
// Đội hình đơn giản hoá sau khi các cầu thủ đã "đổi chỗ" về vị trí sở trường.

export type SlotId = "s" | "oh" | "oh2" | "mb" | "opp" | "l";
export type Point = [number, number];

export const slots: { id: SlotId; role: RoleId; short: string }[] = [
  { id: "s", role: "s", short: "CH" },
  { id: "oh", role: "oh", short: "CC" },
  { id: "oh2", role: "oh", short: "CC" },
  { id: "mb", role: "mb", short: "PC" },
  { id: "opp", role: "opp", short: "ĐC" },
  { id: "l", role: "l", short: "L" },
];

export type Situation = {
  id: string;
  name: string;
  summary: string;
  ball: Point;
  pos: Record<SlotId, Point>;
  // Mỗi vai trò làm gì trong tình huống này
  tasks: Record<RoleId, string>;
};

export const basePos: Record<SlotId, Point> = {
  oh: [18, 19],
  mb: [50, 19],
  opp: [82, 19],
  l: [18, 66],
  oh2: [50, 82],
  s: [82, 66],
};

export const situations: Situation[] = [
  {
    id: "serve",
    name: "Đội mình phát bóng",
    summary:
      "Người ở vị trí số 1 ra sau vạch cuối sân phát bóng. Ba người hàng trước đứng sát lưới, sẵn sàng chắn.",
    ball: [82, 110],
    pos: {
      s: [82, 110],
      oh: [20, 16],
      mb: [50, 12],
      opp: [80, 16],
      l: [22, 70],
      oh2: [50, 72],
    },
    tasks: {
      s: "Đến lượt chuyền hai ở số 1 nên ra phát bóng. Phát xong chạy ngay vào vị trí phòng thủ bên phải hàng sau.",
      oh: "Đứng hàng trước bên trái, mắt nhìn chuyền hai đối phương để chuẩn bị chắn.",
      opp: "Đứng hàng trước bên phải, chờ chắn chủ công bên kia.",
      mb: "Đứng giữa lưới, sẵn sàng chạy sang hai bên chắn bóng.",
      l: "Lùi về hàng sau bên trái, chờ đỡ quả đánh trả của đối phương.",
    },
  },
  {
    id: "receive",
    name: "Đỡ phát bóng",
    summary:
      "Đối phương phát bóng sang. Ba người giỏi đỡ nhất (libero và hai chủ công) đứng thành hàng ngang để chia nhau đỡ.",
    ball: [50, 64],
    pos: {
      s: [90, 34],
      oh: [20, 62],
      mb: [50, 8],
      opp: [86, 10],
      l: [50, 68],
      oh2: [80, 64],
    },
    tasks: {
      s: "Không đỡ phát bóng. Nấp gần lưới bên phải, bóng vừa được đỡ là lao lên lưới để chuyền.",
      oh: "Đứng hàng đỡ bên trái. Đỡ bóng bay lên cao, về phía chuyền hai gần lưới.",
      opp: "Đứng sát lưới, tránh đường bóng để đồng đội đỡ, dành sức cho cú đập.",
      mb: "Đứng sát lưới giữa, không đỡ phát bóng. Chuẩn bị chạy đà đập nhanh.",
      l: "Đứng giữa hàng đỡ và nhận phần lớn quả phát. Libero là người đỡ chính.",
    },
  },
  {
    id: "attack",
    name: "Đội mình tấn công",
    summary:
      "Bóng đã được đỡ lên. Chuyền hai đứng gần lưới, cùng lúc ba người chạy đà để đối phương không biết ai sẽ đập.",
    ball: [64, 6],
    pos: {
      s: [64, 6],
      oh: [6, 34],
      mb: [54, 16],
      opp: [96, 30],
      l: [36, 52],
      oh2: [62, 58],
    },
    tasks: {
      s: "Đứng hơi lệch phải gần lưới, nhận bóng và chọn chuyền cho chủ công, phụ công hoặc đối chuyền.",
      oh: "Lùi ra ngoài cánh trái rồi chạy đà chéo vào lưới để đập.",
      opp: "Lùi ra cánh phải, chạy đà đập ở vị trí số 2.",
      mb: "Chạy đà sớm, bật nhảy ngay trước mặt chuyền hai để đập nhanh.",
      l: "Áp sát sau người đập, sẵn sàng cứu nếu bóng bị chắn dội lại.",
    },
  },
  {
    id: "defense",
    name: "Đối phương đập cánh trái của họ",
    summary:
      "Chủ công bên kia đập vào phía bên phải sân mình. Hai người chắn ở lưới, những người còn lại đứng vòng quanh để cứu bóng.",
    ball: [80, -8],
    pos: {
      s: [86, 72],
      oh: [12, 38],
      mb: [72, 4],
      opp: [86, 4],
      l: [22, 76],
      oh2: [52, 88],
    },
    tasks: {
      s: "Đứng góc phải hàng sau, đỡ quả đập dọc biên. Ai khác đỡ bước một thì chạy lên chuyền.",
      oh: "Rời lưới, lùi về khoảng giữa sân bên trái để đỡ quả đập chéo ngắn hoặc quả bỏ nhỏ.",
      opp: "Bật nhảy chắn bóng ở cánh phải, chặn đường đập dọc biên.",
      mb: "Chạy sang phải, nhảy chắn sát đối chuyền thành bức tường hai người.",
      l: "Đứng góc trái hàng sau, đỡ quả đập chéo sân. Đây là chỗ bóng hay rơi nhất.",
    },
  },
  {
    id: "tip",
    name: "Đối phương bỏ nhỏ",
    summary:
      "Đối phương không đập mạnh mà đặt nhẹ bóng qua hàng chắn. Người gần nhất phải lao lên đỡ.",
    ball: [62, 22],
    pos: {
      s: [86, 60],
      oh: [56, 24],
      mb: [64, 6],
      opp: [80, 6],
      l: [26, 66],
      oh2: [50, 76],
    },
    tasks: {
      s: "Lùi về giữa hàng sau bên phải, sẵn sàng chuyền nếu đồng đội cứu được bóng.",
      oh: "Đã đứng lùi sẵn nên lao lên đỡ quả bỏ nhỏ ngay sau hàng chắn.",
      opp: "Tiếp đất sau khi chắn, quay người lại tìm bóng.",
      mb: "Tiếp đất sau khi chắn, chuẩn bị chạy đà nếu đội cứu được bóng.",
      l: "Giữ khu vực hàng sau bên trái, phòng khi bóng bay sâu.",
    },
  },
];

// ---------------------------------------------------------------------------

export type Skill = {
  slug: string;
  name: string;
  body: string;
  arms: string;
  hx: number;
  hy: number;
  bx: number;
  by: number;
  intro: string;
  steps: string[];
  wrong: string;
  home: string;
  video?: string;
};

export const skills: Skill[] = [
  {
    slug: "tu-the",
    name: "Tư thế chuẩn bị",
    body: "M8 -96 L-14 -58 L14 -38 L-2 -8 H10 M-14 -58 L-8 -32 L-32 -8 H-22",
    arms: "M8 -96 L24 -70 L44 -80",
    hx: 22, hy: -126, bx: 92, by: -150,
    intro: "Đứng đúng tư thế thì mới kịp chạy đến bóng. Mọi kỹ năng khác đều bắt đầu từ đây.",
    steps: [
      "Hai chân rộng hơn vai một chút, một chân hơi trước.",
      "Gối khuỵu, thân người hơi nghiêng về trước.",
      "Dồn trọng lượng lên nửa bàn chân trước.",
      "Hai tay thả lỏng trước bụng, mắt nhìn bóng.",
    ],
    wrong: "Đứng thẳng gối và dồn người lên gót chân.",
    home: "Nhờ một người chỉ tay trái, phải, trước, sau. Bước theo hướng đó mà vẫn giữ gối khuỵu, 30 giây mỗi lượt.",
  },
  {
    slug: "dem-bong",
    name: "Đệm bóng",
    body: "M8 -96 L-14 -58 L14 -38 L-2 -8 H10 M-14 -58 L-8 -32 L-32 -8 H-22",
    arms: "M8 -96 L46 -66",
    hx: 22, hy: -126, bx: 60, by: -92,
    intro: "Dùng hai cẳng tay để đỡ quả phát hoặc quả đập của đối phương. Đây là chạm đầu tiên.",
    steps: [
      "Vào tư thế chuẩn bị, chạy đến sau bóng.",
      "Đan hai bàn tay, hai ngón cái song song, khuỷu tay duỗi thẳng.",
      "Cho bóng chạm phần cẳng tay phía trên cổ tay.",
      "Duỗi chân để nâng bóng lên, không vung tay.",
    ],
    wrong: "Gập khuỷu tay hoặc vung tay quá vai khiến bóng bay ra sau.",
    home: "Tự tung bóng nhẹ rồi đệm lên cao ngang đầu. Thử giữ được 5 quả liên tiếp.",
  },
  {
    slug: "chuyen-bong",
    name: "Chuyền bóng",
    body: "M0 -114 L-4 -70 L8 -38 L2 -8 H14 M-4 -70 L-12 -38 L-20 -8 H-10",
    arms: "M0 -114 L28 -130 L16 -160",
    hx: -3, hy: -145, bx: 12, by: -184,
    intro: "Dùng các đầu ngón tay đẩy bóng lên cao cho đồng đội đập. Còn gọi là chuyền cao tay.",
    steps: [
      "Di chuyển đến dưới bóng.",
      "Giơ hai tay trên trán, các ngón tay xòe thành hình cái bát.",
      "Đón bóng bằng các đầu ngón tay, không dùng lòng bàn tay.",
      "Duỗi chân và tay cùng lúc để đẩy bóng đi.",
    ],
    wrong: "Giữ bóng quá lâu thành dính bóng, hoặc hai tay chạm lệch nhau thành hai chạm.",
    home: "Nằm ngửa, chuyền bóng thẳng lên khoảng nửa mét rồi đón lại bằng đầu ngón tay.",
  },
  {
    slug: "phat-bong",
    name: "Phát bóng",
    body: "M0 -114 L-4 -70 L8 -38 L2 -8 H14 M-4 -70 L-12 -38 L-20 -8 H-10",
    arms: "M0 -112 L10 -82 L38 -68 M0 -112 L-20 -92 L-28 -74",
    hx: 2, hy: -145, bx: 58, by: -78,
    intro: "Quả đánh mở đầu mỗi pha bóng. Người mới nên bắt đầu bằng phát thấp tay. Các bước dưới đây dành cho người thuận tay phải.",
    steps: [
      "Chân trái trước, tay trái cầm bóng ngang hông.",
      "Đưa tay phải thẳng ra sau.",
      "Tung nhẹ bóng lên, vung tay phải từ dưới lên trước.",
      "Đánh vào phía dưới sau quả bóng bằng gốc bàn tay.",
    ],
    wrong: "Tung bóng quá cao nên đánh không trúng.",
    home: "Đứng cách tường 4 mét và phát vào tường. Trúng đều thì lùi thêm một bước.",
  },
  {
    slug: "dap-bong",
    name: "Đập bóng",
    body: "M-2 -142 L-10 -98 L-4 -68 L-28 -50 M-10 -98 L8 -68 L-8 -40",
    arms: "M-2 -142 L-14 -176 L18 -200 M-2 -142 L26 -134 L38 -116",
    hx: 14, hy: -167, bx: 36, by: -212,
    intro: "Bật nhảy và đánh bóng xuống sân đối phương. Đây là cách ghi điểm đẹp mắt nhất.",
    steps: [
      "Chạy đà ba bước: trái, phải, trái, nếu thuận tay phải.",
      "Vung hai tay từ sau ra trước để bật lên cao.",
      "Kéo tay đập ra sau tai, khuỷu tay cao.",
      "Đánh bóng ở điểm cao nhất, phía trước người, rồi gập cổ tay.",
    ],
    wrong: "Nhảy quá sớm nên đánh bóng khi người đang rơi xuống.",
    home: "Tập chạy đà ba bước không có bóng. Sau đó đứng tại chỗ đập bóng xuống đất cho nảy vào tường.",
  },
  {
    slug: "chan-bong",
    name: "Chắn bóng",
    body: "M-2 -142 L-10 -98 L-4 -68 L-28 -50 M-10 -98 L8 -68 L-8 -40",
    arms: "M-2 -142 L14 -176 L22 -212 M-2 -142 L4 -180 L10 -214",
    hx: -16, hy: -172, bx: 38, by: -226,
    intro: "Nhảy sát lưới và giơ hai tay chặn quả đập của đối phương.",
    steps: [
      "Đứng cách lưới khoảng một cánh tay gập, hai tay ngang vai.",
      "Nhìn người đập, không chỉ nhìn bóng.",
      "Nhảy ngay sau khi người đập nhảy.",
      "Vươn thẳng hai tay qua mép lưới, xòe cứng các ngón.",
    ],
    wrong: "Vung tay xuống theo bóng nên chạm lưới.",
    home: "Đứng sát tường, nhảy thẳng lên và chạm hai bàn tay vào tường. Tiếp đất bằng hai chân, gối mềm.",
  },
];
