import "dotenv/config";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "./client";
import {
  aboutPage,
  adminCredentials,
  menuItems,
  shopSettings,
} from "./schema";

async function main() {
  console.log("[seed] admin_credentials...");
  const [existing] = await db
    .select()
    .from(adminCredentials)
    .where(eq(adminCredentials.id, 1))
    .limit(1);
  if (!existing) {
    // Fixed bootstrap password. Admin must change it via UI on first login.
    // Source of truth after bootstrap = the admin_credentials.password_hash column.
    const BOOTSTRAP_PASSWORD = "noodles123";
    const hash = await bcrypt.hash(BOOTSTRAP_PASSWORD, 10);
    await db.insert(adminCredentials).values({ id: 1, passwordHash: hash });
    console.log(
      `  → inserted. Initial password = "${BOOTSTRAP_PASSWORD}". CHANGE IT via /dashboard/password.`,
    );
  } else {
    console.log("  → already exists, skipped");
  }

  console.log("[seed] shop_settings...");
  await db
    .insert(shopSettings)
    .values({
      id: 1,
      nameVi: "Noodles Breakfast",
      nameEn: "Noodles Breakfast",
      taglineVi: "Hương vị phở Việt Nam đích thực",
      taglineEn: "Authentic Vietnamese pho flavor",
      addressVi: "123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
      addressEn: "123 Nguyen Hue St, District 1, Ho Chi Minh City",
      phone: "+84901234567",
      phoneDisplay: "0901 234 567",
      hoursVi: "6:00 – 11:00 sáng, Thứ 2 – Chủ nhật",
      hoursEn: "6:00 – 11:00 AM, Monday – Sunday",
      heroImageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
    })
    .onConflictDoNothing();

  console.log("[seed] about_page...");
  await db
    .insert(aboutPage)
    .values({
      id: 1,
      headingVi: "Về Noodles Breakfast",
      headingEn: "About Noodles Breakfast",
      subtitleVi: "Câu chuyện của chúng tôi",
      subtitleEn: "Our story",
      paragraphsVi: [
        "Noodles Breakfast ra đời từ tình yêu dành cho những tô phở bò nóng hổi, thơm lừng mỗi sáng sớm Sài Gòn. Chúng tôi tin rằng một bữa sáng ngon có thể làm nên cả một ngày trọn vẹn.",
        "Nước dùng được ninh xương bò 12 tiếng, không hóa chất, không bột ngọt công nghiệp. Rau thơm, giá đỗ và bánh phở đều được chọn lọc từ nguồn cung uy tín ở miền Nam.",
        "Ghé quán, chọn một góc gỗ, gọi món, và tận hưởng hương vị truyền thống mà cha ông để lại.",
      ],
      paragraphsEn: [
        "Noodles Breakfast was born from a love for the steaming bowls of beef pho that define early-morning Saigon. We believe a great breakfast sets up a great day.",
        "Our broth simmers on beef bones for 12 hours — no shortcuts, no industrial MSG. Herbs, bean sprouts and rice noodles are sourced from trusted southern Vietnamese growers.",
        "Drop by, pick a wooden corner, place your order, and enjoy the traditional flavor our grandparents passed down.",
      ],
      valuesHeadingVi: "Điều làm chúng tôi khác biệt",
      valuesHeadingEn: "What makes us different",
      values: [
        {
          icon: "🍜",
          titleVi: "Công thức gia truyền",
          titleEn: "Family recipe",
          bodyVi: "Đã được gìn giữ qua ba thế hệ.",
          bodyEn: "Preserved across three generations.",
        },
        {
          icon: "🌿",
          titleVi: "Nguyên liệu tươi mỗi ngày",
          titleEn: "Fresh daily",
          bodyVi: "Chợ đầu mối sớm 4 giờ sáng.",
          bodyEn: "Sourced from the market at 4 AM.",
        },
        {
          icon: "❤️",
          titleVi: "Không bột ngọt",
          titleEn: "No MSG",
          bodyVi: "Ngọt tự nhiên từ xương và rau củ.",
          bodyEn: "Natural sweetness from bones and vegetables.",
        },
      ],
      heroImageUrl:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
    })
    .onConflictDoNothing();

  console.log("[seed] menu_items...");
  await db
    .insert(menuItems)
    .values([
      {
        slug: "pho-bo",
        nameVi: "Phở Bò Tái",
        nameEn: "Rare Beef Pho",
        descriptionVi:
          "Phở bò tái là món phở truyền thống Việt Nam với nước dùng ninh xương bò 12 tiếng, thơm nồng hương quế, hồi và thảo quả. Thịt bò tái được thái lát mỏng, chín vừa tới khi chan nước dùng nóng.",
        descriptionEn:
          "Traditional Vietnamese beef pho with a 12-hour bone broth fragrant with cinnamon, star anise and cardamom. Thinly sliced rare beef cooked to perfection by the hot broth.",
        priceVnd: 45000,
        sizes: [
          { labelVi: "Nhỏ", labelEn: "Small", priceVnd: 35000 },
          { labelVi: "Vừa", labelEn: "Medium", priceVnd: 45000 },
          { labelVi: "Lớn", labelEn: "Large", priceVnd: 55000 },
        ],
        imageUrl:
          "https://images.unsplash.com/photo-1583224964978-2257b960c3f3?auto=format&fit=crop&w=1200&q=80",
        tags: ["bestseller", "pho", "beef"],
        prepTimeMin: 15,
        ingredientVi: "Bò tái",
        ingredientEn: "Rare beef",
        caloriesKcal: 350,
        sortOrder: 1,
      },
      {
        slug: "pho-ga",
        nameVi: "Phở Gà",
        nameEn: "Chicken Pho",
        descriptionVi:
          "Nước dùng gà ta ngọt thanh, thịt gà xé sợi, rau thơm tươi mát, bánh phở mềm dai.",
        descriptionEn:
          "Sweet free-range chicken broth, shredded chicken, fresh herbs, soft rice noodles.",
        priceVnd: 40000,
        imageUrl:
          "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80",
        tags: ["pho", "chicken"],
        prepTimeMin: 12,
        ingredientVi: "Gà ta",
        ingredientEn: "Free-range chicken",
        caloriesKcal: 320,
        sortOrder: 2,
      },
      {
        slug: "bun-bo-hue",
        nameVi: "Bún Bò Huế",
        nameEn: "Hue Beef Noodle",
        descriptionVi:
          "Bún bò Huế cay nồng đậm đà, sợi bún to mềm với thịt bò và chả cua thơm ngon.",
        descriptionEn:
          "Spicy and rich Hue beef noodle soup with thick soft noodles, beef and crab cake.",
        priceVnd: 50000,
        imageUrl:
          "https://images.unsplash.com/photo-1585828922344-85c9daa264b0?auto=format&fit=crop&w=1200&q=80",
        tags: ["spicy", "bun", "beef"],
        prepTimeMin: 15,
        ingredientVi: "Bò + chả cua",
        ingredientEn: "Beef + crab cake",
        caloriesKcal: 420,
        sortOrder: 3,
      },
      {
        slug: "banh-canh",
        nameVi: "Bánh Canh",
        nameEn: "Thick Noodle Soup",
        descriptionVi:
          "Sợi bánh canh dẻo dai, nước dùng tôm cua đậm đà, giò heo mềm.",
        descriptionEn:
          "Chewy thick noodles, rich crab & shrimp broth, tender pork hock.",
        priceVnd: 35000,
        imageUrl:
          "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=1200&q=80",
        tags: ["banh-canh", "pork"],
        prepTimeMin: 12,
        ingredientVi: "Tôm, cua, giò heo",
        ingredientEn: "Shrimp, crab, pork hock",
        caloriesKcal: 400,
        sortOrder: 4,
      },
      {
        slug: "hu-tieu",
        nameVi: "Hủ Tiếu Nam Vang",
        nameEn: "Phnom Penh Noodle",
        descriptionVi:
          "Hủ tiếu trong veo với tôm, thịt heo và gan, hương vị đặc trưng Nam Vang.",
        descriptionEn:
          "Clear Phnom Penh noodle with shrimp, pork and liver — a Saigon classic.",
        priceVnd: 38000,
        imageUrl:
          "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=80",
        tags: ["hu-tieu", "shrimp"],
        prepTimeMin: 10,
        ingredientVi: "Tôm, heo, gan",
        ingredientEn: "Shrimp, pork, liver",
        caloriesKcal: 360,
        sortOrder: 5,
      },
      {
        slug: "mi-quang",
        nameVi: "Mì Quảng",
        nameEn: "Quang-style Noodle",
        descriptionVi:
          "Mì Quảng Đà Nẵng, nước dùng nghệ vàng, tôm thịt đậu phộng.",
        descriptionEn:
          "Da Nang's turmeric-yellow noodles with shrimp, pork and peanuts.",
        priceVnd: 42000,
        imageUrl:
          "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1200&q=80",
        tags: ["mi-quang", "shrimp", "pork"],
        prepTimeMin: 14,
        ingredientVi: "Tôm, heo, đậu phộng",
        ingredientEn: "Shrimp, pork, peanuts",
        caloriesKcal: 480,
        sortOrder: 6,
      },
    ])
    .onConflictDoNothing({ target: menuItems.slug });

  console.log("[seed] done ✓");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
