
const { test, request, expect } = require('@playwright/test');
const TD = require('./utils/testData');

test('Get product IDs', async () => {

  // Step 1: Create API context
  const apiContext = await request.newContext();

  try {

    // Step 2: Login and generate authentication token
    const loginResponse = await apiContext.post(
      'https://rahulshettyacademy.com/api/ecom/auth/login',
      {
        data: {
          userEmail: TD.CLIENT_EMAIL,
          userPassword: TD.CLIENT_PASSWORD
        }
      }
    );

    console.log('Login API Status:', loginResponse.status());

    expect(
      loginResponse.ok(),
      'Login API request failed'
    ).toBeTruthy();

    const loginJson = await loginResponse.json();
    const token = loginJson.token;

    expect(token, 'Authentication token was not generated').toBeTruthy();

    console.log('Login successful. Authentication token generated.');

    // Step 3: Get all products using authentication token
    const productsResponse = await apiContext.get(
      'https://rahulshettyacademy.com/api/ecom/product/get-all-products',
      {
        headers: {
          'Authorization': token
        }
      }
    );

    // Step 4: Debug API response
    console.log('Product API Status:', productsResponse.status());
    console.log('Product API URL:', productsResponse.url());
    console.log(
      'Product API Content-Type:',
      productsResponse.headers()['content-type']
    );

    const responseBody = await productsResponse.text();

    console.log(
      'Product API Response:',
      responseBody.substring(0, 500)
    );

    // Step 5: Validate and parse response
    expect(
      productsResponse.ok(),
      'Product API request failed'
    ).toBeTruthy();

    const productsJson = JSON.parse(responseBody);

    // Step 6: Print product names and IDs
    expect(productsJson.data).toBeTruthy();

    productsJson.data.forEach(product => {
      console.log(
        product.productName,
        '->',
        product._id
      );
    });

  } finally {

    // Step 7: Close API context
    await apiContext.dispose();

  }

});
