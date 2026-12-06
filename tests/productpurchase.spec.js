import{test} from '@playwright/test'
import logindata from '../util/signupcredentials.json' with{type:'json'}
import { Login } from '../pages/loginsignuppage'
import { Purchase } from '../pages/productpurchasepage'
import userdata from '../util/purchasedetails.json' with{type:'json'}

test('purchase product mobile',async({page})=>{
    const username= logindata.userid
    const password = logindata.passid
    const name= userdata.name
    const country= userdata.country
    const city = userdata.city
    const credit= userdata.creditcard
    const month= userdata.month
    const year= userdata.year
    const login= new Login(page)
    const purchase= new Purchase(page)
    await login.navigationlogin()
    await login.loginopen()
    await login.logincredentials(username,password)
    await login.loginbutton()
    await purchase.openpurchaseproduct()
    await purchase.alert()
    await purchase.addtocartpurchase()
    await purchase.cartopen()
    await purchase.placeorder()
    await purchase.purchasedetails(name,country,city,credit,month,year)
    await purchase.purchaseproduct()
    await purchase.confirmpurchase()
    await purchase.purchaseassertion()
    
})

test('purchase product monitor',async({page})=>{
    const username= logindata.userid
    const password = logindata.passid
    const name= userdata.name
    const country= userdata.country
    const city = userdata.city
    const credit= userdata.creditcard
    const month= userdata.month
    const year= userdata.year
    const login= new Login(page)
    const purchase= new Purchase(page)
    await login.navigationlogin()
    await login.loginopen()
    await login.logincredentials(username,password)
    await login.loginbutton()
    await purchase.monitors()
    await purchase.purchasemonitors()
     await purchase.alert()
    await purchase.addtocartpurchase()
    await purchase.cartopen()
    await purchase.placeorder()
    await purchase.purchasedetails(name,country,city,credit,month,year)
    await purchase.purchaseproduct()
    await purchase.confirmpurchase()
    await purchase.purchaseassertion()
})