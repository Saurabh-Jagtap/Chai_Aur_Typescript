let tea: {
    name: string,
    isHot: boolean,
    price: number
}

tea = {
    name: "Ginger Tea",
    isHot: true,
    price: 10
}

type Tea = {
    name: string
    price: number
    ingredients: string[]  //The entire array will accept only string
}

const adrakChai: Tea = {
    name: "adrak",
    price: 15,
    ingredients: ["sugar", "milk"]
}

type Cup = { size: string }
let smallCup: Cup = { size: "500ml" }

let bigCup = { size: "200ml", material: "steel" }

smallCup = bigCup;  // Now smallCup has material prop as well becaue the minimum requirements are met

type Brew = { brewTime: number }
const coffee = { brewTime: 12, beans: "Arabica" }
const chaiBrew: Brew = coffee;

type User = {
    username: string,
    password: string
}

let u: User = {
    username: "Chaicode",
    password: "123"
}

type Item = { name: string, quantity: number }
type Address = { street: string, pin: number }

type Order = {
    id: string,
    items: Item[], // type separation
    address: { street: string, pin: number }  // We can define it here but code separation gives more clarity
}

type Chai = {
    name: string
    isHot: boolean
    price: number
}

// Partial makes the data type Chai optional
const updateChai = (updates: Partial<Chai>) => {
    console.log("Update chai : ", updates);
}

updateChai({ price: 15 })
updateChai({}) // Problem with partial: we could even pass empty object

type ChaiOrder = {
    name?: string,
    quantity?: number
}

const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order);
}

// ChaiOrder's values are all optional so ideally we could pass and empty obj
placeOrder({}) // Because of Required no matter what you declared, now the fields are required.
placeOrder({
    name: "Tea",
    quantity: 1,
})

type chai = {
    name: string,
    price: number,
    isHot: boolean,
    ingredients: string[]
}

type basicChaiInfo = Pick<chai, "name" | "price">

const chaiInfo: basicChaiInfo = {
    name: "Lemon Tea",
    price: 15,
}

type ChaiNew = {
    name: string,
    price: number,
    isHot: boolean,
    ingredients: string[]
}

type publicChai = Omit<ChaiNew, "ingredients">

// Except ingredients everything is required and even if you give ingredients prop (Error)
const chaiPublic : publicChai = {
    name: "Ginger Tea",
    price: 20,
    isHot: true
}