import {faker} from '@faker-js/faker'


export class Helper{


static generateData(){

const firstaNames = faker.person.firstName();
const lastNames = faker.person.lastName();
const empids = faker.number.int({min:1000, max:9999})


return {

    firstaName: firstaNames,
    lastName: lastNames,
    empid: empids
}

}

}