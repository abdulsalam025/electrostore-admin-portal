package com.electrostore.backend.repository;

import com.electrostore.backend.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findBySalesOrderOrderId(Long orderId);
    boolean existsByProductProductId(Long productId);
    boolean existsBySalesOrderOrderIdAndProductProductId(Long orderId, Long productId);
}
