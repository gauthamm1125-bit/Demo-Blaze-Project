import { expect } from '@playwright/test'

export class Login{
    constructor(page){
        this.page=page
         this.login= page.locator('#login2')
        this.user= page.locator('#loginusername')
        this.password = page.locator('#loginpassword')
        this.clicklogin= page.getByRole('button',{name:'Log in'})
    }
    async navigationlogin(){
        await this.page.goto('https://www.demoblaze.com/')

    }
    async loginopen(){
        await this.login.click()
    }
    async logincredentials(username,password){
        await  this.user.fill(username)
         await this.password.fill(password)
    }
    
    async loginbutton(){
        await this.clicklogin.click()
    }
    async loginassertion(){
      await expect(this.page).toHaveURL('https://www.demoblaze.com/')
    }
    async invalidalerthandle(){
        this.page.on('dialog',async(erroralert)=>{
            expect(erroralert.message()).toBe('Wrong password.')
            await erroralert.accept()
        })
    }
}