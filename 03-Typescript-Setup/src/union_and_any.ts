let subs: string | number = '1M'  // union allows us to set multiple data types to a variable.

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending'  // union also helps in assigning custom data types

// apiRequestStatus will not accept any values except 'pending', 'success', 'error'
// apiRequestStatus = 'done' 

let airlineSeat: 'aisle' | 'window' | 'middle' = 'aisle'
airlineSeat = 'window'

const orders = ['12', '32', '23', '43'];
let currOrder: string | undefined;  // Try to avoid "any" as much as possible

for (const order of orders) {
    if(order === '32'){
        currOrder = order
        break
    }
}

console.log(currOrder);
