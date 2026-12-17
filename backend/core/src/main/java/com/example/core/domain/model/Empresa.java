package com.example.core.domain.model;

public class Empresa {
    private final String nit;
    private final String nombre_empresa;
    private final long telefono;
    private final String email_empresa;
    private final String contrasena_empresa;

    public Empresa(String nit, String nombre_empresa, long telefono, String email_empresa, String contrasena_empresa) {
        this.nit = nit;
        this.nombre_empresa = nombre_empresa;
        this.telefono = telefono;
        this.email_empresa = email_empresa;
        this.contrasena_empresa = contrasena_empresa;
    }

    public String getNit() {
        return this.nit;
    }

    public String getNombre_empresa() {
        return this.nombre_empresa;
    }

    public long getTelefono() {
        return this.telefono;
    }

    public String getEmail_empresa() {
        return this.email_empresa;
    }

    public String getContrasena_empresa() {
        return this.contrasena_empresa;
    }
}
