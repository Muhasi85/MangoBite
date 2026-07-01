package com.sasi.Mango.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.HelpCenterTicket;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.Enum.HelpCenterStatus;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

@Repository
public interface HelpCenterRepository extends JpaRepository<HelpCenterTicket, Long> {

    // User's tickets
    List<HelpCenterTicket> findByUser(User user);

    // Tickets by status
    List<HelpCenterTicket> findByStatus(HelpCenterStatus status);

    // Tickets by status with pagination
    Page<HelpCenterTicket> findByStatus(
            HelpCenterStatus status,
            Pageable pageable
    );
}