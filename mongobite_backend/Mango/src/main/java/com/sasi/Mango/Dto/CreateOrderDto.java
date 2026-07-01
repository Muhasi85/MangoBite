package com.sasi.Mango.Dto;

import java.util.List;

public class CreateOrderDto {
    private Long paymentAmount;
    private List<CartItemDto> cartItems;

    public CreateOrderDto(){

    }

    public CreateOrderDto(Long paymentAmount, List<CartItemDto> cartItems) {
        this.paymentAmount = paymentAmount;
        this.cartItems = cartItems;
    }

    public Long getPaymentAmount() {
        return paymentAmount;
    }

    public void setPaymentAmount(Long paymentAmount) {
        this.paymentAmount = paymentAmount;
    }

    public List<CartItemDto> getCartItems() {
        return cartItems;
    }

    public void setCartItems(List<CartItemDto> cartItems) {
        this.cartItems = cartItems;
    }
}
