import{test} from '@playwright/test'
import { Login } from '../pages/loginsignuppage'
import { Log } from '../pages/logoutpage'
import logindata from '../util/signupcredentials.json' with{type:'json'}

test('logout',async({page})=>{
    const username = logindata.userid
    const password = logindata.passid
    const  login= new Login(page)
    const log= new Log(page)
    await login.navigationlogin()
    await login.loginopen()
    await login.logincredentials(username,password)
    await login.loginbutton()
    await log.clicklogout()
    await log.logoutassertion()
})