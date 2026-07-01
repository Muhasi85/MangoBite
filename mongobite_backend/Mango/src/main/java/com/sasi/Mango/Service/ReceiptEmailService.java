package com.sasi.Mango.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.thymeleaf.spring6.SpringTemplateEngine;
import org.thymeleaf.context.Context;


@Service
public class ReceiptEmailService {

    @Autowired
    private SpringTemplateEngine templateEngine;

    public String generateInvoiceHtml(
            String name,
            String invoiceId,
            String orderId,
            String orderDate,
            String email,
            String productName,
            double amount
    ) {
        Context context = new Context();
        context.setVariable("name", name);
        context.setVariable("invoiceId", invoiceId);
        context.setVariable("orderId", orderId);
        context.setVariable("orderDate", orderDate);
        context.setVariable("email", email);
        context.setVariable("productName", productName);
        context.setVariable("amount", amount);

        return templateEngine.process("Receipt-email", context);
    }
}
