
// const { PrismaClient } = require("../generated/prisma");
// const prisma = new PrismaClient();

// async function main() {
//   await prisma.product.createMany({
//     data: [
//       {
//         name: "Trà sữa truyền thống",
//         price: 30000,
//         stock: 50,
//         image: "https://example.com/images/trasua.jpg"
//       },
//       {
//         name: "Trà sữa matcha",
//         price: 35000,
//         stock: 30,
//         image: "https://example.com/images/matcha.jpg"
//       },
//       {
//         name: "Trân châu đen",
//         price: 5000,
//         stock: 100,
//         image: "https://example.com/images/tranchau.jpg"
//       }
//     ]
//   });
// }

// main()
//   .then(() => prisma.$disconnect())
//   .catch(async (e) => {
//     console.error(e);
//     await prisma.$disconnect();
//     process.exit(1);
//   });


// // const { PrismaClient } = require("../generated/prisma");
// // const prisma = new PrismaClient();

// // async function main() {
// //   // 1. Thêm category
// //   const base = await prisma.category.create({ data: { name: "Nền trà sữa" } });
// //   const toppingCat = await prisma.category.create({ data: { name: "Topping" } });

// //   // 2. Thêm sản phẩm
// //   const p1 = await prisma.product.create({
// //     data: {
// //       name: "Trà sữa truyền thống",
// //       price: 30000,
// //       stock: 50,
// //       categoryId: base.id,
// //       image: "http://localhost:5000/uploads/trasua.jpg"
// //     }
// //   });

// //   const p2 = await prisma.product.create({
// //     data: {
// //       name: "Trà sữa matcha",
// //       price: 35000,
// //       stock: 30,
// //       categoryId: base.id,
// //       image: "http://localhost:5000/uploads/matcha.jpg"
// //     }
// //   });

// //   // 3. Thêm topping
// //   const t1 = await prisma.topping.create({ data: { name: "Trân châu đen", price: 5000 } });
// //   const t2 = await prisma.topping.create({ data: { name: "Pudding", price: 7000 } });

// //   // 4. Liên kết topping với sản phẩm
// //   await prisma.productToppings.createMany({
// //     data: [
// //       { productId: p1.id, toppingId: t1.id },
// //       { productId: p1.id, toppingId: t2.id },
// //       { productId: p2.id, toppingId: t1.id },
// //     ]
// //   });

// //   console.log("✅ Seed dữ liệu xong");
// // }

// // main()
// //   .then(() => prisma.$disconnect())
// //   .catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
