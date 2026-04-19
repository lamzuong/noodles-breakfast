export type Locale = "vi" | "en";
export const DEFAULT_LOCALE: Locale = "vi";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const messages = {
  vi: {
    nav: {
      home: "Trang chủ",
      menu: "Thực đơn",
      about: "Giới thiệu",
      contact: "Liên hệ",
    },
    cta: {
      call: "Gọi đặt món",
      callNote: "Nhấn để gọi trực tiếp đến quán",
    },
    hero: {
      hours: "Giờ mở cửa",
      address: "Địa chỉ",
    },
    menu: {
      heading: "Thực Đơn",
      subtitle: "Món ngon mỗi sáng",
      empty: "Chưa có món nào. Vui lòng quay lại sau.",
    },
    about: {
      heading: "Về Noodles Breakfast",
      subtitle: "Câu chuyện của chúng tôi",
      paragraphs: [
        "Noodles Breakfast ra đời từ tình yêu dành cho những tô phở bò nóng hổi, thơm lừng mỗi sáng sớm Sài Gòn. Chúng tôi tin rằng một bữa sáng ngon có thể làm nên cả một ngày trọn vẹn.",
        "Nước dùng được ninh xương bò 12 tiếng, không hóa chất, không bột ngọt công nghiệp. Rau thơm, giá đỗ và bánh phở đều được chọn lọc từ nguồn cung uy tín ở miền Nam.",
        "Ghé quán, chọn một góc gỗ, gọi món, và tận hưởng hương vị truyền thống mà cha ông để lại.",
      ],
      valuesHeading: "Điều làm chúng tôi khác biệt",
      values: [
        { icon: "🍜", title: "Công thức gia truyền", body: "Đã được gìn giữ qua ba thế hệ." },
        { icon: "🌿", title: "Nguyên liệu tươi mỗi ngày", body: "Chợ đầu mối sớm 4 giờ sáng." },
        { icon: "❤️", title: "Không bột ngọt", body: "Ngọt tự nhiên từ xương và rau củ." },
      ],
    },
    contact: {
      heading: "Liên hệ",
      subtitle: "Chúng tôi luôn sẵn sàng phục vụ bạn",
      address: "Địa chỉ",
      phone: "Số điện thoại",
      hours: "Giờ mở cửa",
      cta: "Gọi ngay",
      directions: "Chỉ đường",
    },
    detail: {
      description: "Mô tả",
      time: "Thời gian",
      ingredient: "Nguyên liệu",
      calories: "Năng lượng",
      chooseSize: "Chọn khẩu phần",
      available: "Còn món",
      unavailable: "Hết món",
      related: "Món ăn liên quan",
      minutesShort: "phút",
      kcal: "kcal",
    },
    footer: {
      tagline:
        "Hương vị phở truyền thống — đậm đà, chân thật từ từng sợi mì đến nước dùng.",
      contact: "Liên hệ",
      quickLinks: "Liên kết nhanh",
      copyright: "Bảo lưu mọi quyền.",
    },
    tags: {
      bestseller: "🔥 Bán chạy",
      pho: "Phở",
      beef: "Bò",
      chicken: "Gà",
      spicy: "Cay",
      bun: "Bún",
      "banh-canh": "Bánh canh",
      pork: "Heo",
      "hu-tieu": "Hủ tiếu",
      shrimp: "Tôm",
      "mi-quang": "Mì Quảng",
    },
  },
  en: {
    nav: {
      home: "Home",
      menu: "Menu",
      about: "About",
      contact: "Contact",
    },
    cta: {
      call: "Order by phone",
      callNote: "Tap to call the restaurant directly",
    },
    hero: {
      hours: "Opening hours",
      address: "Address",
    },
    menu: {
      heading: "Menu",
      subtitle: "Breakfast specialties",
      empty: "No dishes yet. Please check back soon.",
    },
    about: {
      heading: "About Noodles Breakfast",
      subtitle: "Our story",
      paragraphs: [
        "Noodles Breakfast was born from a love for the steaming bowls of beef pho that define early-morning Saigon. We believe a great breakfast sets up a great day.",
        "Our broth simmers on beef bones for 12 hours — no shortcuts, no industrial MSG. Herbs, bean sprouts and rice noodles are sourced from trusted southern Vietnamese growers.",
        "Drop by, pick a wooden corner, place your order, and enjoy the traditional flavor our grandparents passed down.",
      ],
      valuesHeading: "What makes us different",
      values: [
        { icon: "🍜", title: "Family recipe", body: "Preserved across three generations." },
        { icon: "🌿", title: "Fresh daily", body: "Sourced from the market at 4 AM." },
        { icon: "❤️", title: "No MSG", body: "Natural sweetness from bones and vegetables." },
      ],
    },
    contact: {
      heading: "Contact",
      subtitle: "We're always here to serve you",
      address: "Address",
      phone: "Phone",
      hours: "Opening hours",
      cta: "Call now",
      directions: "Get directions",
    },
    detail: {
      description: "Description",
      time: "Prep time",
      ingredient: "Main ingredient",
      calories: "Calories",
      chooseSize: "Choose a size",
      available: "Available",
      unavailable: "Sold out",
      related: "Related dishes",
      minutesShort: "min",
      kcal: "kcal",
    },
    footer: {
      tagline:
        "Traditional pho flavor — authentic and rich, from noodle to broth.",
      contact: "Contact",
      quickLinks: "Quick links",
      copyright: "All rights reserved.",
    },
    tags: {
      bestseller: "🔥 Bestseller",
      pho: "Pho",
      beef: "Beef",
      chicken: "Chicken",
      spicy: "Spicy",
      bun: "Bun",
      "banh-canh": "Banh Canh",
      pork: "Pork",
      "hu-tieu": "Hu Tieu",
      shrimp: "Shrimp",
      "mi-quang": "Mi Quang",
    },
  },
} as const;

export type Messages = (typeof messages)["vi"];

export function pickLang<T>(
  locale: Locale,
  vi: T,
  en: T,
): T {
  return locale === "en" ? en : vi;
}
