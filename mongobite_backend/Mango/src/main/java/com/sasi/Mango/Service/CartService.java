package com.sasi.Mango.Service;


import com.sasi.Mango.Config.JwtProvider;
import com.sasi.Mango.Dto.CartItemDto;
import com.sasi.Mango.Entity.Enum.CartItemStatus;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Cart;
import com.sasi.Mango.Entity.CartItem;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Repository.CartItemRepository;
import com.sasi.Mango.Repository.CartRepository;
import com.sasi.Mango.Repository.ProductRepository;
import com.sasi.Mango.Repository.UserRepository;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtProvider jwtProvider;

    public Cart getOrCreateCart(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

//        return cartRepository.findByUser(user)
//                .orElseGet(() -> {
//                    Cart cart = new Cart();
//                    cart.setUser(user);
//                    return cartRepository.save(cart);
//                });

        return null;

    }

    public ResponseEntity<?> addToCart(List<CartItemDto> cartItems, Long quantity, HttpServletRequest http) {

        try{

            String token = null;
            if (token == null) {
                if (http.getCookies() != null) {
                    for (Cookie cookie : http.getCookies()) {
                        if (cookie.getName().equals("access_token")) {
                            token = cookie.getValue();
                            System.out.println(token);
                        }
                    }
                }
            }
            if (token == null) {
                throw new RuntimeException("You are not Authenticated ...");
            }

            Claims payload = jwtProvider.getPayLoad(token);
            String email = payload.getSubject();
            System.out.println(email);

            User loginUser = userRepository.findByEmail(email).orElseThrow(
                    () ->  new RuntimeException(" Login User is not Found ....")
            );

            Cart cart = cartRepository.findByUser(loginUser).orElse(null);

            if(cart == null) {
                cart = new Cart();
                cart.setUser(loginUser);
                cartRepository.save(cart);
            }

            for( CartItemDto cartItem : cartItems ){

                CartItem newItem  = new CartItem();
                newItem.setProductName( cartItem.getProductName());
                newItem.setQuantity( cartItem.getQuantity());
                newItem.setPrice( cartItem.getPrice());
                newItem.setStatus(CartItemStatus.ACTIVE);
                newItem.setCart(cart);
                cartItemRepository.save(newItem);

                cart.getCartItems().add(newItem);
            }



            Cart savedCart = cartRepository.save(cart);

            return ResponseEntity.ok(null);
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    public List<CartItem> viewCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return cartItemRepository.findByCart(cart);
    }

    public void removeItem(Long itemId) {
        cartItemRepository.deleteById(itemId);

    }
}
