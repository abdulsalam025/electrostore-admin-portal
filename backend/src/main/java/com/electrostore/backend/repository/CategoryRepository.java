package com.electrostore.backend.repository;

import com.electrostore.backend.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    boolean existsByCategoryNameIgnoreCase(String categoryName);
    List<Category> findByCategoryNameContainingIgnoreCase(String search);
}
