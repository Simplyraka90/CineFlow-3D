export type Food={id:string;name:string;desc:string;price:number;image:string;category:string;available:boolean};
export const initialMenu:Food[]=[
{id:'cheese',name:'Cheesy Overload',desc:'Golden fries, generous cheese sauce and herbs.',price:149,image:'cheese',category:'Cheesy',available:true},
{id:'peri',name:'Peri Peri Riot',desc:'A fiery dusting of spices over crispy fries.',price:99,image:'peri',category:'Spicy',available:true},
{id:'pull',name:'The Cheese Pull',desc:'A melty, indulgent cheese-inspired bowl.',price:169,image:'pull',category:'Cheesy',available:true},
{id:'bbq',name:'Smoky BBQ',desc:'Smoky sauce and creamy drizzle.',price:149,image:'bbq',category:'Loaded',available:true},
{id:'classic',name:'OG Crispy Fries',desc:'Simple, golden and satisfyingly crunchy.',price:79,image:'classic',category:'Classic',available:true},
{id:'loaded',name:'The Fully Loaded',desc:'A colourful mix of toppings and signature-style sauces.',price:189,image:'loaded',category:'Loaded',available:true}];
export const instagram='https://www.instagram.com/frenchfry.co/';
export const maps='https://www.google.com/maps/search/?api=1&query=Itwari+Railway+Station+Shanti+Nagar+Nagpur';
export const money=(n:number)=>'₹'+n.toLocaleString('en-IN');
export const links=[['Home','/'],['Menu','/menu'],['Our Story','/about'],['Locations','/locations'],['Franchise','/franchise'],['Contact','/contact']];
