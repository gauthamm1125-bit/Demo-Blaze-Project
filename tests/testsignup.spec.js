import {test} from '@playwright/test'
import data from '../util/signupcredentials.json' with{type:'json'}
import { Signup } from '../pages/testsignuppage'

test('signup',async({page})=>{
    const uservalue= data.userid
    const passwordvalue= data.passid
    const signupp= new Signup(page)
    await signupp.signupnavigation()
    await signupp.signupopen()
    await signupp.signupcredentials(uservalue,passwordvalue)
    await signupp.handlealert()
    await signupp.signupbtn()
    await signupp.signupassertion()
   
    
})

test('signupclose',async({page})=>{
    const uservalue= data.userid
    const passwordvalue= data.passid
    const signupclose= new Signup(page)
    await signupclose.signupnavigation()
    await signupclose.signupopen()
    await signupclose.signupcredentials(uservalue,passwordvalue)
    await signupclose.signupclose()
    await signupclose.signupassertion()
})