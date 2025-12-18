package com.lostfound.service;

import com.lostfound.entity.LostItem;
import com.lostfound.entity.User;
import com.lostfound.entity.Category;
import com.lostfound.repository.LostItemRepository;
import com.lostfound.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class LostItemService {

    @Autowired
    private LostItemRepository lostItemRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MatchingService matchingService;

    public LostItem createLostItem(User user, Long categoryId, String title, String description,
                                   String locationLost, LocalDate dateLost, String color, String brand) {
        Optional<Category> category = categoryRepository.findById(categoryId);
        if (category.isEmpty()) {
            throw new RuntimeException("Category not found");
        }

        LostItem lostItem = new LostItem();
        lostItem.setUser(user);
        lostItem.setCategory(category.get());
        lostItem.setTitle(title);
        lostItem.setDescription(description);
        lostItem.setLocationLost(locationLost);
        lostItem.setDateLost(dateLost);
        lostItem.setColor(color);
        lostItem.setBrand(brand);

        LostItem savedItem = lostItemRepository.save(lostItem);
        
        // Trigger matching process
        matchingService.findMatches(savedItem);
        
        return savedItem;
    }

    public List<LostItem> getAllLostItems() {
        return lostItemRepository.findAll();
    }

    public List<LostItem> getLostItemsByUser(User user) {
        return lostItemRepository.findByUser(user);
    }

    public List<LostItem> getActiveLostItems() {
        return lostItemRepository.findByStatus(LostItem.ItemStatus.ACTIVE);
    }

    public List<LostItem> searchLostItems(String keyword) {
        return lostItemRepository.searchActiveItems(keyword);
    }

    public Optional<LostItem> findById(Long id) {
        return lostItemRepository.findById(id);
    }

    public LostItem updateStatus(Long id, LostItem.ItemStatus status) {
        Optional<LostItem> item = lostItemRepository.findById(id);
        if (item.isPresent()) {
            item.get().setStatus(status);
            return lostItemRepository.save(item.get());
        }
        throw new RuntimeException("Lost item not found");
    }
}