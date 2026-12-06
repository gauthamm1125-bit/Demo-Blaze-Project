# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginsignup.spec.js >> login with credentials
- Location: tests\loginsignup.spec.js:4:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.demoblaze.com/"
Error: Test ended.

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    - waiting for "https://www.demoblaze.com/" navigation to finish...
  - Test ended.

```

# Test source

```ts
  1  | import { expect } from '@playwright/test'
  2  | 
  3  | export class Login{
  4  |     constructor(page){
  5  |         this.page=page
  6  |          this.login= page.locator('#login2')
  7  |         this.user= page.locator('#loginusername')
  8  |         this.password = page.locator('#loginpassword')
  9  |         this.clicklogin= page.getByRole('button',{name:'Log in'})
  10 |     }
  11 |     async navigationlogin(){
  12 |         await this.page.goto('https://www.demoblaze.com/')
  13 | 
  14 |     }
  15 |     async loginopen(){
  16 |         await this.login.click()
  17 |     }
  18 |     async logincredentials(username,password){
  19 |         await  this.user.fill(username)
  20 |          await this.password.fill(password)
  21 |     }
  22 |     async loginalerthandle(){
  23 |         this.page.on('dialog',async(pop)=>{
  24 |             expect(pop.message()).toBe('Wrong password.')
  25 |         })
  26 |     }
  27 |     async loginbutton(){
  28 |         await this.clicklogin.click()
  29 |     }
  30 |     async loginassertion(){
> 31 |         expect(this.page).toHaveURL('https://www.demoblaze.com/')
     |                           ^ Error: expect(page).toHaveURL(expected) failed
  32 |     }
  33 | }
```