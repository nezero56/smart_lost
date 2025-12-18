package com.lostfound.repository;

import com.lostfound.entity.Match;
import com.lostfound.entity.LostItem;
import com.lostfound.entity.FoundItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {
    List<Match> findByLostItem(LostItem lostItem);
    List<Match> findByFoundItem(FoundItem foundItem);
    List<Match> findByStatus(Match.MatchStatus status);
}