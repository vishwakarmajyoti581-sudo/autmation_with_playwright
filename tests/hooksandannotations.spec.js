import{test,e3xpect}from'@playwright/test'

test.describe(async()=>{
    console.log('test suit')

test.beforeAll(async()=>{
    console.log('beforeall')
})

test.beforeEach(async()=>{
    console.log('beforeeach')
})

test.only('hooksandannotations handeling',async({page})=>{
        console.log(test)
    })

test.afterAll(async()=>{
console.log('afterall')
})

test.afterEach(async()=>{
    console.log('aftereach')
})



})