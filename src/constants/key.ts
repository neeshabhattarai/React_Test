export const Key={
product:{
   getAll:"products",
   getById:(id:string)=>["products","detail",id],
   addProduct:['addProduct']
}
}as const