import {isPaidCourse} from './data.mjs';
// Editable demo prices. Store whole cents and copy prices into simulated orders.
export const priceCurrencies = ['CAD','USD','EUR','GBP','AUD'];
const maxAmount = 99999999;

export function parsePrice(value,currency='CAD'){
 const amount=String(value??'').trim();
 if(!priceCurrencies.includes(currency))throw new Error('Choose a supported currency.');
 if(!amount)return null;
 if(!/^\d+(?:\.\d{1,2})?$/.test(amount))throw new Error('Enter a price with up to two decimal places.');
 const [whole,fraction='']=amount.split('.');
 const amountMinor=Number(whole)*100+Number(fraction.padEnd(2,'0'));
 if(!Number.isSafeInteger(amountMinor)||amountMinor<1||amountMinor>maxAmount)throw new Error('Enter a price from 0.01 to 999,999.99, or leave it blank.');
 return {amountMinor,currency};
}
export function validPrice(price){return Boolean(price&&Number.isSafeInteger(price.amountMinor)&&price.amountMinor>=1&&price.amountMinor<=maxAmount&&priceCurrencies.includes(price.currency));}
export function coursePrice(course){return isPaidCourse(course)&&validPrice(course.price)?course.price:null;}
export function membershipPrice(state,period){const price=state.membershipPricing?.[period];return ['monthly','annual'].includes(period)&&validPrice(price)?price:null;}
export function formatPrice(price,fallback='Price to be confirmed'){return validPrice(price)?new Intl.NumberFormat('en-CA',{style:'currency',currency:price.currency,currencyDisplay:'code'}).format(price.amountMinor/100):fallback;}
export function formatCoursePrice(course){return ['public','free'].includes(course?.access)?'Free':formatPrice(coursePrice(course));}
export function priceInput(price){return validPrice(price)?(price.amountMinor/100).toFixed(2):'';}
