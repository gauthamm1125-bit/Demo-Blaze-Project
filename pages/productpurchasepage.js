import{expect} from '@playwright/test'

export class Purchase{
    constructor(page){
        this.page=page
        this.purchasemobile= page.getByText('Iphone 6 32gb')
        this.purchasecart= page.locator('.btn.btn-success.btn-lg').getByText('Add to cart')
        this.cartpage= page.locator('#cartur')
        this.placeorders=page.locator('//button[text()="Place Order"]')
        this.customername= page.locator('#name')
        this.customercountry=page.locator('#country')
        this.customercity=page.locator('#city')
        this.customercredit=page.locator('#card')
        this.month=page.locator('#month')
        this.year=page.locator('#year')
        this.purchase=page.getByText('Purchase')
        this.confirmpurchaseok=page.getByText('OK')
        this.monitor=page.locator('.col-lg-3').getByText('Monitors')
        this.purchasemonitor=page.locator('.hrefch').getByText('Apple monitor 24')

    }
    async openpurchaseproduct(){
       await this.purchasemobile.click()
    }
    async alert(){
         this.page.on('dialog',async(alert)=>{
            expect(alert.message()).toBe('Product added.')
            await alert.accept()
        })
    }
    async addtocartpurchase(){
        await this.purchasecart.click()
    }
    
    async cartopen(){
        await this.cartpage.click()
    }
    async placeorder(){
        await this.placeorders.click()
    }
    async purchasedetails(name,country,city,credit,month,year){
        await this.customername.fill(name)
        await this.customercountry.fill(country)
        await this.customercity.fill(city)
        await this.customercredit.fill(credit)
        await this.month.fill(month)
        await this.year.fill(year)
    }
    async purchaseproduct(){
        await this.purchase.click()

    }
    async confirmpurchase(){
        await this.confirmpurchaseok.click()
    }
    async purchaseassertion(){

     expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
    
    }
    async monitors(){
        await this.monitor.click()
    }
    async purchasemonitors(){
        await this.purchasemonitor.click()
    }
    


}