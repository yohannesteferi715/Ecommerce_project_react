import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';
import { OrderSummary } from './OrderSummary';
import { useState, useEffect } from 'react';
import './checkout-header.css'
import './CheckoutPage.css'
import { formatMoney } from '../../utils/money';
import { CheckHeader } from './CheckoutHeader';
export function CheckoutPage({ cart,loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([])
    const [paymentSummary, setPaymentSummary] = useState(null)
    useEffect(() => {
        axios.get('/api/delivery-options?expand=estimatedDeliveryTime').then(
            (response) => {
                setDeliveryOptions(response.data)
            }
        );
        axios.get('/api/payment-summary').then(
            (response) => {
                setPaymentSummary(response.data)
            }


        )
    }, [cart])

    return (
        <>

            <link rel="icon" type="image/svg+xml" href="/images/cart-favicon.png" />
            <title>Checkout</title>

            <CheckHeader />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                  
                        <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}  />
                   <PaymentSummary  paymentSummary={paymentSummary} loadCart={loadCart}/>
                </div>
            </div>


        </>


    );

}