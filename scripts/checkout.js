import {renderOrderSummary} from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "../scripts/checkout/paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

//import '../data/cart-class.js';
//import '../data/backend-practice.js';

async function loadPage(){

  try {
    
    //throw 'error1';
    
    await loadProductsFetch();

    const value = await new Promise((resolve, reject) => {
    loadCart(() =>  {
      //reject('error2');
      resolve();
    });
   });

  } catch(error) {
    console.log('Unexpected error. Please try again later.');

  }

renderOrderSummary();
renderPaymentSummary();

}
loadPage();
/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
  loadCart(() =>  {
    resolve();
  });
})

]).then((values) => {
  console.log(values);
  renderOrderSummary();
  renderPaymentSummary();
});
*/

/*
loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
  });
});*/
