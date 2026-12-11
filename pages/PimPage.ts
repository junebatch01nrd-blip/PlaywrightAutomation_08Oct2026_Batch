import {Page, Locator} from '@playwright/test'



export class PimPage{


readonly page;
constructor(page: Page){

  this.page = page;

    }

get pimLink(){

return this.page.getByRole('link', { name: 'PIM' })

}

get pimHeading(){

    return this.page.getByRole('heading', { name: 'PIM' })
}

get addButton(){


    return this.page.getByRole('button', { name: 'Add' })
}


get employeeFullNametext(){

    return this.page.getByText('Employee Full Name')
}


get firstNameField(){


    return this.page.getByRole('textbox', { name: 'First Name' })
}

get lastNameField(){

    return this.page.getByPlaceholder('Last Name')
}

get employeeIdField(){

    return this.page.locator('.oxd-input-group')
    .filter({ hasText: 'Employee Id' }).locator('.oxd-input.oxd-input--active')
}

get saveButton(){

    return this.page.getByRole('button', { name: 'Save' })
}

get personalHeading(){

return this.page.getByRole('heading', { name: 'Personal Details' })
}

get searchButton(){

    return this.page.getByRole('button', { name: 'Search' })
}

get employeedIdInputValue(){

    return this.employeeIdField.inputValue()
}

get successMessage(){


return this.page.getByText('Successfully Saved')
}


async addEmployee(firstname:string, lastname:string){

await this.pimLink.click();
await this.addButton.click();
await this.firstNameField.fill(firstname);
await this.lastNameField.fill(lastname);

const employeeIdValue = await this.employeedIdInputValue

await this.saveButton.click()


return employeeIdValue;

}


async searchEmployeeById(employeeId:string): Promise<Locator>{


    await this.pimLink.click();
    await this.employeeIdField.fill(employeeId)
    await this.searchButton.click()
    
    return this.page.locator('.oxd-table-card')
    .filter({ hasText: 'employeeId' })
}

};