package com.utsproyecto.ultimafila.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.utsproyecto.ultimafila.model.Rol;
import com.utsproyecto.ultimafila.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

	boolean existsByCorreo(String correo);

	Optional<Usuario> findByCorreo(String correo);

	Page<Usuario> findAllByOrderByRolAscNombreCompletoAsc(Pageable pageable);

	Page<Usuario> findByRolOrderByNombreCompleto(Rol rol, Pageable pageable);
}
