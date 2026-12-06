# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: producttest.spec.js >> add product to cart
- Location: tests\producttest.spec.js:5:1

# Error details

```
ReferenceError: logindata is not defined
```

# Test source

```ts
  1  | import{test} from '@playwright/test'
  2  | import { Login } from '../pages/loginsignuppage'
  3  | import { Product } from '../pages/productpage'
  4  | 
  5  | test('add product to cart',async({page})=>{
> 6  |     const username = logindata.userid
     |                      ^ ReferenceError: logindata is not defined
  7  |     const password = logindata.passid
  8  |     const  login= new Login(page)
  9  |     const product= new Product(page)
  10 |     await login.navigationlogin()
  11 |     await login.loginopen()
  12 |     await login.logincredentials(username,password)
  13 |     await login.loginbutton()
  14 |     await product.productopen()
  15 |     await product.addtocart()
  16 | 
  17 | })
```