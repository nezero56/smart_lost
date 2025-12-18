package com.lostfound.controller;

import com.lostfound.entity.LostItem;
import com.lostfound.entity.User;
import com.lostfound.security.UserPrincipal;
import com.lostfound.service.LostItemService;
import com.lostfound.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/lost-items")
@CrossOrigin(origins = "http://localhost:3000")
public class LostItemController {

    @Autowired
    private LostItemService lostItemService;

    @Autowired
    private UserService userService;

    @PostMapping
    public ResponseEntity<?> createLostItem(@RequestBody LostItemRequest request, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Optional<User> user = userService.findById(userPrincipal.getId());
        
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        try {
            LostItem lostItem = lostItemService.createLostItem(
                    user.get(),
                    request.getCategoryId(),
                    request.getTitle(),
                    request.getDescription(),
                    request.getLocationLost(),
                    request.getDateLost(),
                    request.getColor(),
                    request.getBrand()
            );
            return ResponseEntity.ok(lostItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating lost item: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<LostItem>> getAllLostItems() {
        return ResponseEntity.ok(lostItemService.getActiveLostItems());
    }

    @GetMapping("/my-items")
    public ResponseEntity<?> getMyLostItems(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Optional<User> user = userService.findById(userPrincipal.getId());
        
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        return ResponseEntity.ok(lostItemService.getLostItemsByUser(user.get()));
    }

    @GetMapping("/search")
    public ResponseEntity<List<LostItem>> searchLostItems(@RequestParam String keyword) {
        return ResponseEntity.ok(lostItemService.searchLostItems(keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getLostItem(@PathVariable Long id) {
        Optional<LostItem> lostItem = lostItemService.findById(id);
        if (lostItem.isPresent()) {
            return ResponseEntity.ok(lostItem.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody StatusUpdateRequest request) {
        try {
            LostItem updatedItem = lostItemService.updateStatus(id, request.getStatus());
            return ResponseEntity.ok(updatedItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating status: " + e.getMessage());
        }
    }

    // Inner classes for request DTOs
    public static class LostItemRequest {
        private Long categoryId;
        private String title;
        private String description;
        private String locationLost;
        private LocalDate dateLost;
        private String color;
        private String brand;

        // Getters and Setters
        public Long getCategoryId() { return categoryId; }
        public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String getLocationLost() { return locationLost; }
        public void setLocationLost(String locationLost) { this.locationLost = locationLost; }
        public LocalDate getDateLost() { return dateLost; }
        public void setDateLost(LocalDate dateLost) { this.dateLost = dateLost; }
        public String getColor() { return color; }
        public void setColor(String color) { this.color = color; }
        public String getBrand() { return brand; }
        public void setBrand(String brand) { this.brand = brand; }
    }

    public static class StatusUpdateRequest {
        private LostItem.ItemStatus status;
        
        public LostItem.ItemStatus getStatus() { return status; }
        public void setStatus(LostItem.ItemStatus status) { this.status = status; }
    }
}