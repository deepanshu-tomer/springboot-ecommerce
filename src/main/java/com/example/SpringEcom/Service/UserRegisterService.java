package com.example.SpringEcom.Service;


import com.example.SpringEcom.Model.User;
import com.example.SpringEcom.ProductRepo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserRegisterService {

    BCryptPasswordEncoder encoder=new BCryptPasswordEncoder(12);

    @Autowired
     private UserRepo repo;

    public void saveUser(User user){
        user.setPassword(encoder.encode(user.getPassword()));
        repo.save(user);
    }

    public List<User> getUsers() {
       return  repo.findAll();
    }
}
