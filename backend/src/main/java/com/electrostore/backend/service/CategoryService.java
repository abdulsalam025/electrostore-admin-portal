package com.electrostore.backend.service;

import com.electrostore.backend.dto.CategoryDto;
import com.electrostore.backend.entity.Category;
import com.electrostore.backend.exception.BusinessConflictException;
import com.electrostore.backend.exception.ResourceNotFoundException;
import com.electrostore.backend.repository.CategoryRepository;
import com.electrostore.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public List<CategoryDto> getAll(String search) {
        List<Category> list = (search == null || search.isBlank())
                ? categoryRepository.findAll()
                : categoryRepository.findByCategoryNameContainingIgnoreCase(search.trim());
        return list.stream().map(this::toDto).toList();
    }

    public CategoryDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Transactional
    public CategoryDto create(CategoryDto dto) {
        if (categoryRepository.existsByCategoryNameIgnoreCase(dto.getCategoryName().trim())) {
            throw new BusinessConflictException("Category name already exists: " + dto.getCategoryName());
        }
        Category c = new Category();
        c.setCategoryName(dto.getCategoryName().trim());
        c.setDescription(dto.getDescription());
        c.setActive(dto.getActive() != null ? dto.getActive() : true);
        return toDto(categoryRepository.save(c));
    }

    @Transactional
    public CategoryDto update(Long id, CategoryDto dto) {
        Category c = findEntity(id);
        String newName = dto.getCategoryName().trim();
        if (!c.getCategoryName().equalsIgnoreCase(newName) &&
                categoryRepository.existsByCategoryNameIgnoreCase(newName)) {
            throw new BusinessConflictException("Category name already exists: " + newName);
        }
        c.setCategoryName(newName);
        c.setDescription(dto.getDescription());
        if (dto.getActive() != null) c.setActive(dto.getActive());
        return toDto(categoryRepository.save(c));
    }

    @Transactional
    public void delete(Long id) {
        Category c = findEntity(id);
        long productCount = productRepository.countByCategoryCategoryId(id);
        if (productCount > 0) {
            throw new BusinessConflictException("Cannot delete category '" + c.getCategoryName() +
                    "' because it has " + productCount + " products. Deactivate it instead.");
        }
        categoryRepository.delete(c);
    }

    public Category findEntity(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
    }

    private CategoryDto toDto(Category c) {
        CategoryDto dto = new CategoryDto();
        dto.setCategoryId(c.getCategoryId());
        dto.setCategoryName(c.getCategoryName());
        dto.setDescription(c.getDescription());
        dto.setActive(c.getActive());
        dto.setProductCount(productRepository.countByCategoryCategoryId(c.getCategoryId()));
        return dto;
    }
}
