package com.lostfound.service;

import com.lostfound.entity.*;
import com.lostfound.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class MatchingServiceTest {

    @Mock
    private MatchRepository matchRepository;

    @Mock
    private LostItemRepository lostItemRepository;

    @Mock
    private FoundItemRepository foundItemRepository;

    @InjectMocks
    private MatchingService matchingService;

    private LostItem lostItem;
    private FoundItem foundItem;
    private Category category;
    private User user;

    @BeforeEach
    void setUp() {
        user = new User("testuser", "test@example.com", "password", "Test User");
        user.setId(1L);

        category = new Category("Electronics", "Electronic devices");
        category.setId(1L);

        lostItem = new LostItem();
        lostItem.setId(1L);
        lostItem.setUser(user);
        lostItem.setCategory(category);
        lostItem.setTitle("iPhone 13");
        lostItem.setDescription("Black iPhone with cracked screen");
        lostItem.setColor("Black");
        lostItem.setBrand("Apple");

        foundItem = new FoundItem();
        foundItem.setId(1L);
        foundItem.setUser(user);
        foundItem.setCategory(category);
        foundItem.setTitle("Black Phone");
        foundItem.setDescription("Found black smartphone near park");
        foundItem.setColor("Black");
        foundItem.setBrand("Apple");
    }

    @Test
    void testFindMatchesForLostItem() {
        // Given
        List<FoundItem> availableFoundItems = Arrays.asList(foundItem);
        when(foundItemRepository.findAvailableByCategoryId(category.getId()))
                .thenReturn(availableFoundItems);

        // When
        matchingService.findMatches(lostItem);

        // Then
        verify(matchRepository, times(1)).save(any(Match.class));
    }

    @Test
    void testFindMatchesForFoundItem() {
        // Given
        List<LostItem> activeLostItems = Arrays.asList(lostItem);
        when(lostItemRepository.findActiveByCategoryId(category.getId()))
                .thenReturn(activeLostItems);

        // When
        matchingService.findMatches(foundItem);

        // Then
        verify(matchRepository, times(1)).save(any(Match.class));
    }

    @Test
    void testHighMatchScore() {
        // Given - items with same category, color, and brand
        List<FoundItem> availableFoundItems = Arrays.asList(foundItem);
        when(foundItemRepository.findAvailableByCategoryId(category.getId()))
                .thenReturn(availableFoundItems);

        // When
        matchingService.findMatches(lostItem);

        // Then
        verify(matchRepository, times(1)).save(argThat(match -> 
            match.getMatchScore().compareTo(new BigDecimal("0.6")) >= 0
        ));
    }

    @Test
    void testNoMatchForDifferentCategory() {
        // Given
        Category differentCategory = new Category("Clothing", "Clothing items");
        differentCategory.setId(2L);
        foundItem.setCategory(differentCategory);
        
        List<FoundItem> availableFoundItems = Arrays.asList(foundItem);
        when(foundItemRepository.findAvailableByCategoryId(category.getId()))
                .thenReturn(availableFoundItems);

        // When
        matchingService.findMatches(lostItem);

        // Then
        verify(matchRepository, never()).save(any(Match.class));
    }
}