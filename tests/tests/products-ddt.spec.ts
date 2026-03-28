import { expect, test } from "@playwright/test";
import productsDataset from "../../data/products.json";
import type { ProductType } from "../../types/types/ddt-products-dataset.ts";

// Перевірка типів для dataset
const testData: ProductType[] = productsDataset as ProductType[];

test.describe("Data Driven Testing for Products API", () => {
  const baseUrl = "https://dummyjson.com/products";

  for (const product of testData) {
    test(`Check product: ${product.title}`, async ({ request }) => {
      // 1) Беремо id продукту з датасету
      const productId = product.id;

      // 2) Виконуємо запит до API
      const response = await request.get(`${baseUrl}/${productId}`);

      if (product.title === "Non-existent product") {
        expect(response.status()).toBe(404);
        return; 
      }

      // 4) Отримуємо фактичні дані
      const data = await response.json();

      // 5) Переконаємось, що ми отримали правильний id
      expect(data.id).toBe(product.id);

      // 6) Переконаємось, що API повертає title/price (необов'язково рівні даним у датасеті)
      expect(typeof data.title).toBe("string");
      expect(typeof data.price).toBe("number");
    });
  }
});
