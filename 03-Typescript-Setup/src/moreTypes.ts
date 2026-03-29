let response: any = "24";

let numericLength: number = (response as string).length; //Forceful assertion in "response"

type book = {
    name: string
}

let bookString = '{"name": "who moved my cheese"}'
let bookObj = JSON.parse(bookString) as book;

console.log(bookObj);

const inputElement = document.getElementById('username') as HTMLInputElement;

let value: any;
value = [1, 2, 3]
value = 2;
value.toUpperCase()

let newValue: unknown;
newValue = [1, 2, 3]
newValue = 2;

if(typeof newValue === 'string'){
    newValue.toUpperCase()
}

try {
    
} catch (error) {
    if(error instanceof Error){
        console.log(error.message);
    }
    
}

const data: unknown = "ChaiCode"
const strData: string = data as string;

type Role = "admin" | "user" | "superAdmin"

function redirectBasedOnRole(role:Role): void {
    if(role === 'admin'){
        console.log("Redirecting to Admin Dashboard");
        return
    }
    if(role === 'user'){
        console.log("Redirecting to User Dashboard");
        return 
    }
    role;
}

//use case: Web servers (loops infinitely to serve the request)
function neverReturn(): never{
    while(true){}
}