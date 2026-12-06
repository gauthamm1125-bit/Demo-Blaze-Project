# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> purchase product mobile
- Location: tests\productpurchase.spec.js:7:1

# Error details

```
Error: dialog.accept: Protocol error (Page.handleJavaScriptDialog): Not attached to an active page
```

# Test source

```ts
  1  | import{expect} from '@playwright/test'
  2  | 
  3  | export class Purchase{
  4  |     constructor(page){
  5  |         this.page=page
  6  |         this.purchasemobile= page.getByText('Iphone 6 32gb')
  7  |         this.purchasecart= page.locator('.btn.btn-success.btn-lg').getByText('Add to cart')
  8  |         this.cartpage= page.locator('#cartur')
  9  |         this.placemobileorder=page.locator('//button[text()="Place Order"]')
  10 |         this.customername= page.locator('#name')
  11 |         this.customercountry=page.locator('#country')
  12 |         this.customercity=page.locator('#city')
  13 |         this.customercredit=page.locator('#card')
  14 |         this.month=page.locator('#month')
  15 |         this.year=page.locator('#year')
  16 |         this.purchase=page.getByText('Purchase')
  17 | 
  18 |     }
  19 |     async openpurchaseproduct(){
  20 |        await this.purchasemobile.click()
  21 |     }
  22 |     async alert(){
  23 |          this.page.on('dialog',async(cartalert)=>{
  24 |             expect(cartalert.message()).toBe('Product added.')
> 25 |             await cartalert.accept()
     |                             ^ Error: dialog.accept: Protocol error (Page.handleJavaScriptDialog): Not attached to an active page
  26 |         })
  27 |     }
  28 |     async addtocartpurchase(){
  29 |         await this.purchasecart.click()
  30 |     }
  31 |     
  32 |     async cartopen(){
  33 |         await this.cartpage.click()
  34 |     }
  35 |     async placeordermobile(){
  36 |         await this.placemobileorder.click()
  37 |     }
  38 |     async purchasedetails(name,country,city,credit,month,year){
  39 |         await this.customername.fill(name)
  40 |         await this.customercountry.fill(country)
  41 |         await this.customercity.fill(city)
  42 |         await this.customercredit.fill(credit)
  43 |         await this.month.fill(month)
  44 |         await this.year.fill(year)
  45 |     }
  46 |     async purchaseproduct(){
  47 |         await this.purchase.click()
  48 | 
  49 |     }
  50 | 
  51 | }
```