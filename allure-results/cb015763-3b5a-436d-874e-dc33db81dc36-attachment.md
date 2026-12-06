# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> purchase product mobile
- Location: tests\productpurchase.spec.js:7:1

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - dialog "Place order" [ref=f3e2]:
    - document [ref=f3e3]:
      - generic [ref=f3e4]:
        - generic [ref=f3e5]:
          - heading "Place order" [level=5] [ref=f3e6]
          - button "Close" [ref=f3e7] [cursor=pointer]: ×
        - generic [ref=f3e9]:
          - generic [ref=f3e10]: "Total: 4740"
          - generic [ref=f3e11]:
            - generic [ref=f3e12]: "Name:"
            - 'textbox "Total: 4740 Name:" [ref=f3e13]': Ezra
          - generic [ref=f3e14]:
            - generic [ref=f3e15]: "Country:"
            - textbox "Country:" [ref=f3e16]: USA
          - generic [ref=f3e17]:
            - generic [ref=f3e18]: "City:"
            - textbox "City:" [active] [ref=f3e19]: Newyork
          - generic [ref=f3e20]:
            - generic [ref=f3e21]: "Credit card:"
            - textbox "Credit card:" [ref=f3e22]
          - generic [ref=f3e23]:
            - generic [ref=f3e24]: "Month:"
            - textbox "Month:" [ref=f3e25]
          - generic [ref=f3e26]:
            - generic [ref=f3e27]: "Year:"
            - textbox "Year:" [ref=f3e28]
        - generic [ref=f3e30]:
          - button "Close" [ref=f3e31]
          - button "Purchase" [ref=f3e32]
  - text:             
  - navigation [ref=f3e33]:
    - generic [ref=f3e34]:
      - link "PRODUCT STORE" [ref=f3e35] [cursor=pointer]:
        - /url: index.html
      - list [ref=f3e38]:
        - listitem [ref=f3e39]:
          - link "Home (current)" [ref=f3e40] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f3e41]: (current)
        - listitem [ref=f3e42]:
          - link "Contact" [ref=f3e43] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e44]:
          - link "About us" [ref=f3e45] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e46]:
          - link "Cart" [ref=f3e47] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem [ref=f3e48]:
          - link "Log out" [ref=f3e49] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e50]:
          - link "Welcome ezra1125" [ref=f3e51] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=f3e53]:
    - generic [ref=f3e54]:
      - heading "Products" [level=2] [ref=f3e55]
      - table [ref=f3e57]:
        - rowgroup [ref=f3e58]:
          - row [ref=f3e59]:
            - columnheader "Pic" [ref=f3e60]
            - columnheader "Title" [ref=f3e61]
            - columnheader "Price" [ref=f3e62]
            - columnheader "x" [ref=f3e63]
        - rowgroup [ref=f3e64]:
          - row [ref=f3e65]:
            - cell [ref=f3e66]
            - cell "Iphone 6 32gb" [ref=f3e68]
            - cell "790" [ref=f3e69]
            - cell [ref=f3e70]:
              - link "Delete" [ref=f3e71] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e72]:
            - cell [ref=f3e73]
            - cell "Iphone 6 32gb" [ref=f3e75]
            - cell "790" [ref=f3e76]
            - cell [ref=f3e77]:
              - link "Delete" [ref=f3e78] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e79]:
            - cell [ref=f3e80]
            - cell "Iphone 6 32gb" [ref=f3e82]
            - cell "790" [ref=f3e83]
            - cell [ref=f3e84]:
              - link "Delete" [ref=f3e85] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e86]:
            - cell [ref=f3e87]
            - cell "Iphone 6 32gb" [ref=f3e89]
            - cell "790" [ref=f3e90]
            - cell [ref=f3e91]:
              - link "Delete" [ref=f3e92] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e93]:
            - cell [ref=f3e94]
            - cell "Iphone 6 32gb" [ref=f3e96]
            - cell "790" [ref=f3e97]
            - cell [ref=f3e98]:
              - link "Delete" [ref=f3e99] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e100]:
            - cell [ref=f3e101]
            - cell "Iphone 6 32gb" [ref=f3e103]
            - cell "790" [ref=f3e104]
            - cell [ref=f3e105]:
              - link "Delete" [ref=f3e106] [cursor=pointer]:
                - /url: "#"
    - generic [ref=f3e107]:
      - heading "Total" [level=2] [ref=f3e108]
      - heading "4740" [level=3] [ref=f3e111]
      - button "Place Order" [ref=f3e112]
  - generic [ref=f3e114]:
    - generic [ref=f3e117]:
      - heading "About Us" [level=4] [ref=f3e118]
      - paragraph [ref=f3e119]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f3e122]:
      - heading "Get in Touch" [level=4] [ref=f3e123]
      - paragraph [ref=f3e124]: "Address: 2390 El Camino Real"
      - paragraph [ref=f3e125]: "Phone: +440 123456"
      - paragraph [ref=f3e126]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f3e130]
  - contentinfo [ref=f3e132]:
    - paragraph [ref=f3e133]: Copyright © Product Store
```