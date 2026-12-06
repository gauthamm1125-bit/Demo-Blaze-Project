import {test} from '@playwright/test'
import logindata from '../util/signupcredentials.json' with{type:'json'}
import { Login } from '../pages/loginsignuppage'
test('login with credentials',async({page})=>{
    const username = logindata.userid
    const password = logindata.passid
    const  login= new Login(page)
    await login.navigationlogin()
    await login.loginopen()
    await login.logincredentials(username,password)
    await login.loginbutton()
    await login.loginassertion()
})

test('invalid user',async({page})=>{
    const invaliduser=logindata.invalidusername
    const validpassword= logindata.passid
    const invaliduserid= new Login(page)
    await invaliduserid.navigationlogin()
    await invaliduserid.loginopen()
    await invaliduserid.logincredentials(invaliduser,validpassword)
    await invaliduserid.invalidalerthandle()
    await invaliduserid.loginbutton()
    await invaliduserid.loginassertion()
})

test('invalidpassword',async({page})=>{
    const validuser=logindata.userid
    const invalidpassword= logindata.invalidpassword
    const invaliduserid= new Login(page)
    await invaliduserid.navigationlogin()
    await invaliduserid.loginopen()
    await invaliduserid.logincredentials(validuser,invalidpassword)
    await invaliduserid.invalidalerthandle()
    await invaliduserid.loginbutton()
    await invaliduserid.loginassertion()
})

test('invalid credentials',async({page})=>{
     const ivaliduser=logindata.invalidusername
    const ivalidpassword= logindata.invalidpassword
    const invaliduserid= new Login(page)
    await invaliduserid.navigationlogin()
    await invaliduserid.loginopen()
    await invaliduserid.logincredentials(ivaliduser,ivalidpassword)
    await invaliduserid.invalidalerthandle()
    await invaliduserid.loginbutton()
    await invaliduserid.loginassertion()
})