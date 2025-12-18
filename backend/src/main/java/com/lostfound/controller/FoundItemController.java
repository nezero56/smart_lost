package com.lostfound.controller;

import com.lostfound.entity.FoundItem;
import com.lostfound.entity.User;
import com.lostfound.security.UserPrincipal;
import com.lostfound.service.FoundItemService;
import com.lostfound.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/found-items")
@CrossOrigin(origins = "http://localhost:3000")
public class FoundItemController {

    @Autowired
    private FoundItemService foundItemService;

    @Autowired
    private UserService userService;

    @PostMapping
    public ResponseEntity<?> createFoundItem(@RequestBody FoundItemRequest request, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Optional<User> user = userService.findById(userPrincipal.getId());
        
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        try {
            FoundItem foundItem = foundItemService.createFoundItem(
                    user.get(),
                    request.getCategoryId(),
                    request.getTitle(),
                    request.getDescription(),
                    request.getLocationFound(),
                    request.getDateFound(),
                    request.getColor(),
                    request.getBrand(),
                    request.getImageUrl()
            );
            return ResponseEntity.ok(foundItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating found item: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<FoundItem>> getAllFoundItems() {
        return ResponseEntity.ok(foundItemService.getAvailableFoundItems());
    }

    @GetMapping("/my-items")
    public ResponseEntity<?> getMyFoundItems(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Optional<User> user = userService.findById(userPrincipal.getId());
        
        if (user.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        return ResponseEntity.ok(foundItemService.getFoundItemsByUser(user.get()));
    }

    @GetMapping("/search")
    public ResponseEntity<List<FoundItem>> searchFoundItems(@RequestParam String keyword) {
        return ResponseEntity.ok(foundItemService.searchFoundItems(keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFoundItem(@PathVariable Long id) {
        Optional<FoundItem> foundItem = foundItemService.findById(id);
        if (foundItem.isPresent()) {
            return ResponseEntity.ok(foundItem.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody StatusUpdateRequest request) {
        try {
            FoundItem updatedItem = foundItemService.updateStatus(id, request.getStatus());
            return ResponseEntity.ok(updatedItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating status: " + e.getMessage());
        }
    }

    // Inner classes for request DTOs
    public static class FoundItemRequest {
        private Long categoryId;
        private String title;
        private String description;
        private String locationFound;
        private LocalDate dateFound;
        private String color;
        private String brand;
        private String imageUrl;

        // Getters and Setters
        public Long getCategoryId() { return categoryId; }
        public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String getLocationFound() { return locationFound; }
        public void setLocationFound(String locationFound) { this.locationFound = locationFound; }
        public LocalDate getDateFound() { return dateFound; }
        public void setDateFound(LocalDate dateFound) { this.dateFound = dateFound; }
        public String getColor() { return color; }
        public void setColor(String color) { this.color = color; }
        public String getBrand() { return brand; }
        public void setBrand(String brand) { this.brand = brand; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    }

    public static class StatusUpdateRequest {
        private FoundItem.ItemStatus status;
        
        public FoundItem.ItemStatus getStatus() { return status; }
        public void setStatus(FoundItem.ItemStatus status) { this.status = status; }
    }
}