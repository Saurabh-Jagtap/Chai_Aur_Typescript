type OrderType = {
    type: string,
    sugar: number
}
// defined the type of order above and parsed it below
function makeChai(order: OrderType) {
    console.log(order);
}
//can define the type inline as well
function serveChai(order: { type: string, sugar: number }) {
    console.log(order);
}

type TeaRecipe = {
    water: number;
    milk: number
}

class MasalaChai implements TeaRecipe {
    water = 100;
    milk = 50;
}

interface CupSize { size: "small" | "large" }

class Chai implements CupSize {
    size: "small" | "large" = "large";
}

// type Response = {ok: true} | {ok: false}
interface Response { "ok": boolean }

class myRes implements Response {
    ok: boolean = true;
}

type TeaType = "masala" | "ginger" | "lemon" //literal types

function orderChai(tea: TeaType) {
    console.log(tea)
}

type BaseChai = { tealeaves: number }
type Extra = { masala: number }

type masalaChai = BaseChai & Extra;  //intersection

const cup: masalaChai = {
    tealeaves: 10,
    masala: 20
}

type User = {
    username: string,
    bio?: string,
}

const u1: User = { username: "Saurabh" }
const u2: User = { username: "Saurabh", bio: "xyz" }

type Config = {
    readonly appName: string
    version: number
}

const cfg: Config = {
    appName: "Masterji",
    version: 1.0
}
// appName value is once set then it can't be changed.
// cfg.appName = "Chaicode"



