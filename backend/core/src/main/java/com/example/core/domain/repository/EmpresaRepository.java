package com.example.core.domain.repository;
import com.example.core.domain.model.Empresa;
import java.util.Optional;

public interface EmpresaRepository {
    Optional<Empresa> findByNit(String nit);
}
