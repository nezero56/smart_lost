package com.lostfound.controller;

import com.lostfound.entity.Match;
import com.lostfound.service.MatchingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "http://localhost:3000")
public class MatchController {

    @Autowired
    private MatchingService matchingService;

    @GetMapping("/lost-item/{lostItemId}")
    public ResponseEntity<List<Match>> getMatchesForLostItem(@PathVariable Long lostItemId) {
        try {
            List<Match> matches = matchingService.getMatchesForLostItem(lostItemId);
            return ResponseEntity.ok(matches);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/found-item/{foundItemId}")
    public ResponseEntity<List<Match>> getMatchesForFoundItem(@PathVariable Long foundItemId) {
        try {
            List<Match> matches = matchingService.getMatchesForFoundItem(foundItemId);
            return ResponseEntity.ok(matches);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{matchId}/status")
    public ResponseEntity<?> updateMatchStatus(@PathVariable Long matchId, @RequestBody MatchStatusRequest request) {
        try {
            Match updatedMatch = matchingService.updateMatchStatus(matchId, request.getStatus());
            return ResponseEntity.ok(updatedMatch);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating match status: " + e.getMessage());
        }
    }

    public static class MatchStatusRequest {
        private Match.MatchStatus status;
        
        public Match.MatchStatus getStatus() { return status; }
        public void setStatus(Match.MatchStatus status) { this.status = status; }
    }
}