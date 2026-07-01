package com.sasi.Mango.Controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.HelpCenterTicket;
import com.sasi.Mango.Entity.Enum.HelpCenterStatus;
import com.sasi.Mango.Service.HelpCenterService;

import java.util.List;

@RestController
@RequestMapping("/api/help")
public class HelpCenterController {

    @Autowired
    private HelpCenterService helpCenterService;

    @PostMapping("/create")
    public String createTicket(
            @RequestBody Long userId,
            @RequestBody String subject,
            @RequestBody  String message) {

        helpCenterService.createTicket(userId, subject, message);
        return "Ticket created successfully";
    }

    @GetMapping("/user/{userId}")
    public List<HelpCenterTicket> getUserTickets(@PathVariable Long userId) {
        return helpCenterService.getUserTickets(userId);
    }

    @GetMapping("/admin/status")
    public List<HelpCenterTicket> getTicketsByStatus(
            @RequestBody HelpCenterStatus status) {

        return helpCenterService.getTicketsByStatus(status);
    }

    @PutMapping("/admin/status/{ticketId}")
    public String updateTicketStatus(
            @PathVariable Long ticketId,
            @RequestBody HelpCenterStatus status) {

        helpCenterService.updateTicketStatus(ticketId, status);
        return "Ticket status updated successfully";
    }
}
