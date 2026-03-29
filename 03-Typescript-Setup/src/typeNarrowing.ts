function getChai(kind: string | number){
    if(typeof kind === 'string'){
        return `Making ${kind} chai...`
    }
    return `Chai Order: ${kind}`
}

function serveChai(msg?: string){
    if(msg) return `Serving ${msg} chai`
    return `Serving default ${msg} chai`
}

function orderChai(size: 'small' | 'medium' | 'large' | number){
    if(size === 'small'){
        return `${size} cutting chai`
    }
    if(size === 'medium' || size === 'large'){
        return `Make extra chai`
    }
    return `Order chai: ${size}`
}

class kulhadChai {
    serve(){
        return `Serving Kulhad Chai`
    }
}
class cutting {
    serve(){
        return `Serving cutting Chai`
    }
}

function serve(chai: kulhadChai | cutting){
    if(chai instanceof kulhadChai){
        return chai.serve;
    }
}

type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder (obj: any): obj is ChaiOrder{
    return (
        typeof obj === 'object' &&
        obj !== null &&
        typeof obj.type === 'string' &&
        typeof obj.sugar === 'number' 
    )
}

function serveOrder (item: ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar}`
    }
    return `Serving custom chai: ${item}`
}

serveOrder('Masala')
// can't add freshly created obj instead assign value to a obj and pass it in serveOrder (TS would check minimum requirements and allow it).
serveOrder({type:'Masala', sugar:10}) 

type MasalaChai = {type: "Masala"; spiceLevel: number}; 
type GingerChai = {type: "Ginger"; amount: number}; 
type ElaichiChai = {type: "Elaichi"; aroma: number}; 

type chai = MasalaChai | GingerChai | ElaichiChai;

function makeChai(order:chai){
    switch (order.type) {  // If type is anything other than the defined type.
        case "Masala":
            return `Masala chai`
        case "Elaichi":
            return `Elaichi chai`
        case "Ginger":
            return `Ginger chai`
    }
}

function brew(order:MasalaChai | GingerChai) {
    if("spiceLevel" in order){  
        return `Masala Chai`
    }
    return `Ginger Chai`
}