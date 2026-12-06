import { expect } from '@playwright/test';

export class Signup{
    constructor(page){
        this.page=page
        this.signup=page.locator('#signin2')
        this.username= page.locator('#sign-username')
        this.password=page.locator('#sign-password')
        this.clicksignup= page.getByRole('button',{name:'Sign up'})
         this.clickclose= page.locator('#signInModal').getByText('Close')

    }
    async signupnavigation(){
      await this.page.goto('https://www.demoblaze.com/')
      }
      async signupopen(){
         await this.signup.click()

      }
      async signupcredentials(uservalue,passwordvalue){
        await this.username.fill(uservalue)
        await this.password.fill(passwordvalue)
     }
     async signupbtn(){
       await this.clicksignup.click()
     }
     async handlealert(){
        this.page.on('dialog',async (pop)=>{
       expect(pop.message()).toBe('This user already exist.')
         await pop.accept()
        })
     }
   

     async signupassertion(){
      expect(this.page).toHaveURL('https://www.demoblaze.com/')
     }
     async signupclose(){
      await this.clickclose.click()
     }

}