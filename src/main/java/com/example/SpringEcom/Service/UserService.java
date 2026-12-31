package com.example.SpringEcom.Service;

import com.example.SpringEcom.Model.User;
import com.example.SpringEcom.ProductRepo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
@Autowired
   private UserRepo repo;

BCryptPasswordEncoder encoder=new BCryptPasswordEncoder(12);

    public void register(User user) {
        user.setPassword(encoder.encode(user.getPassword()));
        repo.save(user);
    }
}
