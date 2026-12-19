export const Key={
product:{
   getAll:"products",
   getById:(id:string)=>["products","detail",id],
   addProduct:['addProduct'],
   deleteProduct:["products","delete"],
   updateproduct:["products","update"]
}
}as const