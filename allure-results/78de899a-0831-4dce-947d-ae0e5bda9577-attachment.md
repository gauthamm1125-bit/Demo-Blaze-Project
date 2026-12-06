# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> purchase product mobile
- Location: tests\productpurchase.spec.js:6:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'getByText')
```

# Test source

```ts
  1  | import{test} from '@playwright/test'
  2  | 
  3  | export class Purchase{
  4  |     constructor(page){
  5  |         this.page=page
> 6  |         this.purchasemobile= page.getByText('Iphone 6 32gb')
     |                                   ^ TypeError: Cannot read properties of undefined (reading 'getByText')
  7  |         this.purchasecart= page.locator('.btn.btn-success.btn-lg').getByText('Add to cart')
  8  |     }
  9  |     async openpurchaseproduct(){
  10 |        await this.purchasemobile.click()
  11 |     }
  12 |     async addtocartpurchase(){
  13 |         await this.purchasecart.click()
  14 |     }
  15 | }
```