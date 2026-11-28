package com.electrostore.backend.repository;

import com.electrostore.backend.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;

public interface ProductRepository extends JpaRepository<Product, Long> {
    boolean existsBySkuIgnoreCase(String sku);
    long countByCategoryCategoryId(Long categoryId);

    @Query("""
        SELECT p FROM Product p JOIN p.category c
        WHERE (:search IS NULL OR LOWER(p.productName) LIKE LOWER(CONCAT('%', :search, '%'))
               OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :search, '%')))
          AND (:categoryId IS NULL OR c.categoryId = :categoryId)
          AND (:minPrice IS NULL OR p.unitPrice >= :minPrice)
          AND (:maxPrice IS NULL OR p.unitPrice <= :maxPrice)
          AND (:stockStatus IS NULL OR
               (:stockStatus = 'IN_STOCK' AND p.stockQuantity > 10) OR
               (:stockStatus = 'LOW_STOCK' AND p.stockQuantity BETWEEN 1 AND 10) OR
               (:stockStatus = 'OUT_OF_STOCK' AND p.stockQuantity = 0))
    """)
    Page<Product> searchProducts(@Param("search") String search,
                                 @Param("categoryId") Long categoryId,
                                 @Param("stockStatus") String stockStatus,
                                 @Param("minPrice") BigDecimal minPrice,
                                 @Param("maxPrice") BigDecimal maxPrice,
                                 Pageable pageable);
}
