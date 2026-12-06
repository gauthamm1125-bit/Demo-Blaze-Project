# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> purchase product mobile
- Location: tests\productpurchase.spec.js:7:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.sweet-alert.showSweetAlert visible')
Expected: "Thank you for your purchase!"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('.sweet-alert.showSweetAlert visible') with timeout 5000ms
  - waiting for locator('.sweet-alert.showSweetAlert visible')

```

```yaml
- dialog "Place order":
  - document:
    - heading "Place order" [level=5]
    - button "Close"
    - text: "Total: 1580 Name:"
    - 'textbox "Total: 1580 Name:"': Ezra
    - text: "Country:"
    - textbox "Country:": USA
    - text: "City:"
    - textbox "City:": Newyork
    - text: "Credit card:"
    - textbox "Credit card:": "12345"
    - text: "Month:"
    - textbox "Month:": November
    - text: "Year:"
    - textbox "Year:": "2022"
    - button "Close"
    - button "Purchase"
- navigation:
  - link "PRODUCT STORE":
    - /url: index.html
    - img
    - text: PRODUCT STORE
  - list:
    - listitem:
      - link "Home (current)":
        - /url: index.html
    - listitem:
      - link "Contact":
        - /url: "#"
    - listitem:
      - link "About us":
        - /url: "#"
    - listitem:
      - link "Cart":
        - /url: "#"
    - listitem
    - listitem:
      - link "Log out":
        - /url: "#"
    - listitem:
      - link "Welcome ezra1125":
        - /url: "#"
    - listitem
- heading "Products" [level=2]
- table:
  - rowgroup:
    - row "Pic Title Price x":
      - columnheader "Pic"
      - columnheader "Title"
      - columnheader "Price"
      - columnheader "x"
  - rowgroup:
    - row "Iphone 6 32gb 790 Delete":
      - cell:
        - img
      - cell "Iphone 6 32gb"
      - cell "790"
      - cell "Delete":
        - link "Delete":
          - /url: "#"
    - row "Iphone 6 32gb 790 Delete":
      - cell:
        - img
      - cell "Iphone 6 32gb"
      - cell "790"
      - cell "Delete":
        - link "Delete":
          - /url: "#"
- heading "Total" [level=2]
- heading "1580" [level=3]
- button "Place Order"
- heading "About Us" [level=4]
- paragraph: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
- heading "Get in Touch" [level=4]
- paragraph: "Address: 2390 El Camino Real"
- paragraph: "Phone: +440 123456"
- paragraph: "Email: demo@blazemeter.com"
- heading "PRODUCT STORE" [level=4]:
  - img
  - text: PRODUCT STORE
- contentinfo:
  - paragraph: Copyright © Product Store
- heading "Thank you for your purchase!" [level=2]
- paragraph: "Id: 6738781 Amount: 1580 USD Card Number: 12345 Name: Ezra Date: 19/10/2026"
- button "OK"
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
  23 |          this.page.on('dialog',async(alert)=>{
  24 |             expect(alert.message()).toBe('Product added.')
  25 |             await alert.accept()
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
  50 |     async purchaseassertion(){
> 51 |         await expect(this.page.locator('.sweet-alert.showSweetAlert visible')).toHaveText('Thank you for your purchase!')
     |                                                                                ^ Error: expect(locator).toHaveText(expected) failed
  52 |     }
  53 | 
  54 | 
  55 | }
```