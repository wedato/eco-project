package com.example.carbonaware.repository;

import com.example.carbonaware.domain.PrBudget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PrBudgetRepository extends JpaRepository<PrBudget, UUID> {
    
    Optional<PrBudget> findByRepoAndPrNumber(String repo, Integer prNumber);
}
