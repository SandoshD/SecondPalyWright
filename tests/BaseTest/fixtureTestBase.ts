import { test as base } from '@playwright/test';

type TestDataForOrder = {
  expectedProduct: string;
  email: string;
  password: string;
};

export const testBase = base.extend<{
  testDataforOrder: TestDataForOrder;
}>({
  testDataforOrder: {
    expectedProduct: "ADIDAS ORIGINAL",
    email: "sandosh@mail.com",
    password: "Password@1"
  }
});