
class LoginClass {
    constructor(page) {
        this.page = page;

        this.username = page.locator('[placeholder="Username"]');
        this.password = page.locator('[placeholder="Password"]');
        this.loginbutton = page.locator('[type="submit"]');





this.username_value='Admin'
this.password_value = 'admin123'





        
    }
}

module.exports = { LoginClass };




