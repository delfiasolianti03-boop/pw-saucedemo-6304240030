import { test, expect } from "./fixtures.js";

const users = ["standard_user", "problem_user"];
const password = process.env.SAUCE_PASSWORD || "secret_sauce";

for (const username of users) {
  test.describe(`Alur belanja & checkout - ${username}`, () => {
    test("urutkan harga termurah lalu checkout sampai halaman Overview", async ({
      page,
      loginPage,
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      // Pada problem_user di SauceDemo, fitur sorting harga dan/atau pengisian
      // form checkout (seperti field Last Name) memiliki bug sehingga gagal mencapai Overview.
      test.fail(
        username === "problem_user",
        "Bug pada problem_user: sorting harga / input form checkout bermasalah saat menuju halaman Overview",
      );

      await loginPage.goto();
      await loginPage.login(username, password);
      await expect(inventoryPage.title).toHaveText("Products");

      await inventoryPage.sortBy("lohi");
      const teksHarga = await inventoryPage.itemPrices.allTextContents();
      const harga = teksHarga.map((t) => parseFloat(t.replace("$", "")));
      const hargaTerurut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(hargaTerurut);

      await inventoryPage.addToCart("Sauce Labs Backpack");
      await inventoryPage.openCart();
      await expect(cartPage.items).toHaveText(["Sauce Labs Backpack"]);

      await cartPage.checkout();
      await expect(page).toHaveURL(/checkout-step-one\.html/);
      await checkoutPage.fillInformation({
        firstName: "Delfia",
        lastName: "Solianti",
        postalCode: "28711",
      });

      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  });
}
