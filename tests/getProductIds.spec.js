const { test, request } = require('@playwright/test');
const TD = require('./utils/testData');

test('Get product IDs', async () => {
  const apiContext = await request.newContext();

  const loginResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    {
      data: {
        userEmail: TD.CLIENT_EMAIL,
        userPassword: TD.CLIENT_PASSWORD
      }
    }
  );
  const { token } = await loginResponse.json();

  const productsResponse = await apiContext.get(
    "https://rahulshettyacademy.com/api/ecom/product/get-all-products",
    { headers: { 'Authorization': token } }
  );
  const productsJson = await productsResponse.json();

  productsJson.data.forEach(p => console.log(p.productName, '->', p._id));

  await apiContext.dispose();
});