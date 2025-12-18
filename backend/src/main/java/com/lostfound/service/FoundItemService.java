package com.lostfound.service;

import com.lostfound.entity.FoundItem;
import com.lostfound.entity.User;
import com.lostfound.entity.Category;
import com.lostfound.repository.FoundItemRepository;
import com.lostfound.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class FoundItemService {

    @Autowired
    private FoundItemRepository foundItemRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MatchingService matchingService;

    public FoundItem createFoundItem(User user, Long categoryId, String title, String description,
                                     String locationFound, LocalDate dateFound, String color, 
                                     String brand, String imageUrl) {
        Optional<Category> category = categoryRepository.findById(categoryId);
        if (category.isEmpty()) {
            throw new RuntimeException("Category not found");
        }

        FoundItem foundItem = new FoundItem();
        foundItem.setUser(user);
        foundItem.setCategory(category.get());
        foundItem.setTitle(title);
        foundItem.setDescription(description);
        foundItem.setLocationFound(locationFound);
        foundItem.setDateFound(dateFound);
        foundItem.setColor(color);
        foundItem.setBrand(brand);
        foundItem.setImageUrl(imageUrl);

        FoundItem savedItem = foundItemRepository.save(foundItem);
        
        // Trigger matching process
        matchingService.findMatches(savedItem);
        
        return savedItem;
    }

    public List<FoundItem> getAllFoundItems() {
        return foundItemRepository.findAll();
    }

    public List<FoundItem> getFoundItemsByUser(User user) {
        return foundItemRepository.findByUser(user);
    }

    public List<FoundItem> getAvailableFoundItems() {
        return foundItemRepository.findByStatus(FoundItem.ItemStatus.AVAILABLE);
    }

    public List<FoundItem> searchFoundItems(String keyword) {
        return foundItemRepository.searchAvailableItems(keyword);
    }

    public Optional<FoundItem> findById(Long id) {
        return foundItemRepository.findById(id);
    }

    public FoundItem updateStatus(Long id, FoundItem.ItemStatus status) {
        Optional<FoundItem> item = foundItemRepository.findById(id);
        if (item.isPresent()) {
            item.get().setStatus(status);
            return foundItemRepository.save(item.get());
        }
        throw new RuntimeException("Found item not found");
    }
}