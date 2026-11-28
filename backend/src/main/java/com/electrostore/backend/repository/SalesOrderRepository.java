package com.electrostore.backend.repository;

import com.electrostore.backend.entity.OrderStatus;
import com.electrostore.backend.entity.SalesOrder;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;

public interface SalesOrderRepository extends JpaRepository<SalesOrder, Long> {
    long countByCustomerCustomerId(Long customerId);
    List<SalesOrder> findByCustomerCustomerIdOrderByOrderDateDesc(Long customerId);
    long countByOrderStatus(OrderStatus status);

    @Query("""
        SELECT o FROM SalesOrder o JOIN o.customer c
        WHERE (:status IS NULL OR o.orderStatus = :status)
          AND (:fromDate IS NULL OR o.orderDate >= :fromDate)
          AND (:toDate IS NULL OR o.orderDate <= :toDate)
          AND (:search IS NULL OR LOWER(o.orderNumber) LIKE LOWER(CONCAT('%', :search, '%'))
               OR LOWER(c.fullName) LIKE LOWER(CONCAT('%', :search, '%')))
    """)
    Page<SalesOrder> searchOrders(@Param("status") OrderStatus status,
                                  @Param("fromDate") LocalDateTime fromDate,
                                  @Param("toDate") LocalDateTime toDate,
                                  @Param("search") String search,
                                  Pageable pageable);
}
