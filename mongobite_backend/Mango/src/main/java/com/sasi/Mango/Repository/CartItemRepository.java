package com.sasi.Mango.Repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.sasi.Mango.Entity.Cart;
import com.sasi.Mango.Entity.CartItem;
import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Entity.Enum.CartItemStatus;

import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    List<CartItem> findByCart(Cart cart);

}

