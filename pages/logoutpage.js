import { expect } from '@playwright/test'

export class Log{
    constructor(page){
        this.page=page
        this.logout=page.locator('#logout2')
    }
    async clicklogout(){
        await this.logout.click()
    }
    async logoutassertion(){
        expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
    }
}