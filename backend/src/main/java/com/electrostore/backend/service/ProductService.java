package com.electrostore.backend.service;

import com.electrostore.backend.dto.ProductDto;
import com.electrostore.backend.entity.Category;
import com.electrostore.backend.entity.Product;
import com.electrostore.backend.exception.BusinessConflictException;
import com.electrostore.backend.exception.ResourceNotFoundException;
import com.electrostore.backend.repository.OrderItemRepository;
import com.electrostore.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryService categoryService;
    private final OrderItemRepository orderItemRepository;

    public Page<ProductDto> search(String search, Long categoryId, String stockStatus,
                                   BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {
        String s = (search == null || search.isBlank()) ? null : search.trim();
        String st = (stockStatus == null || stockStatus.isBlank()) ? null : stockStatus.trim();
        return productRepository.searchProducts(s, categoryId, st, minPrice, maxPrice, pageable)
                .map(this::toDto);
    }

    public ProductDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Transactional
    public ProductDto create(ProductDto dto) {
        if (productRepository.existsBySkuIgnoreCase(dto.getSku().trim())) {
            throw new BusinessConflictException("SKU already exists: " + dto.getSku());
        }
        Category category = categoryService.findEntity(dto.getCategoryId());
        Product p = new Product();
        mapFields(dto, p, category);
        return toDto(productRepository.save(p));
    }

    @Transactional
    public ProductDto update(Long id, ProductDto dto) {
        Product p = findEntity(id);
        String newSku = dto.getSku().trim();
        if (!p.getSku().equalsIgnoreCase(newSku) && productRepository.existsBySkuIgnoreCase(newSku)) {
            throw new BusinessConflictException("SKU already exists: " + newSku);
        }
        Category category = categoryService.findEntity(dto.getCategoryId());
        mapFields(dto, p, category);
        return toDto(productRepository.save(p));
    }

    @Transactional
    public void delete(Long id) {
        Product p = findEntity(id);
        if (orderItemRepository.existsByProductProductId(id)) {
            throw new BusinessConflictException("Cannot delete product '" + p.getSku() +
                    "' because it is used in historical orders. Deactivate it instead.");
        }
        productRepository.delete(p);
    }

    public Product findEntity(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    private void mapFields(ProductDto dto, Product p, Category category) {
        p.setSku(dto.getSku().trim().toUpperCase());
        p.setProductName(dto.getProductName().trim());
        p.setBrand(dto.getBrand());
        p.setCategory(category);
        p.setUnitPrice(dto.getUnitPrice());
        p.setStockQuantity(dto.getStockQuantity());
        p.setReorderLevel(dto.getReorderLevel() != null ? dto.getReorderLevel() : 10);
        p.setDescription(dto.getDescription());
        p.setImageUrl(dto.getImageUrl());
        p.setActive(dto.getActive() != null ? dto.getActive() : true);
    }

    private ProductDto toDto(Product p) {
        ProductDto dto = new ProductDto();
        dto.setProductId(p.getProductId());
        dto.setSku(p.getSku());
        dto.setProductName(p.getProductName());
        dto.setBrand(p.getBrand());
        dto.setCategoryId(p.getCategory().getCategoryId());
        dto.setCategoryName(p.getCategory().getCategoryName());
        dto.setUnitPrice(p.getUnitPrice());
        dto.setStockQuantity(p.getStockQuantity());
        dto.setReorderLevel(p.getReorderLevel());
        dto.setDescription(p.getDescription());
        dto.setImageUrl(p.getImageUrl());
        dto.setActive(p.getActive());
        return dto;
    }
}