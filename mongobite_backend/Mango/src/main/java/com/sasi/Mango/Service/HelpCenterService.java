package com.sasi.Mango.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.HelpCenterTicket;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.Enum.HelpCenterStatus;
import com.sasi.Mango.Repository.HelpCenterRepository;
import com.sasi.Mango.Repository.UserRepository;

import java.util.List;

@Service
public class HelpCenterService {

    @Autowired
    private HelpCenterRepository helpCenterRepository;

    @Autowired
    private UserRepository userRepository;

    // 1️⃣ CREATE TICKET (USER)
    public void createTicket(Long userId, String subject, String message) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        HelpCenterTicket ticket = new HelpCenterTicket();
        ticket.setUser(user);
        ticket.setSubject(subject);
        ticket.setMessage(message);
        ticket.setStatus(HelpCenterStatus.OPEN);  // ✅ NO ERROR

        helpCenterRepository.save(ticket);
    }

    // 2️⃣ VIEW USER TICKETS
    public List<HelpCenterTicket> getUserTickets(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return helpCenterRepository.findByUser(user);
    }

    // 3️⃣ VIEW TICKETS BY STATUS (ADMIN)
    public List<HelpCenterTicket> getTicketsByStatus(HelpCenterStatus status) {
        return helpCenterRepository.findByStatus(status);
    }

    // 4️⃣ UPDATE TICKET STATUS (ADMIN)
    public void updateTicketStatus(Long ticketId, HelpCenterStatus status) {

        HelpCenterTicket ticket = helpCenterRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        ticket.setStatus(status);   // ✅ NO ERROR
        helpCenterRepository.save(ticket);
    }
}
