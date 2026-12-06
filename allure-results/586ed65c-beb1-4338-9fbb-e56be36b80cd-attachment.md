# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> purchase product mobile
- Location: tests\productpurchase.spec.js:7:1

# Error details

```
TypeError: page.locator.getByText is not a function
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
> 17 |         this.confirmpurchaseok=page.locator.getByText('OK')
     |                                             ^ TypeError: page.locator.getByText is not a function
  18 | 
  19 |     }
  20 |     async openpurchaseproduct(){
  21 |        await this.purchasemobile.click()
  22 |     }
  23 |     async alert(){
  24 |          this.page.on('dialog',async(alert)=>{
  25 |             expect(alert.message()).toBe('Product added.')
  26 |             await alert.accept()
  27 |         })
  28 |     }
  29 |     async addtocartpurchase(){
  30 |         await this.purchasecart.click()
  31 |     }
  32 |     
  33 |     async cartopen(){
  34 |         await this.cartpage.click()
  35 |     }
  36 |     async placeordermobile(){
  37 |         await this.placemobileorder.click()
  38 |     }
  39 |     async purchasedetails(name,country,city,credit,month,year){
  40 |         await this.customername.fill(name)
  41 |         await this.customercountry.fill(country)
  42 |         await this.customercity.fill(city)
  43 |         await this.customercredit.fill(credit)
  44 |         await this.month.fill(month)
  45 |         await this.year.fill(year)
  46 |     }
  47 |     async purchaseproduct(){
  48 |         await this.purchase.click()
  49 | 
  50 |     }
  51 |     async confirmpurchase(){
  52 |         await this.confirmpurchaseok.click()
  53 |     }
  54 |     async purchaseassertion(){
  55 | 
  56 |      expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
  57 |     
  58 |     }
  59 |     
  60 | 
  61 | 
  62 | }
```