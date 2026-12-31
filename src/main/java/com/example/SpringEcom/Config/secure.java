package com.example.SpringEcom.Config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
// to disable csrf token and to enable basic authentication...
public class secure{
    @Autowired
   private UserDetailsService service;

    @Bean
    public AuthenticationProvider provider() {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(service);
provider.setPasswordEncoder(new BCryptPasswordEncoder(12));


        return provider;
    }

    @Bean
      public SecurityFilterChain chain(HttpSecurity http){

        http
                .csrf(customizer -> customizer.disable())
                .authorizeHttpRequests(request -> request.anyRequest().authenticated())
                .httpBasic(Customizer.withDefaults())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));
     return   http.build();
    }

    // to set static multiple username and password..
//    @Bean
//    public UserDetailsService service(){
//        UserDetails user= User
//                .withDefaultPasswordEncoder()
//                .username("Admin")
//                .password("admin")
//                .roles("admin")
//                .build();
//
//        UserDetails user1= User
//                .withDefaultPasswordEncoder()
//                .username("Boss")
//                .password("boss")
//                .roles("boss")
//                .build();
//        return new InMemoryUserDetailsManager(user,user1);
//    }
}
