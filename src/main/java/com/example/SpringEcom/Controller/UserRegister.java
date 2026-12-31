package com.example.SpringEcom.Controller;

import com.example.SpringEcom.Model.User;
import com.example.SpringEcom.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@Controller
public class UserRegister {
    @Autowired
   private UserService service;

    @PostMapping("/register")
    public void registerUser(@RequestBody User user){
        service.register(user);
    }

}
