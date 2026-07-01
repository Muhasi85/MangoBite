package com.sasi.Mango.Entity;


import com.sasi.Mango.Entity.Enum.HelpCenterStatus;

import jakarta.persistence.*;

@Entity
@Table(name = "help_center_ticket")
public class HelpCenterTicket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String subject;

    private String message;

    @Enumerated(EnumType.STRING)
    private HelpCenterStatus status;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public HelpCenterTicket(){}

    public HelpCenterTicket(Long id, String subject, String message, HelpCenterStatus status, User user) {
        this.id = id;
        this.subject = subject;
        this.message = message;
        this.status = status;
        this.user = user;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public HelpCenterStatus getStatus() {
        return status;
    }

    public void setStatus(HelpCenterStatus status) {
        this.status = status;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}
