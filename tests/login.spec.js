import { test, expect, PASSWORD } from "./fixtures.js";

test.describe("Login", () => {
  test("standard_user berhasil login", async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText("Products");
  });

  // Data-driven test: satu skenario, banyak data
  const kasusGagal = [
    {
      kasus: "user terkunci",
      user: "locked_out_user",
      pass: PASSWORD,
      pesan: "locked out",
    },
    {
      kasus: "password salah",
      user: "standard_user",
      pass: "salah",
      pesan: "do not match",
    },
    {
      kasus: "username kosong",
      user: "",
      pass: PASSWORD,
      pesan: "Username is required",
    },
    {
      kasus: "password kosong",
      user: "standard_user",
      pass: "",
      pesan: "Password is required",
    },
  ];

  for (const data of kasusGagal) {
    test(`login gagal: ${data.kasus}`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(data.user, data.pass);
      await expect(loginPage.error).toContainText(data.pesan);
    });
  }
});
