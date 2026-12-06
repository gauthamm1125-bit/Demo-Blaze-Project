import{test} from '@playwright/test'
import { Login } from '../pages/loginsignuppage'
import { Product } from '../pages/productpage'
import logindata from '../util/signupcredentials.json' with{type:'json'}

test('add product to cart',async({page})=>{
    const username = logindata.userid
    const password = logindata.passid
    const  login= new Login(page)
    const product= new Product(page)
    await login.navigationlogin()
    await login.loginopen()
    await login.logincredentials(username,password)
    await login.loginbutton()
    await product.productopen()
    await product.cartalert()
    await product.addtocart()
    await product.productaddedassertion()

    

})