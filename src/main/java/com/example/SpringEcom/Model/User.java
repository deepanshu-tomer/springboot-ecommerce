package com.example.SpringEcom.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name="users")
public class User {
    @Column(name="id" ,unique = true,nullable = false)
    int id;
    @Id
    String username;
    String password;
}
