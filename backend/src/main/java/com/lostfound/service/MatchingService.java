package com.lostfound.service;

import com.lostfound.entity.*;
import com.lostfound.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class MatchingService {

    @Autowired
    private MatchRepository matchRepository;

    @Autowired
    private LostItemRepository lostItemRepository;

    @Autowired
    private FoundItemRepository foundItemRepository;

    public void findMatches(LostItem lostItem) {
        List<FoundItem> availableFoundItems = foundItemRepository.findAvailableByCategoryId(lostItem.getCategory().getId());
        
        for (FoundItem foundItem : availableFoundItems) {
            BigDecimal matchScore = calculateMatchScore(lostItem, foundItem);
            if (matchScore.compareTo(new BigDecimal("0.6")) >= 0) { // 60% threshold
                Match match = new Match(lostItem, foundItem, matchScore);
                matchRepository.save(match);
            }
        }
    }

    public void findMatches(FoundItem foundItem) {
        List<LostItem> activeLostItems = lostItemRepository.findActiveByCategoryId(foundItem.getCategory().getId());
        
        for (LostItem lostItem : activeLostItems) {
            BigDecimal matchScore = calculateMatchScore(lostItem, foundItem);
            if (matchScore.compareTo(new BigDecimal("0.6")) >= 0) { // 60% threshold
                Match match = new Match(lostItem, foundItem, matchScore);
                matchRepository.save(match);
            }
        }
    }

    private BigDecimal calculateMatchScore(LostItem lostItem, FoundItem foundItem) {
        double score = 0.0;
        int factors = 0;

        // Category match (mandatory)
        if (!lostItem.getCategory().getId().equals(foundItem.getCategory().getId())) {
            return BigDecimal.ZERO;
        }
        score += 0.3; // 30% for category match
        factors++;

        // Color match
        if (lostItem.getColor() != null && foundItem.getColor() != null) {
            if (lostItem.getColor().toLowerCase().contains(foundItem.getColor().toLowerCase()) ||
                foundItem.getColor().toLowerCase().contains(lostItem.getColor().toLowerCase())) {
                score += 0.25; // 25% for color match
            }
            factors++;
        }

        // Brand match
        if (lostItem.getBrand() != null && foundItem.getBrand() != null) {
            if (lostItem.getBrand().toLowerCase().contains(foundItem.getBrand().toLowerCase()) ||
                foundItem.getBrand().toLowerCase().contains(lostItem.getBrand().toLowerCase())) {
                score += 0.25; // 25% for brand match
            }
            factors++;
        }

        // Description similarity
        double descriptionSimilarity = calculateStringSimilarity(lostItem.getDescription(), foundItem.getDescription());
        score += descriptionSimilarity * 0.2; // 20% for description similarity

        return BigDecimal.valueOf(Math.min(score, 1.0));
    }

    private double calculateStringSimilarity(String s1, String s2) {
        if (s1 == null || s2 == null) return 0.0;
        
        String[] words1 = s1.toLowerCase().split("\\s+");
        String[] words2 = s2.toLowerCase().split("\\s+");
        
        int commonWords = 0;
        for (String word1 : words1) {
            for (String word2 : words2) {
                if (word1.equals(word2) && word1.length() > 2) { // Ignore short words
                    commonWords++;
                    break;
                }
            }
        }
        
        return (double) commonWords / Math.max(words1.length, words2.length);
    }

    public List<Match> getMatchesForLostItem(Long lostItemId) {
        LostItem lostItem = lostItemRepository.findById(lostItemId)
                .orElseThrow(() -> new RuntimeException("Lost item not found"));
        return matchRepository.findByLostItem(lostItem);
    }

    public List<Match> getMatchesForFoundItem(Long foundItemId) {
        FoundItem foundItem = foundItemRepository.findById(foundItemId)
                .orElseThrow(() -> new RuntimeException("Found item not found"));
        return matchRepository.findByFoundItem(foundItem);
    }

    public Match updateMatchStatus(Long matchId, Match.MatchStatus status) {
        Match match = matchRepository.findById(matchId)
                .orElseThrow(() -> new RuntimeException("Match not found"));
        match.setStatus(status);
        return matchRepository.save(match);
    }
}