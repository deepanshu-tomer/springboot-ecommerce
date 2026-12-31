package com.example.SpringEcom.Service;

import com.example.SpringEcom.Model.Product;
import com.example.SpringEcom.ProductRepo.Product_Repo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class Ecom_Service {
    @Autowired
    Product_Repo repo;

    public void addProduct(Product product) {
        repo.save(product);
    }

    public List<Product> viewProducts(String keyword) {
        return repo.findAllByNameIgnoreCaseOrBrandIgnoreCase(keyword, keyword);
    }

    public List<Product> fetchProducts() {
        return repo.findAll(Sort.by("id"));
    }

    public Product getProduct(int id) {

        return repo.findById(id).orElse(null);
    }

    public Product updateProduct(int id, Product product) {
        Optional<Product> optional = repo.findById(id);
        if (optional.isPresent()) {
            Product obj = optional.get();
            obj.setAvailable(product.getAvailable());
            obj.setBrand(product.getBrand());
            obj.setId(product.getId());
            obj.setName(product.getName());
            obj.setPrice(product.getPrice());
            obj.setStock(product.getStock());
            repo.save(obj);
            return obj;
        }
        return null;
    }

    public Product deleteProduct(int id) {
        Optional<Product> optional = repo.findById(id);
        if(optional.isPresent()){
            Product product=optional.get();
            repo.delete(product);
            return product;
        }
return null;
    }
}