# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> purchase product mobile
- Location: tests\productpurchase.spec.js:6:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByText('Cart') resolved to 2 elements:
    1) <a id="cartur" class="nav-link" href="cart.html">Cart</a> aka getByRole('link', { name: 'Cart', exact: true })
    2) <a href="#" onclick="addToCart(5)" class="btn btn-success btn-lg">Add to cart</a> aka getByRole('link', { name: 'Add to cart' })

Call log:
  - waiting for getByText('Cart')

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - text:             
  - navigation [ref=f2e2]:
    - generic [ref=f2e3]:
      - link "PRODUCT STORE" [ref=f2e4] [cursor=pointer]:
        - /url: index.html
      - list [ref=f2e7]:
        - listitem [ref=f2e8]:
          - link "Home (current)" [ref=f2e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f2e10]: (current)
        - listitem [ref=f2e11]:
          - link "Contact" [ref=f2e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f2e13]:
          - link "About us" [ref=f2e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f2e15]:
          - link "Cart" [ref=f2e16] [cursor=pointer]:
            - /url: cart.html
        - listitem
        - listitem [ref=f2e17]:
          - link "Log out" [ref=f2e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f2e19]:
          - link "Welcome ezra1125" [ref=f2e20] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=f2e22]:
    - generic [ref=f2e25]:
      - list [ref=f2e26]:
        - listitem [ref=f2e27] [cursor=pointer]
        - listitem [ref=f2e28] [cursor=pointer]
        - listitem [ref=f2e29] [cursor=pointer]
      - link:
        - /url: "#myCarousel-2"
      - link:
        - /url: "#myCarousel-2"
    - generic [ref=f2e32]:
      - heading "Iphone 6 32gb" [level=2] [ref=f2e33]
      - separator [ref=f2e34]
      - heading "$790 *includes tax" [level=3] [ref=f2e35]
      - separator [ref=f2e36]
      - generic [ref=f2e37]:
        - list:
          - listitem
        - generic [ref=f2e39]:
          - strong [ref=f2e40]: Product description
          - paragraph [ref=f2e41]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
      - separator [ref=f2e42]
      - link "Add to cart" [active] [ref=f2e45] [cursor=pointer]:
        - /url: "#"
  - generic [ref=f2e47]:
    - generic [ref=f2e50]:
      - heading "About Us" [level=4] [ref=f2e51]
      - paragraph [ref=f2e52]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f2e55]:
      - heading "Get in Touch" [level=4] [ref=f2e56]
      - paragraph [ref=f2e57]: "Address: 2390 El Camino Real"
      - paragraph [ref=f2e58]: "Phone: +440 123456"
      - paragraph [ref=f2e59]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f2e63]
  - contentinfo [ref=f2e65]:
    - paragraph [ref=f2e66]: Copyright © Product Store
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
  8  |         this.cartpage= page.getByText('Cart')
  9  |         this.placemobileorder=page.getByRole('data-target',{name:'#orderModal'}).getByText('Place Order')
  10 |     }
  11 |     async openpurchaseproduct(){
  12 |        await this.purchasemobile.click()
  13 |     }
  14 |     async addtocartpurchase(){
  15 |         await this.purchasecart.click()
  16 |     }
  17 |     
  18 |     async cartopen(){
> 19 |         await this.cartpage.click()
     |                             ^ Error: locator.click: Error: strict mode violation: getByText('Cart') resolved to 2 elements:
  20 |     }
  21 |     async placeordermobile(){
  22 |         await this.placemobileorder.click()
  23 |     }
  24 | }
```