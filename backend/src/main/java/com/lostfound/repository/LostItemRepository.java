package com.lostfound.repository;

import com.lostfound.entity.LostItem;
import com.lostfound.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LostItemRepository extends JpaRepository<LostItem, Long> {
    List<LostItem> findByUser(User user);
    List<LostItem> findByStatus(LostItem.ItemStatus status);
    
    @Query("SELECT l FROM LostItem l WHERE l.category.id = :categoryId AND l.status = 'ACTIVE'")
    List<LostItem> findActiveByCategoryId(@Param("categoryId") Long categoryId);
    
    @Query("SELECT l FROM LostItem l WHERE " +
           "(LOWER(l.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(l.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "l.status = 'ACTIVE'")
    List<LostItem> searchActiveItems(@Param("keyword") String keyword);
}