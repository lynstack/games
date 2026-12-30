import {
  GamepadIcon,
  GlobeIcon,
  OfflineIcon,
  PhoneIcon,
} from "@/icons/icons.tsx";
import type { GameWords } from "@/games/game.ts";
import card from "./media/vi/card.jpg";
import duel from "./media/vi/duel.webp";
import fight from "./media/vi/fight.webp";
import islands from "./media/vi/islands.webp";
import light from "./media/vi/light.webp";
import policy from "./privacy.vi.md";
import ring from "./media/vi/ring.webp";
import ship from "./media/vi/ship.webp";
import wind from "./media/vi/wind.webp";

export const vi: GameWords = {
  tagline: "Thắp lại biển khơi",
  summary:
    "Trò chơi hải chiến: lái tàu, xoay mạn khai hỏa và thắp lại ngọn lửa trên các đảo.",
  lead: "Lửa trên các đảo đã tắt, và trong bóng tối có kẻ đứng sau. Căng buồm đỏ, xoay mạn tàu, mang ánh sáng về với biển khơi.",
  status: "Sắp có trên iPhone và iPad",
  sceneAlt:
    "Con thuyền buồm cánh dơi với ngọn lửa trên cánh buồm đỏ, bên ngọn hải đăng vừa được thắp",
  facts: [
    { icon: PhoneIcon, name: "Thiết bị", value: "iPhone và iPad, từ iOS 16" },
    {
      icon: GamepadIcon,
      name: "Điều khiển",
      value: "Hai ngón tay cái, hoặc tay cầm",
    },
    {
      icon: OfflineIcon,
      name: "Kết nối",
      value: "Không cần mạng, không cần tài khoản",
    },
    { icon: GlobeIcon, name: "Ngôn ngữ", value: "Tiếng Việt và tiếng Anh" },
  ],
  features: [
    {
      title: "Cả con tàu là vũ khí",
      text: "Súng bắn từ hai mạn tàu, nên muốn thắng phải biết xoay: áp mạn, khai hỏa, rồi lách đi trước khi địch kịp đáp trả. Một ngón lái, một ngón bắn.",
      shot: fight,
      alt: "Thuyền của người chơi xoay mạn về phía Nanh Đỏ, con tàu mang đầu cá sấu, và khai hỏa",
    },
    {
      title: "Đối đầu hung thần biển cả",
      text: "Thuồng luồng khép vòng siết quanh tàu. Cây cổ thụ biết đi. Yêu quái ẩn mình trong gió. Đòn nào cũng báo trước, và đòn nào cũng có lối thoát.",
      shot: ring,
      alt: "Con thuồng luồng khoang sọc cuộn mình thành vòng quanh tàu của người chơi",
    },
    {
      title: "Mỗi hòn đảo một nhiệm vụ",
      text: "Thắp hải đăng, đua qua cổng, đưa người gặp nạn về bến, kéo tàu hỏng, giữ cảng suốt đêm, vượt vòng vây.",
      shot: light,
      alt: "Ngọn đèn cháy trên mặt nước phía sau tàu của người chơi khi một tàu địch áp sát",
    },
    {
      title: "Con tàu của riêng bạn",
      text: "Chọn tàu, chọn vũ khí, chọn kỹ năng ăn ý với nhau. Nâng cấp thân tàu, lắp bộ phận mới, thay những cánh buồm mới.",
      shot: ship,
      alt: "Xưởng tàu: danh sách tàu với độ bền, sát thương và tốc độ, bên con tàu đang chọn trong bến",
    },
    {
      title: "So tài cùng các thuyền trưởng",
      text: "Đấu tay đôi với thuyền trưởng do máy điều khiển, hết hiệp này đến hiệp khác. Ai thua hiệp được chọn thẻ trước, và một lá thẻ có thể lật ngược thế trận.",
      shot: duel,
      alt: "Bốn lá thẻ để chọn sau một hiệp thua: Sấm sét, Vệt lửa, Bắn mọi hướng và Xoáy nước",
    },
    {
      title: "Chuyện kể bên ánh đèn",
      text: "Từ vịnh nước xanh ngọc đến cơn bão bị ai đó nhốt trong chai, qua những vùng biển mang hồn Việt Nam.",
      shot: islands,
      alt: "Hải đồ Vũng Đèn Lồng, với đường chấm nối từ đảo này sang đảo khác",
    },
  ],
  contact:
    "Hãy cho biết thiết bị, phiên bản iOS, phiên bản trò chơi (ở cuối trang Cài đặt) và hòn đảo bạn đang chơi.",
  questions: [
    {
      question: "Chơi không cần mạng được không?",
      answer: "Được, toàn bộ trò chơi.",
    },
    {
      question: "Tiến trình của tôi lưu ở đâu?",
      answer:
        "Chỉ trên máy bạn. Xóa trò chơi là mất, trừ khi bạn có bản sao lưu thiết bị.",
    },
    {
      question: "Đổi ngôn ngữ ở đâu?",
      answer: (
        <>
          Trong <em>Cài đặt &gt; Trò chơi</em>: tiếng Anh hoặc tiếng Việt.
        </>
      ),
    },
    {
      question: "Trò chơi bị giật.",
      answer: (
        <>
          Chọn chất lượng thấp hơn trong <em>Cài đặt &gt; Hình ảnh</em>.
        </>
      ),
    },
    {
      question: "Sao không thấy nút xem quảng cáo?",
      answer: "Nút chỉ hiện khi có sẵn quảng cáo, và cần có mạng.",
    },
  ],
  card,
  trailer: {
    address: "/islefire/trailer-vi.mp4",
    length: "0:28",
    poster: wind,
  },
  policy,
};
