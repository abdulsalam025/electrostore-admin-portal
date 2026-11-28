package com.electrostore.backend.service;

import com.electrostore.backend.dto.CustomerDto;
import com.electrostore.backend.entity.Customer;
import com.electrostore.backend.entity.OrderStatus;
import com.electrostore.backend.entity.SalesOrder;
import com.electrostore.backend.exception.BusinessConflictException;
import com.electrostore.backend.exception.ResourceNotFoundException;
import com.electrostore.backend.repository.CustomerRepository;
import com.electrostore.backend.repository.SalesOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final SalesOrderRepository salesOrderRepository;

    public Page<CustomerDto> search(String search, Pageable pageable) {
        String s = (search == null || search.isBlank()) ? null : search.trim();
        return customerRepository.searchCustomers(s, pageable).map(this::toDto);
    }

    public CustomerDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Transactional
    public CustomerDto create(CustomerDto dto) {
        if (customerRepository.existsByCustomerCodeIgnoreCase(dto.getCustomerCode().trim())) {
            throw new BusinessConflictException("Customer code already exists: " + dto.getCustomerCode());
        }
        if (customerRepository.existsByEmailIgnoreCase(dto.getEmail().trim())) {
            throw new BusinessConflictException("Email already exists: " + dto.getEmail());
        }
        Customer c = new Customer();
        mapFields(dto, c);
        return toDto(customerRepository.save(c));
    }

    @Transactional
    public CustomerDto update(Long id, CustomerDto dto) {
        Customer c = findEntity(id);
        String newCode = dto.getCustomerCode().trim();
        if (!c.getCustomerCode().equalsIgnoreCase(newCode) && customerRepository.existsByCustomerCodeIgnoreCase(newCode)) {
            throw new BusinessConflictException("Customer code already exists: " + newCode);
        }
        String newEmail = dto.getEmail().trim();
        if (!c.getEmail().equalsIgnoreCase(newEmail) && customerRepository.existsByEmailIgnoreCase(newEmail)) {
            throw new BusinessConflictException("Email already exists: " + newEmail);
        }
        mapFields(dto, c);
        return toDto(customerRepository.save(c));
    }

    @Transactional
    public void delete(Long id) {
        Customer c = findEntity(id);
        long orderCount = salesOrderRepository.countByCustomerCustomerId(id);
        if (orderCount > 0) {
            throw new BusinessConflictException("Cannot delete customer '" + c.getFullName() +
                    "' because they have " + orderCount + " orders.");
        }
        customerRepository.delete(c);
    }

    public Customer findEntity(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
    }

    private void mapFields(CustomerDto dto, Customer c) {
        c.setCustomerCode(dto.getCustomerCode().trim().toUpperCase());
        c.setFullName(dto.getFullName().trim());
        c.setEmail(dto.getEmail().trim().toLowerCase());
        c.setPhone(dto.getPhone().trim());
        c.setBillingAddress(dto.getBillingAddress().trim());
        c.setShippingAddress(dto.getShippingAddress().trim());
        c.setActive(dto.getActive() != null ? dto.getActive() : true);
    }

    private CustomerDto toDto(Customer c) {
        CustomerDto dto = new CustomerDto();
        dto.setCustomerId(c.getCustomerId());
        dto.setCustomerCode(c.getCustomerCode());
        dto.setFullName(c.getFullName());
        dto.setEmail(c.getEmail());
        dto.setPhone(c.getPhone());
        dto.setBillingAddress(c.getBillingAddress());
        dto.setShippingAddress(c.getShippingAddress());
        dto.setActive(c.getActive());
        List<SalesOrder> orders = salesOrderRepository.findByCustomerCustomerIdOrderByOrderDateDesc(c.getCustomerId());
        dto.setTotalOrders((long) orders.size());
        dto.setTotalSpending(orders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .map(SalesOrder::getGrandTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add));
        return dto;
    }
}
