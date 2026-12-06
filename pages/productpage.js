import { expect } from '@playwright/test'

export class Product{
    constructor(page){
        this.page=page
        this.productitem=page.locator('.hrefch').getByText('Samsung galaxy s6')
        this.addcart=page.getByText('Add to cart')

    }
    async productopen(){
        await this.productitem.click()
    }
    async addtocart(){
        await this.addcart.click()
    }
    async cartalert(){
        this.page.on('dialog',async(cartalert)=>{
            expect(cartalert.message()).toBe('Product added.')
            await cartalert.accept()
        })
    }
    async productaddedassertion(){
        await expect(this.page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=1#')
    }

}