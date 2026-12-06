# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testsignup.spec.js >> signup
- Location: tests\testsignup.spec.js:5:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "This user already exist"
Received: "This user already exist."
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | 
  3  | export class Signup{
  4  |     constructor(page){
  5  |         this.page=page
  6  |         this.signup=page.locator('#signin2')
  7  |         this.username= page.locator('#sign-username')
  8  |         this.password=page.locator('#sign-password')
  9  |         this.clicksignup= page.getByRole('button',{name:'Sign up'})
  10 |          this.clickclose= page.locator('#signInModal').getByText('Close')
  11 | 
  12 |     }
  13 |     async signupnavigation(){
  14 |       await this.page.goto('https://www.demoblaze.com/')
  15 |       }
  16 |       async signupopen(){
  17 |          await this.signup.click()
  18 | 
  19 |       }
  20 |       async signupcredentials(uservalue,passwordvalue){
  21 |         await this.username.fill(uservalue)
  22 |         await this.password.fill(passwordvalue)
  23 |      }
  24 |      async signupbtn(){
  25 |        await this.clicksignup.click()
  26 |      }
  27 |      async handlealert(){
  28 |         this.page.on('dialog',async (pop)=>{
> 29 |        expect(pop.message()).toBe('This user already exist')
     |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  30 |          await pop.accept()
  31 |         })
  32 |      }
  33 |    
  34 | 
  35 |      async signupassertion(){
  36 |       expect(this.page).toHaveURL('https://www.demoblaze.com/')
  37 |      }
  38 |      async signupclose(){
  39 |       await this.clickclose.click()
  40 |      }
  41 | 
  42 | }
```