package com.example.SpringEcom.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
public class Ecom_hello {
    @GetMapping("/")
    public String method(){
        return "Hello its working ";
    }


}
